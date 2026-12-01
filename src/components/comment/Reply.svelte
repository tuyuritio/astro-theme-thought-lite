<script lang="ts">
import { ActionError, actions } from "astro:actions";
import { onMount, untrack } from "svelte";
import { slide } from "svelte/transition";
import { Turnstile } from "svelte-turnstile";
import remark from "$lib/remark";
import Icon from "$components/Icon.svelte";
import Modal from "$components/Modal.svelte";
import { pushTip } from "$components/Tip.svelte";
import config from "$config";
import i18nit from "$i18n";
import Drifter from "./Drifter.svelte";
import context, { countdownComment } from "./context.svelte";

let {
	section,
	item,
	refresh,
	reply,
	edit,
	text,
	view = $bindable()
}: {
	section: "note" | "jotting" | "preface";
	item: string;
	refresh: (auto?: boolean) => Promise<void>;
	reply?: string | null;
	edit?: string;
	text?: string | null;
	view?: boolean;
} = $props();

const t = i18nit(context.locale);

let limit = $derived(context.limitComment);

/** Comment input is enabled only when it's authenticated or Turnstile is configured */
const enabled: boolean = Boolean(context.turnstile || context.drifter);

let reachView: boolean = $state(false); // OAuth signin view state
let profileView: boolean = $state(false); // User profile view state
let content: string = $state(""); // Comment content, will be initialized in onMount
let preview: boolean = $state(false); // Toggle between edit and preview mode
let nickname: string | null = $state(null); // Nickname for unauthenticated users
let captcha: string | undefined = $state(); // Captcha token for unauthenticated users
let resetTurnstile: (() => void) | undefined = $state(); // Function to reset Turnstile widget
let overlength: boolean = $derived(content.length > Number(config.comment?.["max-length"])); // Content length check

// Generate storage key
const DRAFT_PREFIX = "comment-draft:";
const DRAFT_SAVE_DELAY = 500;

let draftKey = `${DRAFT_PREFIX}${section}:${item}`;
if (reply) draftKey += `:reply-${reply}`;
if (edit) draftKey += `:edit-${edit}`;

// Watch content changes and save draft with debounce
$effect(() => {
	untrack(() => {
		if (textarea) {
			textarea.style.height = "auto";
			textarea.style.height = `${textarea.scrollHeight}px`;
		}
	});

	// Trigger reactivity by referencing
	const current = content;

	// Save draft for both new comments and edits (when content differs from original)
	const debouncer = setTimeout(() => {
		if (current.trim() && current !== text) {
			localStorage.setItem(draftKey, current);
		} else {
			localStorage.removeItem(draftKey);
		}
	}, DRAFT_SAVE_DELAY);

	// Cleanup before re-running the effect or when the component unmounts
	return () => clearTimeout(debouncer);
});

// Predefined emoji shortcuts for quick insertion
const emojis = [
	{ code: ":joy:", icon: "😂" },
	{ code: ":sob:", icon: "😭" },
	{ code: ":heart:", icon: "❤️" },
	{ code: ":pray:", icon: "🙏" },
	{ code: ":kissing_heart:", icon: "😘" },
	{ code: ":smirk:", icon: "😏" },
	{ code: ":cry:", icon: "😢" },
	{ code: ":weary:", icon: "😩" },
	{ code: ":fearful:", icon: "😨" },
	{ code: ":rage:", icon: "😡" }
];

const emojiID = $props.id();
let textarea: HTMLTextAreaElement | null = $state(null);

/**
 * Insert emoji at current cursor position in textarea
 */
function insertEmoji(emoji: string) {
	if (textarea) {
		// Get current cursor position
		const start = textarea.selectionStart;
		const end = textarea.selectionEnd;

		// Insert emoji at cursor position and update content
		textarea.value = content = content.slice(0, start) + emoji + content.slice(end);

		// Move cursor to end of inserted emoji
		textarea.selectionStart = textarea.selectionEnd = start + emoji.length;
		textarea.focus();
	}
}

/**
 * Create or edit comment with validation and rate limiting
 */
async function submit() {
	// Ensure comment input is enabled
	if (!enabled) return pushTip("warning", t("comment.disabled"));

	// Enforce rate limiting
	if (limit > 0) return pushTip("warning", t("comment.limit"));

	// Validate content is not empty
	if (!content.trim()) return pushTip("warning", t("comment.empty"));

	let error: ActionError | undefined;
	if (!context.drifter) {
		// For unauthenticated users, validate captcha and nickname
		if (!captcha) return pushTip("error", t("comment.verify.failure"));
		const trimmedNickname = nickname?.trim();
		if (!trimmedNickname) return pushTip("warning", t("comment.nickname.empty"));

		({ error } = await actions.comment.create({
			locale: context.locale,
			section: section,
			item: item,
			reply,
			content,
			push: context.subscription,
			passer: { nickname: trimmedNickname, captcha }
		}));

		// Only reset turnstile for top-level comments (when reply is undefined) or if there was an error
		if (!reply || error) {
			resetTurnstile?.();
			captcha = undefined;
		}

		localStorage.setItem("nickname", trimmedNickname);
	} else if (edit) {
		// For authenticated users editing a comment
		({ error } = await actions.comment.edit({ id: edit, content }));
	} else {
		// For authenticated users creating a comment
		({ error } = await actions.comment.create({
			locale: context.locale,
			section: section,
			item: item,
			reply,
			content,
			push: context.subscription
		}));
	}

	if (!error) {
		// Refresh comment list to show updated comment
		refresh();

		// Implement rate limiting: 5-second cooldown
		countdownComment();

		// Reset form state after successful submission
		view = false;
		content = "";
		textarea?.blur();

		// Remove draft from localStorage upon successful submission
		localStorage.removeItem(draftKey);

		pushTip("success", t("comment.success"));
	} else {
		// Handle different error types
		switch (error.code) {
			case "TOO_MANY_REQUESTS":
				return pushTip("error", t("comment.limit"));

			case "CONTENT_TOO_LARGE":
				return pushTip("error", t("comment.overlength"));

			case "BAD_REQUEST":
				return pushTip("error", t("comment.verify.failure"));

			default:
				return pushTip("error", t("comment.failure"));
		}
	}
}

/**
 * Toggle push subscription on/off
 */
async function toggleSubscription() {
	const registration = await navigator.serviceWorker?.getRegistration();
	if (!registration?.pushManager) return pushTip("error", t("push.enable.failure"));
	let subscription = await registration.pushManager.getSubscription();

	if (context.subscription) {
		// Unsubscribe if already subscribed
		const endpoint = subscription?.endpoint ?? context.subscription.endpoint;
		await subscription?.unsubscribe();

		context.subscription = undefined;

		pushTip("success", t("push.disable.success"));

		// Notify server to remove subscription
		await actions.push.unsubscribe(endpoint);
	} else if (context.push) {
		// Request permission for push notifications
		const permission = await Notification.requestPermission();
		if (permission !== "granted") return pushTip("information", t("push.denied"));

		try {
			// Create push subscription with VAPID key
			subscription ??= await registration.pushManager.subscribe({
				userVisibleOnly: true,
				applicationServerKey: context.push
			});

			// Extract keys from subscription
			const { p256dh, auth } = subscription.toJSON().keys!;
			const payload = { endpoint: subscription.endpoint, p256dh, auth };

			// Register subscription with server
			const { data } = await actions.push.subscribe(payload);
			if (data) {
				context.subscription = payload;
				pushTip("success", t("push.enable.success"));
			} else {
				// Rollback on failure
				await subscription.unsubscribe();
				pushTip("error", t("push.enable.failure"));
			}
		} catch (error) {
			pushTip("error", t("push.enable.failure"));
		}
	}
}

onMount(() => {
	// Do nothing if comment input is disabled
	if (!enabled) return;

	// Restore draft from localStorage
	const savedDraft = localStorage.getItem(draftKey);
	if (savedDraft) {
		content = savedDraft;
	} else if (text) {
		// For edit mode: use original text only when no draft exists
		content = text;
	}

	// If unauthenticated, setup nickname and Turnstile
	if (!context.drifter) {
		nickname = localStorage.getItem("nickname");
	}
});
</script>

<Modal bind:open={reachView}>
	<div class="flex flex-col items-center gap-5">
		<h2>{t("drifter.signin")}</h2>

		<ul class="flex flex-col gap-1 list-inside mx-4">
			<li>{t("oauth.benefit.captcha")}</li>
			<li>{t("oauth.benefit.comment")}</li>
			<li>{t("oauth.benefit.notification")}</li>
			<li>{t("oauth.benefit.homepage")}</li>
		</ul>

		<hr class="border-0 border-b border-dashed w-full">

		<div class="flex flex-col items-center gap-2">
			{#each context.oauth as provider}
				<a href={`/@/reach/${provider.name}`} class="flex items-center justify-center gap-2 w-full border-2 border-secondary py-1 px-2 rounded">
					<Icon size="0.95rem" name={provider.logo} />
					<span class="font-bold text-sm">{t("oauth.signin", { provider: provider.name })}</span>
				</a>
			{/each}
		</div>

		<button type="button" class="form-button" onclick={() => (reachView = false)}>{t("cancel")}</button>
	</div>
</Modal>

<Drifter bind:open={profileView} />

<main transition:slide={{ duration: 150 }} class="relative mt-5">
	{#if !enabled}
		<div class="absolute flex flex-col items-center justify-center gap-1 w-full h-full font-bold cursor-not-allowed">
			{#if !context.oauth.length}
				<span class="text-xl font-bold">{t("comment.disabled")}</span>
			{:else}
				<button type="button" onclick={() => (reachView = true)} class="border-2 py-1 px-2 rounded-sm font-bold">{t("comment.signin")}</button>
			{/if}
		</div>
	{/if}
	<div class:pointer-events-none={!enabled} class:blur={!enabled}>
		<fieldset disabled={!enabled} class="group relative flex flex-col py-3 px-4 *:text-secondary focus-within:*:text-primary focus-within:*:border-secondary *:transition-[color,backgroud,border,width,height] *:duration-200 *:ease-out">
			{#snippet corner(top: boolean, start: boolean)}
				<span
					aria-hidden="true"
					class="absolute -z-1 w-2 h-2 border-shadow group-focus-within:w-1/2 group-focus-within:h-1/2"
					class:top-0={top}
					class:bottom-0={!top}
					class:start-0={start}
					class:end-0={!start}
					class:border-t-2={top}
					class:border-b-2={!top}
					class:border-s-2={start}
					class:border-e-2={!start}
				></span>
			{/snippet}

			{@render corner(true, true)}{@render corner(true, false)}{@render corner(false, true)}{@render corner(false, false)}

			<article class="flex flex-col min-h-20 mb-2 overflow-auto">
				<textarea hidden={preview} placeholder="   {t("comment.placeholder")}" bind:this={textarea} bind:value={content} class="grow w-full bg-transparent text-base resize-none transition-[height]"></textarea>
				{#if preview}
					{#if content.trim()}
						{#await remark.process(content)}
							<Icon name="svg-spinners--pulse-3" size={30} />
						{:then html}
							<div class="markdown comment">{@html html}</div>
						{/await}
					{:else}
						<span class="grow flex items-center justify-center font-bold text-weak">&lt;{t("comment.preview.empty")}&gt;</span>
					{/if}
				{/if}
			</article>
			<section class="flex items-center gap-2">
				<div class="emoji flex items-center">
					<button type="button" popovertarget={emojiID} aria-label="Emoji"><Icon name="lucide--smile" /></button>
					<ul id={emojiID} popover="auto" class="flex-wrap sm:flex-nowrap items-center justify-center gap-2 max-w-[calc(100vw-2rem)] border-2 border-weak rounded-sm py-2 px-3 bg-background text-primary shadow-md">
						{#each emojis as emoji}
							<li class="flex items-center"><button type="button" popovertarget={emojiID} popovertargetaction="hide" onclick={() => insertEmoji(emoji.code)}>{emoji.icon}</button></li>
						{/each}
						<li class="flex items-center"><a href="https://github.com/ikatyang/emoji-cheat-sheet?tab=readme-ov-file#table-of-contents" target="_blank" rel="noopener noreferrer">…</a></li>
					</ul>
				</div>
				<label class="flex items-center cursor-pointer group/icon" tabindex="-1"><Icon name="lucide--file-search" title={t("comment.preview.name")} /><input type="checkbox" aria-label={t("comment.preview.name")} class="switch" bind:checked={preview}></label>
				<div class="grow"></div>

				{#if context.drifter}
					<button type="button" onclick={() => (profileView = true)}><Icon name="lucide--user-round-pen" title={t("drifter.profile")} /></button>
				{:else}
					{#if context.turnstile}
						<Turnstile siteKey={context.turnstile} bind:reset={resetTurnstile} on:expired={() => (captcha = undefined)} on:error={() => (captcha = undefined)} on:callback={({ detail }) => (captcha = detail.token)} />
					{/if}
					<input type="text" maxlength={50} placeholder={t("comment.nickname.name")} bind:value={nickname} class="input border-weak w-35 text-sm">
					{#if context.oauth.length}
						<button type="button" onclick={() => (reachView = true)}><Icon name="lucide--user-round" title={t("drifter.signin")} /></button>
					{/if}
				{/if}

				{#if context.push}
					<button type="button" onclick={toggleSubscription}>
						{#if context.subscription !== undefined}
							<Icon name="lucide--bell" title={t("push.enable.name")} />
						{:else}
							<Icon name="lucide--bell-off" title={t("push.disable.name")} />
						{/if}
					</button>
				{/if}

				<button type="button" id="submit" disabled={limit > 0 || (!context.drifter && !captcha) || overlength} onclick={submit}>
					{#if limit > 0}
						<span class="flex gap-0.5"><Icon name="lucide--timer" /><span class="relative top-0.5 text-sm font-mono leading-none">{Math.ceil(limit)}</span></span>
					{:else if !context.drifter && !captcha}
						<span class="contents text-primary"><Icon name="svg-spinners--pulse-rings-3" title={t("comment.verify.progress")} /></span>
					{:else if overlength}
						<span class="contents text-orange-600"><Icon name="lucide--rectangle-ellipsis" title={t("comment.overlength")} /></span>
					{:else if edit}
						<Icon name="lucide--pencil" title={t("comment.edit.name")} />
					{:else}
						<Icon name="lucide--send" title={t("comment.submit")} />
					{/if}
				</button>
			</section>
		</fieldset>
	</div>
</main>

<style>
.emoji [popover] {
	position: fixed;
	z-index: 2000;
	display: flex;
	opacity: 0;
	visibility: hidden;
	pointer-events: none;
	transition:
		opacity 150ms ease,
		visibility 150ms ease,
		overlay 150ms ease;
	transition-behavior: allow-discrete;

	&:popover-open {
		opacity: 1;
		visibility: visible;
		pointer-events: auto;

		@starting-style {
			opacity: 0;
		}
	}
}

@supports (anchor-name: --anchor-emoji) and (position-area: block-start span-inline-end) {
	.emoji {
		anchor-scope: --anchor-emoji;

		> button {
			anchor-name: --anchor-emoji;
		}

		[popover] {
			inset: auto;
			position-anchor: --anchor-emoji;
			position-area: block-start span-inline-end;
			margin-block-end: 0.25rem;
			margin-inline-start: -0.75rem;
			position-try-fallbacks: flip-block, flip-inline;
		}
	}
}

@supports not ((anchor-name: --anchor-emoji) and (position-area: block-start span-inline-end)) {
	.emoji [popover] {
		margin: auto;
	}
}
</style>

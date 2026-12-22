import type { APIRoute } from "astro";
import config from "$config";
import { localize } from "$i18n";
import graph from "$graph/default";

export async function getStaticPaths() {
	// Create path for each locale, omitting default locale from URL
	return config.i18n.locales.map(locale => ({ params: { locale: config.i18n.defaultLocale === locale ? undefined : locale } }));
}

/**
 * GET handler that generates and returns the localized Open Graph image for general pages.
 */
export const GET: APIRoute = async ({ params }) => {
	const locale = params.locale || config.i18n.defaultLocale;
	const image = await graph({
		locale,
		title: localize(config.title, locale),
		author: config.author.name,
		description: localize(config.description, locale)
	});

	return new Response(new Uint8Array(image), { headers: { "Content-Type": "image/png" } });
};

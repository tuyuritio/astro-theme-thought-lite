import type { ProviderName } from "@tuyuritio/identity";

/**
 * Creative Commons 4.0 License Type
 */
type CCLicenseType = "CC0 1.0" | "CC BY 4.0" | "CC BY-SA 4.0" | "CC BY-NC 4.0" | "CC BY-NC-SA 4.0" | "CC BY-ND 4.0" | "CC BY-NC-ND 4.0";

/**
 * Content Section Type
 */
export type Section = "note" | "jotting";

/**
 * Text that can be a single string or a per-locale translation map
 */
export type LocalizedText<Locales extends readonly string[] = readonly string[]> = string | Partial<Record<Locales[number], string>>;

interface SiteConfigOptions<Locales extends readonly string[] = readonly string[]> {
	/** Site URL */
	site: string;

	/** Site Title (plain string or per-locale map) */
	title: LocalizedText<Locales>;

	/** Site Prologue (plain string or per-locale map) */
	prologue?: LocalizedText<Locales>;

	/** Author Information */
	author: {
		/** Author Name */
		name: string;

		/** Author Email */
		email?: string;

		/** Author Homepage Link */
		link?: string;
	};

	/** Site Description (plain string or per-locale map) */
	description: LocalizedText<Locales>;

	/** Creative Commons License Configuration */
	copyright: {
		/** Creative Commons 4.0 License Type */
		type: CCLicenseType;

		/** License Year */
		year: string;
	};

	/** Timezone Configuration */
	timezone?: string;

	/** Internationalization Configuration */
	i18n: {
		/** Supported Locales */
		locales: Locales;

		/** Default Locale (must be one of the locales) */
		defaultLocale: Locales[number];
	};

	/** Pagination Configuration */
	pagination?: Partial<Record<Section, number>>;

	/** Heatmap Configuration */
	heatmap?:
		| {
				/**
				 * Each cell represents a single day.
				 *
				 * Cells are organized vertically into columns of 7 days (one column per week).
				 */
				unit: "day";

				/** Number of weeks to display in the heatmap. */
				weeks?: number;
		  }
		| {
				/**
				 * Each cell represents a single week.
				 *
				 * Displays data using a fixed 52-week sliding window.
				 */
				unit: "week";
		  }
		| {
				/**
				 * Each cell represents a single month.
				 *
				 * Cells are organized horizontally into rows of 12 months (one row per year).
				 */
				unit: "month";

				/** Number of years to display in the heatmap. */
				years?: number;
		  };

	/** Feed Configuration */
	feed?: {
		/** Feed Sections */
		section?: "*" | Section[];

		/** Feed Item Limit */
		limit?: number;
	};

	/** Comment Configuration */
	comment?: {
		/** Enable Comment System (requires SSR / Cloudflare adapter) */
		enable?: boolean;

		/** Maximum Comment Length */
		"max-length"?: number;

		/** Hide top-level deleted comments without replies */
		"hide-deleted"?: boolean;

		/** Show edit history */
		history?: boolean;
	};

	/** Latest Content Display */
	latest?: "*" | Section[];
}

/**
 * Define site configuration with type-safe locale settings.
 *
 * This function is intentionally a pass-through to leverage TypeScript's type inference and validation at compile time.
 * If runtime validation is needed, add checks for required fields and value correctness here.
 * @param config - Site configuration options
 * @returns The validated site configuration
 */
export default function siteConfig<const Locales extends string[]>(config: SiteConfigOptions<Locales>): SiteConfigOptions<Locales> {
	// Validate that `site` is a well-formed absolute URL at startup
	new URL(config.site);
	return config;
}

/**
 * Resolve a potentially localized configuration text value for the given locale.
 * Falls back to `defaultLocale`, then the first non-empty translation, or an empty string.
 * @param value - Plain string or per-locale map
 * @param locale - Target locale code
 * @param defaultLocale - Fallback locale code
 * @returns Resolved string value
 */
export function resolveLocalized<Locales extends readonly string[]>(
	value: LocalizedText<Locales> | undefined,
	locale: string,
	defaultLocale: string
): string {
	if (!value) return "";
	if (typeof value === "string") return value;
	const record = value as Record<string, string | undefined>;
	const pick = (key: string) => (Object.hasOwn(record, key) && typeof record[key] === "string" ? record[key] : "");
	return (
		pick(locale) || pick(defaultLocale) || Object.values(record).find((item): item is string => typeof item === "string" && item.length > 0) || ""
	);
}

interface OAuthProviderOption {
	name: string;
	logo: string;
	clientID: string;
	clientSecret: string;
	scopes: readonly string[];
}

/**
 * Processes the configured OAuth providers, filtering out entries missing `clientID` or `clientSecret`,
 * and splits them into client-safe display metadata (`oauth`) and server-only credentials (`oauthConfig`).
 */
export function providers(clients: Partial<Record<ProviderName, OAuthProviderOption>>): {
	oauth: Array<{ name: string; logo: string }>;
	oauthConfig: Partial<Record<ProviderName, Omit<OAuthProviderOption, "logo">>>;
} {
	const enabled = Object.entries(clients).filter((entry): entry is [ProviderName, OAuthProviderOption] =>
		Boolean(entry[1]?.clientID && entry[1].clientSecret)
	);
	return {
		oauth: enabled.map(([, { name, logo }]) => ({ name, logo })),
		oauthConfig: Object.fromEntries(
			enabled.map(([id, { name, clientID, clientSecret, scopes }]) => [id, { name, clientID, clientSecret, scopes }])
		)
	};
}

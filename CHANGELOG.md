# Changelog

## [1.4.1](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v1.4.0...v1.4.1) (2026-12-31)


### Bug Fixes

* **script:** preserve timezone offset in generated timestamp ([7e73d1c](https://github.com/tuyuritio/astro-theme-thought-lite/commit/7e73d1c6550cf4e526b3caab3a3db928d20ef09f))

## [1.4.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v1.3.3...v1.4.0) (2026-12-23)


### Features

* **i18n:** support localized site metadata ([a1e4981](https://github.com/tuyuritio/astro-theme-thought-lite/commit/a1e498143a015d46b895a2c38a5e5628c1ee8658))
* **i18n:** support localized site metadata ([d190ec6](https://github.com/tuyuritio/astro-theme-thought-lite/commit/d190ec6d3d20098a3f0f02afe600c767249cad0c))


### Bug Fixes

* **fonts:** fix cursive fallback chain for CJK characters ([e9942d1](https://github.com/tuyuritio/astro-theme-thought-lite/commit/e9942d1c49b5b22337f0c670cfb41f19cd4356dc))


### Miscellaneous Chores

* **dependencies:** update packages ([1d1dc62](https://github.com/tuyuritio/astro-theme-thought-lite/commit/1d1dc62b8a959df3ce6a0604415d7bfbc97fb365))

## [1.3.3](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v1.3.2...v1.3.3) (2026-12-04)


### Bug Fixes

* **markdown:** support inline $$...$$ display math ([4c06e63](https://github.com/tuyuritio/astro-theme-thought-lite/commit/4c06e63f2b9c371c3c823a503253cd9aa53e2a24)), closes [#123](https://github.com/tuyuritio/astro-theme-thought-lite/issues/123)

## [1.3.2](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v1.3.1...v1.3.2) (2026-12-01)


### Bug Fixes

* **comment:** use native popover for emoji picker ([f3c339b](https://github.com/tuyuritio/astro-theme-thought-lite/commit/f3c339b7c4804a8ec79c4ce74498908a98b33dbf))

## [1.3.1](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v1.3.0...v1.3.1) (2026-11-26)


### Bug Fixes

* **search:** exclude series and tags ([bec8267](https://github.com/tuyuritio/astro-theme-thought-lite/commit/bec82672c823f58f55f2ac83f5ea9b750f03e6f0))

## [1.3.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v1.2.1...v1.3.0) (2026-11-26)


### Features

* **article:** display description ([55da324](https://github.com/tuyuritio/astro-theme-thought-lite/commit/55da32475d031ec40da275ee7273de1df8fb7cb8))
* **search:** add local full-text search ([c0033ee](https://github.com/tuyuritio/astro-theme-thought-lite/commit/c0033ee39795c7d4b39a3cd902a4eb3e05e11be2))

## [1.2.1](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v1.2.0...v1.2.1) (2026-11-25)


### Bug Fixes

* **style:** prevent vertical clipping in KaTeX display math ([8ec90f5](https://github.com/tuyuritio/astro-theme-thought-lite/commit/8ec90f5629f5b89ad69befcef12cc35f33058f1d))
* **theme:** cancel view transition animation after completion ([1b7832e](https://github.com/tuyuritio/astro-theme-thought-lite/commit/1b7832e6704fcb615df27cb560fd1a0e5c7fe4ba))

## [1.2.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v1.1.0...v1.2.0) (2026-11-25)


### Features

* **chronicle:** parse chronicle items as inline markdown ([5c1ee46](https://github.com/tuyuritio/astro-theme-thought-lite/commit/5c1ee469004368e212d340386420ff53ae02fb9d)), closes [#133](https://github.com/tuyuritio/astro-theme-thought-lite/issues/133)


### Bug Fixes

* **remark:** remove unused imports ([d831138](https://github.com/tuyuritio/astro-theme-thought-lite/commit/d831138fdea1ee4d184a8eb9aa655dddb19ae809))

## [1.1.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v1.0.0...v1.1.0) (2026-11-24)


### Features

* **oauth:** migrate IdP flow from Arctic to @tuyuritio/identity ([2e697f1](https://github.com/tuyuritio/astro-theme-thought-lite/commit/2e697f168b89e73accada14d5e63f4ddc9f70139))


### Bug Fixes

* **oauth:** derive identity router from site.config oauthConfig ([c9ba979](https://github.com/tuyuritio/astro-theme-thought-lite/commit/c9ba979c02114e1babfe1303a4c7b309988a1b68))


### Miscellaneous Chores

* **dependencies:** update packages ([04aecd2](https://github.com/tuyuritio/astro-theme-thought-lite/commit/04aecd2014c297bac7bb71f8fd2901e6c0b48b6e))

## [1.0.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.42.1...v1.0.0) (2026-11-21)


### Features

* **comment:** support toggling between static and SSR modes ([b235c6b](https://github.com/tuyuritio/astro-theme-thought-lite/commit/b235c6ba850b3ea4027538e6a157123c786bbac5))


### Bug Fixes

* **auth:** prefer refresh token and tolerate revocation errors on deactivation ([56665c7](https://github.com/tuyuritio/astro-theme-thought-lite/commit/56665c7942f132923f0851b2f17edb61e31d0402))
* **auth:** remove default PASS_KEY fallback and fix JWT renewal ([927fcc8](https://github.com/tuyuritio/astro-theme-thought-lite/commit/927fcc88f840a31722ea5006492b868624327bbb))
* **auth:** stop collecting email during OAuth login ([f01ea06](https://github.com/tuyuritio/astro-theme-thought-lite/commit/f01ea0609a0dfe0a9111b9e0f811effae60c7687))
* **auth:** use host-only cookies for auth tokens ([ca21185](https://github.com/tuyuritio/astro-theme-thought-lite/commit/ca21185c943cb5e79fc57367f5747cd9aef22074))
* **auth:** validate redirect targets ([fbb0e4f](https://github.com/tuyuritio/astro-theme-thought-lite/commit/fbb0e4f6006f0b4609ae4dd9a59a00d040ac168b))
* **comment:** build notification link on server ([7a68392](https://github.com/tuyuritio/astro-theme-thought-lite/commit/7a683920c5c068bbc27d8baf982ca690f89a5761))
* **comment:** enforce content validation, rate limiting, and deletion checks ([45df538](https://github.com/tuyuritio/astro-theme-thought-lite/commit/45df538653da877e4847a59189666607bb34b0ee))
* **comment:** enforce history toggle and filter deleted comments ([6ccfd28](https://github.com/tuyuritio/astro-theme-thought-lite/commit/6ccfd285de9166c05be29ed174d1351a3fb8410a))
* **comment:** guard service worker registration and push subscription ([1a3c8b7](https://github.com/tuyuritio/astro-theme-thought-lite/commit/1a3c8b789fa4e9b63803661e1eb87199cc81fa29))
* **comment:** preserve push subscriptions on lookup errors ([e809eab](https://github.com/tuyuritio/astro-theme-thought-lite/commit/e809eabca0946b10cf7bfa6a05b973c76d5a95d9))
* **comment:** register explicit locale routes for SSR email pages ([3a35538](https://github.com/tuyuritio/astro-theme-thought-lite/commit/3a35538180af64b306ec98284d3972f87bbd5493))
* **comment:** restrict reply push notifications to linked subscriptions ([dafb7c9](https://github.com/tuyuritio/astro-theme-thought-lite/commit/dafb7c92d2ffd6490ea2d29d5d64a91375e3386e))
* **comment:** sanitize rendered markdown HTML ([89d1361](https://github.com/tuyuritio/astro-theme-thought-lite/commit/89d136196a4bcc2d39053cf3ee429fe36e11270e))
* **comment:** tighten comment creation validation ([58b8b03](https://github.com/tuyuritio/astro-theme-thought-lite/commit/58b8b03dccc66c97dad31fcd42d9e9ef3e066e27))
* **comment:** validate homepage URL protocol and add link rel attributes ([a9b79ac](https://github.com/tuyuritio/astro-theme-thought-lite/commit/a9b79acfa56b61853d39f69325cbe6fa2bb08960))
* **content:** exclude posts under underscore-prefixed directories ([7b2229d](https://github.com/tuyuritio/astro-theme-thought-lite/commit/7b2229d6d5029f713423a0daa326a0ca2138956e))
* **content:** serialize creation wizard frontmatter as YAML ([ff88158](https://github.com/tuyuritio/astro-theme-thought-lite/commit/ff881580ad2acbb589a5f20dad129694e12198d8))
* **database:** preserve push links for existing comments ([1d43e2a](https://github.com/tuyuritio/astro-theme-thought-lite/commit/1d43e2aabecae7c09508b36266ab547ce68592a6))
* **database:** prevent data loss and failures when migrating existing databases ([19d1e5e](https://github.com/tuyuritio/astro-theme-thought-lite/commit/19d1e5e51c8b903b33b65a4fecf19287b5333736))
* **email:** escape HTML variables in email templates ([645037f](https://github.com/tuyuritio/astro-theme-thought-lite/commit/645037f8b1f8a62f1f36e9d229ca1081a6a6b423))
* **email:** handle provider HTTP errors ([db5be57](https://github.com/tuyuritio/astro-theme-thought-lite/commit/db5be5700be51a238670fc23802cf8849feda17e))
* **email:** omit unsubscribe header when unsubscribe is disabled ([953f118](https://github.com/tuyuritio/astro-theme-thought-lite/commit/953f118e55d518de3b24b619350fb7f277ce02b5))
* **email:** validate decrypted verification ticket bounds and timestamp ([9a4e3ef](https://github.com/tuyuritio/astro-theme-thought-lite/commit/9a4e3ef9dcb95bee479aee63743f94c77bd4d7db))
* **email:** validate locale before email verification ([9f97073](https://github.com/tuyuritio/astro-theme-thought-lite/commit/9f97073fa97b7f54b51c0f1a8a4c4c05701a48e4))
* **feed:** keep rendered content with its entry ([8636b63](https://github.com/tuyuritio/astro-theme-thought-lite/commit/8636b630736657bc28afa18b57239983ea0ef450))
* **fonts:** switch Playwrite MX provider to Fontsource ([030f6c5](https://github.com/tuyuritio/astro-theme-thought-lite/commit/030f6c5f45a25a2c3d4bf4d2171db9254fff93ba))
* **oauth:** harden provider validation, API checks, and profile sync ([8e71f1c](https://github.com/tuyuritio/astro-theme-thought-lite/commit/8e71f1cc0d1679ba5229e8af9f53a7463ab3c9bc))
* **oauth:** persist refreshed Google OAuth tokens ([f02adba](https://github.com/tuyuritio/astro-theme-thought-lite/commit/f02adbae00c0ed826691d816f3a7b721bb21468b))
* **push:** format VAPID subject as valid URI ([ac9df6d](https://github.com/tuyuritio/astro-theme-thought-lite/commit/ac9df6d93cfa4d7132a3eda24b27636db148f970))
* **push:** return the existing ID for duplicate subscriptions ([64fff9d](https://github.com/tuyuritio/astro-theme-thought-lite/commit/64fff9d4d989d9d7abb2fd6ad5a984ed24ccf638))
* **push:** validate HTTPS endpoints and guard push actions ([bee48d1](https://github.com/tuyuritio/astro-theme-thought-lite/commit/bee48d1bd0c2136da32f380a3516d1f7d4ec44fd))
* **seo:** handle empty subtitle in page and Open Graph titles ([cc6436d](https://github.com/tuyuritio/astro-theme-thought-lite/commit/cc6436d88560cf6725c0181723d4e7f8827dff2a))


### Miscellaneous Chores

* **config:** update default copyright year to 2026 ([2cbefd5](https://github.com/tuyuritio/astro-theme-thought-lite/commit/2cbefd5dbbbe5d145ad6721143f8387adddc195c))
* declare minimum Node.js engine version ([8c92a5c](https://github.com/tuyuritio/astro-theme-thought-lite/commit/8c92a5c65c186c28717633d730c835e0448549dd))
* merge cloudflare branch into main ([b87aafb](https://github.com/tuyuritio/astro-theme-thought-lite/commit/b87aafbb8403cd6ef69c83f842da293e73dbaee1))
* **release:** prepare 1.0.0 release ([916049e](https://github.com/tuyuritio/astro-theme-thought-lite/commit/916049e3f612818df0a160cd75888d9d357a7078))
* sync main updates ([2fc8199](https://github.com/tuyuritio/astro-theme-thought-lite/commit/2fc81996bdd774c0e5393b4cbcd14ac28b57d8c9))

## [0.42.1](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.42.0...v0.42.1) (2026-11-19)


### Bug Fixes

* centralize site config and resolve UI, SEO, and feed issues ([8810b57](https://github.com/tuyuritio/astro-theme-thought-lite/commit/8810b572412bd5d1c3b80621f9b7f8e058711562))

## [0.42.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.41.1...v0.42.0) (2026-11-17)


### ⚠ BREAKING CHANGES

* upgrade to astro 7

### Miscellaneous Chores

* upgrade to astro 7 ([87e7a27](https://github.com/tuyuritio/astro-theme-thought-lite/commit/87e7a27d76f1a2e9f717eb4e73ad3fa087fc874f))

## [0.41.1](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.41.0...v0.41.1) (2026-05-25)


### Bug Fixes

* **i18n:** simplify locale URL handling ([7000be5](https://github.com/tuyuritio/astro-theme-thought-lite/commit/7000be530d1efbeb6de46d2bf5f90c34ee56e9d0))


### Miscellaneous Chores

* **dependencies:** update packages ([696298d](https://github.com/tuyuritio/astro-theme-thought-lite/commit/696298de68cb61a6cd8e6555518c6e15ec8028b1))
* **dependencies:** update packages ([09c6875](https://github.com/tuyuritio/astro-theme-thought-lite/commit/09c68750df63b27165a5284b5893c207d2c46b12))

## [0.41.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.40.1...v0.41.0) (2026-05-05)


### ⚠ BREAKING CHANGES

* upgrade to astro 6

### Bug Fixes

* **i18n:** eliminate client-side dynamic i18n hydration ([cf97e95](https://github.com/tuyuritio/astro-theme-thought-lite/commit/cf97e9555009414bd09e579a8868cbb032d6166c))


### Miscellaneous Chores

* standardize compilerOptions ([ea49b1c](https://github.com/tuyuritio/astro-theme-thought-lite/commit/ea49b1c9eefdbc52acb18aea77d35c442ea4d0c8))
* upgrade to astro 6 ([e6e96a8](https://github.com/tuyuritio/astro-theme-thought-lite/commit/e6e96a8fae0c755e6a3705ab3240960fd979535d))

## [0.40.1](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.40.0...v0.40.1) (2026-05-01)


### Bug Fixes

* **style:** adjust z-index ([7dc66c7](https://github.com/tuyuritio/astro-theme-thought-lite/commit/7dc66c7e7997e963c605818b48e51a320f191d9b))

## [0.40.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.39.0...v0.40.0) (2026-04-26)


### Features

* **feed:** remove XSLT support ([d7dbe71](https://github.com/tuyuritio/astro-theme-thought-lite/commit/d7dbe71d58a8b5036741799d37966c5ce628bf20))


### Bug Fixes

* **style:** improve layout and spacing for note display ([1beff1d](https://github.com/tuyuritio/astro-theme-thought-lite/commit/1beff1de003986ce64c6c67ca121a539a6c3ac97))
* **style:** update color scheme ([b9b50af](https://github.com/tuyuritio/astro-theme-thought-lite/commit/b9b50afc34963ca30c564d1f893d87284e7ab55e))

## [0.39.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.38.0...v0.39.0) (2026-03-21)


### ⚠ BREAKING CHANGES

* The `PUBLIC_TIMEZONE` variable in `.env` is no longer supported. You must migrate this value to the `timezone` field within your `site.config.ts` file.

### Bug Fixes

* apply locale-specific font styles dynamically ([27056b6](https://github.com/tuyuritio/astro-theme-thought-lite/commit/27056b6fa70c2b53181681ba33bdec81856a4018))
* **style:** adjust button positioning ([747613f](https://github.com/tuyuritio/astro-theme-thought-lite/commit/747613fc188c159546dde3ad020cd02181f88773))


### Code Refactoring

* relocate `timezone` to site config and rename `utils` to `lib` ([34caecb](https://github.com/tuyuritio/astro-theme-thought-lite/commit/34caecbfe843dfa206fa88d88a8e056c858eddee))

## [0.38.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.37.1...v0.38.0) (2026-03-07)


### Features

* display related series in notes' sidebar ([bc6a853](https://github.com/tuyuritio/astro-theme-thought-lite/commit/bc6a8537eb9d1b59a913c7834e422cef7d46248e))

## [0.37.1](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.37.0...v0.37.1) (2026-02-25)


### Bug Fixes

* **render:** prevent inline layer reordering from breaking markdown styles ([#119](https://github.com/tuyuritio/astro-theme-thought-lite/issues/119)) ([36cab34](https://github.com/tuyuritio/astro-theme-thought-lite/commit/36cab349e29ad64f090b48c10b6994e3a0f7ffff))
* **style:** force hide TOC button on responsive layouts ([07661ff](https://github.com/tuyuritio/astro-theme-thought-lite/commit/07661ffde244be229a012e3ab6fedb364d5d9033))

## [0.37.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.36.4...v0.37.0) (2026-02-23)


### Features

* add mobile sidebar table of contents ([fa47a9d](https://github.com/tuyuritio/astro-theme-thought-lite/commit/fa47a9d1a6d2f67d5b3f29e0cdc9d531916f3fd4))

## [0.36.4](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.36.3...v0.36.4) (2026-02-23)


### Bug Fixes

* **style:** enhance task list styling ([6132b16](https://github.com/tuyuritio/astro-theme-thought-lite/commit/6132b16ef8c76275955eed7af34dfdc3e911bb41))
* **style:** improve footnote list styling ([3a112c3](https://github.com/tuyuritio/astro-theme-thought-lite/commit/3a112c336c0f7bd06efe576ff9899abccaacf3c9))


### Miscellaneous Chores

* remove Svelte link from footer ([f481839](https://github.com/tuyuritio/astro-theme-thought-lite/commit/f481839df1b2a4d954309415000fd224a861980c))

## [0.36.3](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.36.2...v0.36.3) (2026-02-11)


### Bug Fixes

* **style:** implement native Anchor Position API for tooltips ([2c71f32](https://github.com/tuyuritio/astro-theme-thought-lite/commit/2c71f32e7c2f6ce71945f87bfe7cec652a86a87d))
* **style:** resolve light mode lock-in and deduplicate CSS variables ([299bcb6](https://github.com/tuyuritio/astro-theme-thought-lite/commit/299bcb6331812df149c288ec3a68602a8745a28a)), closes [#113](https://github.com/tuyuritio/astro-theme-thought-lite/issues/113)

## [0.36.2](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.36.1...v0.36.2) (2026-02-08)


### Bug Fixes

* prevent view transition aborts ([f78516e](https://github.com/tuyuritio/astro-theme-thought-lite/commit/f78516ec39b623f47d8989003f74703da47cb381))

## [0.36.1](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.36.0...v0.36.1) (2026-02-07)


### Bug Fixes

* prevent duplicate event registration ([0491424](https://github.com/tuyuritio/astro-theme-thought-lite/commit/04914243feb9e5f55120c90eb0087620d106d9c3))
* **style:** standardize theme gradient animation origins ([fcb93ed](https://github.com/tuyuritio/astro-theme-thought-lite/commit/fcb93edf1d7b33b0e9c2cf5e76221bdcf4f2ffa5))

## [0.36.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.35.7...v0.36.0) (2026-02-07)


### ⚠ BREAKING CHANGES

* **navigation:** The `Menu` has been refactored from Svelte to an Astro component. Now using Astro slot syntax instead of Svelte snippets.

### Features

* **navigation:** optimize interaction and routing logic ([7c9b5dd](https://github.com/tuyuritio/astro-theme-thought-lite/commit/7c9b5dd9f84517d6162c39ce233a2bf6ed8d09d5))


### Bug Fixes

* simplify URL handling in components ([24d8191](https://github.com/tuyuritio/astro-theme-thought-lite/commit/24d819133fb57dcf09ef94cab4e242e6f6f62470))

## [0.35.7](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.35.6...v0.35.7) (2026-02-03)


### Bug Fixes

* **font:** optimize font fallbacks  to prevent FOUT ([b72fe55](https://github.com/tuyuritio/astro-theme-thought-lite/commit/b72fe55f223d257f1688edd3034746bceae6017a))
* **style:** prevent unintended outlines ([bce8145](https://github.com/tuyuritio/astro-theme-thought-lite/commit/bce8145513f2e9b476d49889ab84392759172cbc))

## [0.35.6](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.35.5...v0.35.6) (2026-02-03)


### Bug Fixes

* **style:** enhance focus outline ([17d4565](https://github.com/tuyuritio/astro-theme-thought-lite/commit/17d4565353b59dfadf6060ec0e36f4b059e14f71))

## [0.35.5](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.35.4...v0.35.5) (2026-02-01)


### Bug Fixes

* improve URL replacing logic ([66ba5ce](https://github.com/tuyuritio/astro-theme-thought-lite/commit/66ba5ceea28c020f549fcb986404ad3c6703d0bb))
* **pagination:** implement reusable pagination component ([61690c3](https://github.com/tuyuritio/astro-theme-thought-lite/commit/61690c3c772632c0f538c27a5304f54cdca70fc4))

## [0.35.4](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.35.3...v0.35.4) (2026-01-17)


### Miscellaneous Chores

* add alternate feed link ([5f776b8](https://github.com/tuyuritio/astro-theme-thought-lite/commit/5f776b834bcd031f416bf534a8d4375279f32ac8))
* update environment variable patterns ([72429c8](https://github.com/tuyuritio/astro-theme-thought-lite/commit/72429c87bd02f57018b027bfb403f84266b4ae89))

## [0.35.3](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.35.2...v0.35.3) (2026-01-15)


### Bug Fixes

* **feed:** use relative URL for XSL stylesheet ([795a02a](https://github.com/tuyuritio/astro-theme-thought-lite/commit/795a02aca1ac1ca17dd994ac8ba1e55d2bb18911))

## [0.35.2](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.35.1...v0.35.2) (2026-01-15)


### Bug Fixes

* **feed:** upgrade dependency to support formal XSL configuration ([b57d1e4](https://github.com/tuyuritio/astro-theme-thought-lite/commit/b57d1e43dfb34f23dd9a98ee6cb6f84f8877e3c3))


### Miscellaneous Chores

* upgrade dependency and refactor ZeoSevenFonts provider ([e4302f5](https://github.com/tuyuritio/astro-theme-thought-lite/commit/e4302f52ce5ba0ac4064df44cb8c7233ffe997f6))


### Styles

* add text selection styling to title ([4c7614d](https://github.com/tuyuritio/astro-theme-thought-lite/commit/4c7614d50b15d41f9c2184825a19bbc86da4883e))

## [0.35.1](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.35.0...v0.35.1) (2026-01-09)


### Bug Fixes

* correct date formatting in toString function ([5e4ed05](https://github.com/tuyuritio/astro-theme-thought-lite/commit/5e4ed05194a6ef90b6de9bb45e2f43be4a71defa))

## [0.35.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.34.0...v0.35.0) (2026-01-09)


### Features

* **config:** add pagination configuration ([f72d8e6](https://github.com/tuyuritio/astro-theme-thought-lite/commit/f72d8e6e9b9dad35b31cd129c13fde64fef18d12))
* refactor Time utility and add heatmap configuration ([4f4a61c](https://github.com/tuyuritio/astro-theme-thought-lite/commit/4f4a61ce30d9264b4feee625dca5668b66c37724))

## [0.34.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.33.0...v0.34.0) (2026-01-03)


### Features

* **markdown:** implement custom GitHub alert plugin ([980a811](https://github.com/tuyuritio/astro-theme-thought-lite/commit/980a8113a46abd79e08a654c0cd510a2d7dfae80))


### Bug Fixes

* enhance language switcher interaction ([cc46662](https://github.com/tuyuritio/astro-theme-thought-lite/commit/cc46662208ec8a3a7519b49188d91182f5542b31))
* **graph:** use full font files to resolve Open Graph generation error ([c78c93f](https://github.com/tuyuritio/astro-theme-thought-lite/commit/c78c93f4bf7d845ecf96834ca3eea94fe6c5b276))

## [0.33.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.32.1...v0.33.0) (2026-01-02)


### Features

* **markdown:** replace directive ruby syntax with new custom ruby syntax ([974828b](https://github.com/tuyuritio/astro-theme-thought-lite/commit/974828be8578868df2ea051c4e20e76f63838048))


### Styles

* remove unused styles ([27cb4d9](https://github.com/tuyuritio/astro-theme-thought-lite/commit/27cb4d9f0f9000b178b551b435c23fb9b5a0cd61))

## [0.32.1](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.32.0...v0.32.1) (2025-12-31)


### Bug Fixes

* **graph:** enhance Open Graph image generation with fonts caching ([693c9cd](https://github.com/tuyuritio/astro-theme-thought-lite/commit/693c9cd70471ffe8a81f5e15961e4aeee26b59c6))

## [0.32.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.31.5...v0.32.0) (2025-12-30)


### Features

* **i18n:** implement pluralization for translations ([de54f15](https://github.com/tuyuritio/astro-theme-thought-lite/commit/de54f15beea3a236b2a3c309c4c5d7e53ea2b93c))


### Bug Fixes

* **style:** correct monospace font family variable ([4b52b13](https://github.com/tuyuritio/astro-theme-thought-lite/commit/4b52b13bf3233c68f1c848f0def57a300c0bd912))

## [0.31.5](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.31.4...v0.31.5) (2025-12-29)


### Bug Fixes

* **i18n:** declare default translation namespace to `index` ([f417801](https://github.com/tuyuritio/astro-theme-thought-lite/commit/f4178014233bc84cc3047db99d83b894b187454f))
* **i18n:** improve translation retrieval ([77780ec](https://github.com/tuyuritio/astro-theme-thought-lite/commit/77780ec4394008127e81cfa71ff43c759ca0ebb2))


### Miscellaneous Chores

* simplify author display ([3731653](https://github.com/tuyuritio/astro-theme-thought-lite/commit/37316539667112067638fca5bfb78dd28efaffd5))

## [0.31.4](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.31.3...v0.31.4) (2025-12-25)


### Styles

* improve layout for long note title ([31c266a](https://github.com/tuyuritio/astro-theme-thought-lite/commit/31c266afd255e9e51c7dbb38f18bc87d53e41673))
* optimize main structure style ([4990165](https://github.com/tuyuritio/astro-theme-thought-lite/commit/4990165eb66813e12dab88ea5a2b772e32e03efe)), closes [#90](https://github.com/tuyuritio/astro-theme-thought-lite/issues/90)

## [0.31.3](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.31.2...v0.31.3) (2025-12-25)


### Styles

* set min-width for images to prevent flickering ([6415d02](https://github.com/tuyuritio/astro-theme-thought-lite/commit/6415d02cca760c4b1d05e00b4ad4a33fc2532f4a))

## [0.31.2](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.31.1...v0.31.2) (2025-12-23)


### Styles

* bold active language link in menu ([b26702d](https://github.com/tuyuritio/astro-theme-thought-lite/commit/b26702df094913a40c882493f6b047e1416c833f))

## [0.31.1](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.31.0...v0.31.1) (2025-12-23)


### Bug Fixes

* regenerate pnpm-lock to resolve CI git URL error ([2fb4a1c](https://github.com/tuyuritio/astro-theme-thought-lite/commit/2fb4a1c94739924afa15aa8bea3768ef2811aa0e))

## [0.31.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.30.11...v0.31.0) (2025-12-23)


### Features

* use fonts api to load fonts ([9d842e5](https://github.com/tuyuritio/astro-theme-thought-lite/commit/9d842e56da2fea91de57ed6db1266da501c27bfe))


### Bug Fixes

* add fallback declaration for api fonts ([099cabf](https://github.com/tuyuritio/astro-theme-thought-lite/commit/099cabf71e32672a04c7fbfc2f6a272616ec9cba))
* **i18n:** enhance language switcher for current locale ([8af9392](https://github.com/tuyuritio/astro-theme-thought-lite/commit/8af939242ef5638162fa54d87336ac028c433e83))
* remove font-display handling ([60ea657](https://github.com/tuyuritio/astro-theme-thought-lite/commit/60ea6572d533a2d6e6581fc8690121c145497bc0))

## [0.30.11](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.30.10...v0.30.11) (2025-12-15)


### Bug Fixes

* **feed:** use absolute path for stylesheet reference ([cccde9c](https://github.com/tuyuritio/astro-theme-thought-lite/commit/cccde9cdcd54745128588fb1c92097b181555e30))

## [0.30.10](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.30.9...v0.30.10) (2025-12-13)


### Styles

* add group name for utilities ([7b1d7b4](https://github.com/tuyuritio/astro-theme-thought-lite/commit/7b1d7b40fec3aeb7a2f07c4b596229a34fcafb25))
* adjust border thickness ([94db398](https://github.com/tuyuritio/astro-theme-thought-lite/commit/94db398aa905e76876cc5906d4a880454c7898ee))

## [0.30.9](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.30.8...v0.30.9) (2025-12-10)


### Styles

* resolve layout issue with note list on mobile ([74ee8b0](https://github.com/tuyuritio/astro-theme-thought-lite/commit/74ee8b0fa472e5474df2e7ef5a9dddd27039ad86))

## [0.30.8](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.30.7...v0.30.8) (2025-12-10)


### Styles

* improve layout for long note title ([37d4eb4](https://github.com/tuyuritio/astro-theme-thought-lite/commit/37d4eb45f8bddd04985a55dc3a5a57f6c348e605))

## [0.30.7](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.30.6...v0.30.7) (2025-12-07)


### Bug Fixes

* correct scroll progress percentage and type error ([18cf89b](https://github.com/tuyuritio/astro-theme-thought-lite/commit/18cf89b979be754f5dd67bc4463a9dc1c00a3871))
* handle progress bar edge cases for short content ([ab57ea3](https://github.com/tuyuritio/astro-theme-thought-lite/commit/ab57ea3f147db6aa96d76184f396303f699ea60f))


### Miscellaneous Chores

* remove workaround for picocolors dependency ([a2661cc](https://github.com/tuyuritio/astro-theme-thought-lite/commit/a2661cc65b094c86314fb95f671b3ab02e0a89d6))


### Styles

* refactor color tokens for light and dark themes ([796d7b8](https://github.com/tuyuritio/astro-theme-thought-lite/commit/796d7b85a987164a53e3d127e885eeb747aaf1a0))

## [0.30.6](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.30.5...v0.30.6) (2025-12-04)


### Bug Fixes

* **feed:** add direction to XSL ([66f0d00](https://github.com/tuyuritio/astro-theme-thought-lite/commit/66f0d00885da669cd9d37972b2290b866a7d4f4c))


### Styles

* update CSS for RTL support ([1ba3680](https://github.com/tuyuritio/astro-theme-thought-lite/commit/1ba368063dff9d96dcb716ac6a4acf241b54389c))

## [0.30.5](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.30.4...v0.30.5) (2025-12-04)


### Bug Fixes

* adjust layer of menu button ([5f44a7a](https://github.com/tuyuritio/astro-theme-thought-lite/commit/5f44a7a8a3d9a57c6810b636990996f13c2b9339))
* flatten toc component structure ([4bfad8f](https://github.com/tuyuritio/astro-theme-thought-lite/commit/4bfad8f2a5b653a891e41c4a27ea0d320b074552))
* move menu ID to class attribute ([2d45979](https://github.com/tuyuritio/astro-theme-thought-lite/commit/2d459791f11c20ef10129b4981a5357966095482))


### Styles

* increase z-index of tip component ([1474b6a](https://github.com/tuyuritio/astro-theme-thought-lite/commit/1474b6a3e1f61a72bf7114a48acbf912630f871f)), closes [#73](https://github.com/tuyuritio/astro-theme-thought-lite/issues/73)

## [0.30.4](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.30.3...v0.30.4) (2025-12-03)


### Bug Fixes

* image zoom layer appearing under the header ([528bd2c](https://github.com/tuyuritio/astro-theme-thought-lite/commit/528bd2c3b3e613de664fc8216b98dd0660a63b01))


### Styles

* adjust z-index ([55215e8](https://github.com/tuyuritio/astro-theme-thought-lite/commit/55215e865b0ee3e1a432030723fe4ce60d2288bb))
* fix to-top button overflow ([4bf5626](https://github.com/tuyuritio/astro-theme-thought-lite/commit/4bf562675aa25863a12181a49d855b3de371b0ae))
* globalize menu item style ([f2ce384](https://github.com/tuyuritio/astro-theme-thought-lite/commit/f2ce3841673dce685f8bd7d794086a3246c7ec23))

## [0.30.3](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.30.2...v0.30.3) (2025-12-03)


### Styles

* **markdown:** recover list styling ([eb583cc](https://github.com/tuyuritio/astro-theme-thought-lite/commit/eb583cc30ba5f2a0aade0eab887f4da81d649849))

## [0.30.2](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.30.1...v0.30.2) (2025-12-03)


### Styles

* simplify border classes ([cdd40c4](https://github.com/tuyuritio/astro-theme-thought-lite/commit/cdd40c495175ea104ee54a51650049b148369f1e))

## [0.30.1](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.30.0...v0.30.1) (2025-12-03)


### Bug Fixes

* **style:** change utilities layer to components ([bf12932](https://github.com/tuyuritio/astro-theme-thought-lite/commit/bf12932f8942116a8fd406fe5729748bccbc8b97))


### Styles

* adjust sup element positioning ([a857390](https://github.com/tuyuritio/astro-theme-thought-lite/commit/a857390ac648b5fbf7a925197372b28b27dc9018))
* increase font size for toc ([77f010f](https://github.com/tuyuritio/astro-theme-thought-lite/commit/77f010f306304f3ac2b8e5f84767987d0171c643))
* simplify heading styles in markdown ([3e483a9](https://github.com/tuyuritio/astro-theme-thought-lite/commit/3e483a907cd55d17d24bba353fd2d39140442477))
* update feed style ([b3bd753](https://github.com/tuyuritio/astro-theme-thought-lite/commit/b3bd753680f99168da76c26ba0660413063fbc9e))

## [0.30.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.29.1...v0.30.0) (2025-12-03)


### ⚠ BREAKING CHANGES

* **style:** migrate from UnoCSS to Tailwind CSS v4

### Bug Fixes

* **config:** remove astro-icon import ([83944eb](https://github.com/tuyuritio/astro-theme-thought-lite/commit/83944eb66bcd7f5deaf52e27b19162075ef3ce8d))
* **icon:** swap icon positions in theme toggle button ([34f25a9](https://github.com/tuyuritio/astro-theme-thought-lite/commit/34f25a9b201b5b68e7d09c4b014dbfac73519f0a))


### Styles

* relocate katex-display class ([5599543](https://github.com/tuyuritio/astro-theme-thought-lite/commit/5599543cfc6295a3a2eccc1e7f53a0500b6ce968))
* update heading levels ([a0fa41d](https://github.com/tuyuritio/astro-theme-thought-lite/commit/a0fa41d8503b347727f317fc28b3462203e23f9f))


### Code Refactoring

* **style:** migrate from UnoCSS to Tailwind CSS v4 ([c3e753b](https://github.com/tuyuritio/astro-theme-thought-lite/commit/c3e753b507138910a45e08f6b82f7969780a3821))

## [0.29.1](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.29.0...v0.29.1) (2025-12-01)


### Bug Fixes

* **config:** remove passthroughImageService ([17df608](https://github.com/tuyuritio/astro-theme-thought-lite/commit/17df608146d4dc660f4d92b66224dcebe6fd438f))

## [0.29.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.28.5...v0.29.0) (2025-12-01)


### Features

* **graph:** migrate OpenGraph template from TSX to VNode ([fec2c62](https://github.com/tuyuritio/astro-theme-thought-lite/commit/fec2c6275649be7aa8fc77bbcf1f17cf0a0cafcc))


### Miscellaneous Chores

* remove unnecessary workaround ([649cf53](https://github.com/tuyuritio/astro-theme-thought-lite/commit/649cf53e11fb7ad292b062b38cb1345c51839c6f))

## [0.28.5](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.28.4...v0.28.5) (2025-11-30)


### Styles

* **jotting:** update section styling and link truncation ([d8f8bb0](https://github.com/tuyuritio/astro-theme-thought-lite/commit/d8f8bb08ce5683cf2874ce4f5f30b9bb397fc4ca))

## [0.28.4](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.28.3...v0.28.4) (2025-11-30)


### Bug Fixes

* add workaround for @resvg/resvg-js in dev environment ([144e735](https://github.com/tuyuritio/astro-theme-thought-lite/commit/144e735a1d701c17acb2fee8de7c1b9a674925c2))

## [0.28.3](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.28.2...v0.28.3) (2025-11-30)


### Bug Fixes

* **graph:** update OpenGraph meta tags ([0bd4a7b](https://github.com/tuyuritio/astro-theme-thought-lite/commit/0bd4a7b8f489d44844a1f79170053e3dfdb44e24))

## [0.28.2](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.28.1...v0.28.2) (2025-11-30)


### Bug Fixes

* **graph:** render SVG to PNG ([849058a](https://github.com/tuyuritio/astro-theme-thought-lite/commit/849058a734a6390efc975b726991cc056a6ed91f))
* **graph:** update icon import to use favicon ([9f9cc95](https://github.com/tuyuritio/astro-theme-thought-lite/commit/9f9cc953793875abfd16ecb35116b2bb189093d7))
* **graph:** update OpenGraph usage ([4abe560](https://github.com/tuyuritio/astro-theme-thought-lite/commit/4abe560c85f879d34d7146a7643a311d55846115))

## [0.28.1](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.28.0...v0.28.1) (2025-11-29)


### Styles

* **graph:** add background color ([d0433dd](https://github.com/tuyuritio/astro-theme-thought-lite/commit/d0433ddd980cfefc9792519102f23591bee43421))

## [0.28.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.27.1...v0.28.0) (2025-11-29)


### Features

* add Open Graph image generation ([0a754b2](https://github.com/tuyuritio/astro-theme-thought-lite/commit/0a754b264b058c6f67a5b4d5d979a25d21ac6d61))


### Bug Fixes

* **preface:** render entries from prefaces collection ([7fc712d](https://github.com/tuyuritio/astro-theme-thought-lite/commit/7fc712da62f15bb39d9c0c917e6e919964f2fb56))


### Miscellaneous Chores

* **dependencies:** update packages ([81f8f87](https://github.com/tuyuritio/astro-theme-thought-lite/commit/81f8f87e00eb97a108f83c0b67e7320aa10514fa))

## [0.27.1](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.27.0...v0.27.1) (2025-11-26)


### Bug Fixes

* **i18n:** incorrect information collection path in single language mode ([771d384](https://github.com/tuyuritio/astro-theme-thought-lite/commit/771d38462c64344a697fa98718f8b6db69e35423))

## [0.27.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.26.3...v0.27.0) (2025-11-24)


### Features

* **markdown:** add attributes plugin ([51021b4](https://github.com/tuyuritio/astro-theme-thought-lite/commit/51021b4fc43aaaf70fa145e9a6d76a404c2e4dfc))


### Miscellaneous Chores

* **dependencies:** reorganize unocss dependencies ([103d96a](https://github.com/tuyuritio/astro-theme-thought-lite/commit/103d96a97f3a786356f55b6646383396f6115285))
* **dependencies:** update packages ([c208dfb](https://github.com/tuyuritio/astro-theme-thought-lite/commit/c208dfbe164c818bc8bd51f0c0ef3202ec712580))

## [0.26.3](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.26.2...v0.26.3) (2025-11-20)


### Bug Fixes

* tag length check fails when tags is undefined ([364e32c](https://github.com/tuyuritio/astro-theme-thought-lite/commit/364e32c9854d2a0e032068507808fe9af218884b))

## [0.26.2](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.26.1...v0.26.2) (2025-11-18)


### Styles

* **font:** optimize font loading ([5cec772](https://github.com/tuyuritio/astro-theme-thought-lite/commit/5cec77282c13060a0aeeae06babf02861d4fae8a))

## [0.26.1](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.26.0...v0.26.1) (2025-11-17)


### Bug Fixes

* enhance copy button ([f3ce10e](https://github.com/tuyuritio/astro-theme-thought-lite/commit/f3ce10ea81a6c7a263327ef89fbf2ab845299d06))

## [0.26.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.25.3...v0.26.0) (2025-11-17)


### ⚠ BREAKING CHANGES

* Renamed "Link Roll" / "Links" / "Roll" to "Linkroll" for consistency across all documentation files.

### Bug Fixes

* **script:** use translation for content starts ([2ee865e](https://github.com/tuyuritio/astro-theme-thought-lite/commit/2ee865ea014328ab1f0a0cb7c3e2c9416486610d))


### Styles

* **markdown:** add img selector for figure ([e425b26](https://github.com/tuyuritio/astro-theme-thought-lite/commit/e425b26b06e0979f93d65aec2ba96ce1fc69f328))
* **markdown:** update alert colors ([84b70fb](https://github.com/tuyuritio/astro-theme-thought-lite/commit/84b70fb826b0433044eeebf1df2bf59c4f233697))


### Documentation

* unify "Linkroll" terminology ([27e784f](https://github.com/tuyuritio/astro-theme-thought-lite/commit/27e784f1c880ae484fda8e2cd8afac8c6d5c6b90))

## [0.25.3](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.25.2...v0.25.3) (2025-11-16)


### Styles

* **component:** update grid layout ([406eb26](https://github.com/tuyuritio/astro-theme-thought-lite/commit/406eb2664fa7d496c050a526717066b1cbe054a9))

## [0.25.2](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.25.1...v0.25.2) (2025-11-16)


### Styles

* **component:** update line-height ([926af0e](https://github.com/tuyuritio/astro-theme-thought-lite/commit/926af0ebdb36e642cb21f8555b89a6fef7fd0d30))

## [0.25.1](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.25.0...v0.25.1) (2025-11-16)


### Bug Fixes

* **component:** add fallback image for broken link ([5017640](https://github.com/tuyuritio/astro-theme-thought-lite/commit/5017640e621ecdfb8313c16d835950f7b06ac4d3))

## [0.25.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.24.0...v0.25.0) (2025-11-16)


### Features

* **component:** add LinkRoll component for link display ([ea05a59](https://github.com/tuyuritio/astro-theme-thought-lite/commit/ea05a59c4056b1a83c230d3cb338fdc6adf19424))


### Bug Fixes

* conditionally render chronicles section ([02e8062](https://github.com/tuyuritio/astro-theme-thought-lite/commit/02e8062dc7d2678b2931b15245acc29103a4a1cd))
* ensure tags are displayed only when present ([f749194](https://github.com/tuyuritio/astro-theme-thought-lite/commit/f749194d9430492d8c570a4a194849663e69f73d))
* exclude images with `nozoom` from zoom effect ([e6c2425](https://github.com/tuyuritio/astro-theme-thought-lite/commit/e6c24256e76519534b70aec607236e5bb2316961))


### Miscellaneous Chores

* set package as private ([ce27f0c](https://github.com/tuyuritio/astro-theme-thought-lite/commit/ce27f0cd28eeb4de82c4efb8e60e936b23cfcc83))

## [0.24.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.23.1...v0.24.0) (2025-11-14)


### Features

* make tags clickable with links to filtered items ([7d4401f](https://github.com/tuyuritio/astro-theme-thought-lite/commit/7d4401f6bf194e3904028959d8af4e5b32008762))


### Bug Fixes

* add monolocale support for id path handling ([ff828e6](https://github.com/tuyuritio/astro-theme-thought-lite/commit/ff828e69bd21151df30d675a6aabfab3d90e94fe))
* **script:** remove trailing whitespace in content ([52c375d](https://github.com/tuyuritio/astro-theme-thought-lite/commit/52c375d093181c48981e27b2c7c93b191e0171b6))

## [0.23.1](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.23.0...v0.23.1) (2025-11-14)


### Miscellaneous Chores

* hide documentation section in changelog ([faf47a1](https://github.com/tuyuritio/astro-theme-thought-lite/commit/faf47a1c3cc74c17832cef4404cba1f65d1ce9cb))
* unhide Styles section in changelog ([5a051cc](https://github.com/tuyuritio/astro-theme-thought-lite/commit/5a051cc2c34fb018e4b2a1d99a867590086668a3))


### Styles

* timeline refactor ([556b898](https://github.com/tuyuritio/astro-theme-thought-lite/commit/556b8981e2554b5e2c3cce9e9eaf305f6e943f6d))

## [0.23.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.22.3...v0.23.0) (2025-11-12)


### ⚠ BREAKING CHANGES

* migrate from npm to pnpm

### Reverts

* downgrade unocss ([3c873ae](https://github.com/tuyuritio/astro-theme-thought-lite/commit/3c873aeb979072d1a5731adb83ea20bc72177857))


### Miscellaneous Chores

* add release-please configuration ([dab5c80](https://github.com/tuyuritio/astro-theme-thought-lite/commit/dab5c80f96f4ebe3b9bba1f47d99d443f305b5cc))
* migrate from npm to pnpm ([a99b8d6](https://github.com/tuyuritio/astro-theme-thought-lite/commit/a99b8d642fbc1a614819277f64115b9b55ee94ca))

## [0.22.3](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.22.2...v0.22.3) (2025-11-11)


### Bug Fixes

* **i18n:** remove fallback to default locale ([83f2320](https://github.com/tuyuritio/astro-theme-thought-lite/commit/83f23201ce5720054d9d366414eacefe7a5fac67))
* implement dynamic navigation routes ([21d1941](https://github.com/tuyuritio/astro-theme-thought-lite/commit/21d1941c993a4a4d4cd354f67463cb6e244ad7ba))
* remove web app manifest ([ab6ddc8](https://github.com/tuyuritio/astro-theme-thought-lite/commit/ab6ddc83327eed36a357466ba4b8654f7f5c2e9a))

## [0.22.2](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.22.1...v0.22.2) (2025-11-09)


### Bug Fixes

* replace rehype-figure plugin with custom implementation ([8a94eb7](https://github.com/tuyuritio/astro-theme-thought-lite/commit/8a94eb7cf69575d29026201446d87c1115094806))

## [0.22.1](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.22.0...v0.22.1) (2025-11-09)


### Bug Fixes

* **i18n:** update validation messages for content ID ([28a355d](https://github.com/tuyuritio/astro-theme-thought-lite/commit/28a355d0155a1620ae57ef9c16fbfcf04e059d65))

## [0.22.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.21.6...v0.22.0) (2025-11-07)


### Features

* **config:** migrate site configuration to TypeScript ([183c99e](https://github.com/tuyuritio/astro-theme-thought-lite/commit/183c99e6eb04177002d04916271b7b626987dfcf))
* **i18n:** implement multilingual support for content creation script ([64acaf4](https://github.com/tuyuritio/astro-theme-thought-lite/commit/64acaf4745200d3e00b0c7f4dc86b22b56d14004))


### Bug Fixes

* **config:** simplify author structure ([73ca403](https://github.com/tuyuritio/astro-theme-thought-lite/commit/73ca4037982c639a6b8bf81eb7a79f091464e020))
* **i18n:** remove astro-locales integration and replace imports ([e565f8a](https://github.com/tuyuritio/astro-theme-thought-lite/commit/e565f8a0c2b14f49009f8185686c7579255d2432))

## [0.21.6](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.21.5...v0.21.6) (2025-11-06)


### Bug Fixes

* **config:** correct uniqueItems placement ([17ee92b](https://github.com/tuyuritio/astro-theme-thought-lite/commit/17ee92bcd1649853e519886a4c864719d20f1890))
* filtered URL not applied correctly ([affd1ff](https://github.com/tuyuritio/astro-theme-thought-lite/commit/affd1ff6d5884444ac194d7028a242bd2fb830e6))

## [0.21.5](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.21.4...v0.21.5) (2025-11-06)


### Bug Fixes

* **i18n:** adapt creation script for monolingual mode ([b1e63e0](https://github.com/tuyuritio/astro-theme-thought-lite/commit/b1e63e0537f5767b9c1272e22e3bc2318064a9f2))

## [0.21.4](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.21.3...v0.21.4) (2025-11-06)


### Bug Fixes

* content inclusion condition ([c582139](https://github.com/tuyuritio/astro-theme-thought-lite/commit/c5821396665672d161235ad9470c3d4b09b56b2f))

## [0.21.3](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.21.2...v0.21.3) (2025-11-06)


### Bug Fixes

* add workaround for dependency optimization ([b574724](https://github.com/tuyuritio/astro-theme-thought-lite/commit/b57472477b23bc5bfc0e4dbb6fd775a897991ae7))
* **config:** update `latest` configuration ([ac1f90b](https://github.com/tuyuritio/astro-theme-thought-lite/commit/ac1f90b49394a57d792ce8c9aebb1ff6a9f7eb75))
* **feed:** improve locale handling ([46ca019](https://github.com/tuyuritio/astro-theme-thought-lite/commit/46ca0193232402b348778d9e84a2ef6368ccf5e8))

## [0.21.2](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.21.1...v0.21.2) (2025-11-06)


### Bug Fixes

* enhance URL building ([d1e9422](https://github.com/tuyuritio/astro-theme-thought-lite/commit/d1e9422d9b56be31f7f891e8d5fd942ae4bad3b9))
* **i18n:** add multilocale constant ([ca28acf](https://github.com/tuyuritio/astro-theme-thought-lite/commit/ca28acfbd47635c0e853cf220cf963911d613828))

## [0.21.1](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.21.0...v0.21.1) (2025-11-05)


### Bug Fixes

* correct collection name ([b75a25a](https://github.com/tuyuritio/astro-theme-thought-lite/commit/b75a25ae3c93523a23817c33f141e23963c5c3d7))

## [0.21.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.20.0...v0.21.0) (2025-11-05)


### Features

* enable manual triggering of release workflow ([f3dcbbe](https://github.com/tuyuritio/astro-theme-thought-lite/commit/f3dcbbe8f808904c579d031c53c9df1d8548264c))
* **i18n:** add monolocale integration ([277abe6](https://github.com/tuyuritio/astro-theme-thought-lite/commit/277abe67b2e61ab2fb93402ca0c1356a93efeb7f))
* **i18n:** implement monolocale support ([f703a40](https://github.com/tuyuritio/astro-theme-thought-lite/commit/f703a4083bd705e69a7784cba35b0d42aa10a029))

## [0.20.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.19.6...v0.20.0) (2025-11-04)


### Features

* add latest content config and empty state messages ([1914d7e](https://github.com/tuyuritio/astro-theme-thought-lite/commit/1914d7e3c4efa085d8c988ec499948944b18cb17))
* optionally show newest jotting and note on homepage ([1867264](https://github.com/tuyuritio/astro-theme-thought-lite/commit/1867264e43db1dd77520cc6949fafe4abe58001a))


### Bug Fixes

* **config:** change latest content display configuration ([fabb973](https://github.com/tuyuritio/astro-theme-thought-lite/commit/fabb973743622f99a01cc96e2e44f0fa23d407cf))
* improve empty state handling ([eea4fc9](https://github.com/tuyuritio/astro-theme-thought-lite/commit/eea4fc9a0dea80d4f1683a0c125c28e5dfb56641))
* refactor latest content retrieval and fix type error ([e6aa8b6](https://github.com/tuyuritio/astro-theme-thought-lite/commit/e6aa8b61f9c3a14e499609ba23f5ead645f75c7e))
* rename and minor fixes ([6e6b4cf](https://github.com/tuyuritio/astro-theme-thought-lite/commit/6e6b4cffd52de8d208273ddd130c63df2091b734))
* show a message when note or jotting is empty ([8c9736b](https://github.com/tuyuritio/astro-theme-thought-lite/commit/8c9736ba9c3ec84e4640ff8eba53bb806c3d014d))

## [0.19.6](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.19.5...v0.19.6) (2025-11-03)


### Bug Fixes

* render `<time>` tooltip according to client language and timezone ([3a43906](https://github.com/tuyuritio/astro-theme-thought-lite/commit/3a43906700b698ff3d1729b29ece979f4899cce8))
* **style:** adjust link icon padding for better alignment ([782af88](https://github.com/tuyuritio/astro-theme-thought-lite/commit/782af88db9344293ecd3853e7389d95a96c431d2))

## [0.19.5](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.19.4...v0.19.5) (2025-11-02)


### Bug Fixes

* **style:** enhance footnote styling with hover effects ([b07b836](https://github.com/tuyuritio/astro-theme-thought-lite/commit/b07b836b251d56a6a77662ac9ba68a8f930ac8eb))
* **style:** inherit text color for mark elements to fix color errors in dark mode ([63cde8f](https://github.com/tuyuritio/astro-theme-thought-lite/commit/63cde8f0804a471d1dad42ba8d2f4b80e4fb143b))

## [0.19.4](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.19.3...v0.19.4) (2025-11-01)


### Bug Fixes

* **feed:** adopt Astro container (experimental) for rendering markdown images ([874db37](https://github.com/tuyuritio/astro-theme-thought-lite/commit/874db3741c0c4b872638ffd3ee8eaadec29ec779))

## [0.19.3](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.19.2...v0.19.3) (2025-10-27)


### Bug Fixes

* no longer specify specific icons due to global staticization ([ccfd2c5](https://github.com/tuyuritio/astro-theme-thought-lite/commit/ccfd2c580344f3f925351cf512b458fc152e5898))
* remove unused import of `getCollection` ([4c9c059](https://github.com/tuyuritio/astro-theme-thought-lite/commit/4c9c059247f0a2891a561f57bef50de53d6b11a8))

## [0.19.2](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.19.1...v0.19.2) (2025-10-26)


### Bug Fixes

* use `getEntry` to retrieve information content more efficiently ([84b272d](https://github.com/tuyuritio/astro-theme-thought-lite/commit/84b272dd47de877bbebb84465cd4beb4ab259a2f))

## [0.19.1](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.19.0...v0.19.1) (2025-10-19)


### Bug Fixes

* add aria-label to Icon ([9d484e4](https://github.com/tuyuritio/astro-theme-thought-lite/commit/9d484e4a50c6cb44f3b83e5d6bb0c6e4b8cfc26f))
* **style:** update dark theme background ([46b7d42](https://github.com/tuyuritio/astro-theme-thought-lite/commit/46b7d4253e0952e8b039daa81c0433adc386d328))
* **style:** update jotting border color ([bffc75d](https://github.com/tuyuritio/astro-theme-thought-lite/commit/bffc75d1a8809f914c8caa87dfb6c373183ae429))

## [0.19.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.18.0...v0.19.0) (2025-10-17)


### Features

* add interactive CLI script for creating new content ([dadd562](https://github.com/tuyuritio/astro-theme-thought-lite/commit/dadd562ca76001e898323a39de03d1f76f3a74cf))


### Bug Fixes

* **jotting:** adjust border thickness ([25ffb7e](https://github.com/tuyuritio/astro-theme-thought-lite/commit/25ffb7edd21a80349d0791a7ff68da978087decb))

## [0.18.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.17.3...v1.0.0) (2025-10-13)


### ⚠ BREAKING CHANGES

* **note:** `contents` is no longer supported in frontmatter, use `toc` instead.

### Code Refactoring

* **note:** rename frontmatter `contents` field to `toc` ([6a3673a](https://github.com/tuyuritio/astro-theme-thought-lite/commit/6a3673a2202dab4f7f545516806b0a4f734a1f5a))

## [0.17.3](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.17.2...v0.17.3) (2025-10-08)


### Bug Fixes

* **style:** revert font style ([94445e9](https://github.com/tuyuritio/astro-theme-thought-lite/commit/94445e9b6c075151366d2fd4d50aa86006697c31))

## [0.17.2](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.17.1...v0.17.2) (2025-10-08)


### Bug Fixes

* **style:** adjust font style ([a9fee39](https://github.com/tuyuritio/astro-theme-thought-lite/commit/a9fee39367d4827976a2e70ea815f7ea4e60c888))
* **style:** wrap headings with link instead of appending ([08ab988](https://github.com/tuyuritio/astro-theme-thought-lite/commit/08ab988f3890423b9d5f22b879b12be34246e42a))

## [0.17.1](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.17.0...v0.17.1) (2025-10-06)


### Bug Fixes

* add missing paginator styles ([249d39b](https://github.com/tuyuritio/astro-theme-thought-lite/commit/249d39b0fadedd7f56fcd9ddb0cef191cc201b27))
* set initial values for list rendering ([6300997](https://github.com/tuyuritio/astro-theme-thought-lite/commit/630099735ec515347916d050b6424086dafd738c))
* **style:** make hover effect responsively ([8f334d0](https://github.com/tuyuritio/astro-theme-thought-lite/commit/8f334d03bd19c1473824ec22b66ac61085633387))

## [0.17.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.16.0...v0.17.0) (2025-10-05)


### Features

* add total word count in footer ([9b3ca20](https://github.com/tuyuritio/astro-theme-thought-lite/commit/9b3ca20436222cd80aed49f1d7fb83e06718be7d))


### Bug Fixes

* **style:** add hover effect for items in jotting and note list ([e2fbc48](https://github.com/tuyuritio/astro-theme-thought-lite/commit/e2fbc48dc4f701fda0811871aab737018c309a6b))

## [0.16.0](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.15.7...v0.16.0) (2025-10-04)


### Features

* replace SSR with CSR for list filtering ([3d374c8](https://github.com/tuyuritio/astro-theme-thought-lite/commit/3d374c89617a98caf609fe5d11a86b231925d8be))
* staticize error pages ([778bd9e](https://github.com/tuyuritio/astro-theme-thought-lite/commit/778bd9e194d7afb58bb6db212a4e07f80e8481f3))

## [0.15.7](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.15.6...v0.15.7) (2025-10-02)


### Bug Fixes

* **style:** avoid using `contain-layout` ([9161b47](https://github.com/tuyuritio/astro-theme-thought-lite/commit/9161b47e5ce9f8d7746d2d40a1fd5073feec7d02))
* **style:** update color for highlight of IMPORTANT alert ([2a26902](https://github.com/tuyuritio/astro-theme-thought-lite/commit/2a26902843f2327ec7e4866e90481868345eb5e9))

## [0.15.6](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.15.5...v0.15.6) (2025-09-29)


### Bug Fixes

* update default logo and prologue ([75588ed](https://github.com/tuyuritio/astro-theme-thought-lite/commit/75588ed6ec7ebeeca65682a967a9729175e9b5e7))

## [0.15.5](https://github.com/tuyuritio/astro-theme-thought-lite/compare/v0.15.4...v0.15.5) (2025-09-28)


### Bug Fixes

* correct SPA loading issue on policy page ([14ab7ea](https://github.com/tuyuritio/astro-theme-thought-lite/commit/14ab7ea82da36c8b9f3994e2b57d102df32c15d8))

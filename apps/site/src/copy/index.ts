/**
 * Which language a page speaks, and where its counterpart lives — specification §6.1, §6.5.
 *
 * The root serves English with no prefix and `/fr/` serves French, which is the shape a
 * default locale has anyway: no published address changed when the second language arrived,
 * and an address that changes is a dead link in somebody else's page.
 *
 * Nothing here negotiates. No `Accept-Language` is read and no redirect is made on a
 * browser's language (§6.1): a reader lands where their link takes them.
 */

import { en } from './en';
import { fr } from './fr';
import type { Copy } from './en';

export type Locale = 'en' | 'fr';

export const tables: Readonly<Record<Locale, Copy>> = { en, fr };

/** What each language calls itself, for the one control that switches between them. */
export const languageNames: Readonly<Record<Locale, string>> = {
    en: 'English',
    fr: 'Français',
};

/** The default language carries no prefix; every other one does. */
export const prefixOf = (locale: Locale): string => (locale === 'en' ? '' : `/${locale}`);

/** A site path in a given language. `path` always starts with a slash. */
export const pathIn = (locale: Locale, path: string): string => `${prefixOf(locale)}${path}`;

/**
 * The playground is served under ONE prefix and cannot take a second: its base href has to
 * agree with the path its build writes into its own assets (§12.2), and §10.1 wants one
 * artefact. It is handed its language instead (§6.6).
 */
export const playgroundIn = (locale: Locale): string =>
    locale === 'en' ? '/playground/' : `/playground/?lang=${locale}`;

/**
 * What the site says, in English — specification §6.2.
 *
 * This file DECLARES the keys; every other language implements them (`fr.ts` is typed as
 * `Copy`, so a key it misses or invents is a compilation error rather than a page that
 * publishes half a sentence). Nothing here is a fact the site owns: a version, a theme's
 * description, a refusal and a measurement all come from their sources (§2, §6.4) and are
 * never written in this table.
 *
 * A sentence that carries a link, a code span or an emphasis is a list of segments rather
 * than a string — see `types.ts` for why fragments do not survive a second language.
 */

import type { Sentence } from './types';

const locale = 'en';

/** A figure, written the way this language writes figures. §14.2 counts; this only spells. */
const figure = (value: number): string => value.toLocaleString(locale);

/**
 * A margin, sign included. Composed in ONE expression so the sign cannot be separated from
 * its number by a line break — a margin of minus ninety-six read as "96" is the opposite of
 * what the engine measured.
 */
const signed = (value: number): string => `${value >= 0 ? '+' : ''}${figure(value)}`;

export const en = {
    /** Spelling a figure and a margin is part of a language, so both travel with it. */
    figure,
    signed,

    /**
     * The tag this language formats numbers and dates with. A thousands separator is part of
     * a language, not of a component, and a figure the engine counted is still spelled
     * differently either side of the Channel.
     */
    locale,

    /** Read aloud, never seen: the words that let a reader skip what repeats. */
    landmarks: {
        skipToContent: 'Skip to content',
        sections: 'Sections',
        /** Appended to a link that leaves the site, for a reader who cannot see where it goes. */
        opensInNewTab: ' (opens in a new tab)',
    },

    nav: {
        why: 'Why slugger',
        themes: 'Themes',
        repository: 'Repository',
    },

    footer: {
        licence: (repository: string): Sentence => [
            'slugger is Apache 2.0. This site is built from ',
            { link: { href: repository, label: 'the repository', note: ' (opens in a new tab)' } },
            '.',
        ],
    },

    notFound: {
        title: 'Not found — slugger',
        description: 'That page does not exist.',
        heading: 'Nothing here',
        body: (): Sentence => [
            'That address does not match a page on this site. The ',
            { link: { href: '/', label: 'home page' } },
            ' is a good place to start.',
        ],
    },

    themeCard: {
        /** §5.7, §7.6: a theme that says nothing about itself gets a page that says nothing. */
        noDescription: 'This theme declares no description.',
    },

    exit: {
        /** Names the aside for a reader who meets it out of its place. */
        label: 'Install',
    },

    actOne: {
        mark: 'Act one',
        heading: 'Any word with any other',
        theProblem: (): Sentence => [
            'Every name generator draws its adjective from a flat list, where anything goes '
            + 'with anything. Most draws come out fine. That is exactly the problem: ',
            { strong: 'the bad pair is rare, and you cannot tell which draw it will be.' },
        ],
        whatFollows:
            'Below is one vocabulary, drawn twice. Same words, same nouns, same number of '
            + 'draws. On the left the theme says which words may meet which; on the right that '
            + 'is the only thing removed.',
        sortedLabel: 'The words know what they can describe',
        flatLabel: 'Nothing says which go together',
        theFigures: (title: string, sorted: number, flat: number, times: number): Sentence => [
            'A noun that declares what it is can only meet an adjective that fits. ',
            { code: title },
            ' reaches ',
            { strong: figure(sorted) },
            ' names that way. Flattened, it reaches ',
            { strong: figure(flat) },
            ` — ${figure(times)} times as many, and almost all of the difference is pairs `
            + 'nobody would want to read.',
        ],
        aLimitNotAMistake: (): Sentence => [
            { strong: 'This is a limit, not a mistake.' },
            ' A flat list is a reasonable choice for anyone who does not need better, and the '
            + 'generators built on one have served for years. slugger exists for the case where '
            + 'it is not enough.',
        ],
        exitLead:
            'If that is the whole of what you needed, this is where you can stop reading. The '
            + 'engine draws from a vocabulary of your own, from C# or from a terminal.',
    },

    actThree: {
        mark: 'Act three',
        /** §9.4 — mandatory, and constrained: a freedom is being paid for, not taken back. */
        hinge:
            'Words of your own are a freedom, and this is what pays for it: slugger answers '
            + 'for the vocabulary you write, so it has to be able to refuse one.',
        heading: 'A refusal that says everything at once',
        everyReasonAtOnce: (): Sentence => [
            'Here is a theme written in ten minutes and kept exactly as it was first typed. '
            + 'One run reports ',
            { strong: 'every' },
            ' reason it cannot be used — not the first, and not one per attempt.',
        ],
        refused: (theme: string, reasons: number): string =>
            `Theme \u201c${theme}\u201d was refused for ${figure(reasons)} reasons.`,
        everyReasonNamesItsSubject:
            'Every reason names its subject — the noun, the category, the key — because a '
            + 'figure on its own does not say what to fix.',
        yesOrNo: (): Sentence => [
            { strong: 'And a refusal only answers yes or no.' },
            ' Measuring answers ',
            { em: 'by how much' },
            ', and it works on a refused file, which is exactly when it is wanted:',
        ],
        margins: {
            rule: 'Rule',
            worstCase: 'Worst case',
            floor: 'Floor',
            margin: 'Margin',
        },
        whatMeasuringTells:
            'Knowing a noun reaches six adjectives rather than ninety-nine is what tells an '
            + 'author what to write next. A refusal would only have said it was short.',
        /** §9.6 — the page never promises more than the library does. */
        whatNoneOfThisJudges:
            'What none of this judges is taste. No rule will say an adjective is a noun badly '
            + 'used, or that a participle lends a stone an intention it cannot have. That is '
            + 'read, not computed — which is why a theme can exclude a word for one noun and '
            + 'keep it for every other.',
        exitLead:
            'You have seen what writing a theme costs and what answers for it. The command is '
            + 'what measures and registers one.',
        exitExtra: 'Themes already written, measured by the engine',
    },

    actTwo: {
        mark: 'Act two',
        heading: 'The words are yours',
        whatAThemeIs:
            'A theme is a JSON file. No code, no recompiling, no plugin: a list of nouns, the '
            + 'adjectives and participles that may stand in front of them, and the categories '
            + 'that say which meets which.',
        knownByItsFileName: (theme: string): Sentence => [
            { strong: 'It is known by its file name.' },
            ' Drop ',
            { code: `${theme}.json` },
            ' in the theme directory and ask for ',
            { code: theme },
            '. A file named after a theme the engine carries shadows it — allowed, and announced.',
        ],
        severalAtOnce:
            'Ask for several at once and the draw is weighted across them, each theme staying '
            + 'a sealed vocabulary: two files may use the same category name without the '
            + 'slightest relation, because a draw never leaves one file.',
        styleTravels: (): Sentence => [
            { strong: "A theme's style travels with its words." },
            ' Its separator, its casing, whether a suffix appears: asking for a theme asks for '
            + 'its format as much as its vocabulary. Every name on this site is drawn in the '
            + 'style its own theme declares.',
        ],
        exitLead: 'You have seen the engine and the command that drives it. Both install on their own.',
        exitExtra: 'Every theme slugger ships or carries',
    },
};

/** The shape every other language implements (§6.2). */
export type Copy = typeof en;

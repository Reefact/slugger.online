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

import { comparison } from './en.comparison';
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

    /** The engine's report, printed in two places and translated once. */
    /**
     * What each half IS, in the reader's terms — never the package id, which is a fact
     * metadata.ts owns (§14.1). Keyed on that id so the two cannot drift apart.
     */
    packages: {
        Slugger: { label: 'The command' },
        'Slugger.Core': { label: 'The engine' },
    } as Record<string, { readonly label: string }>,

    /** The words §5.7 renders for a state that is not `published`. Never a colour alone (§13.4). */
    publication: {
        published: null,
        prerelease: 'Pre-release — the command needs a prerelease flag.',
        unpublished: 'Not published yet — nothing to install.',
    } as Record<string, string | null>,

    score: {
        rule: 'Rule',
        worstCase: 'Worst case',
        floor: 'Floor',
        margin: 'Margin',
    },

    theme: {
        title: (heading: string): string => `${heading} — slugger themes`,
        describe: (name: string): string =>
            `The ${name} theme, measured by the slugger engine.`,
        registerFirst: 'Register it first',
        readyToUse: 'Ready to use',

        draws: 'What it draws',

        measured: 'Measured',
        accepted: 'Accepted — this theme clears every rule the engine applies.',
        // Counting words is a rule of the language, not of the page: one reason, two reasons,
        // and a language that agrees differently writes this line differently.
        refused: (reasons: number): string =>
            `Refused for ${figure(reasons)} ${reasons === 1 ? 'reason' : 'reasons'}.`,

        combinations: 'Distinct names',
        longestSlug: 'Longest name it can draw',
        leastExposed: 'Least exposed word',
        mostExposed: 'Most exposed word',
        reaches: (word: string, nouns: number): string =>
            `${word} \u2014 reaches ${figure(nouns)}`,

        remarks: 'Worth knowing',
        refusals: 'Why it is refused',

        provenance: 'Where it comes from',
        author: 'Written by',
        version: 'Version',
        createdAt: 'First written',
        publishedAt: 'This version published',
        source: 'Original',
        sourceLabel: 'the file it was copied from',

        mirroredAt: (pinnedTag: string): string =>
            `Mirrored from the library at ${pinnedTag}.`,
        embedded: 'Carried inside the engine — nothing to register.',

        allThemes: 'All themes',
    },

    /** The comparison's words, in their own file: §11 is long enough to read on its own. */
    comparison,

    why: {
        title: 'Why slugger — slugger',
        description:
            'What slugger does that other name generators do not, what they do that it does '
            + 'not, and how to decide in a minute.',

        problemMark: 'The problem',
        heading: 'Why slugger',
        whatItDoes: (): Sentence => [
            'Name generators draw an adjective from a flat list, where anything goes with '
            + 'anything. ',
            { strong: 'slugger lets a noun declare what it is' },
            ', so a word only reaches a noun it can actually describe — and the vocabulary is '
            + 'a file you write rather than a list somebody compiled into a program.',
        ],

        /** §4's three questions, answered in a line each, before any criterion. */
        answers: [
            {
                question: 'Does it replace what I use?',
                answer:
                    'No. It answers a case a flat list does not: names where a wrong pair would '
                    + 'be noticed. If yours never are, you do not need this.',
            },
            {
                question: 'What does mine not do?',
                answer:
                    'It cannot stop an adjective reaching a noun it makes no sense on, and it '
                    + 'cannot tell you your word list has a hole in it.',
            },
            {
                question: 'Can I try it on one thing?',
                answer:
                    'Yes. One run, no migration, nothing removed — and you can start from the '
                    + 'vocabulary you already have.',
            },
        ],

        needMark: 'The need',
        needHeading: 'Find yourself here first',
        needLead:
            "Four situations, one per option. Comparing before recognising which one you are in "
            + "is how a comparison wastes a reader's minute.",
        coexistence: (): Sentence => [
            { strong: 'Nothing here has to be removed for slugger to be used.' },
            ' It takes no migration and introduces itself on one run. A project that keeps its '
            + 'current generator can even borrow its vocabulary: two of the themes slugger ships '
            + "do exactly that, under the original licences, with attribution on the theme's page.",
        ],

        criteriaMark: 'The criteria',
        criteriaHeading: 'Ten questions, each one explained before it is used',
        termElsewhere: (term: string): string =>
            `The term for it, if you meet it elsewhere: ${term}.`,

        proofMark: 'The proof',
        proofHeading: 'Everything at once',
        proofLead:
            'The same answers as above, in one table. It is last because reading it first means '
            + 'learning ten criteria before knowing whether any of them is yours.',
        matrixQuestion: 'Question',

        sourcesHeading: 'Where this comes from',
        sourcesLead:
            "Every claim above was read in the tool's own repository, documentation or registry "
            + 'entry. Those are the links, so you can disagree with the source rather than with us.',

        /** §11.7 — the date is data; the sentence around it is this page's. */
        lastChecked: (on: string, days: number): string =>
            `Last checked against its sources on ${on}. The build warns once that is more than `
            + `${figure(days)} days old.`,

        exitLead:
            'You have read the reasons not to use it. If none of them is yours, it introduces '
            + 'itself on one run, with nothing removed.',
        exitExtra: 'Or draw one in your browser first',

        rightOfReply: (href: string, note: string): Sentence => [
            { link: { href, label: 'If this gets your tool wrong, tell us', note } },
            ' \u2014 corrections with a source are applied.',
        ],
    },

    home: {
        title: 'slugger — readable names from a vocabulary you own',
        description:
            'A .NET command and library that draw adjective-noun names from JSON themes, and '
            + 'refuse a vocabulary that does not hold up.',
        slotName: 'Drawn by the engine, at build time',
        heading: 'You bring the words. slugger never draws a pair you didn\u2019t allow.',
        promise:
            'A .NET command and library that draw readable names from a vocabulary you write — '
            + 'and that refuse one which does not hold up.',
        ways: (): Sentence => [
            { link: { href: '/playground/', label: 'Draw one yourself' } },
            ' \u00b7 ',
            { link: { href: '/themes/', label: 'Themes already written' } },
        ],
        // The seed is NOT run through `figure`. It is an identifier, not a quantity, and a
        // thousands separator in it would make it unusable for the one thing it exists for:
        // being typed back in to obtain the same draw.
        everythingWasDrawn: (seed: number, pinnedTag: string): Sentence => [
            `Every name on this page was drawn by the engine at build time, seed ${seed}, `
            + 'from themes the library carries at ',
            { code: pinnedTag },
            '. Nothing here was typed by hand.',
        ],
    },

    themes: {
        title: 'Themes — slugger',
        description:
            'Every vocabulary slugger ships with or carries, measured by the engine itself.',
        heading: 'Themes',
        whatAThemeIs: (): Sentence => [
            'A theme is a JSON file: a list of nouns, and the adjectives and participles that '
            + 'may stand in front of them. Each page below shows what the theme draws, and what '
            + 'the engine measures in it — ',
            { strong: 'no figure here was typed' },
            ', every one was counted at build time.',
        ],
        embeddedHeading: 'Ready to use',
        embeddedLead:
            'Carried inside the engine. Ask for one by name and it works, with nothing installed '
            + 'beyond the command itself.',
        /**
          * §6.5 — a theme's page has no French route: its content is the library's, which
          * §6.4 forbids translating. The listing says so rather than leading a reader
          * somewhere else without a word (§5.7). English has nothing to say here, which is
          * what a language reading its own pages looks like.
          */
        detailInEnglish: null as string | null,
        mirroredHeading: 'Registered first',
        mirroredLead:
            'Ordinary files the library carries without embedding. Measure one, register it, and '
            + 'it joins the list above for you.',
        /** §7.5: the snapshot is atomic and pinned, and the page says to what. */
        mirroredAt: (pinnedTag: string, engine: string): Sentence => [
            'Mirrored from the library at ',
            { code: pinnedTag },
            `, measured by engine ${engine}.`,
        ],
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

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
    /**
      * TWO PRODUCTS, TWO NAMES EACH, and nothing tied them: the site calls the second one
      * "the library" in its first sentence and "the engine" everywhere after. This label is
      * the one place a reader sees both the package id and the word, so the tie is made here
      * rather than repeated in prose (§6.7).
      */
    /**
      * The copy button, which no template renders: `scripts/copy.ts` creates it when the
      * clipboard is available. Its words were written into that script, where §6.2's check
      * never looked — it reads `.astro` and `.razor` — so the French page offered an English
      * button. They travel to the script as data attributes, because the policy allows no
      * inline script to carry them (§13.2).
      */
    copyButton: {
        label: 'Copy',
        copied: 'Copied',
        /** Named for a screen reader, which hears "Copy" with no idea what of. */
        describe: (command: string): string => `Copy the command: ${command}`,
    },

    packages: {
        Slugger: { label: 'The command' },
        /**
          * THE WORD "LIBRARY" NOW MEANS ONE THING: this package, the one you install. It
          * used to mean that AND the git repository the mirrored themes come from — which
          * carries a different version and is set AGAINST the engine two lines later. This
          * apposition was added to tie engine and library together and made the collision
          * worse, because it tied the wrong pair. The repository is called the repository
          * everywhere now.
          */
        'Slugger.Core': { label: 'The engine — the library itself' },
    } as Record<string, { readonly label: string }>,

    /** The words §5.7 renders for a state that is not `published`. Never a colour alone (§13.4). */
    publication: {
        published: null,
        prerelease: 'Pre-release — the command needs a prerelease flag.',
        unpublished: 'Not published yet — nothing to install.',
    } as Record<string, string | null>,

    /**
     * The margins table's column headings.
     *
     * `limit`, not `floor`: a floor is a minimum a theme must reach, and three of these rules
     * are one — but the two length rules are caps, so the same column holds a maximum there.
     * The engine's own datum is called `limit`, and the playground was already using that
     * word while this said "Floor" (§6.7).
     */
    score: {
        rule: 'Rule',
        worstCase: 'Worst case',
        limit: 'Limit',
        margin: 'Margin',
        /** Which noun or adjective the worst case was measured on, when a rule has one. */
        subject: 'Subject',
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

        combinations: 'Distinct slugs',
        longestSlug: 'Longest slug it can draw',

        /**
         * Exposure is the library's word — `WordExposure`: an adjective, and how many nouns
         * can draw it. The page used to print the figure with no unit, so a reader could not
         * tell what was being counted (§6.7).
         */
        /**
          * THE TABLE EXPLAINS ITSELF, because nothing else on the site explains it.
          *
          * `subjectIs`: the home page says a reason names "the noun it measured, or the
          * category", and this column's one value is an ADJECTIVE — so that sentence read as
          * a contradiction. A reason and a margin do not name the same kind of thing.
          *
          * `charactersAre`: these two rules appear nowhere else on the site. What is counted
          * (terms, not words), and where 63 comes from (a DNS label), were left to guess.
          */
        subjectIs:
            'Where a rule measures its worst case ON something, the subject names it. Most '
            + 'rules measure the theme as a whole and have none.',
        charactersAre:
            'The two character rules measure the longest a rendered slug can get: one for a '
            + 'slug of two terms, one for a slug of three — which is why they have separate '
            + 'worst cases. The limit is 63, the length of a DNS label, and a whole slug is '
            + 'one.',

        exposureIs:
            "An adjective's exposure is the number of nouns that can draw it. A low figure is "
            + 'not a fault: it is a word that only a few nouns can wear.',
        leastExposed: 'Least exposed adjective',
        mostExposed: 'Most exposed adjective',
        reaches: (word: string, nouns: number): string =>
            `${word} \u2014 reaches ${figure(nouns)} ${nouns === 1 ? 'noun' : 'nouns'}`,

        remarks: 'Worth knowing',
        refusals: 'Why it is refused',

        provenance: 'Where it comes from',
        author: 'Written by',
        version: 'Version',
        createdAt: 'First written',
        publishedAt: 'This version published',
        source: 'The theme file',
        sourceLabel: "in slugger's repository",

        mirroredAt: (pinnedTag: string): string =>
            `Mirrored from slugger's repository at ${pinnedTag}.`,
        embedded: 'Built in — nothing to register.',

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
                    'No. It answers a case a flat list does not: names where a wrong pair '
                    + 'would be noticed. If a wrong pair would go unnoticed in yours, you do '
                    + 'not need this.',
            },
            {
                question: 'What does my current generator not do?',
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
        needHeading: 'What do you need?',
        // FIVE, and counted from the options below rather than written here: the slugger card
        // was added after this sentence and the figure stayed at four (§11.5).
        needLead:
            "Five situations, one per option. Comparing before recognising which one you are in "
            + "is how a comparison wastes a reader's minute.",
        coexistence: (): Sentence => [
            { strong: 'Nothing here has to be removed for slugger to be used.' },
            ' It takes no migration: one run is enough to try it. A project that keeps its '
            + 'current generator can even borrow its vocabulary: two of the themes built into '
            + "slugger do exactly that, under the original licences, with attribution on the "
            + "theme's page.",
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

        /**
          * §11.7 — the date is data; the sentence around it is this page's.
          *
          * It used to carry a second sentence about the build warning past the declared
          * freshness. That is true, and it is addressed to whoever builds this site: a visitor
          * cannot see the warning and can do nothing with it.
          */
        lastChecked: (on: string): string => `Last checked against its sources on ${on}.`,

        exitLead:
            'You have read the reasons not to use it. If none of them is yours, one run is '
            + 'enough to try it, with nothing removed.',
        exitExtra: 'Or draw one in your browser first',

        rightOfReply: (href: string, note: string): Sentence => [
            { link: { href, label: 'If this gets your tool wrong, tell us', note } },
            ' \u2014 corrections with a source are applied.',
        ],
    },

    home: {
        // The title and the description are what a search result shows, and they carried
        // the same defect as the heading: the mechanism before the product.
        title: 'slugger — a readable-name generator for .NET',
        description:
            'Readable names for your short-lived environments, your runs and your test '
            + 'resources. A .NET command and library, with themes ready to use or the '
            + 'vocabulary you write yourself.',
        slotName: 'Drawn by the engine, at build time',
        /**
          * THE OLD HEADING STATED A RULE OF THE ENGINE BEFORE NAMING THE PRODUCT.
          * "slugger never draws a pair you didn't allow": "pair" only acquires a meaning in
          * act one, "allow" in act two, and it was the first sentence of the site. It was
          * written for somebody who had already read the page.
          *
          * The order is now one a visitor can follow: what they get, what for, what they
          * install — and writing a vocabulary LAST, because putting it in front made it look
          * compulsory. No rule of the engine here: §6.7 allows "readable names" as an entry
          * in matter, and act one poses the term "slug" where it shows the thing.
          *
          * The three destinations are not new. They were buried in act one's sentence
          * defining a slug; they come up here, where they help a reader recognise
          * themselves, rather than opening a fourth section — §9.2 wants one transformation,
          * not a succession of slides.
          */
        heading: 'Your test environments deserve better than preview-7c9f21.',
        /**
          * "refuse one" said nothing: ONE name, or one vocabulary? Both readings fit the
          * sentence, the nearer one is wrong, and it is the first line of the site (§6.7).
          */
        promise:
            'slugger draws readable names for the things that need one anyway: a short-lived '
            + 'environment, a run, a test resource. A .NET command and library, with themes '
            + 'ready to use — or the vocabulary you write yourself.',
        ways: (): Sentence => [
            // "Draw one yourself" left the pronoun to guess, and "already written" assumed
            // the reader knew a theme is written.
            { link: { href: '/playground/', label: 'Draw a name in your browser' } },
            ' \u00b7 ',
            { link: { href: '/themes/', label: 'Themes ready to use' } },
        ],
        // The seed is NOT run through `figure`. It is an identifier, not a quantity, and a
        // thousands separator in it would make it unusable for the one thing it exists for:
        // being typed back in to obtain the same draw.
        everythingWasDrawn: (seed: number, pinnedTag: string): Sentence => [
            `Every slug on this page was drawn by the engine at build time, seed ${seed}, `
            + "from themes in slugger's repository at ",
            { code: pinnedTag },
            '. Nothing here was typed by hand.',
        ],
    },

    themes: {
        title: 'Themes — slugger',
        description:
            'Every vocabulary built into slugger or written in its repository, measured by the '
            + 'engine itself.',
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
            'Built into the engine. Ask for one by name and it works, with nothing installed '
            + 'beyond the command itself.',
        /**
          * §6.5 — a theme's page has no French route: its content is the library's, which
          * §6.4 forbids translating. The listing says so rather than leading a reader
          * somewhere else without a word (§5.7). English has nothing to say here, which is
          * what a language reading its own pages looks like.
          */
        detailInEnglish: null as string | null,
        mirroredHeading: 'Registered first',
        /**
          * Registering was the one operation that split this page in two and was never
          * explained — named in four places and defined in none (§6.7). The library's own
          * definition: `--register` validates the file and copies it into the theme
          * directory, so that `--theme` finds it by name.
          */
        mirroredLead:
            'Ordinary JSON files in slugger\u2019s repository, not built into the engine. '
            + 'Registering one copies it into your theme directory after checking it, and from '
            + 'then on it answers to its name like the themes above.',
        /** §7.5: the snapshot is atomic and pinned, and the page says to what. */
        mirroredAt: (pinnedTag: string, engine: string): Sentence => [
            "Mirrored from slugger's repository at ",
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
            // "name" meant *names* here and *noun* three lines below — the ambiguity §6.7
            // removes, surviving in the statement of the problem.
            'An ordinary generator draws its adjectives from a flat list, where anything goes '
            + 'with anything. Most draws come out fine. That is exactly the problem: ',
            { strong: 'the bad pair is rare, and you cannot tell which draw it will be.' },
        ],
        /**
          * Where the site says the word for what it has been showing. Up to here a visitor has
          * read "names", which is an entry in matter and not the term; §6.7 asks that the term
          * follow as soon as the thing is shown, and this is where it is shown.
          */
        whatFollows: (): Sentence => [
            'Below is one theme, drawn twice. Same words, same nouns, same number of draws. On '
            + 'the left the theme says which words may meet which; on the right that is the '
            + 'only thing removed. What one draw produces is a ',
            { strong: 'slug' },
            ': a noun, the words in front of it, and sometimes a token behind \u2014 the thing '
            + 'that becomes a container name, a branch or a subdomain.',
        ],
        sortedLabel: 'The words know what they can describe',
        flatLabel: 'Nothing says which go together',
        // The theme is NAMED here. The columns above are introduced as "one vocabulary, drawn
        // twice" and nothing said which one, so this figure arrived about a word the reader had
        // never been given — the Icelandic place names being a hint, not a statement.
        theFigures: (title: string, sorted: number, flat: number, times: number): Sentence => [
            'A noun that declares what it is can only meet an adjective that fits. The ',
            { code: title },
            ' theme gives ',
            { strong: figure(sorted) },
            ' slugs that way. Flattened, it gives ',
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
            'Words of your own are a freedom, and this is its price: slugger answers for the '
            + 'vocabulary you write, so it has to be able to refuse one.',
        heading: 'A refusal that says everything at once',
        everyReasonAtOnce: (): Sentence => [
            'Here is a theme written in ten minutes and kept exactly as it was first typed. '
            + 'One run reports ',
            { strong: 'every' },
            ' reason it cannot be used — not the first, and not one per attempt.',
        ],
        refused: (theme: string, reasons: number): string =>
            `Theme \u201c${theme}\u201d was refused for ${figure(reasons)} reasons.`,
        // "the key" named something no refusal names. The twelve below name a noun and a
        // category, and nothing else; a key was a third thing the reader had to invent.
        everyReasonNamesItsSubject:
            'Every reason names its subject — the noun it measured, or the category — because '
            + 'a figure on its own does not say what to fix.',

        /**
         * §6.4 and §10.4: the reasons and the table below are the engine's own output, word
         * for word, and the site does not translate them. The Themes page said this for theme
         * pages; this page quotes the engine and said nothing, so a French reader met a French
         * frame around English rows with no way to tell what was cited (§6.7).
         */
        /**
          * NOTHING TO SAY IN ENGLISH, and saying it anyway was the defect.
          *
          * This note tells a reader which words are the engine's and therefore not
          * translated. On the English page nothing IS translated, so the sentence described
          * a problem the reader could not see and left them guessing what would have been
          * translated. A language with nothing to say here says nothing — the same shape as
          * `themes.detailInEnglish`.
          */
        quotedFromTheEngine: null as string | null,

        /** `both` is a value of the engine's `--segment` option, and it is quoted below. */
        whatBothIs: (): Sentence => [
            'One word in those reasons is the engine\u2019s: ',
            { code: 'both' },
            ' is the default way to fill the words before the noun — an adjective, then a '
            + 'participle — which is why a theme drawing it owes participles for every noun.',
        ],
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
            'What none of this judges is taste. No rule will notice that a word is being used '
            + 'as an adjective when it is really a noun, or that a participle lends a stone an '
            + 'intention a stone cannot have. That is read, not computed — which is why a theme '
            + 'can exclude a word for one noun and keep it for every other.',
        exitLead:
            'You have seen what writing a theme costs and what answers for it. The command is '
            + 'what measures and registers one.',
        exitExtra: 'Themes ready to use, measured by the engine',
    },

    actTwo: {
        mark: 'Act two',
        heading: 'The words are yours',
        whatAThemeIs:
            'A theme is a JSON file. No code, no recompiling, no plugin: a list of nouns, the '
            + 'adjectives and participles that may stand in front of them, and the categories '
            + 'that say which meets which.',
        /**
          * The theme directory is NAMED. This was the central gesture of the tool and the page
          * used "the theme directory" as a known place, saying nowhere where it is or whether
          * it is per project or per machine (§6.7). The library's answer:
          * `~/.slugger/themes`, `%USERPROFILE%\\.slugger\\themes` on Windows, `--theme-dir`
          * elsewhere.
          */
        knownByItsFileName: (theme: string): Sentence => [
            { strong: 'It is known by its file name.' },
            ' Drop ',
            { code: `${theme}.json` },
            ' in your theme directory — ',
            { code: '~/.slugger/themes' },
            ', one per machine, or anywhere you point ',
            { code: '--theme-dir' },
            ' — and ask for ',
            { code: theme },
            '. A file named after a theme built into the engine shadows it — allowed, and '
            + 'announced.',
        ],
        // Weighted BY WHAT: the page said the draw was weighted and left the reader to guess
        // the basis. Each slug comes from one theme, picked in proportion to how many nouns
        // that theme holds.
        severalAtOnce:
            'Ask for several at once and each slug comes from one of them, picked in proportion '
            + 'to how many nouns it holds — so a large theme is drawn from more often than a '
            + 'small one. Words from two themes are never combined: two files may use the '
            + 'same '
            + 'category name without the slightest relation, because a draw never leaves one '
            + 'file.',
        styleTravels: (): Sentence => [
            { strong: "A theme's style travels with its words." },
            ' Its separator, its casing, whether a token appears behind the noun: asking for a '
            + 'theme asks for its format as much as its vocabulary. Every slug on this site is '
            + 'drawn in the style its own theme declares.',
        ],
        // It said "you have seen the engine and the command that drives it" — and the command
        // had not appeared anywhere above this line. Its install box is what follows.
        exitLead:
            'You have seen what the engine draws from. The command that drives it installs '
            + 'separately.',
        exitExtra: 'Every theme built in or written for slugger',
    },
};

/** The shape every other language implements (§6.2). */
export type Copy = typeof en;

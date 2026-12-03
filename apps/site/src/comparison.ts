/**
 * The comparison — specification §11.
 *
 * FACTS, NOT WORDS. Which options exist, which axes, in what order, what each cell's verdict
 * is, and where every claim was read. Three renderings read this one file: criterion by
 * criterion, a duel, and the matrix. A fact that lived in a template could not be rendered
 * three ways, and could not be checked.
 *
 * The sentences moved to `copy/` when the site took a second language (§6.2), and §11.4's
 * enforcement moved with them: `ComparisonCopy` requires a label, a question, an explanation
 * and a note per option for every axis declared here, in EVERY language rather than in
 * English alone. An axis added below and not taught does not compile.
 *
 * A source's label stays here, with its address: it is the title its own author gave the
 * document, and §6.4 forbids the site translating what a source wrote.
 *
 * §11.7 governs what may be written in `copy/`: a factual tone, no comparative superlative,
 * one idea per sentence, and EVERY claim about a third-party tool verifiable in its own
 * repository or registry — which is why each option carries its sources and the page shows
 * them rather than keeping them in a code comment.
 */

/** The date every claim was last checked against its source (§11.7). */
export const verifiedOn = '2026-11-16';

/** Past this many days, the build warns. It does not fail: a stale page is not a broken one. */
export const freshnessDays = 180;

/** Where the authors of anything named here are invited to correct us (§11.7). */
export const rightOfReply = 'https://github.com/Reefact/slugger.online/issues/1';

export type OptionId = 'hand-written' | 'opaque-id' | 'docker' | 'haikunator' | 'slugger';

/** Declaring these as a union is what makes a language owe a lesson for each one. */
export type AxisId =
    | 'fit'
    | 'ownership'
    | 'adding-words'
    | 'bad-vocabulary'
    | 'by-how-much'
    | 'several-vocabularies'
    | 'uniqueness'
    | 'replay'
    | 'read-by-people'
    | 'getting-it';

/**
 * What a cell says. Four values and no more, because a scale invites a score and this page
 * does not keep one.
 */
export type Verdict = 'designed-for-it' | 'possible' | 'not-offered' | 'beside-the-point';

export interface Source {
    /** The document's own title, in the language its author wrote it in (§6.4). */
    readonly label: string;
    readonly href: string;
}

export interface Option {
    readonly id: OptionId;
    readonly sources: readonly Source[];
}

export interface Axis {
    readonly id: AxisId;
    /** One verdict per option. The sentence explaining it lives in `copy/` (§6.2). */
    readonly cells: Readonly<Record<OptionId, Verdict>>;
}

/**
 * §11.2 — the competitors not to forget. Most teams are not choosing between libraries: they
 * have an array in a helper class, or they reached for an opaque identifier and were right
 * to. A comparison that ignores those two is talking past its reader.
 */
export const options: readonly Option[] = [
    {
        id: 'hand-written',
        sources: [],
    },
    {
        id: 'opaque-id',
        sources: [],
    },
    {
        id: 'docker',
        sources: [
            {
                label: 'moby/moby — internal/namesgenerator/legacy/names-generator.go',
                href: 'https://github.com/moby/moby/blob/master/internal/namesgenerator/legacy/names-generator.go',
            },
        ],
    },
    {
        id: 'haikunator',
        sources: [
            {
                label: 'Atrox/haikunator.net',
                href: 'https://github.com/Atrox/haikunator.net',
            },
            {
                label: 'Haikunator on nuget.org',
                href: 'https://www.nuget.org/packages/Haikunator',
            },
            {
                // §6.4 — a source's label is the title ITS AUTHOR gave it, and nothing
                // else. "— the Ruby original" was the site's own gloss grafted onto the
                // repository's name, so it sat untranslated in the middle of a French page
                // with no rule covering it. The page groups these under Haikunator already.
                label: 'usmanbashir/haikunator',
                href: 'https://github.com/usmanbashir/haikunator',
            },
        ],
    },
    {
        id: 'slugger',
        sources: [
            {
                label: 'Reefact/slugger',
                href: 'https://github.com/Reefact/slugger',
            },
        ],
    },
];

/**
 * §11.5 — ten axes. Each one teaches before it compares, and the order is the order a reader
 * meets the questions in, not the order that flatters anybody.
 */
export const axes: readonly Axis[] = [
    {
        id: 'fit',
        cells: {
            'hand-written': 'not-offered',
            'opaque-id': 'beside-the-point',
            docker: 'not-offered',
            haikunator: 'not-offered',
            slugger: 'designed-for-it',
        },
    },
    {
        id: 'ownership',
        cells: {
            'hand-written': 'designed-for-it',
            'opaque-id': 'beside-the-point',
            docker: 'not-offered',
            haikunator: 'possible',
            slugger: 'designed-for-it',
        },
    },
    {
        id: 'adding-words',
        cells: {
            'hand-written': 'not-offered',
            'opaque-id': 'beside-the-point',
            docker: 'not-offered',
            haikunator: 'possible',
            slugger: 'designed-for-it',
        },
    },
    {
        id: 'bad-vocabulary',
        cells: {
            'hand-written': 'not-offered',
            'opaque-id': 'beside-the-point',
            docker: 'not-offered',
            haikunator: 'not-offered',
            slugger: 'designed-for-it',
        },
    },
    {
        id: 'by-how-much',
        cells: {
            'hand-written': 'beside-the-point',
            'opaque-id': 'beside-the-point',
            docker: 'beside-the-point',
            haikunator: 'beside-the-point',
            slugger: 'designed-for-it',
        },
    },
    {
        id: 'several-vocabularies',
        cells: {
            'hand-written': 'possible',
            'opaque-id': 'beside-the-point',
            docker: 'not-offered',
            haikunator: 'possible',
            slugger: 'designed-for-it',
        },
    },
    {
        id: 'uniqueness',
        cells: {
            'hand-written': 'not-offered',
            'opaque-id': 'designed-for-it',
            docker: 'not-offered',
            haikunator: 'not-offered',
            slugger: 'not-offered',
        },
    },
    {
        id: 'replay',
        cells: {
            'hand-written': 'possible',
            'opaque-id': 'not-offered',
            docker: 'not-offered',
            haikunator: 'designed-for-it',
            slugger: 'designed-for-it',
        },
    },
    {
        id: 'read-by-people',
        cells: {
            'hand-written': 'designed-for-it',
            'opaque-id': 'not-offered',
            docker: 'designed-for-it',
            haikunator: 'designed-for-it',
            slugger: 'designed-for-it',
        },
    },
    {
        id: 'getting-it',
        cells: {
            'hand-written': 'designed-for-it',
            'opaque-id': 'designed-for-it',
            docker: 'not-offered',
            haikunator: 'designed-for-it',
            slugger: 'designed-for-it',
        },
    },
];

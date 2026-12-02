/**
 * What a language owes the comparison — specification §11.4, §6.2.
 *
 * §11.4 says no criterion is shown without being taught, and said so through the types of
 * `comparison.ts`: an axis that carried no label, no question and no explanation would not
 * compile. The words moved here when the site took a second language, and the rule moved
 * with them — otherwise English would still be the only language the compiler held to it.
 */

import type { AxisId, OptionId, Verdict } from '../comparison';

export interface OptionCopy {
    /** The site's label for this option. A product's own name and casing are kept (§11.7). */
    readonly name: string;
    /** The situation a reader recognises themselves in — concrete before abstract. */
    readonly situation: string;
    /** What it is, in one sentence. */
    readonly what: string;
}

export interface AxisCopy {
    /** Plain language, readable with no prior expertise (§11.4). */
    readonly label: string;
    /** The concrete question it settles, put as a reader would put it (§11.4). */
    readonly question: string;
    /** Short, one idea per sentence (§11.4). */
    readonly explanation: string;
    /** The technical term, when one exists — after the idea, never in its place (§11.4). */
    readonly term?: string;
    /** Only when it teaches more than another sentence would (§11.4). */
    readonly example?: string;
    /** One sentence per option, factual. Never "see above": the duel hides columns (§11.7). */
    readonly notes: Readonly<Record<OptionId, string>>;
}

export interface ComparisonCopy {
    readonly verdicts: Readonly<Record<Verdict, string>>;
    readonly options: Readonly<Record<OptionId, OptionCopy>>;
    /** Every axis the comparison declares, taught in this language. A gap does not compile. */
    readonly axes: Readonly<Record<AxisId, AxisCopy>>;
}

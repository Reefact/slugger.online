/**
 * The shape a sentence takes when it has to carry markup — specification §6.2.
 *
 * A string table whose entries are plain strings cannot hold a sentence with a link or a
 * code span in the middle of it, and the usual way out is to cut the sentence into pieces
 * and let the component put them back together. That way out does not survive a second
 * language: French and English do not put their words in the same order, so a translator
 * handed three fragments cannot reorder them without reordering the markup too.
 *
 * So a sentence is a LIST OF SEGMENTS, each carrying its own element, and a translation is
 * that list written again in the order its own language wants. The markup stays here; only
 * the words and their order live in the table.
 */

/** A link inside a sentence. `note` is read aloud and hidden, for a link that leaves the site. */
export interface SegmentLink {
    readonly href: string;
    readonly label: string;
    readonly note?: string;
}

/** One run of a sentence: plain text, or text wearing one element. */
export type Segment =
    | string
    | { readonly code: string }
    | { readonly strong: string }
    | { readonly em: string }
    | { readonly link: SegmentLink };

/** A sentence that carries markup, in the order its language reads. */
export type Sentence = readonly Segment[];

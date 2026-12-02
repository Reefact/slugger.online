/**
 * No displayed sentence written into a component — specification §6.2, §16.
 *
 * The site promised a string table from the start, and did not have one: the sentences lived
 * in the pages and the components, and the check registered to prevent it was never written.
 * This is that check. It exists because the table is only worth building if it cannot quietly
 * come undone — a sentence added to a component is a sentence one language has and the other
 * never will, and nothing would compare them (§2, §10.4).
 *
 * It reads what is LEFT of a template once the parts that are not displayed prose are taken
 * out: the frontmatter, the comments, the scripts and styles, every expression, and every
 * tag. What remains is text a reader sees, and a run of several words of it is a sentence
 * somebody typed where the table should have been.
 */

import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

/** Below this, what is left is a word or two of punctuation rather than a sentence. */
const WORDS = 3;

// The playground is a half of this site, not a neighbour of it (§8.6): a sentence typed
// into its component is as untranslated as one typed into a page.
const roots = [
    'apps/site/src/pages',
    'apps/site/src/components',
    'apps/site/src/layouts',
    'apps/playground',
];

/** The table's own renderer: its job is to put markup around words it is given. */
const exempt = new Set(['apps/site/src/copy/Sentence.astro', 'apps/playground/_Imports.razor']);

async function templates(directory) {
    const found = [];

    for (const entry of await readdir(directory, { withFileTypes: true })) {
        const path = join(directory, entry.name);

        if (entry.isDirectory()) {
            // Build output, not source.
            if (entry.name === 'bin' || entry.name === 'obj' || entry.name === 'node_modules') { continue; }

            found.push(...(await templates(path)));
        } else if (entry.name.endsWith('.astro') || entry.name.endsWith('.razor')) {
            found.push(path);
        }
    }

    return found;
}

/** Removes every run of braces, nesting included, so an expression cannot look like prose. */
function withoutExpressions(source) {
    let kept = '';
    let depth = 0;

    for (const character of source) {
        if (character === '{') {
            depth += 1;
        } else if (character === '}') {
            depth = Math.max(0, depth - 1);
        } else if (depth === 0) {
            kept += character;
        }
    }

    return kept;
}

/**
 * Razor says in `@`-led syntax what Astro says in braces: directives, control flow and
 * expressions. None of it is prose, and a check that cannot tell them apart reports a
 * component's own plumbing as untranslated text — which is a check nobody keeps.
 */
function withoutRazor(source) {
    let text = source;

    // Directives, which are whole lines.
    text = text.replace(
        /^[ \t]*@(inject|using|page|inherits|implements|attribute|namespace|layout|typeparam)\b.*$/gm,
        ' ',
    );

    // `@(…)`, `@if (…)`, `@foreach (…)` and the rest, parentheses included, one nesting deep.
    text = text.replace(/@[A-Za-z_]*\s*\([^()]*(?:\([^()]*\)[^()]*)*\)/g, ' ');

    // What is left of an expression: `@_copy.Something`, `@theme.Name`.
    text = text.replace(/@[A-Za-z_][\w.]*/g, ' ');

    // The keywords that carry no parentheses.
    text = text.replace(/\b(else|try|catch|finally)\b/g, ' ');

    return text;
}

function prose(source, razor) {
    let text = source;

    // The frontmatter is code, and so is anything inside a script or a style.
    text = text.replace(/^---[\s\S]*?^---/m, ' ');
    text = text.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ');

    // Comments, in both the shapes a template writes them.
    text = text.replace(/<!--[\s\S]*?-->/g, ' ');
    text = text.replace(/@\*[\s\S]*?\*@/g, ' ');

    if (razor) { text = withoutRazor(text); }

    text = withoutExpressions(text);
    text = text.replace(/<[^>]*>/g, ' ');

    return text;
}

let offences = 0;

for (const root of roots) {
    for (const path of await templates(root)) {
        if (exempt.has(path)) { continue; }

        const text = prose(await readFile(path, 'utf8'), path.endsWith('.razor'));

        for (const run of text.split(/[\n.;:!?]/)) {
            const words = run.match(/[\p{L}][\p{L}'’-]+/gu) ?? [];

            if (words.length >= WORDS) {
                console.error(`  ${path}: ${words.slice(0, 8).join(' ')}…`);
                offences += 1;
            }
        }
    }
}

if (offences > 0) {
    console.error(
        `check-copy: ${offences} sentence(s) written into a component. They belong in `
        + 'apps/site/src/copy (§6.2) — a sentence here is one the other language never gets.',
    );
    process.exit(1);
}

console.log('check-copy: every displayed sentence lives in the table.');

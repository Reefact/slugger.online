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

/**
 * Words a template may hold whatever the language — and the only ones.
 *
 * The passes below ask, under the three-word floor, whether a TEXT NODE or a user-facing
 * ATTRIBUTE holds a hard-coded word. A floor of three let `<button>Copy</button>` through, and
 * stripping tags threw `aria-label="Copy this command"` away before anything read it. Both
 * leave English on a French page past a check §6.2 and §16 present as a build failure.
 *
 * Lowering the floor needs this list, because some words are not translated: a product's name
 * is its name in every language, and a separator is not prose. Each entry is a literal, not a
 * pattern, so adding one is a decision rather than a widening.
 */
const SHARED = new Set([
    // The brand, and the two packages as they are published.
    'slugger', 'Slugger', 'Slugger.Core',
    // The runtime's own command, typed as it is typed.
    'dotnet',
]);

/** Attributes a reader sees, or hears. */
const SPOKEN = ['aria-label', 'aria-description', 'aria-placeholder', 'title', 'placeholder', 'alt'];

/** The words of a run, the shared ones removed. */
const ownWords = (run) => (run.match(/[\p{L}][\p{L}'’.-]*/gu) ?? []).filter((word) => !SHARED.has(word));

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

/**
 * What is left once the frontmatter, the comments, the scripts, the styles and every
 * expression are gone — but with the TAGS STILL IN, so a text node and an attribute can be
 * told apart. The pass above cannot do this: it removes the tags to read prose.
 */
function markup(source, razor) {
    let text = source;

    text = text.replace(/^---[\s\S]*?^---/m, ' ');
    text = text.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ');
    text = text.replace(/<!--[\s\S]*?-->/g, ' ');
    text = text.replace(/@\*[\s\S]*?\*@/g, ' ');

    if (razor) { text = withoutRazor(text); }

    // A CODE SPAN IS NOT PROSE. `<code>--theme</code>` holds the engine's own flag, and §6.4
    // forbids the site translating what the library wrote — which is why the tables carry a
    // `{ code: … }` segment in the first place. Taking these out is what lets the floor drop
    // to one word without the check arguing with another rule.
    text = text.replace(/<(code|kbd|samp|pre)\b[^>]*>[\s\S]*?<\/\1>/gi, '><');

    return withoutExpressions(text);
}

let offences = 0;

for (const root of roots) {
    for (const path of await templates(root)) {
        if (exempt.has(path)) { continue; }

        const source = await readFile(path, 'utf8');
        const razor = path.endsWith('.razor');
        const text = prose(source, razor);

        for (const run of text.split(/[\n.;:!?]/)) {
            const words = run.match(/[\p{L}][\p{L}'’-]+/gu) ?? [];

            if (words.length >= WORDS) {
                console.error(`  ${path}: ${words.slice(0, 8).join(' ')}…`);
                offences += 1;
            }
        }

        const tagged = markup(source, razor);

        // A LABEL, under the floor. `<button>Copy</button>` is one word and a whole UI string,
        // so it passed. A text node is taken whole rather than split, because a label is not
        // a sentence and has no punctuation to split on.
        for (const [, node] of tagged.matchAll(/>([^<>]+)</g)) {
            const words = ownWords(node);

            // Under the floor only: at or above it the pass above has already reported it,
            // and reporting it twice would make one defect look like two.
            if (words.length > 0 && words.length < WORDS) {
                console.error(`  ${path}: a reader is shown "${node.trim()}"`);
                offences += 1;
            }
        }

        // AN ATTRIBUTE a reader sees or hears. Stripping the tags threw these away before
        // anything read them, so the one string written for a screen reader — the reader least
        // able to work around it — was the least checked.
        for (const attribute of SPOKEN) {
            const pattern = new RegExp(`\\b${attribute}\\s*=\\s*(['"])([^'"<>]+)\\1`, 'g');

            for (const [, , value] of tagged.matchAll(pattern)) {
                if (ownWords(value).length > 0) {
                    console.error(`  ${path}: ${attribute}="${value.trim()}" is written here`);
                    offences += 1;
                }
            }
        }
    }
}

/**
 * THE CLIENT SCRIPTS, which the pass above cannot read.
 *
 * A template is prose with code in it, and the method above is to take the code out. A script
 * is the reverse, so the same method would report every identifier. This asks the narrower
 * question that is the whole defect: does a string literal in a script reach a reader?
 *
 * It exists because one did. `copy.ts` creates the install page's copy button and wrote
 * "Copy", "Copied" and "Copy the command: …" into itself, so the French page rendered a
 * French install box with an English button in it — past a check that only read `.astro` and
 * `.razor`, and past two cold readings, which read the SERVED html and never saw a button
 * the clipboard had to exist for.
 */
const DISPLAYED = [
    // `node.textContent = 'a word'`, and innerText / innerHTML with it.
    /\.(?:textContent|innerText|innerHTML)\s*=\s*(['"`])([^'"`]{2,})\1/g,
    // `setAttribute('aria-label', 'a sentence')` — heard rather than seen, and no less read.
    /setAttribute\s*\(\s*['"`](?:aria-label|aria-description|title|placeholder|alt)['"`]\s*,\s*(['"`])([^'"`]{2,})\1/g,
];

const scripts = 'apps/site/src/scripts';

for (const entry of await readdir(scripts, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.ts')) { continue; }

    const path = join(scripts, entry.name);
    const source = await readFile(path, 'utf8');

    for (const pattern of DISPLAYED) {
        for (const [, , literal] of source.matchAll(pattern)) {
            // A template literal of nothing but an expression carries no words of its own.
            if (!/[\p{L}]/u.test(literal)) { continue; }

            console.error(`  ${path}: a reader is shown "${literal}" from the script itself`);
            offences += 1;
        }
    }
}

if (offences > 0) {
    console.error(
        `check-copy: ${offences} sentence(s) written outside the table. They belong in `
        + 'apps/site/src/copy (§6.2) — a sentence here is one the other language never gets.',
    );
    process.exit(1);
}

console.log('check-copy: every displayed sentence lives in the table, scripts included.');

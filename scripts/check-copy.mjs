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

/**
 * A quoted literal, matched against ITS OWN delimiter.
 *
 * The first version of these passes wrote `(['"])([^'"<>]+)\1`, a class excluding both quote
 * characters whatever the opening one was. So `aria-label="Copy this command"` was found and
 * `aria-label="Don't copy this command"` was skipped in silence — the apostrophe closed the
 * class, not the string. A check that misses a case without saying so is worse than no check,
 * because the build then reports a guarantee it is not keeping.
 *
 * Written once, as a fragment, so the three passes cannot drift apart on it. Each form gets
 * its own group; `literalOf` returns whichever matched.
 */
const QUOTED = `"([^"]*)"|'([^']*)'|\`([^\`]*)\``;

/** The one group a `QUOTED` match filled, whichever delimiter it used. */
const literalOf = (groups) => groups.find((group) => group !== undefined);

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

/** Everything a template holds that a reader should not have read here. */
function offencesInTemplate(source, razor) {
    const found = [];
    const text = prose(source, razor);

    for (const run of text.split(/[\n.;:!?]/)) {
        const words = run.match(/[\p{L}][\p{L}'’-]+/gu) ?? [];

        if (words.length >= WORDS) { found.push(`${words.slice(0, 8).join(' ')}…`); }
    }

    const tagged = markup(source, razor);

    // A LABEL, under the floor. `<button>Copy</button>` is one word and a whole UI string,
    // so it passed. A text node is taken whole rather than split, because a label is not a
    // sentence and has no punctuation to split on.
    for (const [, node] of tagged.matchAll(/>([^<>]+)</g)) {
        // Two letters at least. A lone letter between tags is a glyph, not a label — and
        // after an expression is taken out, what is left beside it often is one. The
        // fixtures below hold both halves of that.
        const words = ownWords(node).filter((word) => word.length > 1);

        // Under the floor only: at or above it the pass above has already reported it, and
        // reporting it twice would make one defect look like two.
        if (words.length > 0 && words.length < WORDS) {
            found.push(`a reader is shown "${node.trim()}"`);
        }
    }

    // AN ATTRIBUTE a reader sees or hears. Stripping the tags threw these away before
    // anything read them, so the one string written for a screen reader — the reader least
    // able to work around it — was the least checked.
    for (const attribute of SPOKEN) {
        const pattern = new RegExp(`\\b${attribute}\\s*=\\s*(?:${QUOTED})`, 'g');

        for (const [, ...groups] of tagged.matchAll(pattern)) {
            const value = literalOf(groups) ?? '';

            if (ownWords(value).length > 0) {
                found.push(`${attribute}="${value.trim()}" is written here`);
            }
        }
    }

    return found;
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
    new RegExp(`\\.(?:textContent|innerText|innerHTML)\\s*=\\s*(?:${QUOTED})`, 'g'),
    // `setAttribute('aria-label', 'a sentence')` — heard rather than seen, and no less read.
    new RegExp(
        'setAttribute\\s*\\(\\s*[\'"`](?:aria-label|aria-description|aria-placeholder|title|placeholder|alt)'
        + `[\'"\`]\\s*,\\s*(?:${QUOTED})`,
        'g',
    ),
];

/** Everything a client script shows a reader itself. */
function offencesInScript(source) {
    const found = [];

    for (const pattern of DISPLAYED) {
        for (const [, ...groups] of source.matchAll(pattern)) {
            const literal = literalOf(groups) ?? '';

            // A template literal of nothing but an expression carries no words of its own.
            if (!/[\p{L}]/u.test(literal)) { continue; }

            found.push(`a reader is shown "${literal}" from the script itself`);
        }
    }

    return found;
}

/**
 * THE CHECK PROVES ITSELF FIRST — §16.
 *
 * Every shape below was a real hole in this file, or a real exemption it has to keep, and
 * each one was found by someone reading the check rather than by the check. The last pair is
 * the reason this exists at all: the attribute pass matched a class excluding both quote
 * characters whatever the opening one was, so a value holding an apostrophe was skipped IN
 * SILENCE. Nothing failed; the build simply reported a guarantee it was not keeping.
 *
 * So the check runs against these before it runs against the site, and a check that cannot
 * catch its own fixtures does not get to pass judgement on anything.
 */
const FIXTURES = [
    // Caught: a label under the three-word floor.
    { caught: true, template: '<p><button>Copy</button></p>' },
    // Caught: a spoken attribute, in each of the two delimiters markup allows.
    { caught: true, template: '<span aria-label="Copy this command">x</span>' },
    { caught: true, template: "<span aria-label='Copy this command'>x</span>" },
    // Caught: and the same, holding the apostrophe that used to close the class early.
    { caught: true, template: '<span aria-label="Don\'t copy this command">x</span>' },
    { caught: true, template: '<span title="L’adresse d’un thème">x</span>' },
    // Caught: a whole sentence, which the oldest pass has always covered.
    { caught: true, template: '<p>This sentence was typed into a component.</p>' },
    // Passed: a code span holds the library's own words, which §6.4 forbids translating.
    { caught: false, template: '<p><code>--theme</code></p>' },
    // Passed: the brand and the packages are the same in every language.
    { caught: false, template: '<p>slugger</p><p>Slugger.Core</p>' },
    // Passed: an expression renders the table, which is the whole point.
    { caught: false, template: '<p>{copy.home.promise}</p>' },
    { caught: false, template: '<span aria-label={copy.copyButton.describe(command)}>{copy.exit.label}</span>' },
    // Passed: a lone letter left beside an expression is a glyph, not a label.
    { caught: false, template: '<p>{copy.figure(value)} x {copy.figure(other)}</p>' },

    // Caught: a script writing its own words into the page.
    { caught: true, script: "node.textContent = 'Copy';" },
    { caught: true, script: 'node.textContent = "Don\'t copy";' },
    { caught: true, script: "node.setAttribute('aria-label', 'Copy the command');" },
    { caught: true, script: 'node.setAttribute("aria-label", "Don\'t copy the command");' },
    // Passed: words handed to it by the page, which is how they stay translatable.
    { caught: false, script: 'node.textContent = label;' },
    { caught: false, script: 'node.setAttribute("aria-label", describe);' },
];

let wrong = 0;

for (const fixture of FIXTURES) {
    const found = fixture.template === undefined
        ? offencesInScript(fixture.script)
        : offencesInTemplate(fixture.template, false);

    if ((found.length > 0) !== fixture.caught) {
        const subject = fixture.template ?? fixture.script;

        console.error(
            `  check-copy cannot check itself: ${fixture.caught ? 'missed' : 'wrongly reported'}`
            + ` ${JSON.stringify(subject)}`,
        );
        wrong += 1;
    }
}

if (wrong > 0) {
    console.error(`\ncheck-copy: ${wrong} of its own fixtures came out wrong. Fix the check.\n`);
    process.exit(1);
}

let offences = 0;

for (const root of roots) {
    for (const path of await templates(root)) {
        if (exempt.has(path)) { continue; }

        const source = await readFile(path, 'utf8');

        for (const offence of offencesInTemplate(source, path.endsWith('.razor'))) {
            console.error(`  ${path}: ${offence}`);
            offences += 1;
        }
    }
}

const scripts = 'apps/site/src/scripts';

for (const entry of await readdir(scripts, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.ts')) { continue; }

    const path = join(scripts, entry.name);

    for (const offence of offencesInScript(await readFile(path, 'utf8'))) {
        console.error(`  ${path}: ${offence}`);
        offences += 1;
    }
}

if (offences > 0) {
    console.error(
        `check-copy: ${offences} sentence(s) written outside the table. They belong in `
        + 'apps/site/src/copy (§6.2) — a sentence here is one the other language never gets.',
    );
    process.exit(1);
}

console.log(
    `check-copy: ${FIXTURES.length} fixtures held, and every displayed sentence lives in the `
    + 'table, scripts included.',
);

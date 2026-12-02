#!/usr/bin/env node
// The comparison's own rules, read off its data file — §11.7.
//
// It WARNS about staleness rather than failing: a page whose claims were last checked seven
// months ago is not a broken page, and refusing to publish one would mean refusing to
// publish anything on a quiet week. It FAILS on the two things that are defects rather than
// age.
import { readdir, readFile } from 'node:fs/promises';

const source = await readFile(new URL('../apps/site/src/comparison.ts', import.meta.url), 'utf8');

/**
 * The notes moved to `copy/` when the site took a second language (§6.2), and this follows
 * them — into EVERY language rather than English alone. A French note that points at a row
 * is as broken as an English one, and only a check that reads both would say so.
 */
const copy = new URL('../apps/site/src/copy/', import.meta.url);
const languages = (await readdir(copy)).filter((name) => name.endsWith('.comparison.ts'));

/** The string literals of one `notes: { … }` block, concatenation folded back together. */
function notesOf(text) {
    const found = [];

    for (const [, block] of text.matchAll(/\n {12}notes: \{\n([\s\S]*?)\n {12}\},/g)) {
        for (const [, entry] of block.matchAll(/\n? *(?:'[^']*'|"[^"]*"|[\w-]+):\s*([\s\S]*?),(?=\n {16}(?:'[^']*'|"[^"]*"|[\w-]+):|$)/g)) {
            const pieces = [...entry.matchAll(/'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"/g)]
                .map(([, single, double]) => single ?? double);

            if (pieces.length > 0) { found.push(pieces.join('')); }
        }
    }

    return found;
}

const read = (name) => {
    const found = source.match(new RegExp(`export const ${name} = '([^']+)'`))
        ?? source.match(new RegExp(`export const ${name} = (\\d+)`));

    if (found === null) {
        console.error(`check-comparison: comparison.ts declares no ${name}.`);
        process.exit(1);
    }

    return found[1];
};

const verifiedOn = read('verifiedOn');
const freshnessDays = Number(read('freshnessDays'));

const days = Math.floor((Date.now() - Date.parse(verifiedOn)) / 86_400_000);

if (Number.isNaN(days)) {
    console.error(`check-comparison: "${verifiedOn}" is not a date.`);
    process.exit(1);
}

let failed = false;

// §11.7 — NO REFERENCE ANOTHER RENDERING CAN BREAK. The same sentences are rendered three
// ways; the duel hides columns and the matrix drops the notes entirely, so "above", "below"
// and "the previous row" point at nothing in two of the three.
const notes = [];

for (const language of languages) {
    const read = notesOf(await readFile(new URL(language, copy), 'utf8'));

    if (read.length === 0) {
        console.error(`check-comparison: no cell note found in ${language}. The parse is wrong, not the data.`);
        process.exit(1);
    }

    notes.push(...read);
}

if (languages.length === 0) {
    console.error('check-comparison: no language declares the comparison.');
    process.exit(1);
}

// In both languages. A check that reads every language's file still only sees what its
// patterns describe, and English patterns over French prose is a check that only looks like
// one.
const POSITIONAL =
    /\b(above|below|the row before|previous row|next row)\b|\b(ci-dessus|ci-dessous|plus haut|plus bas|la ligne précédente|la ligne suivante|la colonne précédente)\b/i;

const positional = notes.filter((note) => POSITIONAL.test(note));

if (positional.length > 0) {
    console.error('check-comparison: a note refers to a position another rendering does not keep:');
    for (const note of positional) {
        console.error(`  ${note}`);
    }
    failed = true;
}

// §11.7 — no comparative superlative. A page that cannot be read as fair is not believed
// when it says good things about itself, and these words are how that slips in.
const BOASTFUL =
    /\b(best|worst|superior|inferior|obviously|simply better|the only real)\b|\b(le meilleur|la meilleure|le pire|la pire|supérieur|inférieur|évidemment|le seul vrai|la seule vraie)\b/i;

const boastful = notes.filter((note) => BOASTFUL.test(note));

if (boastful.length > 0) {
    console.error('check-comparison: a note carries a comparative superlative:');
    for (const note of boastful) {
        console.error(`  ${note}`);
    }
    failed = true;
}

if (failed) {
    process.exit(1);
}

console.log(
    `check-comparison: ${notes.length} notes across ${languages.length} language(s), `
    + `last checked ${days} days ago.`,
);

if (days > freshnessDays) {
    console.warn(
        `\n  WARNING: the comparison was last checked on ${verifiedOn}, ${days} days ago, ` +
        `past the ${freshnessDays} days it declares.\n` +
        '  Re-read each source, correct what moved, and raise verifiedOn.\n',
    );
}

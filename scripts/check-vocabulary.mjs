#!/usr/bin/env node
// The site's own words, against the library's — §6.7.
//
// §10.4 already holds the sentences the site QUOTES. This holds the words the site writes
// itself, and it exists because nothing did: the library fixed one word per notion in
// docs/ubiquitous-language.md, the site coined a second one for several of them, and two
// independent cold readings — one per language — found the same confusions before any check
// did.
//
// WHAT IT CAN AND CANNOT DO. It reads a short list of retired coinages and fails on them.
// That is mechanical and has no false positives. What it cannot see is a kept word used in
// two senses — "nom" for a noun and for a result — because that needs a reader, and §6.7
// says so rather than pretending otherwise.
//
// Every entry below names the library's word and why the site's was worse. An entry is
// removed only with the decision that retires it.
import { readdir, readFile } from 'node:fs/promises';

/** @type {{ retired: RegExp, instead: string, why: string }[]} */
const RETIRED = [
    {
        retired: /\bsuffix(es)?\b|\bsuffixe?s?\b/i,
        instead: 'token / jeton',
        why: 'the library draws a token from a mould; "suffix" named its position and lost that it is drawn',
    },
    {
        retired: /'Floor'|'Plancher'/,
        instead: "'Limit' / 'Limite'",
        why: 'the column holds a floor on some rules and a cap on the length ones, and the engine itself calls the datum `limit`',
    },
    {
        retired: /Distinct names|Noms distincts/i,
        instead: 'Distinct slugs / Slugs distincts',
        why: 'what a draw produces is a slug; "name" is also what a noun is, and French has one word for both',
    },
    {
        retired: /Longest name|plus long nom/i,
        instead: 'Longest slug / Le plus long slug',
        why: 'the same notion, and the playground already called it a slug',
    },
    {
        retired: /\bCarried inside\b|Portés? à l.intérieur/i,
        instead: 'Built in / Intégré',
        why: 'the library says built-in, and its opposite is registered — a pair the site replaced with four words of its own',
    },
    {
        retired: /'Original'/,
        instead: "the library's own file",
        why: '"Original" promises a third party\'s document; the link is the library\'s copy of the theme',
    },
];

const copy = new URL('../apps/site/src/copy/', import.meta.url);

/** Every language's table, and the playground's. */
const sources = [
    ...(await readdir(copy))
        .filter((name) => name.endsWith('.ts'))
        .map((name) => new URL(name, copy)),
    new URL('../apps/playground/Copy.cs', import.meta.url),
];

let failed = false;

for (const source of sources) {
    const text = await readFile(source, 'utf8');
    const where = source.pathname.replace(/.*\/(apps\/.*)/, '$1');

    for (const line of text.split('\n').entries()) {
        const [index, content] = line;

        // The reasons are written in comments, and a comment naming a retired word is how the
        // decision stays readable. Only what the table declares is checked.
        if (/^\s*(\/\/|\*|\/\*)/.test(content)) { continue; }

        for (const { retired, instead, why } of RETIRED) {
            if (retired.test(content)) {
                console.error(`check-vocabulary: ${where}:${index + 1} uses a retired word.`);
                console.error(`  ${content.trim()}`);
                console.error(`  use ${instead} — ${why}`);
                failed = true;
            }
        }
    }
}

if (failed) {
    console.error('\n  §6.7: the site borrows the library\'s words rather than coining a second set.');
    console.error('  The list is docs/ubiquitous-language.md in Reefact/slugger.\n');
    process.exit(1);
}

console.log(`check-vocabulary: ${sources.length} table(s), no retired word.`);

/**
 * The comparison's words, in English — specification §11, §6.2.
 *
 * `comparison.ts` keeps what is a FACT: which options exist, which axes, in what order, and
 * what each cell's verdict is. This keeps what is WRITTEN. A verdict is a fact about a tool;
 * the sentence explaining it is this site's, and a site that publishes in two languages owes
 * that sentence twice.
 *
 * §11.4 IS STILL ENFORCED BY TYPES, and now in every language rather than in English alone:
 * `ComparisonCopy` requires a plain-language label, a concrete question and an explanation
 * for every axis the comparison declares, and a note for every option on every axis — so a
 * language that teaches nine axes of ten does not compile. That is a stronger rule than the
 * one that lived in `comparison.ts`, which is the reason for moving it rather than leaving
 * it behind.
 *
 * What is NOT here, and must not be: a source's label. It is the title its own author gave
 * the document, and §6.4 forbids the site translating what a source wrote.
 */

import type { ComparisonCopy } from './comparison.types';

export const comparison: ComparisonCopy = {
    verdicts: {
        'designed-for-it': 'Designed for it',
        possible: 'Possible',
        'not-offered': 'Not offered',
        'beside-the-point': 'Beside the point',
    },

    options: {
        'hand-written': {
            name: 'A list you wrote yourself',
            situation:
                'You needed names last month and wrote twenty adjectives into a helper class.',
            what: 'An array in your own source, drawn from with your own code.',
        },
        'opaque-id': {
            name: 'An opaque identifier',
            situation: 'Nobody reads the name. It only has to be unique.',
            what: 'A GUID, a ULID, a random string. No vocabulary at all.',
        },
        docker: {
            name: "Docker's names generator",
            situation: 'You liked how Docker names containers and want the same thing.',
            what: 'An adjective and a surname, drawn from two flat lists, joined by an underscore.',
        },
        haikunator: {
            name: 'Haikunator',
            situation: 'You want Heroku-style names from .NET, and you want them now.',
            what: 'An adjective, a noun and a numeric token, drawn from two flat lists.',
        },
        slugger: {
            name: 'slugger',
            situation: 'The names are read by people, and a wrong pair would be noticed.',
            what:
                'A vocabulary you write, where a noun declares what it is and only fitting words '
                + 'reach it.',
        },
    },

    axes: {
        fit: {
            label: 'The adjective has to suit the noun',
            question: 'Can the generator pair words that make no sense together?',
            explanation:
                'On a flat list, every adjective can meet every noun. Most draws come out fine. '
                + 'The bad one is rare, and you cannot tell which draw it will be.',
            term: 'Restriction by shared category',
            example:
                'thundering-moon reads wrong; weeping-willow does not. A flat list cannot tell '
                + 'them apart.',
            notes: {
                'hand-written':
                    'You can curate the pairs by hand, but nothing in an array carries the rule.',
                'opaque-id': 'There are no words to pair.',
                docker:
                    'Two flat lists. The one pair it refuses, boring_wozniak, is a hard-coded '
                    + 'exception in the program.',
                haikunator: 'Two flat lists, drawn independently.',
                slugger:
                    'An adjective reaches a noun only when the two share a category. It is the '
                    + 'reason the tool exists.',
            },
        },
        ownership: {
            label: 'Whose words are they',
            question: 'If the vocabulary is wrong for you, can you change it?',
            explanation:
                'A generator with a built-in list decides how your names sound. Replacing that '
                + 'list is the difference between a tool and a fixed output.',
            notes: {
                'hand-written': 'They are literally yours; you typed them.',
                'opaque-id': 'There is no vocabulary.',
                docker:
                    'The lists live in the program. The package is under internal/, so other Go '
                    + 'programs cannot import it at all.',
                haikunator:
                    'Adjectives and Nouns are public fields on the Haikunator type, so a caller '
                    + 'can replace either.',
                slugger:
                    'A theme is a JSON file you write. The ones it ships are starting points, not '
                    + 'the product.',
            },
        },
        'adding-words': {
            label: 'Adding a word',
            question: 'Does adding one word mean rebuilding something?',
            explanation:
                'A vocabulary grows. Where it lives decides whether growing it is an edit or a '
                + 'release.',
            notes: {
                'hand-written': 'The list is source code, so a word is a rebuild.',
                'opaque-id': 'Nothing to add.',
                docker: 'The list is compiled into the daemon.',
                haikunator:
                    'Assigning the public arrays is code, so it rebuilds with your project.',
                slugger:
                    'Drop a JSON file in the theme directory and ask for it by file name. Nothing '
                    + 'is recompiled.',
            },
        },
        'bad-vocabulary': {
            label: 'A vocabulary that does not hold up',
            question: 'If your word list has a mistake in it, when do you find out?',
            explanation:
                'A list too small, a category nothing carries, a word declared twice: none of '
                + 'this stops a program from running. It shows up in the names, later, in front of '
                + 'somebody.',
            notes: {
                'hand-written': 'An array is valid as long as it compiles.',
                'opaque-id': 'There is nothing to validate.',
                docker: 'The lists are literals; nothing checks them.',
                haikunator: 'Replacement arrays are accepted as given.',
                slugger:
                    'A theme is refused at load, and one run reports every reason at once rather '
                    + 'than the first.',
            },
        },
        'by-how-much': {
            label: 'The gap to the validation floors',
            question: 'When something is refused, does the tool say how far off you are?',
            explanation:
                'Yes or no tells an author to go back to the file. A number tells them what to '
                + 'write. A theme two words above a floor reads as healthy and breaks on the next '
                + 'edit.',
            notes: {
                'hand-written': 'Nothing refuses, so nothing measures.',
                'opaque-id': 'Nothing refuses, so nothing measures.',
                docker: 'Nothing refuses, so nothing measures.',
                haikunator: 'Nothing refuses, so nothing measures.',
                slugger:
                    'Measuring reports the margin on every rule, and it works on a file that was '
                    + 'just refused.',
            },
        },
        'several-vocabularies': {
            label: 'More than one vocabulary at a time',
            question: 'Can one run draw from several word lists without mixing them?',
            explanation:
                'Mixing two lists is not the same as choosing between them. Concatenating '
                + 'vocabularies produces pairs neither list intended.',
            notes: {
                'hand-written': 'Your code can pick a list first; nothing helps you.',
                'opaque-id': 'There is no vocabulary.',
                docker: 'One pair of lists.',
                haikunator: 'One instance holds one vocabulary; a caller can hold several.',
                slugger:
                    'Name several themes and the draw is weighted across them, each staying a '
                    + 'independent.',
            },
        },
        uniqueness: {
            label: 'Two runs giving the same slug',
            question: 'Is the result guaranteed to be unique?',
            // One notion, one word: this criterion called the same thing a suffix in its
            // explanation and a token in two of its cells (§6.7). The library's word is token.
            explanation:
                'A vocabulary is finite, so a slug drawn from one can repeat. A token — a few '
                + 'random characters behind the noun — makes a collision rarer; it does not '
                + 'abolish it.',
            term: 'Collision',
            notes: {
                'hand-written': 'A short list collides quickly.',
                'opaque-id':
                    'This is what an opaque identifier is for, and no word generator competes '
                    + 'with it here.',
                docker: 'Callers add their own token when they need one.',
                haikunator: 'A numeric token makes a repeat less likely.',
                slugger:
                    'A token is offered and reduces collisions. If a slug must be unique, use '
                    + 'something that guarantees it.',
            },
        },
        replay: {
            label: 'Drawing the same thing twice',
            question: 'Can you replay a run and get the names you got before?',
            explanation:
                'A test, a fixture or a build that shows a generated name needs the same one next '
                + 'time, or its output changes for no reason.',
            term: 'Seeded draw',
            notes: {
                'hand-written': 'Your own code decides, so you can seed it.',
                'opaque-id': 'Unpredictability is the point.',
                docker: 'The package draws from the global source and exposes no seed.',
                haikunator: 'A constructor takes a seed.',
                slugger: 'A draw accepts a random source, and a seeded one replays exactly.',
            },
        },
        'read-by-people': {
            label: 'A name a person reads',
            question: 'Is the result meant to be read, said out loud, typed from memory?',
            explanation:
                'This is the question that separates the whole family from an identifier. If '
                + 'nobody reads the name, none of the other criteria matter.',
            notes: {
                'hand-written': 'That is why you wrote the list.',
                'opaque-id': 'Deliberately so, and that is a reason to choose one.',
                docker: 'Container names are read all day.',
                haikunator: 'Heroku-style names are made to be said.',
                slugger: 'It is the premise of the tool.',
            },
        },
        'getting-it': {
            label: 'What you install',
            question: 'What has to arrive in your project, and does it exist for .NET?',
            explanation:
                'A generator you cannot reference is a generator you reimplement. Where a tool is '
                + 'published decides whether you can try it this afternoon.',
            notes: {
                'hand-written': 'Nothing: it is already in your source.',
                'opaque-id': 'Nothing: the platform has one.',
                docker:
                    'Go, and under internal/, so it is not importable. Ports exist; they are '
                    + 'other projects.',
                haikunator:
                    'A NuGet package. Its most recent release on nuget.org is dated 2018-11-14.',
                slugger: 'A NuGet package for the engine, and a dotnet tool for the command.',
            },
        },
    },
};

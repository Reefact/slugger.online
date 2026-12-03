/**
 * What the site says, in French — specification §6.2.
 *
 * English declares the keys; this file implements them. It is typed `Copy`, so a key left
 * out or invented is a compile error rather than a page publishing half a sentence. That is
 * the check §16 registered, obtained from the shape of the table rather than from a script
 * that would find the same thing later and less surely.
 *
 * Nothing here is a fact the site owns: a version, a theme's description, a refusal, a
 * measurement all come from their source (§2, §6.4) and are not written here. What the
 * library wrote is not translated — so a French reader reads a French site whose catalogue,
 * option descriptions and engine refusals stay in the source's language, and §6.3 says why
 * that is not a limit to lift.
 *
 * Typography: a curly apostrophe, and a no-break space (U+00A0) before a colon, a
 * semicolon, a question mark and an exclamation mark.
 *
 * THE PROSE IN THIS FILE IS FRENCH; ITS COMMENTS ARE NOT. §1.3 makes French a bounded
 * exception for `docs/design/` and asks for English everywhere else, comments included —
 * "une exception tacite est le début d'un dépôt en deux langues". This header was French
 * since the file was written, which is how the rule came to look negotiable.
 */

import { comparison } from './fr.comparison';
import type { Copy } from './en';
import type { Sentence } from './types';

const locale = 'fr';

const figure = (value: number): string => value.toLocaleString(locale);
const signed = (value: number): string => `${value >= 0 ? '+' : ''}${figure(value)}`;

export const fr: Copy = {
    figure,
    signed,
    locale,

    landmarks: {
        skipToContent: 'Aller au contenu',
        sections: 'Sections',
        opensInNewTab: ' (ouvre un nouvel onglet)',
    },

    nav: {
        why: 'Pourquoi slugger',
        themes: 'Thèmes',
        repository: 'Dépôt',
    },

    footer: {
        licence: (repository: string): Sentence => [
            'slugger est sous Apache 2.0. Ce site est construit depuis ',
            { link: { href: repository, label: 'le dépôt', note: ' (ouvre un nouvel onglet)' } },
            '.',
        ],
    },

    notFound: {
        title: 'Introuvable — slugger',
        description: 'Cette page n’existe pas.',
        heading: 'Rien ici',
        body: (): Sentence => [
            'Cette adresse ne correspond à aucune page du site. L’',
            { link: { href: '/fr/', label: 'accueil' } },
            ' est un bon point de départ.',
        ],
    },

    themeCard: {
        noDescription: 'Ce thème ne déclare aucune description.',
    },

    copyButton: {
        label: 'Copier',
        copied: 'Copié',
        describe: (command: string): string => `Copier la commande : ${command}`,
    },

    packages: {
        Slugger: { label: 'La commande' },
        'Slugger.Core': { label: 'Le moteur — la bibliothèque elle-même' },
    },

    publication: {
        published: null,
        prerelease: 'Préversion — la commande demande un drapeau de préversion.',
        unpublished: 'Pas encore publié — rien à installer.',
    },

    score: {
        rule: 'Règle',
        worstCase: 'Pire cas',
        limit: 'Limite',
        margin: 'Marge',
        subject: 'Sujet',
    },

    theme: {
        title: (heading: string): string => `${heading} — thèmes slugger`,
        describe: (name: string): string =>
            `Le thème ${name}, mesuré par le moteur de slugger.`,
        registerFirst: 'À enregistrer d’abord',
        readyToUse: 'Prêt à l’emploi',

        draws: 'Ce qu’il tire',

        measured: 'Mesuré',
        accepted: 'Accepté — ce thème passe toutes les règles que le moteur applique.',
        refused: (reasons: number): string =>
            `Refusé pour ${figure(reasons)} ${reasons === 1 ? 'raison' : 'raisons'}.`,

        combinations: 'Slugs distincts',
        longestSlug: 'Le plus long slug qu’il puisse tirer',

        subjectIs:
            'Quand une règle mesure son pire cas SUR quelque chose, le sujet le nomme. La '
            + 'plupart des règles mesurent le thème entier et n’en ont pas.',
        charactersAre:
            'Les deux règles de caractères mesurent la longueur maximale d’un slug rendu : '
            + 'l’une pour un slug à deux termes, l’autre pour un slug à trois — d’où deux '
            + 'pires cas distincts. La limite est 63, la longueur d’une étiquette DNS, et '
            + 'un slug entier en est une.',

        // "exposé à la mesure des noms" was a calque of "as widely as": in French, "à la
        // mesure de" announces a quantity, not a list of nouns.
        exposureIs:
            'L’exposition d’un adjectif est le nombre de noms qui peuvent le tirer. Un '
            + 'chiffre bas n’est pas un défaut : c’est un mot que peu de noms peuvent '
            + 'porter.',
        leastExposed: 'Adjectif le moins exposé',
        mostExposed: 'Adjectif le plus exposé',
        reaches: (word: string, nouns: number): string =>
            `${word} — ${figure(nouns)} ${nouns === 1 ? 'nom' : 'noms'} peuvent le tirer`,

        remarks: 'Bon à savoir',
        refusals: 'Pourquoi il est refusé',

        provenance: 'D’où il vient',
        author: 'Écrit par',
        version: 'Version',
        createdAt: 'Première écriture',
        publishedAt: 'Publication de cette version',
        source: 'Le fichier du thème',
        sourceLabel: 'dans le dépôt de slugger',

        mirroredAt: (pinnedTag: string): string =>
            `Reflété depuis le dépôt de slugger à ${pinnedTag}.`,
        embedded: 'Intégré — rien à enregistrer.',

        allThemes: 'Tous les thèmes',
    },

    comparison,

    why: {
        title: 'Pourquoi slugger — slugger',
        description:
            'Ce que slugger fait que les autres générateurs de noms ne font pas, ce qu’ils '
            + 'font qu’il ne fait pas, et comment trancher en une minute.',

        problemMark: 'Le problème',
        heading: 'Pourquoi slugger',
        whatItDoes: (): Sentence => [
            'Les générateurs de noms tirent leur adjectif d’une liste plate, où tout va avec '
            + 'tout. ',
            { strong: 'slugger laisse un nom déclarer ce qu’il est' },
            ', si bien qu’un mot n’atteint qu’un nom qu’il peut réellement décrire — et le '
            + 'vocabulaire est un fichier que vous écrivez plutôt qu’une liste que quelqu’un '
            + 'a compilée dans un programme.',
        ],

        answers: [
            {
                question: 'Est-ce que ça remplace ce que j’utilise ?',
                answer:
                    'Non. Ça répond à un cas qu’une liste plate ne couvre pas : des noms où '
                    + 'une paire fautive se remarquerait. Si une paire fautive passait '
                    + 'inaperçue chez vous, vous n’en avez pas besoin.',
            },
            {
                question: 'Qu’est-ce que mon générateur actuel ne fait pas ?',
                answer:
                    'Il ne peut pas empêcher un adjectif d’atteindre un nom sur lequel il n’a '
                    + 'aucun sens, et il ne peut pas vous dire que votre liste de mots a un '
                    + 'trou.',
            },
            {
                question: 'Puis-je l’essayer sur une seule chose ?',
                answer:
                    'Oui. Une exécution, aucune migration, rien de retiré — et vous pouvez '
                    + 'partir du vocabulaire que vous avez déjà.',
            },
        ],

        needMark: 'Le besoin',
        needHeading: 'Quel est votre besoin ?',
        needLead:
            'Cinq situations, une par option. Comparer avant de reconnaître laquelle est la '
            + 'vôtre, c’est ainsi qu’un comparatif gaspille la minute de son lecteur.',
        coexistence: (): Sentence => [
            { strong: 'Rien ici n’a besoin d’être retiré pour que slugger serve.' },
            ' Il ne demande aucune migration : une seule exécution suffit pour l’essayer. Un '
            + 'projet qui garde son générateur actuel peut même lui emprunter son vocabulaire : '
            + 'deux des thèmes intégrés font exactement cela, sous les licences d’origine, avec '
            + 'attribution sur la page du thème.',
        ],

        criteriaMark: 'Les critères',
        criteriaHeading: 'Dix questions, chacune expliquée avant d’être employée',
        /**
         * §6.7 — "the term you will meet elsewhere" promises the reader what they WILL MEET,
         * and what they will meet is English: the library's documentation, its messages, the
         * sources listed at the foot of this page. Giving a French expression under that
         * promise stops them searching. This is the one place in the French version where the
         * English word is the service rendered.
         */
        termElsewhere: (term: string): string =>
            `Le terme que vous croiserez ailleurs, en anglais comme partout où il est écrit : ${term}.`,

        proofMark: 'La preuve',
        proofHeading: 'Tout d’un coup',
        proofLead:
            'Les mêmes réponses que plus haut, en un tableau. Il vient en dernier parce que le '
            + 'lire en premier oblige à apprendre dix critères avant de savoir si l’un d’eux '
            + 'est le vôtre.',
        matrixQuestion: 'Question',

        sourcesHeading: 'D’où cela vient',
        sourcesLead:
            'Chaque affirmation ci-dessus a été lue dans le dépôt, la documentation ou la '
            + 'fiche de registre de l’outil lui-même. Voici les liens, pour que vous puissiez '
            + 'être en désaccord avec la source plutôt qu’avec nous.',

        lastChecked: (on: string): string =>
            `Dernière vérification auprès des sources le ${on}.`,

        exitLead:
            'Vous avez lu les raisons de ne pas l’employer. Si aucune n’est la vôtre, une seule '
            + 'exécution suffit pour l’essayer, sans rien retirer.',
        exitExtra: 'Ou tirez-en un dans votre navigateur d’abord',

        rightOfReply: (href: string, note: string): Sentence => [
            { link: { href, label: 'Si ce qui est dit de votre outil est faux, dites-le-nous', note } },
            ' — les corrections appuyées sur une source sont appliquées.',
        ],
    },

    home: {
        // The title and the description are what a search result shows, and they carried the
        // same defect as the heading: the mechanism before the product.
        title: 'slugger — générateur de noms lisibles pour .NET',
        description:
            'Des noms lisibles pour vos environnements éphémères, vos exécutions et vos '
            + 'ressources de test. Une commande et une bibliothèque .NET, avec des thèmes '
            + 'prêts à l’emploi ou le vocabulaire que vous écrivez.',
        slotName: 'Tiré par le moteur, à la compilation',
        /**
         * THE OLD HEADING STATED A RULE OF THE ENGINE BEFORE NAMING THE PRODUCT.
         * "slugger ne tire jamais une paire que vous n'avez pas autorisée": "paire" only
         * acquires a meaning in act one, "autoriser" in act two, and it was the first
         * sentence of the site. It was written for somebody who had already read the page.
         *
         * The order is now one a visitor can follow: what they get, what for, what they
         * install — and the vocabulary they write LAST, because putting it in front made it
         * look compulsory. No rule of the engine here: §6.7 allows "noms lisibles" as an
         * entry in matter, and act one poses the term "slug" where it shows the thing.
         *
         * The three destinations are not new. They were buried in act one's sentence
         * defining a slug, and they come up here, where they help a reader recognise
         * themselves, rather than opening a fourth section — §9.2 wants one transformation,
         * not a succession of slides.
         */
        heading: 'Vos environnements de test méritent mieux que preview-7c9f21.',
        promise:
            'slugger tire des noms lisibles pour les choses qu’il faut bien nommer : un '
            + 'environnement éphémère, une exécution, une ressource de test. Une commande et '
            + 'une bibliothèque .NET, avec des thèmes prêts à l’emploi — ou le vocabulaire que '
            + 'vous écrivez.',
        ways: (): Sentence => [
            // The pronoun in "Tirez-en un vous-même" had no referent, and "déjà écrits" assumed
            // the reader knew a theme is written.
            { link: { href: '/playground/?lang=fr', label: 'Tirer un nom dans le navigateur' } },
            ' · ',
            { link: { href: '/fr/themes/', label: 'Les thèmes prêts à l’emploi' } },
        ],
        everythingWasDrawn: (seed: number, pinnedTag: string): Sentence => [
            `Chaque slug de cette page a été tiré par le moteur à la compilation, graine ${seed}, `
            + 'depuis les thèmes du dépôt de slugger à ',
            { code: pinnedTag },
            '. Rien ici n’a été tapé à la main.',
        ],
    },

    themes: {
        title: 'Thèmes — slugger',
        description:
            'Tous les vocabulaires intégrés à slugger ou écrits dans son dépôt, mesurés par le '
            + 'moteur lui-même.',
        heading: 'Thèmes',
        whatAThemeIs: (): Sentence => [
            'Un thème est un fichier JSON : une liste de noms, et les adjectifs et participes '
            + 'qui peuvent se placer devant eux. Chaque page ci-dessous montre ce que le thème '
            + 'tire, et ce que le moteur y mesure — ',
            { strong: 'aucun chiffre ici n’a été tapé' },
            ', tous ont été comptés à la compilation.',
        ],
        embeddedHeading: 'Prêts à l’emploi',
        embeddedLead:
            'Intégrés au moteur. Demandez-en un par son nom et il fonctionne, sans rien '
            + 'installer de plus que la commande elle-même.',
        detailInEnglish:
            'Les pages de thème sont en anglais : leur contenu est celui du dépôt de slugger, '
            + 'que ce site ne traduit pas.',
        mirroredHeading: 'À enregistrer d’abord',
        mirroredLead:
            'Des fichiers JSON ordinaires, dans le dépôt de slugger, qui ne sont pas '
            + 'intégrés au moteur. Enregistrer l’un d’eux le vérifie puis le copie dans votre '
            + 'répertoire de thèmes, et dès lors il répond à son nom comme ceux du dessus.',
        mirroredAt: (pinnedTag: string, engine: string): Sentence => [
            'Reflétés depuis le dépôt de slugger à ',
            { code: pinnedTag },
            `, mesurés par le moteur ${engine}.`,
        ],
    },

    exit: {
        label: 'Installer',
    },

    actOne: {
        mark: 'Acte un',
        heading: 'N’importe quel mot avec n’importe quel autre',
        theProblem: (): Sentence => [
            // "noms" meant *names* here and *noun* three lines below — the ambiguity §6.7
            // removes, surviving in the statement of the problem.
            'Un générateur ordinaire tire ses adjectifs d’une liste plate, où tout va avec '
            + 'tout. '
            + 'La plupart des tirages sortent très bien. C’est précisément le problème : ',
            { strong: 'la mauvaise paire est rare, et rien ne dit quel tirage ce sera.' },
        ],
        whatFollows: (): Sentence => [
            'Ci-dessous, un seul thème, tiré deux fois. Mêmes mots, mêmes noms, même nombre de '
            + 'tirages. À gauche, le thème dit quels mots peuvent rencontrer lesquels ; à '
            + 'droite, c’est la seule chose retirée. Ce qu’un tirage produit est un ',
            { strong: 'slug' },
            ' : un nom, les mots placés devant lui, et parfois un jeton derrière — la chose qui '
            + 'devient un nom de conteneur, une branche ou un sous-domaine.',
        ],
        sortedLabel: 'Les mots savent ce qu’ils peuvent décrire',
        flatLabel: 'Rien ne dit lesquels vont ensemble',
        theFigures: (title: string, sorted: number, flat: number, times: number): Sentence => [
            'Un nom qui déclare ce qu’il est ne peut rencontrer qu’un adjectif qui lui va. Le '
            + 'thème ',
            { code: title },
            ' donne ',
            { strong: figure(sorted) },
            ' slugs de cette façon. Aplati, il en donne ',
            { strong: figure(flat) },
            ` — ${figure(times)} fois plus, et presque toute la différence est faite de paires `
            + 'que personne ne voudrait lire.',
        ],
        aLimitNotAMistake: (): Sentence => [
            { strong: 'C’est une limite, pas une erreur.' },
            ' Une liste plate est un choix raisonnable pour qui n’a pas besoin de mieux, et '
            + 'les générateurs bâtis sur une liste plate servent depuis des années. slugger '
            + 'existe pour le cas où cela ne suffit pas.',
        ],
        exitLead:
            'Si c’est tout ce qu’il vous fallait, vous pouvez en rester là. Le '
            + 'moteur tire depuis un vocabulaire qui est le vôtre, depuis C# ou depuis un '
            + 'terminal.',
    },

    actTwo: {
        mark: 'Acte deux',
        heading: 'Les mots sont les vôtres',
        whatAThemeIs:
            'Un thème est un fichier JSON. Pas de code, pas de recompilation, pas de greffon : '
            + 'une liste de noms, les adjectifs et les participes qui peuvent se placer devant '
            + 'eux, et les catégories qui disent lesquels se rencontrent.',
        knownByItsFileName: (theme: string): Sentence => [
            { strong: 'Il est connu par son nom de fichier.' },
            ' Déposez ',
            { code: `${theme}.json` },
            ' dans votre répertoire de thèmes — ',
            { code: '~/.slugger/themes' },
            ', un par machine, ou celui que vous désignez avec ',
            { code: '--theme-dir' },
            ' — et demandez ',
            { code: theme },
            '. Un fichier nommé comme un thème intégré au moteur l’éclipse — autorisé, et '
            + 'annoncé.',
        ],
        severalAtOnce:
            'Demandez-en plusieurs à la fois et chaque slug vient de l’un d’eux, tiré en '
            + 'proportion du nombre de noms qu’il porte — un grand thème sort donc plus souvent '
            + 'qu’un petit. Les mots de deux thèmes ne sont jamais combinés : deux fichiers '
            + 'peuvent '
            + 'employer le même nom de catégorie sans le moindre rapport, parce qu’un tirage ne '
            + 'quitte jamais un fichier.',
        styleTravels: (): Sentence => [
            { strong: 'Le style d’un thème voyage avec ses mots.' },
            ' Son séparateur, sa casse, l’apparition d’un jeton derrière le nom : demander un '
            + 'thème, c’est demander son format autant que son vocabulaire. Chaque slug de ce '
            + 'site est tiré dans le style que son propre thème déclare.',
        ],
        exitLead:
            // "s'installe d'elle-même" read as "installs itself". The sense is: separately.
            'Vous avez vu depuis quoi le moteur tire. La commande qui le pilote s’installe '
            + 'séparément.',
        exitExtra: 'Tous les thèmes intégrés ou écrits pour slugger',
    },

    actThree: {
        mark: 'Acte trois',
        hinge:
            'Écrire ses propres mots est une liberté, et elle a un prix : slugger répond du '
            + 'vocabulaire que vous écrivez, il doit donc pouvoir en refuser un.',
        heading: 'Un refus qui dit tout d’un coup',
        everyReasonAtOnce: (): Sentence => [
            'Voici un thème écrit en dix minutes et gardé exactement tel qu’il a été tapé. Une '
            + 'seule exécution rapporte ',
            { strong: 'toutes' },
            ' les raisons pour lesquelles il ne peut pas servir — pas la première, et pas une '
            + 'par tentative.',
        ],
        refused: (theme: string, reasons: number): string =>
            `Le thème « ${theme} » a été refusé pour ${figure(reasons)} raisons.`,
        everyReasonNamesItsSubject:
            'Chaque raison nomme son sujet — le nom qu’elle a mesuré, ou la catégorie — parce '
            + 'qu’un chiffre seul ne dit pas quoi corriger.',

        /**
         * WHERE THE QUOTATION STOPS, which the first version did not say.
         *
         * "What follows is not translated" was followed by a French sentence — the verdict,
         * which is the site's — then English reasons, then a table with French headings and
         * English rows. A reader could not place the boundary, so could not tell what the
         * rule applied to. It runs through the middle, and the note now says so.
         */
        quotedFromTheEngine:
            'Les raisons ci-dessous, et les noms de règles du tableau, sont ceux que '
            + 'l’exécution imprime : ils ne sont pas traduits, parce qu’une seconde '
            + 'formulation s’écarterait de la première en silence. Le reste — le verdict, '
            + 'les intitulés de colonnes, la mise en page — est au site.',

        whatBothIs: (): Sentence => [
            'Un mot de ces raisons appartient au moteur : ',
            { code: 'both' },
            ' est sa façon par défaut de remplir les mots devant le nom — un adjectif, puis un '
            + 'participe — et c’est pourquoi un thème qui la tire doit des participes à chacun '
            + 'de ses noms.',
        ],
        yesOrNo: (): Sentence => [
            { strong: 'Et un refus ne répond que par oui ou non.' },
            ' La mesure, elle, dit ',
            { em: 'de combien il a manqué' },
            ', et elle fonctionne sur un fichier refusé, ce qui est précisément le moment où '
            + 'on la veut :',
        ],
        whatMeasuringTells:
            'Savoir qu’un nom atteint six adjectifs plutôt que quatre-vingt-dix-neuf, voilà ce '
            + 'qui dit à un auteur quoi écrire ensuite. Un refus aurait seulement dit que '
            + 'c’était court.',
        whatNoneOfThisJudges:
            'Ce que rien de tout cela ne juge, c’est le goût. Aucune règle ne remarquera qu’un '
            + 'mot est employé comme adjectif alors qu’il est un nom, ni qu’un participe prête '
            + 'à une pierre une intention qu’une pierre ne peut pas avoir. Cela se lit, cela ne '
            + 'se calcule pas — c’est pourquoi un thème peut exclure un mot pour un nom et le '
            + 'garder pour tous les autres.',
        exitLead:
            'Vous avez vu ce qu’écrire un thème coûte et ce qui en répond. La commande est ce '
            + 'qui mesure et enregistre un thème.',
        exitExtra: 'Des thèmes déjà écrits, mesurés par le moteur',
    },
};

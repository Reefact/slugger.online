/**
 * Ce que le site dit, en français — spécification §6.2.
 *
 * L’anglais déclare les clés ; ce fichier les implémente. Il est typé `Copy`, donc une clé
 * oubliée ou inventée est une erreur de compilation, jamais une page qui publie une demi-
 * phrase. C’est le contrôle que §16 enregistrait, obtenu de la forme de la table plutôt que
 * d’un script qui trouverait la même chose plus tard et moins sûrement.
 *
 * Rien ici n’est un fait que le site possède : une version, la description d’un thème, un
 * refus, une mesure viennent tous de leur source (§2, §6.4) et ne s’écrivent pas ici. Ce que
 * la bibliothèque a écrit n’est pas traduit — un lecteur francophone lit donc un site
 * français dont le catalogue, les descriptions d’options et les refus du moteur restent dans
 * la langue de la source, et §6.3 dit pourquoi ce n’est pas une limite à lever.
 *
 * Typographie : apostrophe courbe, et espace insécable (U+00A0) devant les deux-points, le
 * point-virgule, le point d’interrogation et le point d’exclamation.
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
            'Les deux règles de caractères comptent un slug rendu à deux puis à trois '
            + 'termes. La limite est 63, la longueur d’une étiquette DNS — un slug entier '
            + 'en est une.',

        // « exposé à la mesure des noms » était un calque de « as widely as » : en
        // français, « à la mesure de » annonce une quantité, pas des noms.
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
                    + 'une paire fautive se remarquerait. Si une paire fautive passerait '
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
          * §6.7 — « si vous le croisez ailleurs » promet au lecteur ce qu’il RENCONTRERA, et
          * ce qu’il rencontrera est anglais : la documentation de la bibliothèque, ses
          * messages, les sources listées au bas de cette page. Donner ici une expression
          * française sous cette promesse l’empêche de chercher. C’est le seul endroit de la
          * version française où le mot anglais est le service rendu.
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
        // Le titre et la description sont ce qu'un résultat de recherche montre, et ils
        // portaient le même défaut que l'accroche : le mécanisme avant le produit.
        title: 'slugger — générateur de noms lisibles pour .NET',
        description:
            'Des noms lisibles pour vos environnements éphémères, vos exécutions et vos '
            + 'ressources de test. Une commande et une bibliothèque .NET, avec des thèmes '
            + 'prêts à l’emploi ou le vocabulaire que vous écrivez.',
        slotName: 'Tiré par le moteur, à la compilation',
        /**
          * L'ANCIENNE ACCROCHE DISAIT UNE RÈGLE DU MOTEUR AVANT DE NOMMER LE PRODUIT.
          * « slugger ne tire jamais une paire que vous n'avez pas autorisée » : « paire » ne
          * prend un sens qu'à l'acte un, « autoriser » qu'à l'acte deux, et c'était la
          * première phrase du site. Elle était écrite pour qui avait déjà lu la page.
          *
          * L'ordre est maintenant celui qu'un visiteur peut suivre : ce qu'il obtient, pour
          * quoi, ce qu'il installe — et la personnalisation EN DERNIER, parce que la mettre
          * devant la faisait passer pour obligatoire. Aucune règle du moteur ici : §6.7
          * autorise « noms lisibles » comme entrée en matière, et l'acte un pose le terme
          * « slug » dès qu'il montre la chose.
          *
          * Les trois destinations ne sont pas nouvelles : elles étaient enfouies dans la
          * phrase de l'acte un qui définit un slug. Elles remontent ici, où elles servent à
          * se reconnaître, plutôt que d'ouvrir une quatrième section — §9.2 veut une seule
          * transformation, pas une succession de slides.
          */
        heading: 'Vos environnements de test méritent mieux que preview-7c9f21.',
        promise:
            'slugger tire des noms lisibles pour les choses qu’il faut bien nommer : un '
            + 'environnement éphémère, une exécution, une ressource de test. Une commande et '
            + 'une bibliothèque .NET, avec des thèmes prêts à l’emploi — ou le vocabulaire que '
            + 'vous écrivez.',
        ways: (): Sentence => [
            // Le pronom de « Tirez-en un vous-même » n'avait pas de référent, et « déjà
            // écrits » supposait su qu'un thème s'écrit.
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
            // « noms » voulait dire *names* ici et *noun* trois lignes plus bas. C'est
            // l'ambiguïté que §6.7 retire, survivante à l'énoncé du problème.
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
            // « s'installe d'elle-même » se lisait « toute seule ». Le sens est : séparément.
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
          * OÙ S'ARRÊTE LA CITATION, et c'est ce que la première version ne disait pas.
          *
          * « Ce qui suit n'est pas traduit » était suivi d'une phrase française — le
          * verdict, qui est au site — puis de raisons anglaises, puis d'un tableau aux
          * intitulés français et aux lignes anglaises. Le lecteur ne pouvait pas situer la
          * frontière, donc ne savait pas à quoi la règle s'appliquait. Elle passe au milieu,
          * et la note le dit.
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

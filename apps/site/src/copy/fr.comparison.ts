/**
 * Les mots du comparatif, en français — spécification §11, §6.2.
 *
 * Le type `ComparisonCopy` impose qu’un axe déclaré par `comparison.ts` porte ici un
 * intitulé, une question et une explication, plus une note par option : §11.4 n’est pas une
 * règle que l’anglais seul doit tenir. Un axe ajouté là-bas et non enseigné ici ne compile
 * pas.
 *
 * Les libellés de sources ne sont pas traduits : ce sont les titres que leurs auteurs ont
 * donnés à leurs documents (§6.4).
 *
 * Typographie : l’apostrophe est courbe, et une espace insécable (U+00A0) précède les
 * deux-points, le point-virgule, le point d’interrogation et le point d’exclamation.
 * Sans elle, la ponctuation se retrouve seule en début de ligne.
 */

import type { ComparisonCopy } from './comparison.types';

export const comparison: ComparisonCopy = {
    verdicts: {
        'designed-for-it': 'Conçu pour ça',
        possible: 'Possible',
        'not-offered': 'Non proposé',
        'beside-the-point': 'Hors sujet',
    },

    options: {
        'hand-written': {
            name: 'Une liste que vous avez écrite',
            situation:
                'Il vous fallait des noms le mois dernier, et vous avez tapé vingt adjectifs '
                + 'dans une classe utilitaire.',
            what: 'Un tableau dans vos propres sources, tiré par votre propre code.',
        },
        'opaque-id': {
            name: 'Un identifiant opaque',
            situation: 'Personne ne lit le nom. Il doit seulement être unique.',
            what: 'Un GUID, un ULID, une chaîne aléatoire. Aucun vocabulaire.',
        },
        docker: {
            name: 'Le générateur de noms de Docker',
            situation:
                'La façon dont Docker nomme ses conteneurs vous plaît et vous voulez la même '
                + 'chose.',
            what:
                'Un adjectif et un patronyme, tirés de deux listes plates, joints par un '
                + 'tiret bas.',
        },
        haikunator: {
            name: 'Haikunator',
            situation: 'Vous voulez des noms à la Heroku depuis .NET, et tout de suite.',
            what: 'Un adjectif, un nom et un jeton numérique, tirés de deux listes plates.',
        },
        slugger: {
            name: 'slugger',
            situation:
                'Les noms sont lus par des humains, et une paire fautive se remarquerait.',
            what:
                'Un vocabulaire que vous écrivez, où un nom déclare ce qu’il est et où seuls '
                + 'les mots qui lui conviennent l’atteignent.',
        },
    },

    axes: {
        fit: {
            label: 'L’adjectif doit convenir au nom',
            question: 'Le générateur peut-il apparier des mots qui n’ont aucun sens ensemble ?',
            explanation:
                'Sur une liste plate, chaque adjectif peut rencontrer chaque nom. La plupart '
                + 'des tirages sortent très bien. Le mauvais est rare, et rien ne dit lequel '
                + 'ce sera.',
            // §6.7 — « le terme que vous croiserez ailleurs » promet ce que le lecteur
            // RENCONTRERA, et il le rencontrera en anglais. Traduire le terme sous cette
            // promesse était un demi-correctif : la phrase se démentait elle-même.
            term: 'Restriction by shared category',
            example:
                'thundering-moon se lit mal ; weeping-willow non. Une liste plate ne peut pas '
                + 'les distinguer.',
            notes: {
                'hand-written':
                    'Vous pouvez trier les paires à la main, mais rien dans un tableau ne '
                    + 'porte la règle.',
                'opaque-id': 'Il n’y a aucun mot à apparier.',
                docker:
                    'Deux listes plates. La seule paire refusée, boring_wozniak, est une '
                    + 'exception écrite en dur dans le programme.',
                haikunator: 'Deux listes plates, tirées indépendamment.',
                slugger:
                    'Un adjectif n’atteint un nom que si les deux partagent une catégorie. '
                    + 'C’est la raison d’être de l’outil.',
            },
        },
        ownership: {
            label: 'À qui sont ces mots',
            question: 'Si le vocabulaire ne vous convient pas, pouvez-vous le changer ?',
            explanation:
                'Un générateur à liste intégrée décide de la sonorité de vos noms. Remplacer '
                + 'cette liste est la différence entre un outil et une sortie figée.',
            notes: {
                'hand-written': 'Ils sont littéralement à vous : vous les avez tapés.',
                'opaque-id': 'Il n’y a pas de vocabulaire.',
                docker:
                    'Les listes vivent dans le programme. Le paquet est sous internal/, donc '
                    + 'aucun autre programme Go ne peut l’importer.',
                haikunator:
                    'Adjectives et Nouns sont des champs publics du type Haikunator : un '
                    + 'appelant peut remplacer l’un ou l’autre.',
                slugger:
                    'Un thème est un fichier JSON que vous écrivez. Ceux qui sont livrés sont '
                    + 'des points de départ, pas le produit.',
            },
        },
        'adding-words': {
            label: 'Ajouter un mot',
            question: 'Ajouter un seul mot oblige-t-il à reconstruire quelque chose ?',
            explanation:
                'Un vocabulaire grandit. L’endroit où il vit décide si le faire grandir est '
                + 'une modification ou une publication.',
            notes: {
                'hand-written':
                    'La liste est du code source, donc un mot est une recompilation.',
                'opaque-id': 'Rien à ajouter.',
                docker: 'La liste est compilée dans le démon.',
                haikunator:
                    'Affecter les tableaux publics est du code : cela se recompile avec votre '
                    + 'projet.',
                slugger:
                    'Déposez un fichier JSON dans le répertoire des thèmes et demandez-le par '
                    + 'son nom de fichier. Rien n’est recompilé.',
            },
        },
        'bad-vocabulary': {
            label: 'Un vocabulaire qui ne tient pas',
            question: 'Si votre liste de mots comporte une faute, quand l’apprenez-vous ?',
            explanation:
                'Une liste trop petite, une catégorie que personne ne porte, un mot déclaré '
                + 'deux fois : rien de tout cela n’empêche un programme de tourner. Ça sort '
                + 'dans les noms, plus tard, devant quelqu’un.',
            notes: {
                'hand-written': 'Un tableau est valable tant qu’il compile.',
                'opaque-id': 'Il n’y a rien à valider.',
                docker: 'Les listes sont des littéraux ; rien ne les vérifie.',
                haikunator: 'Les tableaux de remplacement sont acceptés tels quels.',
                slugger:
                    'Un thème est refusé au chargement, et une seule exécution rapporte '
                    + 'toutes les raisons à la fois plutôt que la première.',
            },
        },
        'by-how-much': {
            label: 'L’écart aux seuils de validation',
            question:
                'Quand quelque chose est refusé, l’outil dit-il à quelle distance vous êtes ?',
            explanation:
                'Oui ou non renvoie un auteur à son fichier. Un nombre lui dit quoi écrire. Un '
                + 'thème qui ne dépasse un plancher que de deux mots a l’air sain et casse à la '
                + 'modification suivante.',
            notes: {
                'hand-written': 'Rien ne refuse, donc rien ne mesure.',
                'opaque-id': 'Rien ne refuse, donc rien ne mesure.',
                docker: 'Rien ne refuse, donc rien ne mesure.',
                haikunator: 'Rien ne refuse, donc rien ne mesure.',
                slugger:
                    'La mesure rapporte la marge sur chaque règle, et elle fonctionne sur un '
                    + 'fichier qui vient d’être refusé.',
            },
        },
        'several-vocabularies': {
            label: 'Plusieurs vocabulaires à la fois',
            question:
                'Une seule exécution peut-elle tirer de plusieurs listes sans les mélanger ?',
            explanation:
                'Mélanger deux listes n’est pas choisir entre elles. Concaténer des '
                + 'vocabulaires produit des paires qu’aucune des deux listes n’avait prévues.',
            notes: {
                'hand-written':
                    'Votre code peut choisir une liste d’abord ; rien ne vous y aide.',
                'opaque-id': 'Il n’y a pas de vocabulaire.',
                docker: 'Une seule paire de listes.',
                haikunator:
                    'Une instance porte un vocabulaire ; un appelant peut en tenir plusieurs.',
                slugger:
                    'Nommez plusieurs thèmes et le tirage est pondéré entre eux, chacun '
                    + 'restant indépendant.',
            },
        },
        uniqueness: {
            label: 'Deux tirages donnant le même slug',
            question: 'Le résultat est-il garanti unique ?',
            // Une notion, un mot : ce critère appelait la même chose un suffixe dans son
            // explication et un jeton dans deux de ses cellules (§6.7). Le mot de la
            // bibliothèque est « jeton ».
            explanation:
                'Un vocabulaire est fini, donc un slug qui en sort peut se répéter. Un jeton — '
                + 'quelques caractères tirés au hasard derrière le nom — rend une collision '
                + 'plus rare ; il ne l’abolit pas.',
            term: 'Collision',
            notes: {
                'hand-written': 'Une liste courte entre vite en collision.',
                'opaque-id':
                    'C’est à cela que sert un identifiant opaque, et aucun générateur de mots '
                    + 'ne le concurrence ici.',
                docker: 'Les appelants ajoutent leur propre jeton quand il leur en faut un.',
                haikunator: 'Un jeton numérique rend une répétition moins probable.',
                slugger:
                    'Un jeton est proposé et réduit les collisions. Si un slug doit être '
                    + 'unique, employez quelque chose qui le garantit.',
            },
        },
        replay: {
            label: 'Tirer deux fois la même chose',
            question: 'Peut-on rejouer une exécution et retrouver les noms obtenus avant ?',
            explanation:
                'Un test, une donnée de référence ou une compilation qui affiche un nom '
                + 'engendré a besoin du même la fois suivante, sinon sa sortie change sans '
                + 'raison.',
            term: 'Seeded draw',
            notes: {
                'hand-written': 'Votre propre code décide, donc vous pouvez l’amorcer.',
                'opaque-id': 'L’imprévisibilité est le but.',
                docker:
                    'Le paquet tire de la source globale et n’expose aucune graine.',
                haikunator: 'Un constructeur accepte une graine.',
                slugger:
                    'Un tirage accepte une source aléatoire, et une source amorcée rejoue '
                    + 'à l’identique.',
            },
        },
        'read-by-people': {
            label: 'Un nom qu’une personne lit',
            question: 'Le résultat est-il fait pour être lu, dit à voix haute, tapé de mémoire ?',
            explanation:
                'C’est la question qui sépare toute cette famille d’un identifiant. Si '
                + 'personne ne lit le nom, aucun des autres critères ne compte.',
            notes: {
                'hand-written': 'C’est pour cela que vous avez écrit la liste.',
                'opaque-id':
                    'Délibérément, et c’est une raison d’en choisir un.',
                docker: 'Les noms de conteneurs se lisent toute la journée.',
                haikunator: 'Les noms à la Heroku sont faits pour être dits.',
                slugger: 'C’est la prémisse de l’outil.',
            },
        },
        'getting-it': {
            label: 'Ce que vous installez',
            question: 'Que doit-il arriver dans votre projet, et cela existe-t-il pour .NET ?',
            explanation:
                'Un générateur que vous ne pouvez pas référencer est un générateur que vous '
                + 'réimplémentez. L’endroit où un outil est publié décide si vous pouvez '
                + 'l’essayer cet après-midi.',
            notes: {
                'hand-written': 'Rien : c’est déjà dans vos sources.',
                'opaque-id': 'Rien : la plateforme en a un.',
                docker:
                    'Du Go, et sous internal/, donc non importable. Des portages existent ; '
                    + 'ce sont d’autres projets.',
                haikunator:
                    'Un paquet NuGet. Sa publication la plus récente sur nuget.org date du '
                    + '14/11/2018.',
                slugger:
                    'Un paquet NuGet pour le moteur, et un outil dotnet pour la commande.',
            },
        },
    },
};

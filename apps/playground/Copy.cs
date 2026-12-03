namespace Slugger.Playground;

/// <summary>
///     What the playground says, in one language — specification §6.2, §6.6.
/// </summary>
/// <remarks>
///     <para>
///         Every member is <c>required</c>, so a language that leaves one out does not compile.
///         That is the same guarantee the site's tables get from their types, obtained the same
///         way: from the shape of the thing rather than from a script that would find the gap
///         later and less surely.
///     </para>
///     <para>
///         Nothing the LIBRARY wrote is here. A refusal's sentence, an option's description, a
///         theme's name and every measurement come from the engine and are shown as it wrote
///         them (§6.4, §10.4) — so a reader on the French page meets a French page whose report
///         speaks the library's language, which §6.3 says plainly rather than leaves to be found.
///     </para>
///     <para>
///         A sentence with a code span or an emphasis in it is split at that point rather than
///         carrying markup. The site's own tables refuse that treatment because fragments cannot
///         be reordered by a translator; here there are three such sentences and the inserted
///         part sits in the middle in both languages, so the cost is paid and named rather than
///         hidden.
///     </para>
/// </remarks>
internal sealed record PlaygroundCopy {

    /// <summary>The tag this language spells numbers with. A separator is part of a language.</summary>
    internal required string Locale { get; init; }

    internal required string Playground { get; init; }
    internal required string DrawnByTheEngine { get; init; }
    internal required string DrawAnother { get; init; }
    internal required string ChooseATheme { get; init; }
    internal required string CatalogueDidNotLoad { get; init; }

    internal required string ThemesHeading { get; init; }
    internal required string ThemesLeadBefore { get; init; }
    internal required string ThemesLeadAfter { get; init; }

    internal required string OptionsHeading { get; init; }
    internal required string OptionsLead { get; init; }

    internal required string YourThemeHeading { get; init; }
    internal required string YourThemeLead { get; init; }
    internal required string ThemePlaceholder { get; init; }
    internal required string Measure { get; init; }
    internal required string Measuring { get; init; }

    internal required string AcceptedAsItIs { get; init; }
    internal required string AcceptedWaived { get; init; }
    internal required string WouldBeRefused { get; init; }
    internal required string NothingToMeasure { get; init; }

    internal required string Combinations { get; init; }
    internal required string LongestSlug { get; init; }
    internal required string ExposureIs { get; init; }
    internal required string LeastExposed { get; init; }
    internal required string MostExposed { get; init; }
    internal required string DuplicatedNouns { get; init; }
    internal required string UnreachableCategories { get; init; }
    internal required string Nouns { get; init; }
    internal required string Beside { get; init; }

    internal required string Rule { get; init; }
    internal required string WorstCase { get; init; }
    internal required string Limit { get; init; }
    internal required string Margin { get; init; }
    internal required string Subject { get; init; }

    internal required string TakeASampleApart { get; init; }
    internal required string TakingApart { get; init; }
    internal required string DrawnAndTakenApart { get; init; }
    internal required string EveryTermStood { get; init; }
    internal required string HoldATermNotAllowed { get; init; }

    internal required string ReachableAfter { get; init; }
    internal required string Everything { get; init; }
    internal required string WhatThisSays { get; init; }

    /// <summary>A noun the theme does not carry at all.</summary>
    internal required Func<string, string> NotANoun { get; init; }

    /// <summary>A term standing in front of a noun it never reaches.</summary>
    internal required Func<string, string, string> CannotStandBefore { get; init; }

    /// <summary>The character this language puts between groups of three digits.</summary>
    internal required string GroupSeparator { get; init; }

    /// <summary>
    ///     A figure, spelled the way this language spells figures.
    /// </summary>
    /// <remarks>
    ///     <para>
    ///         GROUPED BY HAND, and not as an optimisation. The playground is published with
    ///         <c>InvariantGlobalization</c> (Directory.Build.props), which is what keeps ICU's
    ///         data out of a payload §13.3 budgets — and in that mode
    ///         <c>CultureInfo.GetCultureInfo("en")</c> throws
    ///         <c>CultureNotFoundException</c>.
    ///     </para>
    ///     <para>
    ///         It did throw, on the first render, and took the whole component down with it: the
    ///         page loaded, the theme list stayed empty, the draw button stayed disabled and
    ///         nothing was ever drawn. Nine browser checks caught it. Nothing before them could
    ///         have — a culture name is valid C#, compiles, and works on any server.
    ///     </para>
    ///     <para>
    ///         The separators are the ones <c>Number.toLocaleString</c> returns for the same
    ///         locales, so a figure read on a page and the same figure read here are spelled
    ///         identically: a comma for English, a narrow no-break space (U+202F) for French.
    ///     </para>
    /// </remarks>
    internal string Figure(long value) {
        string digits = value.ToString(System.Globalization.CultureInfo.InvariantCulture);
        bool negative = digits.StartsWith('-');

        if (negative) { digits = digits[1..]; }

        System.Text.StringBuilder grouped = new();

        for (int index = 0; index < digits.Length; index += 1) {
            if (index > 0 && (digits.Length - index) % 3 == 0) { grouped.Append(GroupSeparator); }

            grouped.Append(digits[index]);
        }

        return negative ? $"-{grouped}" : grouped.ToString();
    }

    #region Static members

    private static readonly PlaygroundCopy English = new() {
        Locale = "en",
        GroupSeparator = ",",
        Playground = "Playground",
        DrawnByTheEngine = "Drawn in your browser, by the engine itself",
        DrawAnother = "Draw another",
        ChooseATheme = "Choose at least one theme.",
        CatalogueDidNotLoad = "The catalogue did not load: ",
        ThemesHeading = "Themes",
        ThemesLeadBefore = "The catalogue's themes, at the tag this site was built from. Pick more "
                         + "than one and the engine draws from all of them at once, exactly as ",
        ThemesLeadAfter = " repeated does.",
        OptionsHeading = "Options",
        OptionsLead = "The options the command line offers, read from the command itself rather "
                    + "than retyped here. An option is off until you turn it on, as a flag is "
                    + "until you type it, and the words describing each one are the command's own.",
        YourThemeHeading = "Your theme",
        YourThemeLead = "Open a theme file, or paste one. It is read here, in this page: it is "
                      + "sent nowhere, saved nowhere, and known to nobody. There is no server to "
                      + "send it to. For the same reason a theme you opened cannot be shared by "
                      + "its address — sharing it would mean transmitting it.",
        ThemePlaceholder = "{ \"nouns\": [...], \"adjectives\": [...] }",
        Measure = "Measure this theme",
        Measuring = "Measuring…",
        AcceptedAsItIs = "is accepted as it is.",
        AcceptedWaived = "is accepted once the size floors are set aside \u2014 it is too small "
                       + "to be offered, and everything else about it holds.",
        WouldBeRefused = "would be refused.",
        NothingToMeasure = "There is nothing to measure yet.",
        Combinations = "Combinations",
        LongestSlug = "Longest slug",
        ExposureIs = "An adjective is exposed as widely as the nouns that can draw it.",
        LeastExposed = "Least exposed adjective",
        MostExposed = "Most exposed adjective",
        DuplicatedNouns = "Duplicated nouns",
        UnreachableCategories = "Unreachable categories",
        Nouns = " nouns",
        Beside = " beside ",
        Rule = "Rule",
        WorstCase = "Worst case",
        Limit = "Limit",
        Margin = "Margin",
        Subject = "Subject",
        TakeASampleApart = "Take a sample apart",
        TakingApart = "Taking slugs apart…",
        DrawnAndTakenApart = " slugs drawn and taken apart.",
        EveryTermStood = "Every term stood where the file allows it.",
        HoldATermNotAllowed = "of them hold a term the file does not allow there.",
        ReachableAfter = " distinct slugs are possible with these options.",
        Everything = "Nothing you choose here leaves your browser, and there is no second "
                   + "generator: the engine on this page is the one the command runs.",
        WhatThisSays = "This says whether the file holds together with what it declares. It does "
                     + "not say whether the theme reads well — that is a reading, and nothing "
                     + "here replaces it.",
        NotANoun = subject => $"\u201c{subject}\u201d is not a noun of the theme",
        CannotStandBefore = (before, subject) =>
            $"{before} cannot stand in front of \u201c{subject}\u201d",
    };

    private static readonly PlaygroundCopy French = new() {
        Locale = "fr",
        GroupSeparator = "\u202f",
        Playground = "Playground",
        DrawnByTheEngine = "Tiré dans votre navigateur, par le moteur lui-même",
        DrawAnother = "Tirer encore",
        ChooseATheme = "Choisissez au moins un thème.",
        CatalogueDidNotLoad = "Le catalogue n’a pas chargé : ",
        ThemesHeading = "Thèmes",
        ThemesLeadBefore = "Les thèmes du catalogue, au tag depuis lequel ce site a été "
                         + "construit. Cochez-en plusieurs et le moteur tire de tous à la fois, "
                         + "comme lorsque vous passez l’option ",
        ThemesLeadAfter = " plusieurs fois.",
        OptionsHeading = "Options",
        OptionsLead = "Les options qu’offre la ligne de commande, lues depuis la commande "
                    + "elle-même plutôt que recopiées ici. Une option est éteinte tant que vous "
                    + "ne l’allumez pas, comme un drapeau tant que vous ne le tapez pas, et les "
                    + "mots qui décrivent chacune sont ceux de la commande.",
        YourThemeHeading = "Votre thème",
        YourThemeLead = "Ouvrez un fichier de thème, ou collez-en un. Il est lu ici, dans cette "
                      + "page : il n’est envoyé nulle part, enregistré nulle part, connu de "
                      + "personne. Il n’y a aucun serveur à qui l’envoyer. Pour la même raison, "
                      + "un thème que vous avez ouvert ne peut pas se partager par son adresse — "
                      + "le partager voudrait dire le transmettre.",
        ThemePlaceholder = "{ \"nouns\": [...], \"adjectives\": [...] }",
        Measure = "Mesurer ce thème",
        Measuring = "Mesure en cours…",
        AcceptedAsItIs = "est accepté tel quel.",
        AcceptedWaived = "est accepté dès que les planchers de taille sont écartés \u2014 il "
                       + "est trop petit pour être proposé, et tout le reste tient.",
        WouldBeRefused = "serait refusé.",
        NothingToMeasure = "Il n’y a rien à mesurer pour l’instant.",
        Combinations = "Combinaisons",
        LongestSlug = "Le plus long slug",
        ExposureIs = "Un adjectif est exposé à la mesure des noms qui peuvent le tirer.",
        LeastExposed = "Adjectif le moins exposé",
        MostExposed = "Adjectif le plus exposé",
        DuplicatedNouns = "Noms en double",
        UnreachableCategories = "Catégories inatteignables",
        Nouns = " noms",
        Beside = " à côté de ",
        Rule = "Règle",
        WorstCase = "Pire cas",
        Limit = "Limite",
        Margin = "Marge",
        Subject = "Sujet",
        TakeASampleApart = "Décomposer un échantillon",
        TakingApart = "Décomposition en cours…",
        DrawnAndTakenApart = " slugs tirés et décomposés.",
        EveryTermStood = "Chaque terme était à une place que le fichier autorise.",
        HoldATermNotAllowed = "d’entre eux portent un terme que le fichier n’autorise pas là.",
        ReachableAfter = " slugs distincts sont possibles avec ces options.",
        Everything = "Rien de ce que vous choisissez ici ne quitte votre navigateur, et il n’y "
                   + "a pas de second générateur : le moteur de cette page est celui que la "
                   + "commande exécute.",
        WhatThisSays = "Ceci dit si le fichier tient avec ce qu’il déclare. Cela ne dit pas si le "
                     + "thème se lit bien — cela se lit, et rien ici ne le remplace.",
        NotANoun = subject => $"« {subject} » n\u2019est pas un nom du thème",
        CannotStandBefore = (before, subject) =>
            $"{before} ne peut pas se placer devant « {subject} »",
    };

    /// <summary>
    ///     The language the page was opened in. Handed over by the site (§6.6), never read from
    ///     the browser: a reader chose their language by being on a French page, and reading
    ///     theirs instead would be the negotiation §6.1 refuses.
    /// </summary>
    internal static PlaygroundCopy For(string? language) {
        return language is "fr" ? French : English;
    }

    #endregion

}

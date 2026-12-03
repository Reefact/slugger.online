import { readFileSync } from 'node:fs';

import { expect, test } from '@playwright/test';

/**
 * The playground has to RUN. Everything else about it is readable from the artefact; this
 * is not. A trimmed WebAssembly build whose embedded theme resources were removed still
 * publishes, still loads, and draws nothing — and it fails nowhere but here (§10.8).
 */
test('the playground boots and draws a slug from the real engine', async ({ page }) => {
    await page.goto('/playground/');

    const slug = page.locator('[data-slug]');

    // The runtime download is the slow part of a cold start, so this waits for a value
    // rather than for a load event.
    await expect(slug).not.toBeEmpty({ timeout: 90_000 });

    const first = (await slug.textContent())?.trim() ?? '';

    // A slug is at least two words joined by a separator. Asserting the shape rather than a
    // value: the value is drawn, and pinning one would be writing a slug by hand (§14.3).
    expect(first).toMatch(/^[\p{L}\p{N}]+[-_][\p{L}\p{N}]/u);

    // Drawing again must be able to produce something else. Ten presses on a theme with
    // tens of thousands of combinations: a generator that returned a constant would fail,
    // and the odds of ten identical draws are not worth writing down.
    const seen = new Set<string>([first]);

    for (let i = 0; i < 10; i += 1) {
        await page.getByRole('button', { name: 'Draw another' }).click();
        seen.add(((await slug.textContent()) ?? '').trim());
    }

    expect(seen.size).toBeGreaterThan(1);
});

/**
 * §10.2 asks for the CATALOGUE's themes, not the three the package embeds, and the ones it
 * does not embed arrive as published files fetched at run time. Nothing in the artefact can
 * say whether that fetch happens and whether the engine accepts what comes back: a file
 * served as the wrong type, a policy that refuses the request, a theme the parser rejects
 * all publish, all load, and all draw nothing. Only a rendered page says it.
 */
test('a theme the package does not embed is fetched and drawn, and an option changes the slug', async ({ page }) => {
    await page.goto('/playground/');
    await expect(page.locator('[data-slug]')).not.toBeEmpty({ timeout: 90_000 });

    const themes = page.getByRole('region', { name: 'Themes' });

    // Which themes exist is the library's fact, not this repository's (§2), so the one to
    // exercise is read from the manifest the build published rather than written here.
    const manifest: { name: string; origin: string }[] = await page.evaluate(() =>
        fetch('themes/index.json').then(response => response.json()),
    );

    const mirrored = manifest.find(theme => theme.origin !== 'embedded');
    const embedded = manifest.find(theme => theme.origin === 'embedded');

    expect(mirrored, 'the catalogue holds a theme the package does not embed').toBeTruthy();
    expect(embedded, 'the catalogue holds a theme the package embeds').toBeTruthy();
    await expect(themes.getByRole('checkbox')).toHaveCount(manifest.length);

    // Everything off but the repository theme, so the draw that follows can only have come
    // through the fetch and SluggerTheme.LoadFromJson.
    for (const theme of manifest) {
        await themes.getByRole('checkbox', { name: theme.name, exact: true })
            .setChecked(theme.name === mirrored!.name);
    }

    await expect(page.locator('[data-refusal]')).toHaveCount(0);
    await expect(page.locator('[data-slug]')).not.toBeEmpty();

    // An option is off until it is turned on, as a flag is until it is typed (§10.5). The
    // label is the command's own template, so matching on the flag is matching on what the
    // library wrote.
    const options = page.getByRole('region', { name: 'Options' });

    await options.getByRole('checkbox', { name: '--casing' }).check();
    await options.getByRole('combobox').selectOption('Snake');
    await expect(page.locator('[data-slug]')).toContainText('_');

    await options.getByRole('combobox').selectOption('Kebab');
    await expect(page.locator('[data-slug]')).toContainText('-');
});

/**
 * §10.2's second use, and §4 calls its reader the best-served audience of this site. An
 * author opens a file and is told, by the engine the command runs, every reason it would be
 * refused — and is measured anyway, which is the case that matters.
 *
 * The theme used is the one §14.4 already keeps refused on purpose, so nothing is invented
 * here and nothing has to stay refused by coincidence.
 */
test('a theme the visitor opens is refused with its reasons, measured, and drawn once waived', async ({ page }) => {
    await page.goto('/playground/');
    await expect(page.locator('[data-slug]')).not.toBeEmpty({ timeout: 90_000 });

    const yours = page.getByRole('region', { name: 'Your theme' });
    const hasty = readFileSync('apps/site/src/themes/hasty.json', 'utf8');

    // Pasted, not typed. A theme runs to hundreds of kilobytes, and driving that through the
    // input pipeline a character at a time takes minutes and exercises nothing: what a reader
    // does is put the text in and leave the field, which is these two lines.
    const paste = (text: string) =>
        yours.locator('textarea').evaluate((node: HTMLTextAreaElement, value: string) => {
            node.value = value;
            node.dispatchEvent(new Event('change', { bubbles: true }));
        }, text);

    await paste(hasty);
    await yours.getByRole('button', { name: 'Measure this theme' }).click();

    await expect(page.locator('[data-verdict]')).toHaveAttribute('data-verdict', 'refused');

    const reasons = page.locator('[data-reasons] li');
    await expect(reasons.first()).toBeVisible();

    // §10.4 — a terminal may say which flag to correct, because its reader has just typed
    // one. A page may not: its reader may have installed nothing at all, which is exactly
    // what §10.2 promises them. An em dash the library wrote must survive, so this looks for
    // a flag and not for two hyphens.
    expect(await page.locator('[data-reasons]').innerText()).not.toMatch(/--[a-z]/);

    // Measured even while refused: an author wants to know by how much, not only that.
    await expect(page.locator('.margins tbody tr').first()).toBeVisible();

    // The floors lift for a file still being written, and that is all they lift. This theme is
    // refused for its size AND for naming a category it does not declare; waiving the first
    // must not whitewash the second, or the waiver would be telling an author their file is
    // further along than it is.
    const counted = await reasons.count();

    await yours.getByRole('checkbox', { name: '--allow-small-theme' }).check();
    await expect(reasons).not.toHaveCount(counted);
    expect(await reasons.count()).toBeLessThan(counted);
    await expect(page.locator('[data-verdict]')).toHaveAttribute('data-verdict', 'refused');

    // A theme that does load is drawn without leaving the page (§10.2). Taken from the
    // artefact rather than written here: a theme invented for a test is still an invented
    // theme (§5.6).
    await paste(readFileSync('dist/playground/themes/cocktails.json', 'utf8'));
    await yours.getByRole('button', { name: 'Measure' }).click();

    await expect(page.locator('[data-verdict]')).toHaveAttribute('data-verdict', 'accepted');
    await expect(page.locator('[data-slug]')).not.toBeEmpty();
    await expect(page.locator('[data-refusal]')).toHaveCount(0);

    // §3.7's one mechanical phase, on a theme that went through the protocol: thousands of
    // draws taken apart against the file's own declarations, and nothing to report. That the
    // filter can report anything at all is what tools/protocol asserts at build time — this
    // is the half only a browser can say, since the sample is drawn in one.
    await yours.getByRole('button', { name: 'Take a sample apart' }).click();

    const sample = page.locator('[data-sample]');

    await expect(sample).toBeVisible({ timeout: 120_000 });
    await expect(sample).toContainText('slugs drawn and taken apart');
    await expect(sample).toContainText('Every term stood where the file allows it');
    await expect(page.locator('[data-faults]')).toHaveCount(0);
});

/**
 * §10.2 promises an author enough to draw with their theme "including by lifting the floors
 * for a file still being written". Nothing asserted that lifting them can make a theme
 * drawable at all: the refused theme stays refused for a reason no waiver reaches, and the
 * theme drawn afterwards already loaded under the ordinary rules.
 *
 * The theme here is a published one with its nouns cut down — derived mechanically from the
 * artefact, the way the narrative derives its flat theme, rather than written by hand. What
 * is left is refused only for its size, which is exactly the file an author has at the point
 * where this matters to them.
 */
test('waiving the floors makes a theme refused only for its size drawable', async ({ page }) => {
    await page.goto('/playground/');
    await expect(page.locator('[data-slug]')).not.toBeEmpty({ timeout: 90_000 });

    const published = JSON.parse(readFileSync('dist/playground/themes/cocktails.json', 'utf8'));
    const small = JSON.stringify({ ...published, nouns: published.nouns.slice(0, 3) });

    const yours = page.getByRole('region', { name: 'Your theme' });

    await yours.locator('textarea').evaluate((node: HTMLTextAreaElement, value: string) => {
        node.value = value;
        node.dispatchEvent(new Event('change', { bubbles: true }));
    }, small);
    await yours.getByRole('button', { name: 'Measure' }).click();

    await expect(page.locator('[data-verdict]')).toHaveAttribute('data-verdict', 'refused');

    const reasons = page.locator('[data-reasons] li');
    const counted = await reasons.count();

    expect(counted).toBeGreaterThan(0);

    await yours.getByRole('checkbox', { name: '--allow-small-theme' }).check();

    // Every reason it had was a floor, so the waiver clears all of them — and the theme is
    // then drawable, which is the half §10.2 asks for and nothing asserted.
    await expect(page.locator('[data-verdict]')).toHaveAttribute('data-verdict', 'waived');
    await expect(reasons).toHaveCount(0);
    await expect(page.locator('[data-slug]')).not.toBeEmpty();
    await expect(page.locator('[data-refusal]')).toHaveCount(0);
});

/**
 * A draw that waits on a theme's file suspends, and the visitor goes on choosing. The draw
 * that starts last must be the one that publishes — but the one that FINISHES last is
 * whichever fetch returns first, so an older draw can resume afterwards and put a slug on
 * screen for a theme nobody has chosen any more.
 */
test('a draw left behind by a newer one publishes nothing', async ({ page }) => {
    // Only a theme's own file, never the manifest the page needs to start at all.
    await page.route(/\/playground\/themes\/(?!index\.json)[^/]+\.json$/, async route => {
        await new Promise(resolve => { setTimeout(resolve, 1_500); });
        await route.continue();
    });

    await page.goto('/playground/');
    await expect(page.locator('[data-slug]')).not.toBeEmpty({ timeout: 90_000 });

    const themes = page.getByRole('region', { name: 'Themes' });
    const manifest: { name: string; origin: string }[] = await page.evaluate(() =>
        fetch('themes/index.json').then(response => response.json()),
    );

    const fetched = manifest.find(theme => theme.origin !== 'embedded')!;

    // Choosing it suspends a draw on its file; clearing the selection starts another that
    // finishes first. The suspended one resumes last, and must publish nothing.
    await themes.getByRole('checkbox', { name: fetched.name, exact: true }).check();

    for (const box of await themes.getByRole('checkbox').all()) {
        await box.uncheck();
    }

    await expect(page.locator('[data-refusal]')).toContainText('Choose at least one theme');

    // Long enough for the delayed file to have arrived and the older draw to have resumed.
    await page.waitForTimeout(3_000);

    await expect(page.locator('[data-refusal]')).toContainText('Choose at least one theme');
    await expect(page.locator('[data-slug]')).toBeEmpty();
});

/**
 * The same race, with the file failing to arrive instead of arriving late. A superseded
 * draw's FAILURE has to be discarded exactly as its success is: an exception that escapes
 * here reaches the event handler that awaited it, and the visitor gets an unhandled error
 * rather than a page that simply carried on.
 */
test('a draw left behind by a newer one swallows its own failure', async ({ page }) => {
    const errors: string[] = [];

    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => {
        // Failing a request on purpose makes the browser log that the request failed. That is
        // the network reporting the request, not the application reporting a fault, and it
        // would be there whatever the component did with it. Everything else is kept, which
        // is what an exception escaping a Blazor event handler writes.
        if (message.type() === 'error' && !message.text().includes('Failed to load resource')) {
            errors.push(message.text());
        }
    });

    await page.route(/\/playground\/themes\/(?!index\.json)[^/]+\.json$/, async route => {
        await new Promise(resolve => { setTimeout(resolve, 1_500); });
        await route.fulfill({ status: 503, body: 'no' });
    });

    await page.goto('/playground/');
    await expect(page.locator('[data-slug]')).not.toBeEmpty({ timeout: 90_000 });

    const themes = page.getByRole('region', { name: 'Themes' });
    const manifest: { name: string; origin: string }[] = await page.evaluate(() =>
        fetch('themes/index.json').then(response => response.json()),
    );

    const fetched = manifest.find(theme => theme.origin !== 'embedded')!;

    await themes.getByRole('checkbox', { name: fetched.name, exact: true }).check();

    for (const box of await themes.getByRole('checkbox').all()) {
        await box.uncheck();
    }

    await expect(page.locator('[data-refusal]')).toContainText('Choose at least one theme');

    // Long enough for the failing request to have come back and the older draw to have
    // resumed into its catch.
    await page.waitForTimeout(3_000);

    await expect(page.locator('[data-refusal]')).toContainText('Choose at least one theme');
    expect(errors, `the superseded draw reported: ${errors.join(' | ')}`).toHaveLength(0);

    // And the page still draws, which an unhandled error would not have left it able to do.
    const embedded = manifest.find(theme => theme.origin === 'embedded')!;

    await themes.getByRole('checkbox', { name: embedded.name, exact: true }).check();
    await expect(page.locator('[data-slug]')).not.toBeEmpty();
});

/**
 * The file picker, which the tests above never touch: they paste. A file past the cap throws
 * before the theme can be measured, and an exception leaving a Blazor event handler is an
 * unhandled error and a page the visitor can do nothing more with.
 */
test('a file too large to read is refused, and the page still works', async ({ page }) => {
    await page.goto('/playground/');
    await expect(page.locator('[data-slug]')).not.toBeEmpty({ timeout: 90_000 });

    const yours = page.getByRole('region', { name: 'Your theme' });
    const picker = yours.locator('input[type="file"]');

    await picker.setInputFiles({
        name: 'enormous.json',
        mimeType: 'application/json',
        buffer: Buffer.alloc(3 * 1024 * 1024, ' '),
    });

    await expect(page.locator('[data-refusal]')).toBeVisible();
    await expect(page.locator('[data-report]')).toHaveCount(0);

    // Still usable: a theme opened afterwards is read and measured as if nothing had happened.
    await picker.setInputFiles('apps/site/src/themes/hasty.json');

    await expect(page.locator('[data-verdict]')).toHaveAttribute('data-verdict', 'refused');
    await expect(page.locator('[data-reasons] li').first()).toBeVisible();
});

/**
 * §6.6 — the playground cannot take a second prefix, so it is handed its language by the page
 * that opens it. Nothing here negotiates: the address decides, never the browser (§6.1).
 */
test('the playground speaks the language the site opened it in', async ({ page }) => {
    await page.goto('/playground/?lang=fr');
    await expect(page.locator('[data-slug]')).not.toBeEmpty({ timeout: 90_000 });

    // index.html is one file serving both languages, so the document says which it is only
    // once the application has read the address.
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');

    await expect(page.getByRole('button', { name: 'Tirer encore' })).toBeVisible();
    await expect(page.getByRole('region', { name: 'Votre thème' })).toBeVisible();

    // And what the LIBRARY wrote is not translated (§6.3, §6.4): the option descriptions are
    // the command's own, in the command's language, on a French page.
    const options = page.getByRole('region', { name: 'Options' });

    await expect(options.getByRole('checkbox', { name: '--casing' })).toBeVisible();

    // The address decides and the browser does not: the bare address is English even here.
    await page.goto('/playground/');
    await expect(page.locator('[data-slug]')).not.toBeEmpty({ timeout: 90_000 });
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('button', { name: 'Draw another' })).toBeVisible();
});

test('the home page shows a slug without loading the .NET runtime', async ({ page }) => {
    // §12.1 and §9.8: a visitor who only reads the presentation never pays for the runtime.
    const framework: string[] = [];
    page.on('request', (request) => {
        if (request.url().includes('_framework/')) {
            framework.push(request.url());
        }
    });

    await page.goto('/');

    // The slug on the landing page was drawn at build time by the real engine (§14.3).
    await expect(page.locator('.slug')).not.toBeEmpty();

    expect(framework).toEqual([]);
});

test('nothing is wider than the viewport at phone width', async ({ page }) => {
    // §13.4. Checked on the rendered page, because no file says it.
    await page.setViewportSize({ width: 360, height: 800 });

    for (const path of ['/', '/playground/']) {
        await page.goto(path);
        const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, `${path} scrolls horizontally`).toBeLessThanOrEqual(1);
    }
});

/**
 * THE THEME CATALOGUE — §7.6.
 *
 * These pages are static, so most of what they must satisfy is readable from the artefact
 * and lives in verify-output.sh. What only a rendered page can say is below.
 */
test('the catalogue lists themes, and every card leads to its page', async ({ page }) => {
    await page.goto('/themes/');

    const cards = page.locator('.theme-card');
    await expect(cards).not.toHaveCount(0);

    // Grouped by what a theme asks of its reader, not by where its file lives.
    await expect(page.getByRole('heading', { name: 'Ready to use' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Registered first' })).toBeVisible();

    const links = await page.locator('.theme-card h3 a').evaluateAll((as) =>
        as.map((a) => (a as HTMLAnchorElement).getAttribute('href') ?? ''),
    );

    expect(links.length).toBeGreaterThan(0);

    // Every card's target really exists. A catalogue page that linked to a 404 would be the
    // one place the site promises something it does not have.
    for (const href of links) {
        const response = await page.request.get(href);
        expect(response.status(), `${href} is not served`).toBe(200);
    }
});

test("a theme's page is keyed on its file name and shows the engine's own figures", async ({ page }) => {
    // The file name, deliberately, while the page's heading shows the declared title —
    // §7.6's first trap. If the route were keyed on the title this address would 404.
    await page.goto('/themes/jazz/');

    await expect(page.locator('.score')).toBeVisible();

    // One row per rule the engine applied, each with a worst case, a limit, a margin and the
    // subject the worst case was measured on.
    const rows = page.locator('.score tbody tr');
    await expect(rows).not.toHaveCount(0);

    const firstRow = rows.first();
    await expect(firstRow.locator('td')).toHaveCount(4);

    // The margin's sign is written out, so the colour is never the only thing saying it
    // (§13.4) — and it is ADJACENT to its number. "+ 4,506" reads as two things; the sign
    // belongs to the figure. Addressed by position rather than with `.last()`: the subject
    // column now sits behind it.
    await expect(page.locator('.score tbody tr').first().locator('td').nth(2))
        .toHaveText(/^\s*[+-][0-9]/);

    // §6.7 — the subject has its OWN cell. It used to be printed inside the worst case, next
    // to the figure, with no column saying what it was, which is the defect this guards: a
    // worst-case cell holds a figure and nothing else.
    for (const cell of await page.locator('.score tbody tr').all()) {
        await expect(cell.locator('td').first()).toHaveText(/^[0-9][0-9,]*$/);
    }

    // Samples drawn at build time by the engine, in the theme's own style.
    await expect(page.locator('.samples-wide li')).not.toHaveCount(0);
});

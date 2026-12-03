/**
 * The copy buttons, and the only place an install event is raised — §7.1, §15.2.
 *
 * Progressive enhancement: the command is readable and selectable without this script, and
 * the button is only ADDED when it can work. §5.7 asks that nothing visible lead nowhere,
 * and a copy button that does nothing because the clipboard is unavailable is exactly that.
 *
 * ITS WORDS COME FROM THE PAGE, not from here. They were written into this file, which
 * §6.2's check does not read — it reads `.astro` and `.razor` — so the French page rendered
 * a French install box with an English button in it, and nothing said so. The page puts them
 * on the slot as data attributes; the policy allows no inline script to carry them (§13.2),
 * and a second fetch for three words would be worse than either.
 */
import { report } from './measure';

const canCopy = typeof navigator !== 'undefined' && typeof navigator.clipboard?.writeText === 'function';

if (canCopy) {
    for (const slot of document.querySelectorAll<HTMLElement>('[data-command]')) {
        const command = slot.textContent?.trim() ?? '';
        const placement = slot.dataset.placement ?? '';
        const variant = slot.dataset.variant ?? '';
        const label = slot.dataset.copy ?? '';
        const copied = slot.dataset.copied ?? '';
        const describe = slot.dataset.copyLabel ?? '';

        // No words, no button: a slot that lost them would otherwise grow one reading
        // "undefined", and §5.7 would rather it grew nothing.
        if (command === '' || placement === '' || label === '' || copied === '') {
            continue;
        }

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'copy';
        button.textContent = label;
        button.setAttribute('aria-label', describe);

        button.addEventListener('click', () => {
            void navigator.clipboard.writeText(command).then(
                () => {
                    button.textContent = copied;
                    // The live region announces it; the word changing is for everyone else.
                    window.setTimeout(() => {
                        button.textContent = label;
                    }, 2000);

                    // The variant says WHICH half was taken: the engine and the command do
                    // not say the same thing about the reader who took them (§15.2).
                    report('install-copied', placement, variant);
                },
                () => undefined,
            );
        });

        slot.after(button);
    }
}

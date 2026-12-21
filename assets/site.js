const root = document.documentElement;
const themeSelect = document.querySelector('[data-theme-select]');

if (themeSelect) {
    themeSelect.value = root.dataset.theme ?? 'system';
    themeSelect.closest('[data-theme-control]').hidden = false;

    themeSelect.addEventListener('change', () => {
        const theme = themeSelect.value;
        if (theme === 'system') {
            delete root.dataset.theme;
        } else {
            root.dataset.theme = theme;
        }

        window.dispatchEvent(new Event('npit:theme'));
        try {
            localStorage.setItem('np-it.theme', theme);
        } catch {
            // Тема всё равно меняется на текущей странице.
        }
    });
}

const header = document.querySelector('[data-site-header]');
const menuButton = header?.querySelector('.menu-button');
const navigation = header?.querySelector('.site-nav');

if (menuButton && navigation) {
    const setMenuOpen = (open) => {
        menuButton.setAttribute('aria-expanded', String(open));
        header.dataset.menuOpen = String(open);
    };

    setMenuOpen(false);
    menuButton.hidden = false;

    menuButton.addEventListener('click', () => {
        setMenuOpen(menuButton.getAttribute('aria-expanded') === 'false');
    });

    navigation.addEventListener('click', (event) => {
        if (event.target.closest('a')) {
            setMenuOpen(false);
        }
    });

    header.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && header.dataset.menuOpen === 'true' && menuButton.getClientRects().length) {
            event.preventDefault();
            setMenuOpen(false);
            menuButton.focus();
        }
    });
}

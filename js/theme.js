document.addEventListener('DOMContentLoaded', () => {
    const themeDots = document.querySelectorAll('[data-set-theme]');
    const header = document.getElementById('site-header');
    const menuToggle = document.getElementById('menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('gymdesk-theme', theme);
        themeDots.forEach(dot => {
            dot.classList.toggle('active', dot.dataset.setTheme === theme);
        });
    }

    // Cargar tema guardado o carbon por defecto
    const savedTheme = localStorage.getItem('gymdesk-theme') || 'carbon';
    applyTheme(savedTheme);

    themeDots.forEach(dot => {
        dot.addEventListener('click', () => applyTheme(dot.dataset.setTheme));
    });

    // Efecto navbar al hacer scroll
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 30);
    }, { passive: true });

    // Menú móvil
    if (menuToggle && mobileDrawer) {
        menuToggle.addEventListener('click', () => {
            const open = mobileDrawer.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', open);
        });

        mobileDrawer.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileDrawer.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }
});

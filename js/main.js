/**
 * Animation au scroll : ajoute la classe .visible aux éléments .animate-on-scroll
 * lorsqu'ils entrent dans le viewport.
 */
(function () {
    var els = document.querySelectorAll('.animate-on-scroll');
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { rootMargin: '0px 0px -60px 0px', threshold: 0.1 });
    els.forEach(function (el) {
        observer.observe(el);
    });
})();

/**
 * Menu mobile : ouverture/fermeture au clic sur le bouton, sur les liens ou l’overlay.
 */
(function () {
    var toggle = document.querySelector('[data-mobile-nav-toggle]');
    var nav = document.querySelector('[data-mobile-nav]');
    var overlay = document.querySelector('[data-mobile-nav-overlay]');

    function openMenu() {
        if (nav) nav.classList.add('is-open');
        if (overlay) overlay.classList.add('is-open');
        if (toggle) {
            toggle.setAttribute('aria-expanded', 'true');
            toggle.querySelector('.material-symbols-outlined')?.setAttribute('aria-hidden', 'true');
        }
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        if (nav) nav.classList.remove('is-open');
        if (overlay) overlay.classList.remove('is-open');
        if (toggle) {
            toggle.setAttribute('aria-expanded', 'false');
        }
        document.body.style.overflow = '';
    }

    function isOpen() {
        return nav && nav.classList.contains('is-open');
    }

    if (toggle && nav) {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-controls', nav.id || 'nav-mobile');
        toggle.addEventListener('click', function () {
            if (isOpen()) closeMenu(); else openMenu();
        });
    }

    if (overlay) {
        overlay.addEventListener('click', closeMenu);
    }

    if (nav) {
        nav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', closeMenu);
        });
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && isOpen()) closeMenu();
    });
})();

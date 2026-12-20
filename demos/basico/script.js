// Norte Arquitectura — Demo Plan Básico (199€)
document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menuToggle');
    const siteNav = document.getElementById('siteNav');

    // Header scroll state
    const updateHeader = () => {
        if (window.scrollY > 48) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });

    // Mobile menu
    if (menuToggle && siteNav) {
        const closeMenu = () => {
            menuToggle.setAttribute('aria-expanded', 'false');
            siteNav.classList.remove('is-open');
        };

        menuToggle.addEventListener('click', () => {
            const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', String(!expanded));
            siteNav.classList.toggle('is-open', !expanded);
        });

        siteNav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeMenu();
        });
    }

    // Project category filter
    const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
    const projectCards = Array.from(document.querySelectorAll('.project-card'));

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            filterButtons.forEach((b) => {
                const active = b === btn;
                b.classList.toggle('is-active', active);
                b.setAttribute('aria-pressed', String(active));
            });

            projectCards.forEach((card) => {
                const match = filter === 'todos' || card.dataset.category === filter;
                card.classList.toggle('is-hidden', !match);
            });
        });
    });

    // Accessible Lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxMeta = document.getElementById('lightboxMeta');
    const lightboxDesc = document.getElementById('lightboxDesc');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxBackdrop = document.getElementById('lightboxBackdrop');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    const getVisibleTriggers = () =>
        Array.from(document.querySelectorAll('.project-card:not(.is-hidden) .project-trigger'));

    let currentIndex = 0;
    let lastFocus = null;

    const renderLightbox = (index) => {
        const triggers = getVisibleTriggers();
        if (!triggers.length) return;
        currentIndex = (index + triggers.length) % triggers.length;
        const trigger = triggers[currentIndex];
        lightboxImg.src = trigger.dataset.src;
        lightboxImg.alt = trigger.dataset.title;
        lightboxTitle.textContent = trigger.dataset.title;
        lightboxMeta.textContent = trigger.dataset.meta;
        lightboxDesc.textContent = trigger.dataset.desc;
    };

    const openLightbox = (trigger) => {
        const triggers = getVisibleTriggers();
        currentIndex = Math.max(0, triggers.indexOf(trigger));
        lastFocus = trigger;
        renderLightbox(currentIndex);
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
        lightboxClose.focus();
    };

    const closeLightbox = () => {
        lightbox.hidden = true;
        document.body.style.overflow = '';
        if (lastFocus) lastFocus.focus();
    };

    document.querySelectorAll('.project-trigger').forEach((trigger) => {
        trigger.addEventListener('click', () => openLightbox(trigger));
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', () => renderLightbox(currentIndex - 1));
    if (lightboxNext) lightboxNext.addEventListener('click', () => renderLightbox(currentIndex + 1));

    document.addEventListener('keydown', (e) => {
        if (lightbox.hidden) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') renderLightbox(currentIndex - 1);
        if (e.key === 'ArrowRight') renderLightbox(currentIndex + 1);
    });

    // Contact form validation & demo confirmation
    const form = document.getElementById('contactForm');
    const formError = document.getElementById('formError');
    const formSuccess = document.getElementById('formSuccess');
    const formSuccessText = document.getElementById('formSuccessText');
    const resetFormBtn = document.getElementById('resetFormBtn');

    if (form) {
        const formChildren = Array.from(form.children).filter((el) => el !== formSuccess);

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const nombre = form.nombre.value.trim();
            const telefono = form.telefono.value.trim();
            const email = form.email.value.trim();
            const mensaje = form.mensaje.value.trim();
            const tipo = form.tipo.value;

            if (!nombre || !telefono || !email || !mensaje) {
                formError.textContent = 'Por favor, completa todos los campos obligatorios.';
                formError.hidden = false;
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                formError.textContent = 'Introduce una dirección de correo electrónico válida.';
                formError.hidden = false;
                return;
            }

            formError.hidden = true;
            formChildren.forEach((el) => { el.hidden = true; });
            formSuccessText.textContent = `Gracias, ${nombre}. Hemos simulado el envío de tu solicitud de "${tipo}". En una web real, recibirías respuesta en menos de 24 horas laborables.`;
            formSuccess.hidden = false;
        });

        resetFormBtn.addEventListener('click', () => {
            form.reset();
            formSuccess.hidden = true;
            formChildren.forEach((el) => { el.hidden = false; });
            formError.hidden = true;
        });
    }

    // Demo bar dismiss & ?nodemo=1 support
    const demoBar = document.getElementById('kabbabeDemoBar');
    const demoClose = document.getElementById('demoBarClose');
    const hideDemoBar = () => {
        if (!demoBar) return;
        demoBar.hidden = true;
        document.body.classList.add('demo-bar-hidden');
    };

    if (new URLSearchParams(window.location.search).get('nodemo') === '1') {
        hideDemoBar();
    }
    if (demoClose) {
        demoClose.addEventListener('click', hideDemoBar);
    }
});

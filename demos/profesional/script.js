// Clínica Dental Sonríe — Demo Plan Profesional (499€ · 5 páginas)
document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu
    const menuToggle = document.getElementById('menuToggle');
    const siteNav = document.getElementById('siteNav');

    if (menuToggle && siteNav) {
        const closeMenu = () => {
            menuToggle.setAttribute('aria-expanded', 'false');
            siteNav.classList.remove('is-open');
        };

        menuToggle.addEventListener('click', () => {
            const open = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', String(!open));
            siteNav.classList.toggle('is-open', !open);
        });

        siteNav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeMenu();
        });
    }

    // Filter tabs (used on tratamientos.html and casos.html)
    document.querySelectorAll('[data-filter-group]').forEach((group) => {
        const buttons = Array.from(group.querySelectorAll('.tab-btn'));
        const targetSelector = group.dataset.filterGroup;
        const items = Array.from(document.querySelectorAll(targetSelector));

        buttons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;
                buttons.forEach((b) => {
                    const active = b === btn;
                    b.classList.toggle('is-active', active);
                    b.setAttribute('aria-pressed', String(active));
                });
                items.forEach((item) => {
                    const show = filter === 'todos' || item.dataset.category === filter;
                    item.classList.toggle('is-hidden', !show);
                });
            });
        });
    });

    // FAQ accordion (tratamientos.html)
    document.querySelectorAll('.faq-trigger').forEach((trigger) => {
        trigger.addEventListener('click', () => {
            const expanded = trigger.getAttribute('aria-expanded') === 'true';
            const panel = document.getElementById(trigger.getAttribute('aria-controls'));
            trigger.setAttribute('aria-expanded', String(!expanded));
            if (panel) panel.hidden = expanded;
        });
    });

    // Interactive appointment booking widget (contacto.html)
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        const slotButtons = Array.from(bookingForm.querySelectorAll('.slot-btn'));
        const slotInput = document.getElementById('citaHora');
        const dateInput = document.getElementById('citaFecha');
        const errorBox = document.getElementById('bookingError');
        const successBox = document.getElementById('bookingSuccess');
        const summaryBox = document.getElementById('bookingSummary');
        const resetBtn = document.getElementById('bookingReset');

        // Default date: tomorrow or next Monday
        if (dateInput && !dateInput.value) {
            const d = new Date();
            d.setDate(d.getDate() + 2);
            if (d.getDay() === 0) d.setDate(d.getDate() + 1);
            if (d.getDay() === 6) d.setDate(d.getDate() + 2);
            dateInput.value = d.toISOString().split('T')[0];
            dateInput.min = new Date().toISOString().split('T')[0];
        }

        slotButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                slotButtons.forEach((b) => {
                    b.classList.toggle('is-selected', b === btn);
                    b.setAttribute('aria-pressed', String(b === btn));
                });
                slotInput.value = btn.dataset.slot;
            });
        });

        const formFields = Array.from(bookingForm.children).filter((el) => el !== successBox);

        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const tratamiento = bookingForm.tratamiento.value;
            const fecha = bookingForm.fecha.value;
            const hora = slotInput.value;
            const nombre = bookingForm.nombre.value.trim();
            const telefono = bookingForm.telefono.value.trim();
            const email = bookingForm.email.value.trim();

            if (!fecha || !hora || !nombre || !telefono || !email) {
                errorBox.textContent = 'Por favor, elige fecha, franja horaria y completa tus datos de contacto.';
                errorBox.hidden = false;
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                errorBox.textContent = 'Introduce un correo electrónico válido.';
                errorBox.hidden = false;
                return;
            }

            errorBox.hidden = true;
            formFields.forEach((el) => { el.hidden = true; });
            summaryBox.innerHTML = `
                <div><strong>Paciente:</strong> ${escapeHtml(nombre)}</div>
                <div><strong>Tratamiento:</strong> ${escapeHtml(tratamiento)}</div>
                <div><strong>Fecha solicitada:</strong> ${escapeHtml(fecha)} a las ${escapeHtml(hora)}</div>
                <div><strong>Contacto:</strong> ${escapeHtml(telefono)} · ${escapeHtml(email)}</div>
            `;
            successBox.hidden = false;
        });

        resetBtn.addEventListener('click', () => {
            bookingForm.reset();
            slotInput.value = slotButtons[0] ? slotButtons[0].dataset.slot : '10:00';
            slotButtons.forEach((b, idx) => {
                b.classList.toggle('is-selected', idx === 0);
                b.setAttribute('aria-pressed', String(idx === 0));
            });
            successBox.hidden = true;
            formFields.forEach((el) => { el.hidden = false; });
        });
    }

    function escapeHtml(str) {
        return str.replace(/[&<>"']/g, (c) => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[c]));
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

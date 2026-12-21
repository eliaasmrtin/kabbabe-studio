// Norte Arquitectura — Demo Plan Básico (199€)
document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.classList.add('js-ready');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const header = document.getElementById('header');
    const scrollProgress = document.getElementById('scrollProgress');
    const menuToggle = document.getElementById('menuToggle');
    const siteNav = document.getElementById('siteNav');
    const navBackdrop = document.getElementById('navBackdrop');

    // Header scroll state & progress bar
    let scrollTicking = false;
    const updateHeader = () => {
        if (header) {
            header.classList.toggle('scrolled', window.scrollY > 48);
        }
        if (scrollProgress) {
            const docH = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
            scrollProgress.style.width = `${pct}%`;
        }
        scrollTicking = false;
    };
    updateHeader();
    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            requestAnimationFrame(updateHeader);
            scrollTicking = true;
        }
    }, { passive: true });

    // Scroll reveal choreography
    document.querySelectorAll('[data-reveal-stagger]').forEach((parent) => {
        Array.from(parent.children).forEach((child, idx) => {
            child.style.setProperty('--stagger-i', String(idx));
        });
    });

    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });

        document.querySelectorAll('[data-reveal], [data-reveal-stagger]').forEach((el) => {
            revealObserver.observe(el);
        });
    } else {
        document.querySelectorAll('[data-reveal], [data-reveal-stagger]').forEach((el) => el.classList.add('is-visible'));
    }

    // Active nav spy
    const spyLinks = Array.from(document.querySelectorAll('[data-spy-link]'));
    if ('IntersectionObserver' in window && spyLinks.length) {
        const spyObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const id = entry.target.dataset.spySection;
                spyLinks.forEach((a) => a.classList.toggle('is-current', a.dataset.spyLink === id));
            });
        }, { rootMargin: '-32% 0px -55% 0px' });
        document.querySelectorAll('[data-spy-section]').forEach((sec) => spyObserver.observe(sec));
    }

    // Subtle hero metric counter animation
    if (!prefersReducedMotion) {
        document.querySelectorAll('.metric-value[data-count-target]').forEach((el) => {
            const target = Number(el.dataset.countTarget);
            const prefix = el.dataset.countPrefix || '';
            const suffix = el.dataset.countSuffix || '';
            const start = performance.now();
            const duration = 900;
            const step = (now) => {
                const progress = Math.min(1, (now - start) / duration);
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
                if (progress < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        });
    }

    // Mobile menu with accessible backdrop and contrast fix
    const closeMenu = () => {
        if (!menuToggle || !siteNav) return;
        menuToggle.setAttribute('aria-expanded', 'false');
        siteNav.classList.remove('is-open');
        if (header) header.classList.remove('menu-open');
        if (navBackdrop) navBackdrop.hidden = true;
        document.body.style.overflow = '';
    };

    if (menuToggle && siteNav) {
        menuToggle.addEventListener('click', () => {
            const willOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
            menuToggle.setAttribute('aria-expanded', String(willOpen));
            siteNav.classList.toggle('is-open', willOpen);
            if (header) header.classList.toggle('menu-open', willOpen);
            if (navBackdrop) navBackdrop.hidden = !willOpen;
            document.body.style.overflow = willOpen ? 'hidden' : '';
        });

        siteNav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', closeMenu);
        });

        if (navBackdrop) {
            navBackdrop.addEventListener('click', closeMenu);
        }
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
                if (match) {
                    card.classList.remove('is-filtering');
                    void card.offsetWidth;
                    card.classList.add('is-filtering');
                }
            });
        });
    });

    // Interactive Before / After blueprint comparator
    const compareStage = document.getElementById('compareStage');
    const compareRange = document.getElementById('compareRange');
    if (compareStage && compareRange) {
        const updateSplit = (val) => {
            compareStage.style.setProperty('--split', `${val}%`);
        };
        compareRange.addEventListener('input', (e) => updateSplit(e.target.value));
        updateSplit(compareRange.value);
    }

    // Service 1-click budget pre-selection
    const tipoSelect = document.getElementById('tipo');
    const nombreInput = document.getElementById('nombre');
    const contactSection = document.getElementById('contacto');

    const jumpToQuoteWithTipo = (tipoVal) => {
        if (tipoSelect && tipoVal) {
            tipoSelect.value = tipoVal;
            tipoSelect.classList.add('is-highlighted');
            setTimeout(() => tipoSelect.classList.remove('is-highlighted'), 2000);
        }
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
        }
        if (nombreInput) {
            setTimeout(() => nombreInput.focus({ preventScroll: true }), prefersReducedMotion ? 40 : 450);
        }
    };

    document.querySelectorAll('[data-select-tipo]').forEach((cta) => {
        cta.addEventListener('click', (e) => {
            e.preventDefault();
            jumpToQuoteWithTipo(cta.dataset.selectTipo);
        });
    });

    // Accessible Lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxMeta = document.getElementById('lightboxMeta');
    const lightboxDesc = document.getElementById('lightboxDesc');
    const lightboxArea = document.getElementById('lightboxArea');
    const lightboxDuration = document.getElementById('lightboxDuration');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const lightboxQuoteBtn = document.getElementById('lightboxQuoteBtn');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxBackdrop = document.getElementById('lightboxBackdrop');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    const getVisibleTriggers = () =>
        Array.from(document.querySelectorAll('.project-card:not(.is-hidden) .project-trigger'));

    let currentIndex = 0;
    let lastFocus = null;
    let activeProjectTipo = 'Reforma integral';
    let closeLightboxTimer = null;

    const renderLightbox = (index, animateSwap = false) => {
        const triggers = getVisibleTriggers();
        if (!triggers.length) return;
        currentIndex = (index + triggers.length) % triggers.length;
        const trigger = triggers[currentIndex];
        activeProjectTipo = trigger.dataset.tipo || 'Reforma integral';

        const applyData = () => {
            lightboxImg.src = trigger.dataset.src;
            lightboxImg.alt = trigger.dataset.title;
            lightboxTitle.textContent = trigger.dataset.title;
            lightboxMeta.textContent = trigger.dataset.meta;
            lightboxDesc.textContent = trigger.dataset.desc;
            if (lightboxArea) lightboxArea.textContent = trigger.dataset.area || '—';
            if (lightboxDuration) lightboxDuration.textContent = trigger.dataset.duration || '—';
            if (lightboxCounter) {
                lightboxCounter.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(triggers.length).padStart(2, '0')}`;
            }
            lightboxImg.classList.remove('is-fading');
        };

        if (animateSwap && !prefersReducedMotion) {
            lightboxImg.classList.add('is-fading');
            setTimeout(applyData, 140);
        } else {
            applyData();
        }
    };

    const openLightbox = (trigger) => {
        if (!lightbox) return;
        clearTimeout(closeLightboxTimer);
        const triggers = getVisibleTriggers();
        currentIndex = Math.max(0, triggers.indexOf(trigger));
        lastFocus = trigger;
        renderLightbox(currentIndex, false);
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
        if (prefersReducedMotion) {
            lightbox.classList.add('is-open');
            lightboxClose.focus();
        } else {
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    lightbox.classList.add('is-open');
                    lightboxClose.focus();
                });
            });
        }
    };

    const closeLightbox = () => {
        if (!lightbox || lightbox.hidden) return;
        lightbox.classList.remove('is-open');
        document.body.style.overflow = '';
        if (prefersReducedMotion) {
            lightbox.hidden = true;
            if (lastFocus) lastFocus.focus();
            return;
        }
        closeLightboxTimer = setTimeout(() => {
            lightbox.hidden = true;
            if (lastFocus) lastFocus.focus();
        }, 280);
    };

    document.querySelectorAll('.project-trigger').forEach((trigger) => {
        trigger.addEventListener('click', () => openLightbox(trigger));
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', () => renderLightbox(currentIndex - 1, true));
    if (lightboxNext) lightboxNext.addEventListener('click', () => renderLightbox(currentIndex + 1, true));
    if (lightboxQuoteBtn) {
        lightboxQuoteBtn.addEventListener('click', () => {
            closeLightbox();
            setTimeout(() => jumpToQuoteWithTipo(activeProjectTipo), prefersReducedMotion ? 20 : 290);
        });
    }

    // Interactive WhatsApp Demo Popover
    const whatsappFab = document.getElementById('whatsappFab');
    const whatsappPopover = document.getElementById('whatsappPopover');
    const waPopClose = document.getElementById('waPopClose');
    const waPreviewMsg = document.getElementById('waPreviewMsg');
    const waSimulateBtn = document.getElementById('waSimulateBtn');
    const waPopStatus = document.getElementById('waPopStatus');
    const waGoFormBtn = document.getElementById('waGoFormBtn');
    const contactWaTrigger = document.getElementById('contactWaTrigger');
    let selectedWaTopic = 'Reforma integral';

    const WA_MESSAGES = {
        'Reforma integral': 'Hola, me gustaría pedir información y concertar una primera visita para una reforma integral.',
        'Obra nueva': 'Hola, tenemos una parcela y nos gustaría valorar un proyecto de vivienda de obra nueva.',
        'Interiorismo comercial': 'Hola, queremos reformar un local comercial y pedir presupuesto llave en mano.'
    };

    const setWaOpen = (open) => {
        if (!whatsappPopover || !whatsappFab) return;
        whatsappPopover.hidden = !open;
        whatsappFab.setAttribute('aria-expanded', String(open));
        if (open && waPopStatus) waPopStatus.hidden = true;
    };

    if (whatsappFab && whatsappPopover) {
        whatsappFab.addEventListener('click', () => setWaOpen(whatsappPopover.hidden));
        if (waPopClose) waPopClose.addEventListener('click', () => setWaOpen(false));
        if (contactWaTrigger) contactWaTrigger.addEventListener('click', () => setWaOpen(true));

        document.querySelectorAll('[data-wa-topic]').forEach((btn) => {
            btn.addEventListener('click', () => {
                selectedWaTopic = btn.dataset.waTopic;
                document.querySelectorAll('[data-wa-topic]').forEach((b) => b.classList.toggle('is-selected', b === btn));
                if (waPreviewMsg) waPreviewMsg.textContent = WA_MESSAGES[selectedWaTopic] || WA_MESSAGES['Reforma integral'];
                if (waPopStatus) waPopStatus.hidden = true;
            });
        });

        if (waSimulateBtn) {
            waSimulateBtn.addEventListener('click', () => {
                if (!waPopStatus) return;
                waPopStatus.textContent = `✓ Consulta demo enviada (${selectedWaTopic}). En la web real abriría WhatsApp directo con este mensaje.`;
                waPopStatus.hidden = false;
            });
        }

        if (waGoFormBtn) {
            waGoFormBtn.addEventListener('click', (e) => {
                e.preventDefault();
                setWaOpen(false);
                jumpToQuoteWithTipo(selectedWaTopic);
            });
        }
    }

    // Contact form validation, loading state & demo summary
    const form = document.getElementById('contactForm');
    const formError = document.getElementById('formError');
    const formSuccess = document.getElementById('formSuccess');
    const formSuccessText = document.getElementById('formSuccessText');
    const formSummary = document.getElementById('formSummary');
    const resetFormBtn = document.getElementById('resetFormBtn');
    const submitBtn = document.getElementById('submitBtn');

    const escHtml = (str) => String(str).replace(/[&<>"']/g, (c) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));

    if (form) {
        const formChildren = Array.from(form.children).filter((el) => el !== formSuccess);

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const nombre = form.nombre.value.trim();
            const telefono = form.telefono.value.trim();
            const email = form.email.value.trim();
            const mensaje = form.mensaje.value.trim();
            const tipo = form.tipo.value;
            const privacidad = form.privacidad ? form.privacidad.checked : true;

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
            if (!privacidad) {
                formError.textContent = 'Acepta la política de privacidad para continuar.';
                formError.hidden = false;
                return;
            }

            formError.hidden = true;
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span class="btn-spinner" aria-hidden="true"></span> Enviando solicitud...';
            }

            setTimeout(() => {
                formChildren.forEach((el) => { el.hidden = true; });
                formSuccessText.textContent = `Gracias, ${nombre}. Hemos simulado el envío de tu solicitud para "${tipo}". En una web real, recibirías respuesta en menos de 24 horas laborables.`;
                if (formSummary) {
                    formSummary.innerHTML = `
                        <div><strong>Contacto:</strong> ${escHtml(nombre)} · ${escHtml(telefono)}</div>
                        <div><strong>Email:</strong> ${escHtml(email)}</div>
                        <div><strong>Proyecto:</strong> ${escHtml(tipo)}</div>
                    `;
                }
                formSuccess.hidden = false;
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Solicitar primera visita';
                }
            }, prefersReducedMotion ? 40 : 480);
        });

        resetFormBtn.addEventListener('click', () => {
            form.reset();
            formSuccess.hidden = true;
            formChildren.forEach((el) => { el.hidden = false; });
            formError.hidden = true;
        });
    }

    // Demo bar, plan info sheet & ?nodemo=1 support
    const demoBar = document.getElementById('kabbabeDemoBar');
    const demoClose = document.getElementById('demoBarClose');
    const demoInfoBtn = document.getElementById('demoInfoBtn');
    const planSheet = document.getElementById('kabbabePlanSheet');
    const planSheetClose = document.getElementById('planSheetClose');

    const togglePlanSheet = (open) => {
        if (!planSheet || !demoInfoBtn) return;
        planSheet.hidden = !open;
        demoInfoBtn.setAttribute('aria-expanded', String(open));
    };

    if (demoInfoBtn && planSheet) {
        demoInfoBtn.addEventListener('click', () => togglePlanSheet(planSheet.hidden));
        if (planSheetClose) planSheetClose.addEventListener('click', () => togglePlanSheet(false));
        planSheet.querySelectorAll('[data-close-sheet]').forEach((link) => {
            link.addEventListener('click', () => togglePlanSheet(false));
        });
    }

    const hideDemoBar = () => {
        if (demoBar) demoBar.hidden = true;
        if (planSheet) planSheet.hidden = true;
        document.body.classList.add('demo-bar-hidden');
    };

    if (new URLSearchParams(window.location.search).get('nodemo') === '1') {
        hideDemoBar();
    }
    if (demoClose) {
        demoClose.addEventListener('click', hideDemoBar);
    }

    // Global click-outside & Escape handler
    document.addEventListener('click', (e) => {
        if (whatsappPopover && !whatsappPopover.hidden && !e.target.closest('#whatsappPopover') && !e.target.closest('#whatsappFab') && !e.target.closest('#contactWaTrigger')) {
            setWaOpen(false);
        }
        if (planSheet && !planSheet.hidden && !e.target.closest('#kabbabePlanSheet') && !e.target.closest('#demoInfoBtn')) {
            togglePlanSheet(false);
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMenu();
            setWaOpen(false);
            togglePlanSheet(false);
            if (lightbox && !lightbox.hidden) closeLightbox();
        } else if (lightbox && !lightbox.hidden) {
            if (e.key === 'ArrowLeft') renderLightbox(currentIndex - 1, true);
            if (e.key === 'ArrowRight') renderLightbox(currentIndex + 1, true);
        }
    });
});

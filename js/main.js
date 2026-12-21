// ============================================
// Kabbabe Studio v4.0 - JavaScript
// Clean, accessible, conversion-focused
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    window.dataLayer = window.dataLayer || [];
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // --------------------------------------------
    // 1. Mobile Menu Toggle, Backdrop & Dynamic Height
    // --------------------------------------------
    const navbar = document.querySelector('.navbar');
    const navbarToggle = document.getElementById('navbarToggle');
    const navbarMenu = document.getElementById('navbarMenu');
    let navbarBackdrop = null;

    const syncNavbarHeight = () => {
        if (!navbar) return;
        const h = Math.round(navbar.getBoundingClientRect().height);
        if (h > 0) {
            document.documentElement.style.setProperty('--navbar-h', `${h}px`);
        }
    };
    syncNavbarHeight();

    const closeMobileMenu = () => {
        if (!navbarToggle || !navbarMenu) return;
        navbarToggle.classList.remove('active');
        navbarMenu.classList.remove('active');
        if (navbarBackdrop) navbarBackdrop.classList.remove('active');
        document.body.style.overflow = '';
        navbarToggle.setAttribute('aria-expanded', 'false');
    };

    if (navbarToggle && navbarMenu) {
        navbarBackdrop = document.createElement('div');
        navbarBackdrop.className = 'navbar-backdrop';
        navbarBackdrop.setAttribute('aria-hidden', 'true');
        document.body.appendChild(navbarBackdrop);

        navbarToggle.addEventListener('click', () => {
            syncNavbarHeight();
            const isActive = navbarToggle.classList.toggle('active');
            navbarMenu.classList.toggle('active');
            navbarBackdrop.classList.toggle('active', isActive);
            document.body.style.overflow = isActive ? 'hidden' : '';
            navbarToggle.setAttribute('aria-expanded', String(isActive));
        });

        navbarBackdrop.addEventListener('click', closeMobileMenu);

        navbarMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });

        document.addEventListener('click', event => {
            if (
                navbarMenu.classList.contains('active') &&
                !navbarMenu.contains(event.target) &&
                !navbarToggle.contains(event.target)
            ) {
                closeMobileMenu();
            }
        });

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && navbarMenu.classList.contains('active')) {
                closeMobileMenu();
                navbarToggle.focus();
            }
        });

        window.addEventListener(
            'resize',
            () => {
                syncNavbarHeight();
                if (window.innerWidth > 768 && navbarMenu.classList.contains('active')) {
                    closeMobileMenu();
                }
            },
            { passive: true }
        );
    }

    // --------------------------------------------
    // 2. Smooth Scroll & Active Nav Highlighting
    // --------------------------------------------
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function (event) {
            const href = this.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.getElementById(href.slice(1));
            if (!target) return;

            event.preventDefault();
            target.scrollIntoView({
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
                block: 'start'
            });
        });
    });

    const navLinks = document.querySelectorAll('.navbar-links .nav-link');
    const trackedSections = document.querySelectorAll('main section[id]');

    if ('IntersectionObserver' in window && navLinks.length && trackedSections.length) {
        const navObserver = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                    });
                });
            },
            { rootMargin: '-35% 0px -55% 0px' }
        );
        trackedSections.forEach(section => navObserver.observe(section));
    }

    // --------------------------------------------
    // 3. Scroll Reveal Animations
    // --------------------------------------------
    const revealTargets = document.querySelectorAll(
        '.benefit-card, .service-card, .portfolio-item, .guarantee-card, .pricing-card-modern, .faq-item-modern'
    );

    if (!prefersReducedMotion && 'IntersectionObserver' in window && revealTargets.length) {
        revealTargets.forEach(el => el.classList.add('scroll-reveal'));
        const revealObserver = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add('revealed');
                    revealObserver.unobserve(entry.target);
                });
            },
            { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
        );
        revealTargets.forEach(el => revealObserver.observe(el));
    }

    // --------------------------------------------
    // 4. Button Ripple Effect
    // --------------------------------------------
    if (!prefersReducedMotion) {
        document.querySelectorAll('.btn').forEach(button => {
            button.addEventListener('click', function (event) {
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const ripple = document.createElement('span');
                ripple.className = 'ripple';
                ripple.style.width = `${size}px`;
                ripple.style.height = `${size}px`;
                ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
                ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
                this.appendChild(ripple);
                setTimeout(() => ripple.remove(), 600);
            });
        });
    }

    // --------------------------------------------
    // 5. Portfolio Category Filtering
    // --------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter || 'all';

            filterButtons.forEach(other => {
                const isSelected = other === btn;
                other.classList.toggle('active', isSelected);
                other.setAttribute('aria-pressed', String(isSelected));
            });

            portfolioItems.forEach(item => {
                const category = item.dataset.category;
                const shouldShow = filter === 'all' || category === 'all' || category === filter;
                item.classList.toggle('is-hidden', !shouldShow);
                if (shouldShow) {
                    item.classList.add('revealed');
                }
            });

            window.dataLayer.push({
                event: 'portfolio_filter',
                filter_category: filter
            });
        });
    });

    // --------------------------------------------
    // 6. Pricing Plan Pre-Selection -> Contact Form
    // --------------------------------------------
    const planSelect = document.getElementById('plan');
    const projectTypeSelect = document.getElementById('project-type');
    const nameInput = document.getElementById('name');
    const contactSection = document.getElementById('contacto');

    document.querySelectorAll('[data-plan]').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const selectedPlan = trigger.dataset.plan;
            if (planSelect && selectedPlan) {
                planSelect.value = selectedPlan;
                planSelect.classList.add('field-highlight');
                setTimeout(() => planSelect.classList.remove('field-highlight'), 1800);
            }

            if (contactSection) {
                contactSection.scrollIntoView({
                    behavior: prefersReducedMotion ? 'auto' : 'smooth',
                    block: 'start'
                });
            }

            const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
            if (nameInput && !isTouchDevice) {
                setTimeout(() => nameInput.focus({ preventScroll: true }), prefersReducedMotion ? 50 : 450);
            }
        });
    });

    const urlParams = new URLSearchParams(window.location.search);
    const paramPlan = urlParams.get('plan');
    const paramType = urlParams.get('type');
    let hasQueryPreselect = false;

    const preselectIfValid = (selectEl, value) => {
        if (!selectEl || !value) return false;
        const isValid = Array.from(selectEl.options).some(opt => opt.value === value);
        if (!isValid) return false;
        selectEl.value = value;
        selectEl.classList.add('field-highlight');
        setTimeout(() => selectEl.classList.remove('field-highlight'), 2200);
        return true;
    };

    if (preselectIfValid(planSelect, paramPlan)) hasQueryPreselect = true;
    if (preselectIfValid(projectTypeSelect, paramType)) hasQueryPreselect = true;

    if (hasQueryPreselect) {
        if (window.history && typeof window.history.replaceState === 'function') {
            window.history.replaceState(null, '', window.location.pathname + window.location.hash);
        }
        if (window.location.hash === '#contacto' && contactSection) {
            setTimeout(() => {
                contactSection.scrollIntoView({
                    behavior: prefersReducedMotion ? 'auto' : 'smooth',
                    block: 'start'
                });
                if (nameInput) {
                    setTimeout(() => nameInput.focus({ preventScroll: true }), prefersReducedMotion ? 50 : 450);
                }
            }, 60);
        }
    }

    // --------------------------------------------
    // 7. Contact Form Async Submission (Web3Forms)
    // --------------------------------------------
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm) {
        contactForm.addEventListener('submit', async event => {
            event.preventDefault();

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn ? submitBtn.textContent : '';

            if (formStatus) {
                formStatus.className = 'form-status';
                formStatus.textContent = '';
            }

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Enviando solicitud...';
            }

            window.dataLayer.push({
                event: 'form_submit',
                form_name: 'contact_form',
                form_type: document.getElementById('project-type')?.value || 'unknown',
                form_plan: planSelect?.value || 'unknown'
            });

            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: new FormData(contactForm),
                    headers: { Accept: 'application/json' }
                });
                const result = await response.json().catch(() => ({}));

                if (response.ok && result.success !== false) {
                    window.location.href = 'gracias.html';
                    return;
                }

                throw new Error(result.message || 'No se pudo enviar el formulario.');
            } catch (err) {
                if (formStatus) {
                    formStatus.className = 'form-status error';
                    formStatus.textContent =
                        'No pudimos enviar tu mensaje en este momento. Por favor, inténtalo de nuevo o escríbenos por WhatsApp al +34 623 281 393.';
                }
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                }
            }
        });
    }

    // --------------------------------------------
    // 8. RGPD Cookie Consent Banner
    // --------------------------------------------
    const cookieBanner = document.getElementById('cookieBanner');
    const cookieAccept = document.getElementById('cookieAccept');
    const cookieEssential = document.getElementById('cookieEssential');

    const saveCookieChoice = choice => {
        try {
            localStorage.setItem('cookie_consent', choice);
        } catch (_) {
            // Storage disabled
        }
        if (cookieBanner) {
            cookieBanner.classList.remove('visible');
        }
        document.body.classList.remove('cookie-banner-open');
        if (choice === 'accepted' && typeof window.loadAnalytics === 'function') {
            window.loadAnalytics();
        }
        if (typeof window.gtag === 'function') {
            window.gtag('consent', 'update', {
                analytics_storage: choice === 'accepted' ? 'granted' : 'denied'
            });
        }
        window.dataLayer.push({
            event: 'cookie_consent_update',
            consent_choice: choice
        });
    };

    if (cookieBanner) {
        let savedChoice = null;
        try {
            savedChoice = localStorage.getItem('cookie_consent');
        } catch (_) {
            savedChoice = null;
        }
        if (!savedChoice) {
            cookieBanner.classList.add('visible');
            document.body.classList.add('cookie-banner-open');
        }
        cookieAccept?.addEventListener('click', () => saveCookieChoice('accepted'));
        cookieEssential?.addEventListener('click', () => saveCookieChoice('essential'));
    }

    // --------------------------------------------
    // 9. Analytics Tracking & Image Fade-in
    // --------------------------------------------
    document.querySelectorAll('.btn-primary, .btn-primary-large, .btn-primary-full').forEach(btn => {
        btn.addEventListener('click', function () {
            const targetHref = this.getAttribute('href');
            if (targetHref && targetHref.startsWith('#')) {
                window.dataLayer.push({
                    event: 'cta_click',
                    cta_text: this.textContent.trim(),
                    cta_location: this.closest('section')?.id || 'unknown',
                    cta_target: targetHref
                });
            }
        });
    });

    document.querySelectorAll('.portfolio-item a').forEach(link => {
        link.addEventListener('click', function (event) {
            if (event.detail > 0) {
                this.blur();
            }
            const projectTitle = this.closest('.portfolio-item')?.querySelector('.portfolio-title')?.textContent.trim();
            if (projectTitle) {
                window.dataLayer.push({
                    event: 'portfolio_click',
                    project_name: projectTitle
                });
            }
        });
    });

    const scrollTracked = { 25: false, 50: false, 75: false, 100: false };
    let scrollTimeout;

    window.addEventListener(
        'scroll',
        () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
                if (maxScroll <= 0) return;
                const scrollPercent = Math.round((window.scrollY / maxScroll) * 100);

                Object.keys(scrollTracked).forEach(threshold => {
                    const limit = Number(threshold);
                    if (scrollPercent >= limit && !scrollTracked[threshold]) {
                        scrollTracked[threshold] = true;
                        window.dataLayer.push({
                            event: 'scroll_depth',
                            scroll_percentage: limit
                        });
                    }
                });
            }, 120);
        },
        { passive: true }
    );

    document.querySelectorAll('.portfolio-image img').forEach(img => {
        if (!img.complete) {
            img.classList.add('img-lazy', 'loading');
            img.addEventListener('load', function () {
                this.classList.remove('loading');
                this.classList.add('loaded');
            });
        }
    });
});

// KOVA · Moda Urbana Store — Demo Flagship Plan E-commerce (899€)
document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.classList.add('js-ready');

    const STORAGE_CART = 'kova_demo_cart_v2';
    const STORAGE_WISH = 'kova_demo_wishlist_v1';
    const STORAGE_ORDERS = 'kova_demo_orders_v1';
    const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const SHIPPING_ZONES = {
        peninsula: {
            label: 'Península',
            fullLabel: 'España Península',
            standard: 4.95,
            express: 8.95,
            freeFrom: 60,
            eta: '24/48h',
            hasExpress: true
        },
        baleares: {
            label: 'Baleares',
            fullLabel: 'Islas Baleares',
            standard: 6.95,
            express: 12.95,
            freeFrom: 90,
            eta: '48/72h',
            hasExpress: true
        },
        canarias: {
            label: 'Canarias / Ceuta / Melilla',
            fullLabel: 'Canarias, Ceuta y Melilla',
            standard: 9.95,
            express: 0,
            freeFrom: 120,
            eta: '3–5 días',
            hasExpress: false
        },
        ue: {
            label: 'Unión Europea',
            fullLabel: 'Unión Europea',
            standard: 12.95,
            express: 0,
            freeFrom: 140,
            eta: '3–6 días',
            hasExpress: false
        }
    };

    const PRODUCTS = [
        {
            id: 'kova-tee-bone',
            group: 'tee-260',
            name: 'Camiseta Heavyweight 260gsm',
            color: 'Hueso',
            colorHex: '#E8E1D1',
            specShort: '260 GSM',
            category: 'camisetas',
            price: 34.90,
            oldPrice: null,
            badge: 'Nuevo',
            featured: 1,
            isNew: true,
            stock: 14,
            rating: 4.9,
            reviewsCount: 38,
            image: 'assets/prod-camiseta-bone.webp',
            desc: 'Algodón orgánico peinado de 260 g/m², hombro caído, cuello ribeteado grueso y corte boxy relajado.',
            fabric: '100% algodón orgánico peinado (260 g/m²). Lavar en frío del revés, no usar secadora.',
            fit: 'Corte boxy relajado · Pide tu talla habitual',
            crossSell: ['kova-cargo-olive', 'kova-hoodie-charcoal'],
            sizes: { S: true, M: true, L: true, XL: true }
        },
        {
            id: 'kova-hoodie-charcoal',
            group: 'hoodie-boxy',
            name: 'Sudadera Boxy Washed',
            color: 'Carbón Lavado',
            colorHex: '#3B3D3E',
            specShort: '480 GSM',
            category: 'sudaderas',
            price: 69.90,
            oldPrice: null,
            badge: 'Best seller',
            featured: 2,
            isNew: true,
            stock: 6,
            rating: 5.0,
            reviewsCount: 44,
            image: 'assets/prod-sudadera-charcoal.webp',
            desc: 'Felpa francesa de 480 g/m² con lavado ácido artesanal. Capucha de doble capa y bolsillo canguro reforzado.',
            fabric: '100% algodón felpa francesa (480 g/m²). Tinte lavado en prenda; cada unidad presenta matices únicos.',
            fit: 'Corte boxy ligeramente corto de largo · Hombro caído',
            crossSell: ['kova-cargo-carbon', 'kova-tee-bone'],
            sizes: { S: true, M: true, L: true, XL: false }
        },
        {
            id: 'kova-bomber-black',
            group: 'bomber-tech',
            name: 'Chaqueta Bomber Técnica',
            color: 'Negro Mate',
            colorHex: '#181818',
            specShort: 'NYLON DWR',
            category: 'chaquetas',
            price: 119.00,
            oldPrice: 139.00,
            badge: '-14%',
            isSale: true,
            featured: 3,
            isNew: false,
            stock: 5,
            rating: 4.9,
            reviewsCount: 19,
            image: 'assets/prod-chaqueta-nylon.webp',
            desc: 'Nylon repelente al agua con cremallera oculta minimalista, forro acolchado ligero y puños elásticos.',
            fabric: 'Exterior: 100% nylon técnico DWR cortavientos. Forro térmico ligero reciclado. Limpiar con paño húmedo.',
            fit: 'Corte regular amplio · Pensada para llevar sobre sudadera',
            crossSell: ['kova-hoodie-sand', 'kova-cargo-carbon'],
            sizes: { S: true, M: true, L: false, XL: true }
        },
        {
            id: 'kova-cargo-olive',
            group: 'cargo-twill',
            name: 'Pantalón Cargo Wide Twill',
            color: 'Oliva Oscuro',
            colorHex: '#4E5741',
            specShort: 'SARGA 340G',
            category: 'pantalones',
            price: 74.90,
            oldPrice: null,
            badge: 'Nuevo',
            featured: 4,
            isNew: true,
            stock: 9,
            rating: 4.8,
            reviewsCount: 27,
            image: 'assets/prod-pantalon-cargo.webp',
            desc: 'Sarga de algodón gruesa con pernera amplia, pinzas en rodilla y bolsillos cargo con fuelle limpio.',
            fabric: '100% sarga de algodón heavyweight (340 g/m²). Lavar a 30°C con colores similares.',
            fit: 'Pernera ancha de tiro medio · Caída recta sobre zapatilla',
            crossSell: ['kova-tee-bone', 'kova-bomber-black'],
            sizes: { S: true, M: true, L: true, XL: true }
        },
        {
            id: 'kova-hoodie-sand',
            group: 'hoodie-boxy',
            name: 'Sudadera Boxy Washed',
            color: 'Arena Piedra',
            colorHex: '#B6AA99',
            specShort: '480 GSM',
            category: 'sudaderas',
            price: 69.90,
            oldPrice: null,
            badge: 'Nuevo',
            featured: 5,
            isNew: true,
            stock: 8,
            rating: 4.9,
            reviewsCount: 23,
            image: 'assets/prod-sudadera-sand.webp',
            desc: 'Edición en tono piedra lavado suave. Tacto seco exterior y felpa cálida interior para el día a día.',
            fabric: '100% algodón felpa francesa (480 g/m²). Lavar del revés a 30°C.',
            fit: 'Corte boxy relajado · Hombro caído',
            crossSell: ['kova-cargo-carbon', 'kova-bomber-black'],
            sizes: { S: false, M: true, L: true, XL: true }
        },
        {
            id: 'kova-tee-carbon',
            group: 'tee-260',
            name: 'Camiseta Heavyweight 260gsm',
            color: 'Negro Carbón',
            colorHex: '#252627',
            specShort: '260 GSM',
            category: 'camisetas',
            price: 34.90,
            oldPrice: 39.90,
            badge: '-12%',
            isSale: true,
            featured: 6,
            isNew: false,
            stock: 11,
            rating: 4.9,
            reviewsCount: 31,
            image: 'assets/prod-camiseta-carbon.webp',
            desc: 'Nuestro básico insignia en negro tinta. Mantiene la forma lavado tras lavado sin encoger.',
            fabric: '100% algodón orgánico peinado (260 g/m²). Pre-encogido en fábrica.',
            fit: 'Corte boxy relajado · Pide tu talla habitual',
            crossSell: ['kova-cargo-carbon', 'kova-bomber-olive'],
            sizes: { S: true, M: true, L: true, XL: true }
        },
        {
            id: 'kova-bomber-olive',
            group: 'bomber-tech',
            name: 'Chaqueta Bomber Técnica',
            color: 'Oliva Militar',
            colorHex: '#515A45',
            specShort: 'NYLON DWR',
            category: 'chaquetas',
            price: 124.00,
            oldPrice: null,
            badge: 'Limitada',
            featured: 7,
            isNew: true,
            stock: 3,
            rating: 5.0,
            reviewsCount: 14,
            image: 'assets/prod-chaqueta-olive.webp',
            desc: 'Tejido técnico cortavientos en verde oliva apagado con bolsillo interior oculto para el móvil.',
            fabric: 'Exterior: 100% nylon técnico DWR. Cremallera metálica YKK mate.',
            fit: 'Corte regular amplio · Ideal para layering',
            crossSell: ['kova-tee-carbon', 'kova-cargo-carbon'],
            sizes: { S: true, M: true, L: true, XL: false }
        },
        {
            id: 'kova-cargo-carbon',
            group: 'cargo-twill',
            name: 'Pantalón Cargo Wide Twill',
            color: 'Carbón',
            colorHex: '#2F3134',
            specShort: 'SARGA 340G',
            category: 'pantalones',
            price: 74.90,
            oldPrice: null,
            badge: null,
            featured: 8,
            isNew: false,
            stock: 10,
            rating: 4.9,
            reviewsCount: 29,
            image: 'assets/prod-pantalon-carbon.webp',
            desc: 'Corte relajado de tiro medio con caída recta sobre zapatilla. Tejido de sarga resistente de 340 g/m².',
            fabric: '100% sarga de algodón heavyweight (340 g/m²). Costuras triples reforzadas.',
            fit: 'Pernera ancha de tiro medio · Fiel a la guía',
            crossSell: ['kova-hoodie-sand', 'kova-bomber-black'],
            sizes: { S: true, M: true, L: true, XL: true }
        },
        {
            id: 'kova-hoodie-espresso',
            group: 'hoodie-boxy',
            name: 'Sudadera Boxy Washed',
            color: 'Espresso',
            colorHex: '#4E3B31',
            specShort: '480 GSM',
            category: 'sudaderas',
            price: 69.90,
            oldPrice: 79.90,
            badge: '-13%',
            isSale: true,
            featured: 9,
            isNew: false,
            stock: 4,
            rating: 4.8,
            reviewsCount: 16,
            image: 'assets/prod-sudadera-espresso.webp',
            desc: 'Tono marrón café con efecto desgastado sutil en costuras. Patrón unisex de caída estructurada.',
            fabric: '100% algodón felpa francesa (480 g/m²). Lavar en frío con prendas oscuras.',
            fit: 'Corte boxy unisex · Hombro caído',
            crossSell: ['kova-tee-bone', 'kova-cargo-olive'],
            sizes: { S: true, M: false, L: true, XL: true }
        },
        {
            id: 'kova-tee-sage',
            group: 'tee-260',
            name: 'Camiseta Heavyweight 260gsm',
            color: 'Verde Salvia',
            colorHex: '#7D8B7B',
            specShort: '260 GSM',
            category: 'camisetas',
            price: 34.90,
            oldPrice: null,
            badge: 'Nuevo',
            featured: 10,
            isNew: true,
            stock: 15,
            rating: 4.8,
            reviewsCount: 21,
            image: 'assets/prod-camiseta-sage.webp',
            desc: 'Teñido en prenda para un matiz orgánico único en cada unidad. Perfecta sola o bajo chaqueta.',
            fabric: '100% algodón orgánico peinado (260 g/m²). Tacto suave tras el primer lavado.',
            fit: 'Corte boxy relajado · Pide tu talla habitual',
            crossSell: ['kova-cargo-carbon', 'kova-bomber-black'],
            sizes: { S: true, M: true, L: true, XL: true }
        }
    ];

    const CAT_LABELS = {
        camisetas: 'Camisetas',
        sudaderas: 'Sudaderas',
        chaquetas: 'Chaquetas',
        pantalones: 'Pantalones'
    };

    const BUNDLE_ITEMS = [
        { id: 'kova-bomber-black', defaultSize: 'M' },
        { id: 'kova-hoodie-sand', defaultSize: 'M' },
        { id: 'kova-cargo-carbon', defaultSize: 'M' }
    ];

    const DEFAULT_ORDERS = [
        {
            id: '#KOVA-2026-4812',
            date: '18 dic 2026',
            status: 'Enviado',
            stage: 2,
            zone: 'España Península',
            payment: 'Bizum',
            total: 104.80,
            items: [
                { name: 'Sudadera Boxy Washed', color: 'Carbón Lavado', size: 'L', qty: 1, price: 69.90 },
                { name: 'Camiseta Heavyweight 260gsm', color: 'Hueso', size: 'L', qty: 1, price: 34.90 }
            ]
        }
    ];

    const fmt = (n) => `${n.toFixed(2).replace('.', ',')}€`;
    const escHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const getProduct = (id) => PRODUCTS.find((p) => p.id === id);
    const getSiblings = (group) => PRODUCTS.filter((p) => p.group === group);
    const firstAvailableSize = (p) => (p.sizes.M ? 'M' : Object.keys(p.sizes).find((s) => p.sizes[s]) || 'M');

    function safeLoad(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch {
            return fallback;
        }
    }

    function safeSave(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch { /* ignore storage errors */ }
    }

    let state = {
        category: 'todo',
        search: '',
        sizeFilter: 'all',
        priceFilter: 'all',
        onlySale: false,
        sort: 'featured',
        gridCols: 4,
        cart: safeLoad(STORAGE_CART, []),
        wishlist: safeLoad(STORAGE_WISH, []),
        orders: safeLoad(STORAGE_ORDERS, DEFAULT_ORDERS),
        coupon: null,
        zone: 'peninsula',
        shipMethod: 'standard',
        sgFitOffset: 0,
        sgRecommendedSize: 'M',
        bundleSelection: BUNDLE_ITEMS.map((b) => ({
            id: b.id,
            enabled: true,
            size: b.defaultSize
        }))
    };

    // --- Scroll Choreography & Header Progress / Active Nav Spy ---
    document.querySelectorAll('[data-reveal-stagger]').forEach((parent) => {
        Array.from(parent.children).forEach((child, idx) => {
            child.style.setProperty('--stagger-i', String(idx));
        });
    });

    if ('IntersectionObserver' in window) {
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

        const spyLinks = Array.from(document.querySelectorAll('[data-spy-link]'));
        const spyObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = entry.target.dataset.spySection;
                    spyLinks.forEach((a) => a.classList.toggle('is-current', a.dataset.spyLink === id));
                }
            });
        }, { rootMargin: '-32% 0px -55% 0px' });

        document.querySelectorAll('[data-spy-section]').forEach((sec) => spyObserver.observe(sec));
    } else {
        document.querySelectorAll('[data-reveal], [data-reveal-stagger]').forEach((el) => el.classList.add('is-visible'));
    }

    const siteHeader = document.getElementById('siteHeader');
    const scrollProgress = document.getElementById('scrollProgress');
    let scrollTicking = false;
    const updateScrollUI = () => {
        const y = window.scrollY;
        siteHeader.classList.toggle('is-scrolled', y > 24);
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0;
        scrollProgress.style.width = `${pct}%`;
        scrollTicking = false;
    };
    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            requestAnimationFrame(updateScrollUI);
            scrollTicking = true;
        }
    }, { passive: true });
    updateScrollUI();

    // Hero Hotspot ↔ Featured Card link
    const heroHotspot = document.getElementById('heroHotspot');
    const heroFeaturedCard = document.getElementById('heroFeaturedCard');
    if (heroHotspot && heroFeaturedCard) {
        const setHi = (on) => heroFeaturedCard.classList.toggle('is-highlighted', on);
        heroHotspot.addEventListener('mouseenter', () => setHi(true));
        heroHotspot.addEventListener('mouseleave', () => setHi(false));
        heroHotspot.addEventListener('focus', () => setHi(true));
        heroHotspot.addEventListener('blur', () => setHi(false));
    }

    // --- Smooth Animated Overlay Engine with Focus Restoration ---
    const overlayTimers = new WeakMap();
    const overlayReturnFocus = new WeakMap();

    const syncBodyScroll = () => {
        const hasOpen = Array.from(document.querySelectorAll('.modal, .drawer')).some(
            (el) => !el.hidden && el.classList.contains('is-open')
        );
        document.body.style.overflow = hasOpen ? 'hidden' : '';
    };

    const openOverlay = (el) => {
        if (!el) return;
        const pending = overlayTimers.get(el);
        if (pending) {
            clearTimeout(pending);
            overlayTimers.delete(el);
        }
        if (document.activeElement && document.activeElement instanceof HTMLElement && !el.contains(document.activeElement)) {
            overlayReturnFocus.set(el, document.activeElement);
        }
        el.hidden = false;
        const focusTarget = el.querySelector('.modal-close, button, input, select, a');
        if (REDUCED_MOTION) {
            el.classList.add('is-open');
            syncBodyScroll();
            if (focusTarget) focusTarget.focus({ preventScroll: true });
            return;
        }
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                el.classList.add('is-open');
                syncBodyScroll();
                if (focusTarget) focusTarget.focus({ preventScroll: true });
            });
        });
    };

    const closeOverlay = (el) => {
        if (!el || el.hidden) return;
        el.classList.remove('is-open');
        syncBodyScroll();
        const prevFocus = overlayReturnFocus.get(el);
        overlayReturnFocus.delete(el);
        if (REDUCED_MOTION) {
            el.hidden = true;
            if (prevFocus && prevFocus.isConnected) prevFocus.focus({ preventScroll: true });
            return;
        }
        const timer = setTimeout(() => {
            if (!el.classList.contains('is-open')) {
                el.hidden = true;
                if (prevFocus && prevFocus.isConnected) prevFocus.focus({ preventScroll: true });
            }
            overlayTimers.delete(el);
        }, 360);
        overlayTimers.set(el, timer);
    };

    const closeAllOverlays = () => {
        document.querySelectorAll('.modal, .drawer').forEach((el) => closeOverlay(el));
        const menuBtn = document.getElementById('mobileMenuBtn');
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    };

    // --- Micro-feedback helpers (Badge Bump, Button Flash, Rich Toast) ---
    const bumpBadge = (el) => {
        if (!el) return;
        el.classList.remove('is-bumping');
        void el.offsetWidth;
        el.classList.add('is-bumping');
    };

    const flashButton = (btn, tempText) => {
        if (!btn || btn.dataset.flashing === '1') return;
        const origHtml = btn.innerHTML;
        btn.dataset.flashing = '1';
        btn.classList.add('is-success-flash');
        btn.textContent = tempText;
        setTimeout(() => {
            btn.innerHTML = origHtml;
            btn.classList.remove('is-success-flash');
            delete btn.dataset.flashing;
        }, 1100);
    };

    const toast = document.getElementById('toast');
    const toastInner = document.getElementById('toastInner');
    const toastBar = document.getElementById('toastBar');
    let toastTimer = null;
    let toastActionHandler = null;

    const showToast = (msg, opts = {}) => {
        toastActionHandler = opts.onAction || null;
        if (opts.image) {
            toastInner.innerHTML = `
                <img src="${escHtml(opts.image)}" alt="" class="toast-thumb">
                <div class="toast-copy">
                    <strong>${escHtml(opts.title || msg)}</strong>
                    ${opts.sub ? `<span>${escHtml(opts.sub)}</span>` : ''}
                </div>
                ${opts.actionLabel ? `<button type="button" class="toast-action" data-toast-act="1">${escHtml(opts.actionLabel)}</button>` : ''}
            `;
        } else {
            toastInner.innerHTML = `
                <div class="toast-copy">
                    <strong>${escHtml(msg)}</strong>
                    ${opts.sub ? `<span>${escHtml(opts.sub)}</span>` : ''}
                </div>
                ${opts.actionLabel ? `<button type="button" class="toast-action" data-toast-act="1">${escHtml(opts.actionLabel)}</button>` : ''}
            `;
        }
        toast.hidden = false;
        toastBar.style.animation = 'none';
        void toastBar.offsetWidth;
        toastBar.style.animation = '';

        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { toast.hidden = true; }, 2900);
    };

    toastInner.addEventListener('click', (e) => {
        if (e.target.closest('[data-toast-act]') && toastActionHandler) {
            toast.hidden = true;
            clearTimeout(toastTimer);
            toastActionHandler();
        }
    });

    // Copy coupon helpers
    const copyCode = (code) => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(code).catch(() => {});
        }
        showToast(`Código ${code} copiado`, {
            sub: 'Aplícalo en tu carrito al finalizar',
            actionLabel: 'Abrir carrito →',
            onAction: () => openCart()
        });
    };
    document.querySelectorAll('[data-copy-code]').forEach((btn) => {
        btn.addEventListener('click', () => copyCode(btn.dataset.copyCode));
    });

    // Elements
    const productGrid = document.getElementById('productGrid');
    const catalogMeta = document.getElementById('catalogMeta');
    const emptyState = document.getElementById('emptyState');
    const clearFiltersInline = document.getElementById('clearFiltersInline');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const mobileSearchInput = document.getElementById('mobileSearchInput');
    const sortSelect = document.getElementById('sortSelect');
    const priceFilterSelect = document.getElementById('priceFilterSelect');
    const onlySaleToggle = document.getElementById('onlySaleToggle');
    const catPills = Array.from(document.querySelectorAll('.cat-pill'));
    const sizePills = Array.from(document.querySelectorAll('[data-filter-size]'));

    // --- Pro Live Search (/ or Cmd+K, quick tags, arrow navigation, highlight) ---
    let searchFocusIdx = -1;

    const highlightMatch = (text, query) => {
        const safe = escHtml(text);
        if (!query) return safe;
        const escapedQ = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        return safe.replace(new RegExp(`(${escapedQ})`, 'ig'), '<mark>$1</mark>');
    };

    const renderSearchDropdown = () => {
        const q = searchInput.value.trim();
        const qLow = q.toLowerCase();
        searchFocusIdx = -1;

        if (!qLow) {
            searchResults.hidden = false;
            searchInput.setAttribute('aria-expanded', 'true');
            searchResults.innerHTML = `
                <div class="sr-quick-head">Búsquedas populares</div>
                <div class="sr-quick-tags">
                    <button type="button" class="sr-tag-btn" data-quick-query="260gsm">260gsm</button>
                    <button type="button" class="sr-tag-btn" data-quick-query="Boxy">Sudadera Boxy</button>
                    <button type="button" class="sr-tag-btn" data-quick-query="Cargo">Cargo Twill</button>
                    <button type="button" class="sr-tag-btn" data-quick-query="Bomber">Bomber DWR</button>
                    <button type="button" class="sr-tag-btn" data-quick-sale="1">Ofertas 🔥</button>
                </div>
            `;
            return;
        }

        const matches = PRODUCTS.filter((p) => `${p.name} ${p.color} ${CAT_LABELS[p.category]} ${p.specShort}`.toLowerCase().includes(qLow)).slice(0, 5);
        searchResults.hidden = false;
        searchInput.setAttribute('aria-expanded', 'true');

        if (!matches.length) {
            searchResults.innerHTML = `<div class="sr-empty">Sin resultados para «${escHtml(q)}»</div>`;
            return;
        }
        searchResults.innerHTML = matches.map((p) => `
            <button type="button" class="sr-item" role="option" data-search-open="${p.id}">
                <img src="${p.image}" alt="${escHtml(p.name)}">
                <div class="sr-info">
                    <strong>${highlightMatch(p.name, q)}</strong>
                    <span>${CAT_LABELS[p.category]} · ${highlightMatch(p.color, q)}</span>
                </div>
                <span class="sr-price">${fmt(p.price)}</span>
            </button>
        `).join('');
    };

    const closeSearchDropdown = () => {
        searchResults.hidden = true;
        searchInput.setAttribute('aria-expanded', 'false');
        searchFocusIdx = -1;
    };

    searchInput.addEventListener('input', (e) => {
        state.search = e.target.value;
        if (mobileSearchInput) mobileSearchInput.value = e.target.value;
        renderSearchDropdown();
        renderCatalog();
    });

    searchInput.addEventListener('focus', () => {
        renderSearchDropdown();
    });

    searchInput.addEventListener('keydown', (e) => {
        const items = Array.from(searchResults.querySelectorAll('.sr-item'));
        if (!items.length || searchResults.hidden) return;
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            searchFocusIdx = (searchFocusIdx + 1) % items.length;
            items.forEach((it, idx) => it.classList.toggle('is-focused', idx === searchFocusIdx));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            searchFocusIdx = (searchFocusIdx - 1 + items.length) % items.length;
            items.forEach((it, idx) => it.classList.toggle('is-focused', idx === searchFocusIdx));
        } else if (e.key === 'Enter' && searchFocusIdx >= 0) {
            e.preventDefault();
            items[searchFocusIdx].click();
        }
    });

    searchResults.addEventListener('click', (e) => {
        const qTag = e.target.closest('[data-quick-query]');
        if (qTag) {
            const val = qTag.dataset.quickQuery;
            searchInput.value = val;
            state.search = val;
            renderSearchDropdown();
            renderCatalog();
            document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
            return;
        }
        const qSale = e.target.closest('[data-quick-sale]');
        if (qSale) {
            closeSearchDropdown();
            onlySaleToggle.checked = true;
            state.onlySale = true;
            renderCatalog();
            document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
            return;
        }
        const btn = e.target.closest('[data-search-open]');
        if (!btn) return;
        closeSearchDropdown();
        openProductModal(btn.dataset.searchOpen);
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('#searchWrap')) {
            closeSearchDropdown();
        }
    });

    // Global '/' and Cmd/Ctrl+K shortcut
    document.addEventListener('keydown', (e) => {
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
        const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';
        if ((e.key === '/' && !isTyping) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
            if (window.innerWidth > 720) {
                e.preventDefault();
                searchInput.focus();
                searchInput.select();
            }
        }
    });

    if (mobileSearchInput) {
        mobileSearchInput.addEventListener('input', (e) => {
            state.search = e.target.value;
            searchInput.value = e.target.value;
            renderCatalog();
        });
        mobileSearchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                closeOverlay(mobileNavDrawer);
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // --- Catalog Filtering & Rendering ---
    function hasActiveFilters() {
        return (
            state.category !== 'todo' ||
            state.search.trim() !== '' ||
            state.sizeFilter !== 'all' ||
            state.priceFilter !== 'all' ||
            state.onlySale
        );
    }

    function getFilteredProducts() {
        const q = state.search.trim().toLowerCase();
        const list = PRODUCTS.filter((p) => {
            const catOk = state.category === 'todo' || p.category === state.category;
            const searchOk = !q || `${p.name} ${p.color} ${CAT_LABELS[p.category]} ${p.specShort}`.toLowerCase().includes(q);
            const sizeOk = state.sizeFilter === 'all' || Boolean(p.sizes[state.sizeFilter]);
            const saleOk = !state.onlySale || Boolean(p.isSale);
            let priceOk = true;
            if (state.priceFilter === 'under50') priceOk = p.price < 50;
            else if (state.priceFilter === '50to90') priceOk = p.price >= 50 && p.price <= 90;
            else if (state.priceFilter === 'over90') priceOk = p.price > 90;
            return catOk && searchOk && sizeOk && saleOk && priceOk;
        });

        switch (state.sort) {
            case 'price-asc': list.sort((a, b) => a.price - b.price); break;
            case 'price-desc': list.sort((a, b) => b.price - a.price); break;
            case 'rating': list.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount); break;
            case 'new': list.sort((a, b) => Number(b.isNew) - Number(a.isNew) || a.featured - b.featured); break;
            default: list.sort((a, b) => a.featured - b.featured); break;
        }
        return list;
    }

    function buildCardInnerHtml(p) {
        const wished = state.wishlist.includes(p.id);
        const siblings = getSiblings(p.group);
        const swatchesHtml = siblings.map((sib) => `
            <button type="button"
                class="swatch-btn${sib.id === p.id ? ' is-active' : ''}"
                style="background:${sib.colorHex};"
                title="${sib.color}"
                aria-label="Cambiar a color ${sib.color}"
                data-swatch-id="${sib.id}"></button>
        `).join('');

        const sizeBtnsHtml = ['S', 'M', 'L', 'XL'].map((sz) => `
            <button type="button" class="qsb-btn" data-quick-size="${sz}" data-prod-id="${p.id}" ${p.sizes[sz] ? '' : 'disabled'}>${sz}</button>
        `).join('');

        return `
            <div class="product-media">
                <div class="prod-badges-stack">
                    ${p.badge ? `<span class="prod-badge${p.isSale ? ' is-sale' : ''}">${p.badge}</span>` : ''}
                    ${p.stock <= 5 ? `<span class="prod-low-stock">Últimas ${p.stock}</span>` : ''}
                </div>
                <button type="button" class="wishlist-btn${wished ? ' is-active' : ''}" data-wish-toggle="${p.id}" aria-label="${wished ? 'Quitar de favoritos' : 'Añadir a favoritos'}" aria-pressed="${wished}">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 20.5s-7-4.4-9.2-8.5C1.3 9.1 2.7 5.5 6.4 5.1c2-.2 3.6.9 4.6 2.4h2c1-1.5 2.6-2.6 4.6-2.4 3.7.4 5.1 4 3.6 6.9-2.2 4.1-9.2 8.5-9.2 8.5Z"/></svg>
                </button>
                <button type="button" class="quickview-icon-btn" data-open-product="${p.id}" aria-label="Vista rápida de ${p.name}" title="Vista rápida">
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/></svg>
                </button>
                <button type="button" class="mobile-quick-btn" data-mobile-add="${p.id}" aria-label="Añadir rápido ${p.name}">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
                </button>
                <button type="button" class="product-open-overlay" data-open-product="${p.id}" aria-label="Ver detalles de ${p.name} — ${p.color}"></button>
                <img src="${p.image}" alt="${p.name} en color ${p.color}" width="900" height="900" loading="lazy">
                <div class="quick-size-bar">
                    <div class="qsb-head">
                        <span class="qsb-label">Añadir talla</span>
                        <span class="qsb-spec">${p.specShort}</span>
                    </div>
                    <div class="qsb-sizes">${sizeBtnsHtml}</div>
                </div>
            </div>
            <div class="product-info">
                <div class="product-meta-top">
                    <span class="product-cat">${CAT_LABELS[p.category]} · ${p.color}</span>
                    <span class="product-rating"><span class="star" aria-hidden="true">★</span> ${p.rating.toFixed(1).replace('.', ',')} <small>(${p.reviewsCount})</small></span>
                </div>
                <button type="button" class="product-title-btn" data-open-product="${p.id}">${p.name}</button>
                <div class="product-bottom-row">
                    <div class="product-price-row">
                        <span class="product-price">${fmt(p.price)}</span>
                        ${p.oldPrice ? `<span class="product-old-price">${fmt(p.oldPrice)}</span>` : ''}
                    </div>
                    <div class="color-swatches" role="group" aria-label="Colores disponibles">${swatchesHtml}</div>
                </div>
            </div>
        `;
    }

    function buildCardHtml(p, idx = 0) {
        return `<article class="product-card" data-card-id="${p.id}" style="--card-i:${idx};">${buildCardInnerHtml(p)}</article>`;
    }

    function renderCatalog() {
        const list = getFilteredProducts();
        catalogMeta.textContent = list.length === 1 ? 'Mostrando 1 prenda' : `Mostrando ${list.length} prendas`;
        clearFiltersInline.hidden = !hasActiveFilters();
        productGrid.classList.toggle('is-cols-2', state.gridCols === 2);

        if (!list.length) {
            productGrid.innerHTML = '';
            emptyState.hidden = false;
            return;
        }
        emptyState.hidden = true;
        productGrid.innerHTML = list.map((p, idx) => buildCardHtml(p, idx)).join('');
    }

    const setCategory = (cat) => {
        state.category = cat;
        catPills.forEach((b) => {
            const active = b.dataset.cat === cat;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', String(active));
        });
        renderCatalog();
    };

    const resetAllFilters = () => {
        state.search = '';
        state.sizeFilter = 'all';
        state.priceFilter = 'all';
        state.onlySale = false;
        state.sort = 'featured';
        searchInput.value = '';
        if (mobileSearchInput) mobileSearchInput.value = '';
        sortSelect.value = 'featured';
        priceFilterSelect.value = 'all';
        onlySaleToggle.checked = false;
        sizePills.forEach((b) => {
            const active = b.dataset.filterSize === 'all';
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', String(active));
        });
        setCategory('todo');
    };

    catPills.forEach((btn) => btn.addEventListener('click', () => setCategory(btn.dataset.cat)));
    document.querySelectorAll('[data-nav-cat]').forEach((link) => {
        link.addEventListener('click', () => setCategory(link.dataset.navCat));
    });
    document.querySelectorAll('[data-jump-cat]').forEach((card) => {
        card.addEventListener('click', () => {
            setCategory(card.dataset.jumpCat);
            document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
        });
    });

    sizePills.forEach((btn) => {
        btn.addEventListener('click', () => {
            state.sizeFilter = btn.dataset.filterSize;
            sizePills.forEach((b) => {
                const active = b === btn;
                b.classList.toggle('is-active', active);
                b.setAttribute('aria-pressed', String(active));
            });
            renderCatalog();
        });
    });

    sortSelect.addEventListener('change', (e) => {
        state.sort = e.target.value;
        renderCatalog();
    });

    priceFilterSelect.addEventListener('change', (e) => {
        state.priceFilter = e.target.value;
        renderCatalog();
    });

    onlySaleToggle.addEventListener('change', (e) => {
        state.onlySale = e.target.checked;
        renderCatalog();
    });

    document.querySelectorAll('.view-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            state.gridCols = Number(btn.dataset.view);
            document.querySelectorAll('.view-btn').forEach((b) => {
                const active = b === btn;
                b.classList.toggle('is-active', active);
                b.setAttribute('aria-pressed', String(active));
            });
            renderCatalog();
        });
    });

    document.getElementById('resetFiltersBtn').addEventListener('click', resetAllFilters);
    clearFiltersInline.addEventListener('click', resetAllFilters);

    // Delegate product grid interactions with silky swatch cross-fade
    productGrid.addEventListener('click', (e) => {
        const swatchBtn = e.target.closest('[data-swatch-id]');
        if (swatchBtn) {
            const targetProduct = getProduct(swatchBtn.dataset.swatchId);
            const cardEl = swatchBtn.closest('.product-card');
            if (!targetProduct || !cardEl || cardEl.dataset.cardId === targetProduct.id) return;
            const imgEl = cardEl.querySelector('.product-media img');
            if (imgEl && !REDUCED_MOTION) {
                imgEl.classList.add('is-switching');
                setTimeout(() => {
                    cardEl.dataset.cardId = targetProduct.id;
                    cardEl.style.animation = 'none';
                    cardEl.innerHTML = buildCardInnerHtml(targetProduct);
                }, 110);
            } else {
                cardEl.dataset.cardId = targetProduct.id;
                cardEl.style.animation = 'none';
                cardEl.innerHTML = buildCardInnerHtml(targetProduct);
            }
            return;
        }
        const wishBtn = e.target.closest('[data-wish-toggle]');
        if (wishBtn) {
            toggleWishlist(wishBtn.dataset.wishToggle);
            return;
        }
        const quickBtn = e.target.closest('[data-quick-size]');
        if (quickBtn && !quickBtn.disabled) {
            const p = getProduct(quickBtn.dataset.prodId);
            if (!p) return;
            const sz = quickBtn.dataset.quickSize;
            const added = addToCart(p.id, sz, 1);
            if (added) {
                showToast(p.name, {
                    title: p.name,
                    sub: `${p.color} · Talla ${sz} añadida`,
                    image: p.image,
                    actionLabel: 'Ver carrito →',
                    onAction: () => openCart()
                });
            }
            return;
        }
        const mobileAdd = e.target.closest('[data-mobile-add]');
        if (mobileAdd) {
            const p = getProduct(mobileAdd.dataset.mobileAdd);
            if (!p) return;
            const sz = firstAvailableSize(p);
            const added = addToCart(p.id, sz, 1);
            if (added) {
                showToast(p.name, {
                    title: p.name,
                    sub: `${p.color} · Talla ${sz} añadida`,
                    image: p.image,
                    actionLabel: 'Ver carrito →',
                    onAction: () => openCart()
                });
            }
            return;
        }
        const openBtn = e.target.closest('[data-open-product]');
        if (openBtn) {
            openProductModal(openBtn.dataset.openProduct);
        }
    });

    // Global open-product buttons (hero hotspot, hero card, bundle collage, reviews)
    document.addEventListener('click', (e) => {
        if (e.target.closest('#productGrid')) return;
        const openBtn = e.target.closest('[data-open-product]');
        if (openBtn) {
            openProductModal(openBtn.dataset.openProduct);
        }
    });

    // --- Wishlist Logic ---
    const wishlistCount = document.getElementById('wishlistCount');
    const mobileWishlistCount = document.getElementById('mobileWishlistCount');
    const footerWishlistCount = document.getElementById('footerWishlistCount');
    const wishDrawerCount = document.getElementById('wishDrawerCount');
    const wishlistItemsEl = document.getElementById('wishlistItems');
    const wishlistDrawer = document.getElementById('wishlistDrawer');

    function toggleWishlist(productId) {
        const idx = state.wishlist.indexOf(productId);
        const p = getProduct(productId);
        if (idx >= 0) {
            state.wishlist.splice(idx, 1);
            showToast(p ? `Quitado de favoritos: ${p.name}` : 'Quitado de favoritos');
        } else {
            state.wishlist.push(productId);
            bumpBadge(wishlistCount);
            if (p) {
                showToast(p.name, {
                    title: p.name,
                    sub: 'Guardado en tus favoritos',
                    image: p.image,
                    actionLabel: 'Ver favoritos →',
                    onAction: () => openWishlist()
                });
            }
        }
        safeSave(STORAGE_WISH, state.wishlist);
        updateWishlistUI();
        // Sync heart buttons in grid without re-triggering card entrance animations
        productGrid.querySelectorAll(`[data-wish-toggle="${productId}"]`).forEach((btn) => {
            const wished = state.wishlist.includes(productId);
            btn.classList.toggle('is-active', wished);
            btn.setAttribute('aria-pressed', String(wished));
            btn.setAttribute('aria-label', wished ? 'Quitar de favoritos' : 'Añadir a favoritos');
        });
        if (activeProduct && activeProduct.id === productId) syncModalWishlistBtn();
    }

    function updateWishlistUI() {
        const count = state.wishlist.length;
        wishlistCount.textContent = count;
        mobileWishlistCount.textContent = count;
        footerWishlistCount.textContent = count;
        wishDrawerCount.textContent = count;

        if (!count) {
            wishlistItemsEl.innerHTML = '<div class="cart-empty"><p>Aún no has guardado favoritos.</p><p style="margin-top:6px;font-size:0.84rem;">Pulsa el corazón en cualquier prenda para guardarla aquí y volver más tarde.</p></div>';
            return;
        }

        wishlistItemsEl.innerHTML = state.wishlist.map((id) => {
            const p = getProduct(id);
            if (!p) return '';
            return `
                <div class="wish-item">
                    <img src="${p.image}" alt="${p.name}">
                    <div>
                        <div class="ci-top">
                            <span class="ci-title">${p.name}</span>
                            <button type="button" class="ci-remove" data-wish-remove="${p.id}">Quitar</button>
                        </div>
                        <div class="ci-meta">${CAT_LABELS[p.category]} · ${p.color}</div>
                        <strong>${fmt(p.price)}</strong>
                        <div class="wi-actions">
                            <button type="button" class="btn btn-dark btn-sm" data-wish-open="${p.id}">Elegir talla</button>
                            <button type="button" class="btn btn-outline-dark btn-sm" data-wish-add="${p.id}">+ Añadir</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    wishlistItemsEl.addEventListener('click', (e) => {
        const rm = e.target.closest('[data-wish-remove]');
        if (rm) {
            toggleWishlist(rm.dataset.wishRemove);
            return;
        }
        const open = e.target.closest('[data-wish-open]');
        if (open) {
            closeOverlay(wishlistDrawer);
            openProductModal(open.dataset.wishOpen);
            return;
        }
        const add = e.target.closest('[data-wish-add]');
        if (add) {
            const p = getProduct(add.dataset.wishAdd);
            if (!p) return;
            addToCart(p.id, firstAvailableSize(p), 1);
            closeOverlay(wishlistDrawer);
            openCart();
        }
    });

    // --- "Completa el Look" Interactive Bundle ---
    const bundleList = document.getElementById('bundleList');
    const bundleBadge = document.getElementById('bundleBadge');
    const bundleRawTotal = document.getElementById('bundleRawTotal');
    const bundleDiscountRow = document.getElementById('bundleDiscountRow');
    const bundleSavings = document.getElementById('bundleSavings');
    const bundleFinalTotal = document.getElementById('bundleFinalTotal');
    const bundleHint = document.getElementById('bundleHint');
    const bundleAddBtn = document.getElementById('bundleAddBtn');

    function renderBundle() {
        bundleList.innerHTML = state.bundleSelection.map((entry, idx) => {
            const p = getProduct(entry.id);
            if (!p) return '';
            const opts = Object.keys(p.sizes)
                .filter((sz) => p.sizes[sz])
                .map((sz) => `<option value="${sz}"${sz === entry.size ? ' selected' : ''}>Talla ${sz}</option>`)
                .join('');
            return `
                <div class="bundle-item${entry.enabled ? '' : ' is-off'}">
                    <input type="checkbox" ${entry.enabled ? 'checked' : ''} data-bundle-toggle="${idx}" aria-label="Incluir ${p.name}">
                    <img src="${p.image}" alt="${p.name}">
                    <div class="bi-info">
                        <div class="bi-top">
                            <strong>${p.name}</strong>
                            <span class="bi-price">${fmt(p.price)}</span>
                        </div>
                        <div class="bi-meta">
                            <span>${p.color}</span>
                            <select class="bi-size-select" data-bundle-size="${idx}" ${entry.enabled ? '' : 'disabled'} aria-label="Talla para ${p.name}">${opts}</select>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        const active = state.bundleSelection.filter((b) => b.enabled);
        const raw = active.reduce((s, b) => s + (getProduct(b.id)?.price || 0), 0);
        const getsPackDiscount = active.length === 3;
        const discount = getsPackDiscount ? raw * 0.15 : 0;
        const finalTotal = raw - discount;

        bundleRawTotal.textContent = fmt(raw);
        bundleDiscountRow.hidden = !getsPackDiscount;
        bundleSavings.textContent = `−${fmt(discount)}`;
        bundleFinalTotal.textContent = fmt(finalTotal);

        if (getsPackDiscount) {
            bundleBadge.textContent = '−15% Pack activo';
            bundleHint.textContent = 'Incluye envío estándar gratis en Península y cupón PACK15.';
            bundleAddBtn.textContent = 'Añadir look completo al carrito →';
            bundleAddBtn.disabled = false;
        } else if (active.length === 0) {
            bundleBadge.textContent = 'Selecciona prendas';
            bundleHint.textContent = 'Marca al menos 1 prenda o las 3 para activar el 15% de descuento.';
            bundleAddBtn.textContent = 'Selecciona al menos una prenda';
            bundleAddBtn.disabled = true;
        } else {
            bundleBadge.textContent = `Falta ${3 - active.length} para −15%`;
            bundleHint.textContent = 'Añade las 3 piezas del look para desbloquear el descuento PACK15.';
            bundleAddBtn.textContent = `Añadir ${active.length} prenda${active.length === 1 ? '' : 's'} al carrito →`;
            bundleAddBtn.disabled = false;
        }
    }

    bundleList.addEventListener('change', (e) => {
        const tgl = e.target.closest('[data-bundle-toggle]');
        if (tgl) {
            state.bundleSelection[Number(tgl.dataset.bundleToggle)].enabled = tgl.checked;
            renderBundle();
            return;
        }
        const sz = e.target.closest('[data-bundle-size]');
        if (sz) {
            state.bundleSelection[Number(sz.dataset.bundleSize)].size = sz.value;
        }
    });

    bundleAddBtn.addEventListener('click', () => {
        const active = state.bundleSelection.filter((b) => b.enabled);
        if (!active.length) return;
        active.forEach((b) => addToCart(b.id, b.size, 1));
        if (active.length === 3) {
            state.coupon = 'PACK15';
            couponInput.value = 'PACK15';
            couponMsg.hidden = false;
            couponMsg.textContent = '✓ Descuento PACK15 aplicado (−15% por look completo).';
            couponMsg.className = 'coupon-msg is-ok';
            showToast('Look Drop 04 añadido', {
                sub: '3 prendas con −15% aplicado (PACK15)'
            });
        } else {
            showToast(`${active.length} prenda${active.length === 1 ? '' : 's'} añadida${active.length === 1 ? '' : 's'} al carrito`);
        }
        openCart();
    });

    // --- Flagship Product Modal (Loupe Zoom, Size Recommender, Dynamic ETA, Stock Bar) ---
    const productModal = document.getElementById('productModal');
    const pmZoomStage = document.getElementById('pmZoomStage');
    const pmImg = document.getElementById('pmImg');
    const pmBadge = document.getElementById('pmBadge');
    const pmWishBtn = document.getElementById('pmWishBtn');
    const pmCat = document.getElementById('pmCat');
    const pmRating = document.getElementById('pmRating');
    const pmTitle = document.getElementById('pmTitle');
    const pmPrice = document.getElementById('pmPrice');
    const pmOldPrice = document.getElementById('pmOldPrice');
    const pmDesc = document.getElementById('pmDesc');
    const pmColorLabel = document.getElementById('pmColorLabel');
    const pmColorSwatches = document.getElementById('pmColorSwatches');
    const pmSizeGrid = document.getElementById('pmSizeGrid');
    const pmFitNote = document.getElementById('pmFitNote');
    const pmStock = document.getElementById('pmStock');
    const pmEtaNote = document.getElementById('pmEtaNote');
    const pmStockBarWrap = document.getElementById('pmStockBarWrap');
    const pmStockFill = document.getElementById('pmStockFill');
    const pmFabric = document.getElementById('pmFabric');
    const pmQtyValue = document.getElementById('pmQtyValue');
    const pmAddBtn = document.getElementById('pmAddBtn');
    const pmCrossSell = document.getElementById('pmCrossSell');
    const sizeGuideToggle = document.getElementById('sizeGuideToggle');
    const sizeGuidePanel = document.getElementById('sizeGuidePanel');
    const sgHeight = document.getElementById('sgHeight');
    const sgWeight = document.getElementById('sgWeight');
    const sgHeightVal = document.getElementById('sgHeightVal');
    const sgWeightVal = document.getElementById('sgWeightVal');
    const sgRecText = document.getElementById('sgRecText');
    const sgApplyBtn = document.getElementById('sgApplyBtn');

    let activeProduct = null;
    let selectedSize = 'M';
    let modalQty = 1;

    // Fabric Loupe Zoom on PDP image
    pmZoomStage.addEventListener('mousemove', (e) => {
        if (e.target.closest('.pm-wish-btn')) {
            pmZoomStage.classList.remove('is-zooming');
            return;
        }
        const rect = pmZoomStage.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        pmImg.style.setProperty('--zx', `${x.toFixed(1)}%`);
        pmImg.style.setProperty('--zy', `${y.toFixed(1)}%`);
        pmZoomStage.classList.add('is-zooming');
    });
    pmZoomStage.addEventListener('mouseleave', () => {
        pmZoomStage.classList.remove('is-zooming');
    });

    // Dynamic Spanish business-day delivery estimate
    function getEstimatedDeliveryLabel() {
        const days = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
        const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
        const addBizDays = (start, n) => {
            const d = new Date(start);
            let added = 0;
            while (added < n) {
                d.setDate(d.getDate() + 1);
                const dow = d.getDay();
                if (dow !== 0 && dow !== 6) added += 1;
            }
            return d;
        };
        const now = new Date();
        const d1 = addBizDays(now, 1);
        const d2 = addBizDays(now, 2);
        return `Recíbelo entre ${days[d1.getDay()]} ${d1.getDate()} y ${days[d2.getDay()]} ${d2.getDate()} ${months[d2.getMonth()]}`;
    }

    // Interactive Size Recommender calculation
    function updateSizeRecommendation() {
        const h = Number(sgHeight.value);
        const w = Number(sgWeight.value);
        sgHeightVal.textContent = `${h} cm`;
        sgWeightVal.textContent = `${w} kg`;

        // Score combining height + weight for European boxy streetwear pattern
        const score = (h - 155) * 0.55 + (w - 48) * 0.72 + state.sgFitOffset * 10;
        let ideal = 'M';
        if (score < 16) ideal = 'S';
        else if (score < 33) ideal = 'M';
        else if (score < 50) ideal = 'L';
        else ideal = 'XL';

        const fitNames = { '-1': 'ajuste más limpio', '0': 'fit boxy equilibrado', '1': 'caída oversize marcada' };
        const fitLabel = fitNames[String(state.sgFitOffset)] || 'fit boxy equilibrado';

        if (activeProduct && !activeProduct.sizes[ideal]) {
            const order = ['S', 'M', 'L', 'XL'];
            const idx = order.indexOf(ideal);
            const alt = order.find((sz, i) => activeProduct.sizes[sz] && Math.abs(i - idx) === 1) || firstAvailableSize(activeProduct);
            state.sgRecommendedSize = alt;
            sgRecText.innerHTML = `Tu talla ideal es <strong>${ideal}</strong> (agotada) · Alternativa en stock: <strong>${alt}</strong>`;
            sgApplyBtn.textContent = `Elegir ${alt}`;
        } else {
            state.sgRecommendedSize = ideal;
            sgRecText.innerHTML = `Recomendación: <strong>Talla ${ideal}</strong> (${fitLabel})`;
            sgApplyBtn.textContent = `Elegir ${ideal}`;
        }
    }

    sgHeight.addEventListener('input', updateSizeRecommendation);
    sgWeight.addEventListener('input', updateSizeRecommendation);

    document.querySelectorAll('[data-sg-fit]').forEach((btn) => {
        btn.addEventListener('click', () => {
            state.sgFitOffset = Number(btn.dataset.sgFit);
            document.querySelectorAll('[data-sg-fit]').forEach((b) => b.classList.toggle('is-active', b === btn));
            updateSizeRecommendation();
        });
    });

    document.querySelectorAll('[data-sg-tab]').forEach((tab) => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.sgTab;
            document.querySelectorAll('[data-sg-tab]').forEach((t) => {
                const active = t === tab;
                t.classList.toggle('is-active', active);
                t.setAttribute('aria-selected', String(active));
            });
            document.getElementById('sgPaneCalc').hidden = target !== 'calc';
            document.getElementById('sgPaneTable').hidden = target !== 'table';
        });
    });

    sgApplyBtn.addEventListener('click', () => {
        const targetSz = state.sgRecommendedSize;
        if (!activeProduct || !activeProduct.sizes[targetSz]) return;
        selectedSize = targetSz;
        pmSizeGrid.querySelectorAll('.size-btn').forEach((b) => {
            b.classList.toggle('is-selected', b.dataset.size === selectedSize);
        });
        sizeGuidePanel.hidden = true;
        sizeGuideToggle.setAttribute('aria-expanded', 'false');
        showToast(`Talla ${selectedSize} seleccionada`);
    });

    function syncModalWishlistBtn() {
        if (!activeProduct) return;
        const wished = state.wishlist.includes(activeProduct.id);
        pmWishBtn.classList.toggle('is-active', wished);
        pmWishBtn.setAttribute('aria-pressed', String(wished));
        pmWishBtn.setAttribute('aria-label', wished ? 'Quitar de favoritos' : 'Guardar en favoritos');
    }

    function populateProductModal(p) {
        activeProduct = p;
        modalQty = 1;
        pmQtyValue.textContent = '1';

        pmImg.src = p.image;
        pmImg.alt = `${p.name} — ${p.color}`;
        pmBadge.hidden = !p.badge;
        pmBadge.textContent = p.badge || '';
        pmCat.textContent = `${CAT_LABELS[p.category]} · ${p.specShort}`;
        pmRating.innerHTML = `<span style="color:var(--accent)">★</span> ${p.rating.toFixed(1).replace('.', ',')} (${p.reviewsCount})`;
        pmTitle.textContent = p.name;
        pmPrice.textContent = fmt(p.price);
        pmOldPrice.hidden = !p.oldPrice;
        pmOldPrice.textContent = p.oldPrice ? fmt(p.oldPrice) : '';
        pmDesc.textContent = p.desc;
        pmColorLabel.textContent = p.color;
        pmFitNote.textContent = p.fit;
        pmFabric.textContent = p.fabric;
        pmEtaNote.textContent = getEstimatedDeliveryLabel();

        if (p.stock <= 6) {
            pmStock.textContent = `¡Últimas ${p.stock} unidades de este drop!`;
            pmStock.style.color = '#D94E28';
            pmStockBarWrap.hidden = false;
            pmStockFill.style.width = `${Math.max(14, (p.stock / 15) * 100)}%`;
        } else {
            pmStock.textContent = `En stock (${p.stock} disp.) · Envío 24/48h`;
            pmStock.style.color = '#186A42';
            pmStockBarWrap.hidden = true;
        }

        const siblings = getSiblings(p.group);
        pmColorSwatches.innerHTML = siblings.map((sib) => `
            <button type="button"
                class="swatch-btn${sib.id === p.id ? ' is-active' : ''}"
                style="background:${sib.colorHex};"
                title="${sib.color}"
                aria-label="Seleccionar color ${sib.color}"
                data-modal-color="${sib.id}"></button>
        `).join('');

        const sizeKeys = Object.keys(p.sizes);
        selectedSize = p.sizes[selectedSize] ? selectedSize : (p.sizes.M ? 'M' : sizeKeys.find((s) => p.sizes[s]));
        pmSizeGrid.innerHTML = sizeKeys.map((sz) => `
            <button type="button" class="size-btn${sz === selectedSize ? ' is-selected' : ''}" data-size="${sz}" ${p.sizes[sz] ? '' : 'disabled'}>
                ${sz}
            </button>
        `).join('');

        pmCrossSell.innerHTML = (p.crossSell || []).map((cid) => {
            const cp = getProduct(cid);
            if (!cp) return '';
            return `
                <div class="cs-card">
                    <img src="${cp.image}" alt="${cp.name}">
                    <div class="cs-info">
                        <strong>${cp.name}</strong>
                        <span>${fmt(cp.price)}</span>
                        <button type="button" class="cs-add-btn" data-cs-add="${cp.id}">+ Añadir (${firstAvailableSize(cp)})</button>
                    </div>
                </div>
            `;
        }).join('');

        updateSizeRecommendation();
        syncModalWishlistBtn();
    }

    function openProductModal(id) {
        const p = getProduct(id);
        if (!p) return;
        sizeGuidePanel.hidden = true;
        sizeGuideToggle.setAttribute('aria-expanded', 'false');
        populateProductModal(p);
        openOverlay(productModal);
    }

    pmWishBtn.addEventListener('click', () => {
        if (activeProduct) toggleWishlist(activeProduct.id);
    });

    pmColorSwatches.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-modal-color]');
        if (!btn) return;
        const nextP = getProduct(btn.dataset.modalColor);
        if (!nextP || (activeProduct && nextP.id === activeProduct.id)) return;
        if (!REDUCED_MOTION) {
            pmImg.style.opacity = '0.35';
            setTimeout(() => {
                populateProductModal(nextP);
                pmImg.style.opacity = '1';
            }, 110);
        } else {
            populateProductModal(nextP);
        }
    });

    pmSizeGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('.size-btn');
        if (!btn || btn.disabled) return;
        selectedSize = btn.dataset.size;
        pmSizeGrid.querySelectorAll('.size-btn').forEach((b) => b.classList.toggle('is-selected', b === btn));
    });

    pmCrossSell.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-cs-add]');
        if (!btn) return;
        const cp = getProduct(btn.dataset.csAdd);
        if (!cp) return;
        const sz = firstAvailableSize(cp);
        addToCart(cp.id, sz, 1);
        showToast(cp.name, {
            title: cp.name,
            sub: `${cp.color} · Talla ${sz} añadida`,
            image: cp.image,
            actionLabel: 'Ver carrito →',
            onAction: () => {
                closeOverlay(productModal);
                openCart();
            }
        });
    });

    document.getElementById('pmQtyMinus').addEventListener('click', () => {
        if (modalQty > 1) {
            modalQty -= 1;
            pmQtyValue.textContent = String(modalQty);
        }
    });
    document.getElementById('pmQtyPlus').addEventListener('click', () => {
        if (activeProduct && modalQty < activeProduct.stock) {
            modalQty += 1;
            pmQtyValue.textContent = String(modalQty);
        }
    });

    sizeGuideToggle.addEventListener('click', () => {
        const isHidden = sizeGuidePanel.hidden;
        sizeGuidePanel.hidden = !isHidden;
        sizeGuideToggle.setAttribute('aria-expanded', String(isHidden));
        if (isHidden) updateSizeRecommendation();
    });

    pmAddBtn.addEventListener('click', () => {
        if (!activeProduct) return;
        addToCart(activeProduct.id, selectedSize, modalQty);
        closeOverlay(productModal);
        openCart();
    });

    // --- Cart Logic ---
    const cartDrawer = document.getElementById('cartDrawer');
    const cartCount = document.getElementById('cartCount');
    const drawerCount = document.getElementById('drawerCount');
    const cartItemsEl = document.getElementById('cartItems');
    const cartFooter = document.getElementById('cartFooter');
    const cartUpsellWrap = document.getElementById('cartUpsellWrap');
    const cartUpsellList = document.getElementById('cartUpsellList');
    const cartUpsellHint = document.getElementById('cartUpsellHint');
    const shippingBarText = document.getElementById('shippingBarText');
    const shippingPctText = document.getElementById('shippingPctText');
    const shippingFill = document.getElementById('shippingFill');
    const cartZoneSelect = document.getElementById('cartZoneSelect');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const discountRow = document.getElementById('discountRow');
    const discountLabel = document.getElementById('discountLabel');
    const cartDiscount = document.getElementById('cartDiscount');
    const cartShipping = document.getElementById('cartShipping');
    const cartTotal = document.getElementById('cartTotal');
    const couponForm = document.getElementById('couponForm');
    const couponInput = document.getElementById('couponInput');
    const couponMsg = document.getElementById('couponMsg');

    function getProductQtyInCart(productId) {
        return state.cart
            .filter((i) => i.id === productId)
            .reduce((sum, i) => sum + i.qty, 0);
    }

    function addToCart(productId, size, qty = 1) {
        const p = getProduct(productId);
        if (!p) return false;
        const currentTotalForProd = getProductQtyInCart(productId);
        const remaining = Math.max(0, p.stock - currentTotalForProd);
        if (remaining <= 0) {
            showToast(`Stock máximo disponible: ${p.stock} uds.`, {
                sub: `${p.name} · Ya tienes todas las unidades de este drop en tu carrito`
            });
            return false;
        }
        const toAdd = Math.min(qty, remaining);
        const existing = state.cart.find((i) => i.id === productId && i.size === size);
        if (existing) {
            existing.qty += toAdd;
        } else {
            state.cart.push({ id: productId, size, qty: toAdd });
        }
        safeSave(STORAGE_CART, state.cart);
        bumpBadge(cartCount);
        updateCartUI();
        if (toAdd < qty) {
            showToast(`Stock máximo disponible: ${p.stock} uds.`, {
                sub: `Añadidas ${toAdd} uds. restantes de ${p.name}`
            });
        }
        return true;
    }

    function calcTotals() {
        const zoneCfg = SHIPPING_ZONES[state.zone] || SHIPPING_ZONES.peninsula;
        const subtotal = state.cart.reduce((sum, item) => {
            const p = getProduct(item.id);
            return sum + (p ? p.price * item.qty : 0);
        }, 0);

        let discount = 0;
        if (state.coupon === 'KABBABE10') discount = subtotal * 0.10;
        else if (state.coupon === 'PACK15') discount = subtotal * 0.15;

        const afterDiscount = Math.max(0, subtotal - discount);

        let shipping = 0;
        if (subtotal > 0) {
            if (state.shipMethod === 'express' && zoneCfg.hasExpress) {
                shipping = zoneCfg.express;
            } else if (afterDiscount >= zoneCfg.freeFrom || state.coupon === 'ENVIOGRATIS') {
                shipping = 0;
            } else {
                shipping = zoneCfg.standard;
            }
        }
        return {
            subtotal,
            discount,
            afterDiscount,
            shipping,
            total: afterDiscount + shipping,
            zoneCfg
        };
    }

    function updateCartUI() {
        const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
        cartCount.textContent = totalQty;
        drawerCount.textContent = totalQty;

        // Honest PACK15 enforcement: requires at least 3 garments in cart
        if (state.coupon === 'PACK15' && totalQty < 3) {
            state.coupon = null;
            if (couponMsg) {
                couponMsg.hidden = false;
                couponMsg.textContent = 'PACK15 desactivado: requiere al menos 3 prendas en el carrito.';
                couponMsg.className = 'coupon-msg is-err';
            }
        }

        const totals = calcTotals();
        const zoneCfg = totals.zoneCfg;
        const remaining = Math.max(0, zoneCfg.freeFrom - totals.afterDiscount);
        const pct = Math.min(100, Math.round((totals.afterDiscount / zoneCfg.freeFrom) * 100));

        if (state.coupon === 'ENVIOGRATIS' || (remaining === 0 && totals.subtotal > 0)) {
            shippingBarText.textContent = `✓ ¡Envío estándar GRATIS desbloqueado (${zoneCfg.label})!`;
            shippingPctText.textContent = '100%';
            shippingFill.style.width = '100%';
            shippingFill.classList.add('is-free');
        } else {
            shippingBarText.textContent = `Añade ${fmt(remaining)} para envío gratis (${zoneCfg.label})`;
            shippingPctText.textContent = `${pct}%`;
            shippingFill.style.width = `${pct}%`;
            shippingFill.classList.remove('is-free');
        }

        if (!state.cart.length) {
            cartItemsEl.innerHTML = '<div class="cart-empty"><p>Tu carrito está vacío.</p><p style="margin-top:6px;font-size:0.84rem;">Añade cualquier prenda del catálogo o prueba el pack Completa el Look (−15%).</p></div>';
            cartFooter.hidden = true;
            cartUpsellWrap.hidden = true;
            return;
        }
        cartFooter.hidden = false;

        cartItemsEl.innerHTML = state.cart.map((item) => {
            const p = getProduct(item.id);
            if (!p) return '';
            const atStockCap = getProductQtyInCart(p.id) >= p.stock;
            return `
                <div class="cart-item">
                    <img src="${p.image}" alt="${p.name}">
                    <div>
                        <div class="ci-top">
                            <span class="ci-title">${p.name}</span>
                            <button type="button" class="ci-remove" data-remove="${p.id}|${item.size}">Quitar</button>
                        </div>
                        <div class="ci-meta">${p.color} · Talla ${item.size}${atStockCap ? ` · Máx. stock (${p.stock})` : ''}</div>
                        <div class="ci-bottom">
                            <div class="qty-ctrl">
                                <button type="button" data-qty-delta="-1" data-key="${p.id}|${item.size}" aria-label="Reducir cantidad">−</button>
                                <span>${item.qty}</span>
                                <button type="button" data-qty-delta="1" data-key="${p.id}|${item.size}" aria-label="Aumentar cantidad" ${atStockCap ? 'disabled' : ''}>+</button>
                            </div>
                            <strong>${fmt(p.price * item.qty)}</strong>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        const inCartIds = new Set(state.cart.map((i) => i.id));
        const suggestions = PRODUCTS.filter((p) => !inCartIds.has(p.id)).slice(0, 2);
        if (suggestions.length) {
            cartUpsellWrap.hidden = false;
            cartUpsellHint.textContent = remaining > 0 ? `Te faltan ${fmt(remaining)} para envío gratis` : 'Combina genial con tu pedido';
            cartUpsellList.innerHTML = suggestions.map((s) => `
                <div class="cu-item">
                    <img src="${s.image}" alt="${s.name}">
                    <div>
                        <strong>${s.name}</strong>
                        <span>${s.color} · ${fmt(s.price)}</span>
                    </div>
                    <button type="button" class="cu-add" data-upsell-add="${s.id}">+ Añadir</button>
                </div>
            `).join('');
        } else {
            cartUpsellWrap.hidden = true;
        }

        cartSubtotal.textContent = fmt(totals.subtotal);
        if (totals.discount > 0) {
            discountRow.hidden = false;
            discountLabel.textContent = `Descuento (${state.coupon})`;
            cartDiscount.textContent = `−${fmt(totals.discount)}`;
        } else if (state.coupon === 'ENVIOGRATIS') {
            discountRow.hidden = false;
            discountLabel.textContent = 'Cupón activo (ENVIOGRATIS)';
            cartDiscount.textContent = 'Envío 0€';
        } else {
            discountRow.hidden = true;
        }
        if (cartZoneSelect) cartZoneSelect.value = state.zone;
        cartShipping.textContent = totals.shipping === 0 ? 'GRATIS' : fmt(totals.shipping);
        cartTotal.textContent = fmt(totals.total);
    }

    if (cartZoneSelect) {
        cartZoneSelect.addEventListener('change', (e) => {
            state.zone = e.target.value;
            if (coZone) coZone.value = state.zone;
            syncCheckoutZoneUI();
            updateCartUI();
        });
    }

    cartItemsEl.addEventListener('click', (e) => {
        const rm = e.target.closest('[data-remove]');
        if (rm) {
            const [id, size] = rm.dataset.remove.split('|');
            state.cart = state.cart.filter((i) => !(i.id === id && i.size === size));
            safeSave(STORAGE_CART, state.cart);
            updateCartUI();
            return;
        }
        const qBtn = e.target.closest('[data-qty-delta]');
        if (qBtn) {
            const [id, size] = qBtn.dataset.key.split('|');
            const delta = Number(qBtn.dataset.qtyDelta);
            const item = state.cart.find((i) => i.id === id && i.size === size);
            const p = getProduct(id);
            if (!item || !p) return;
            if (delta > 0 && getProductQtyInCart(id) >= p.stock) {
                showToast(`Stock máximo disponible: ${p.stock} uds.`, {
                    sub: `${p.name} · No quedan más unidades en este drop`
                });
                return;
            }
            item.qty += delta;
            if (item.qty <= 0) {
                state.cart = state.cart.filter((i) => !(i.id === id && i.size === size));
            }
            safeSave(STORAGE_CART, state.cart);
            updateCartUI();
        }
    });

    cartUpsellList.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-upsell-add]');
        if (!btn) return;
        const p = getProduct(btn.dataset.upsellAdd);
        if (!p) return;
        const sz = firstAvailableSize(p);
        const added = addToCart(p.id, sz, 1);
        if (added) {
            showToast(p.name, {
                title: p.name,
                sub: `${p.color} · Talla ${sz} añadida`,
                image: p.image
            });
        }
    });

    function applyCouponCode(rawCode) {
        const code = rawCode.trim().toUpperCase();
        const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
        couponInput.value = code;
        couponMsg.hidden = false;
        if (code === 'KABBABE10') {
            state.coupon = code;
            couponMsg.textContent = '✓ Cupón KABBABE10 aplicado (−10% en productos).';
            couponMsg.className = 'coupon-msg is-ok';
        } else if (code === 'PACK15') {
            if (totalQty < 3) {
                const missing = 3 - totalQty;
                if (state.coupon === 'PACK15') state.coupon = null;
                couponMsg.textContent = `PACK15 requiere al menos 3 prendas en el carrito (te ${missing === 1 ? 'falta 1 prenda' : `faltan ${missing} prendas`}).`;
                couponMsg.className = 'coupon-msg is-err';
            } else {
                state.coupon = code;
                couponMsg.textContent = '✓ Cupón PACK15 aplicado (−15% en tu pack de 3+ prendas).';
                couponMsg.className = 'coupon-msg is-ok';
            }
        } else if (code === 'ENVIOGRATIS') {
            state.coupon = code;
            couponMsg.textContent = '✓ Cupón ENVIOGRATIS aplicado (envío estándar 0€).';
            couponMsg.className = 'coupon-msg is-ok';
        } else {
            state.coupon = null;
            couponMsg.textContent = 'Código no válido. Prueba KABBABE10, ENVIOGRATIS o PACK15.';
            couponMsg.className = 'coupon-msg is-err';
        }
        updateCartUI();
    }

    couponForm.addEventListener('submit', (e) => {
        e.preventDefault();
        applyCouponCode(couponInput.value);
    });

    document.querySelectorAll('[data-apply-coupon]').forEach((chip) => {
        chip.addEventListener('click', () => applyCouponCode(chip.dataset.applyCoupon));
    });

    // --- Newsletter ---
    const newsletterForm = document.getElementById('newsletterForm');
    const nlEmail = document.getElementById('nlEmail');
    const nlMsg = document.getElementById('nlMsg');
    const nlUnlocked = document.getElementById('nlUnlocked');
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = nlEmail.value.trim();
        nlMsg.hidden = false;
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            nlMsg.textContent = 'Introduce un email válido para unirte al Club KOVA.';
            nlMsg.className = 'nl-msg';
            return;
        }
        nlMsg.textContent = `¡Gracias! Te avisaremos antes de cada drop en ${email} (demo).`;
        nlMsg.className = 'nl-msg is-ok';
        nlUnlocked.hidden = false;
    });
    document.getElementById('nlApplyBtn').addEventListener('click', () => {
        applyCouponCode('KABBABE10');
        showToast('Cupón KABBABE10 activado', {
            sub: '−10% aplicado en tu carrito',
            actionLabel: 'Abrir carrito →',
            onAction: () => openCart()
        });
    });

    // --- Orders Modal ---
    const ordersModal = document.getElementById('ordersModal');
    const ordersCount = document.getElementById('ordersCount');
    const mobileOrdersCount = document.getElementById('mobileOrdersCount');
    const footerOrdersCount = document.getElementById('footerOrdersCount');
    const ordersListEl = document.getElementById('ordersList');
    const TRACK_LABELS = ['Confirmado', 'Preparando', 'Enviado', 'Entregado'];

    function updateOrdersUI() {
        const count = state.orders.length;
        ordersCount.textContent = count;
        mobileOrdersCount.textContent = count;
        footerOrdersCount.textContent = count;

        if (!count) {
            ordersListEl.innerHTML = '<div class="cart-empty"><p>Todavía no hay pedidos registrados.</p></div>';
            return;
        }

        ordersListEl.innerHTML = state.orders.map((ord) => {
            const stepsHtml = TRACK_LABELS.map((label, idx) => {
                let cls = '';
                if (idx < ord.stage) cls = 'is-done';
                else if (idx === ord.stage) cls = 'is-current';
                return `<div class="track-step ${cls}">${label}</div>`;
            }).join('');

            const itemsHtml = ord.items.map((it) => `
                <div>${it.qty}× <strong>${escHtml(it.name)}</strong> (${escHtml(it.color)}, ${escHtml(it.size)}) — ${fmt(it.price * it.qty)}</div>
            `).join('');

            return `
                <article class="order-card">
                    <div class="oc-head">
                        <div>
                            <span class="oc-id">${escHtml(ord.id)}</span>
                            <span class="oc-date">${escHtml(ord.date)} · ${escHtml(ord.zone)}</span>
                        </div>
                        <span class="oc-status${ord.stage === 0 ? ' is-confirmed' : ''}">${escHtml(ord.status)}</span>
                    </div>
                    <div class="track-steps" aria-label="Progreso del pedido">${stepsHtml}</div>
                    <div class="oc-items">${itemsHtml}</div>
                    <div class="oc-foot">
                        <span>Pago: <strong>${escHtml(ord.payment)}</strong></span>
                        <span>Total: <strong>${fmt(ord.total)}</strong></span>
                    </div>
                </article>
            `;
        }).join('');
    }

    // --- Openers & Closers ---
    const openCart = () => {
        updateCartUI();
        openOverlay(cartDrawer);
    };
    const openWishlist = () => {
        updateWishlistUI();
        openOverlay(wishlistDrawer);
    };
    const openOrders = () => {
        updateOrdersUI();
        openOverlay(ordersModal);
    };
    const mobileNavDrawer = document.getElementById('mobileNavDrawer');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
        openOverlay(mobileNavDrawer);
    });

    document.getElementById('cartOpenBtn').addEventListener('click', openCart);
    document.getElementById('footerCartBtn').addEventListener('click', openCart);
    document.getElementById('wishlistOpenBtn').addEventListener('click', openWishlist);
    document.getElementById('footerWishlistBtn').addEventListener('click', openWishlist);
    document.getElementById('mobileWishlistBtn').addEventListener('click', () => {
        closeOverlay(mobileNavDrawer);
        openWishlist();
    });
    document.getElementById('ordersOpenBtn').addEventListener('click', openOrders);
    document.getElementById('footerOrdersBtn').addEventListener('click', openOrders);
    document.getElementById('mobileOrdersBtn').addEventListener('click', () => {
        closeOverlay(mobileNavDrawer);
        openOrders();
    });

    document.querySelectorAll('[data-close-modal]').forEach((el) => {
        el.addEventListener('click', () => {
            const modal = document.getElementById(el.dataset.closeModal);
            if (modal) closeOverlay(modal);
        });
    });

    document.querySelectorAll('[data-close-drawer]').forEach((el) => {
        el.addEventListener('click', () => {
            const drawer = document.getElementById(el.dataset.closeDrawer);
            if (drawer) closeOverlay(drawer);
            if (el.dataset.closeDrawer === 'mobileNavDrawer') {
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            }
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeSearchDropdown();
            closeAllOverlays();
        }
    });

    // --- 3-Step Simulated Checkout with Live Cardholder & Payment Processing ---
    const checkoutModal = document.getElementById('checkoutModal');
    const coStep1 = document.getElementById('coStep1');
    const coStep2 = document.getElementById('coStep2');
    const coStep3 = document.getElementById('coStep3');
    const coNameInput = document.getElementById('coName');
    const coZone = document.getElementById('coZone');
    const coStdTitle = document.getElementById('coStdTitle');
    const coStdLabel = document.getElementById('coStdLabel');
    const coExpressWrap = document.getElementById('coExpressWrap');
    const coExpLabel = document.getElementById('coExpLabel');
    const coTotal1 = document.getElementById('coTotal1');
    const coError1 = document.getElementById('coError1');
    const demoCardPreview = document.getElementById('demoCardPreview');
    const dcpHolder = document.getElementById('dcpHolder');
    const coPaySubmitBtn = document.getElementById('coPaySubmitBtn');
    const coMiniSummary = document.getElementById('coMiniSummary');
    const coOrderNumber = document.getElementById('coOrderNumber');
    const coConfirmText = document.getElementById('coConfirmText');
    const coFinalSummary = document.getElementById('coFinalSummary');

    coNameInput.addEventListener('input', () => {
        const val = coNameInput.value.trim();
        dcpHolder.textContent = val ? val.toUpperCase() : 'TITULAR DEMO';
    });

    const setStepIndicator = (step) => {
        document.querySelectorAll('[data-step-ind]').forEach((el) => {
            const n = Number(el.dataset.stepInd);
            el.classList.toggle('is-active', n === step);
            el.classList.toggle('is-done', n < step);
        });
        coStep1.hidden = step !== 1;
        coStep2.hidden = step !== 2;
        coStep3.hidden = step !== 3;
    };

    const syncCheckoutZoneUI = () => {
        const zoneCfg = SHIPPING_ZONES[state.zone] || SHIPPING_ZONES.peninsula;
        coStdTitle.textContent = `Envío estándar (${zoneCfg.eta})`;
        coStdLabel.textContent = `${fmt(zoneCfg.standard)} (gratis ≥${zoneCfg.freeFrom}€ o ENVIOGRATIS)`;
        coExpressWrap.hidden = !zoneCfg.hasExpress;
        if (zoneCfg.hasExpress) {
            coExpLabel.textContent = fmt(zoneCfg.express);
        } else if (state.shipMethod === 'express') {
            state.shipMethod = 'standard';
            const stdRadio = coStep1.querySelector('input[name="shipMethod"][value="standard"]');
            if (stdRadio) stdRadio.checked = true;
        }
        const totals = calcTotals();
        coTotal1.textContent = fmt(totals.total);
    };

    document.getElementById('checkoutOpenBtn').addEventListener('click', () => {
        if (!state.cart.length) return;
        closeOverlay(cartDrawer);
        coZone.value = state.zone;
        setStepIndicator(1);
        syncCheckoutZoneUI();
        openOverlay(checkoutModal);
    });

    coZone.addEventListener('change', (e) => {
        state.zone = e.target.value;
        syncCheckoutZoneUI();
        updateCartUI();
    });

    coStep1.querySelectorAll('input[name="shipMethod"]').forEach((radio) => {
        radio.addEventListener('change', (e) => {
            state.shipMethod = e.target.value;
            syncCheckoutZoneUI();
            updateCartUI();
        });
    });

    coStep2.querySelectorAll('input[name="payMethod"]').forEach((radio) => {
        radio.addEventListener('change', (e) => {
            demoCardPreview.hidden = !e.target.value.startsWith('Tarjeta');
        });
    });

    const buildSummaryHtml = () => {
        const totals = calcTotals();
        const itemsHtml = state.cart.map((item) => {
            const p = getProduct(item.id);
            return `<div>${item.qty}× ${escHtml(p.name)} (${escHtml(p.color)}, ${escHtml(item.size)}) — <strong>${fmt(p.price * item.qty)}</strong></div>`;
        }).join('');
        const discountLine = totals.discount > 0
            ? `<div style="display:flex;justify-content:space-between;color:var(--success);"><span>Descuento (${escHtml(state.coupon)})</span><strong>−${fmt(totals.discount)}</strong></div>`
            : '';
        return `
            ${itemsHtml}
            ${discountLine}
            <div style="border-top:1px solid var(--line);padding-top:6px;margin-top:4px;display:flex;justify-content:space-between;">
                <span>Total (${escHtml(totals.zoneCfg.label)}, envío ${totals.shipping === 0 ? 'GRATIS' : fmt(totals.shipping)})</span>
                <strong>${fmt(totals.total)}</strong>
            </div>
        `;
    };

    coStep1.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = coNameInput.value.trim();
        const email = document.getElementById('coEmail').value.trim();
        const addr = document.getElementById('coAddress').value.trim();
        const city = document.getElementById('coCity').value.trim();
        const zip = document.getElementById('coZip').value.trim();

        if (!name || !email || !addr || !city || !zip) {
            coError1.textContent = 'Completa todos los campos de envío para continuar.';
            coError1.hidden = false;
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            coError1.textContent = 'Introduce un email válido.';
            coError1.hidden = false;
            return;
        }
        coError1.hidden = true;
        dcpHolder.textContent = name.toUpperCase();
        coMiniSummary.innerHTML = buildSummaryHtml();
        const selectedPay = coStep2.querySelector('input[name="payMethod"]:checked')?.value || '';
        demoCardPreview.hidden = !selectedPay.startsWith('Tarjeta');
        setStepIndicator(2);
    });

    document.getElementById('coBackBtn').addEventListener('click', () => setStepIndicator(1));

    let isProcessingPayment = false;
    coStep2.addEventListener('submit', (e) => {
        e.preventDefault();
        if (isProcessingPayment) return;
        isProcessingPayment = true;

        const origLabel = coPaySubmitBtn.textContent;
        coPaySubmitBtn.disabled = true;
        coPaySubmitBtn.innerHTML = '<span class="btn-spinner" aria-hidden="true"></span> Autorizando pago seguro...';

        const delay = REDUCED_MOTION ? 50 : 780;
        setTimeout(() => {
            const name = coNameInput.value.trim();
            const email = document.getElementById('coEmail').value.trim();
            const pay = coStep2.querySelector('input[name="payMethod"]:checked').value;
            const orderId = `#KOVA-2026-${Math.floor(1000 + Math.random() * 9000)}`;
            const totals = calcTotals();

            const newOrder = {
                id: orderId,
                date: 'Hoy · Demo',
                status: 'Confirmado',
                stage: 0,
                zone: totals.zoneCfg.fullLabel,
                payment: pay.replace(' (demo)', ''),
                total: totals.total,
                items: state.cart.map((it) => {
                    const p = getProduct(it.id);
                    return { name: p.name, color: p.color, size: it.size, qty: it.qty, price: p.price };
                })
            };

            coOrderNumber.textContent = orderId;
            coConfirmText.textContent = `Gracias, ${name}. Hemos simulado la confirmación con ${pay}. En una tienda real, recibirías la factura y el seguimiento en ${email}.`;
            coFinalSummary.innerHTML = buildSummaryHtml();

            // Re-trigger SVG check draw animation
            const checkPath = coStep3.querySelector('.ok-check-path');
            if (checkPath) {
                checkPath.style.animation = 'none';
                void checkPath.getBoundingClientRect();
                checkPath.style.animation = '';
            }
            setStepIndicator(3);

            state.orders.unshift(newOrder);
            safeSave(STORAGE_ORDERS, state.orders);
            bumpBadge(ordersCount);
            updateOrdersUI();

            state.cart = [];
            state.coupon = null;
            couponInput.value = '';
            couponMsg.hidden = true;
            safeSave(STORAGE_CART, state.cart);
            updateCartUI();

            coPaySubmitBtn.disabled = false;
            coPaySubmitBtn.textContent = origLabel;
            isProcessingPayment = false;
        }, delay);
    });

    document.getElementById('coViewOrdersBtn').addEventListener('click', () => {
        closeOverlay(checkoutModal);
        openOrders();
    });

    document.getElementById('coDoneBtn').addEventListener('click', () => {
        closeOverlay(checkoutModal);
    });

    // --- WhatsApp size guidance demo button ---
    document.querySelectorAll('[data-kova-wa-help]').forEach((btn) => {
        btn.addEventListener('click', () => {
            showToast('Atención por WhatsApp (demo)', {
                sub: 'Nuestro equipo responde dudas de talla boxy y envíos al instante.',
                actionLabel: 'Abrir recomendador →',
                onAction: () => {
                    openProductModal('kova-hoodie-charcoal');
                    if (sizeGuidePanel.hidden) {
                        sizeGuidePanel.hidden = false;
                        sizeGuideToggle.setAttribute('aria-expanded', 'true');
                        updateSizeRecommendation();
                    }
                }
            });
        });
    });

    // --- Demo bar dismiss, "¿Qué incluye?" Plan Sheet & ?nodemo=1 support ---
    const demoBar = document.getElementById('kabbabeDemoBar');
    const demoClose = document.getElementById('demoBarClose');
    const demoInfoBtn = document.getElementById('demoInfoBtn');
    const planSheet = document.getElementById('kabbabePlanSheet');
    const planSheetClose = document.getElementById('planSheetClose');

    const togglePlanSheet = (forceOpen) => {
        if (!planSheet || !demoInfoBtn) return;
        const willOpen = typeof forceOpen === 'boolean' ? forceOpen : planSheet.hidden;
        planSheet.hidden = !willOpen;
        demoInfoBtn.setAttribute('aria-expanded', String(willOpen));
    };

    const hideDemoBar = () => {
        if (!demoBar) return;
        demoBar.hidden = true;
        if (planSheet) planSheet.hidden = true;
        document.body.classList.add('demo-bar-hidden');
    };
    if (new URLSearchParams(window.location.search).get('nodemo') === '1') {
        hideDemoBar();
    }
    if (demoClose) {
        demoClose.addEventListener('click', hideDemoBar);
    }
    if (demoInfoBtn) {
        demoInfoBtn.addEventListener('click', () => togglePlanSheet());
    }
    if (planSheetClose) {
        planSheetClose.addEventListener('click', () => togglePlanSheet(false));
    }
    if (planSheet) {
        planSheet.querySelectorAll('[data-close-sheet]').forEach((el) => {
            el.addEventListener('click', () => togglePlanSheet(false));
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') togglePlanSheet(false);
    });

    // Init
    renderCatalog();
    renderBundle();
    updateWishlistUI();
    updateOrdersUI();
    updateCartUI();
});

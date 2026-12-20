// KOVA · Moda Urbana Store — Demo Plan E-commerce (899€)
document.addEventListener('DOMContentLoaded', () => {
    const FREE_SHIPPING_THRESHOLD = 60;
    const STANDARD_SHIPPING = 4.95;
    const EXPRESS_SHIPPING = 8.95;
    const STORAGE_KEY = 'kova_demo_cart_v1';

    const PRODUCTS = [
        {
            id: 'kova-tee-bone',
            name: 'Camiseta Heavyweight 260gsm',
            color: 'Hueso',
            category: 'camisetas',
            price: 34.90,
            oldPrice: null,
            badge: 'Nuevo',
            featured: 1,
            isNew: true,
            stock: 14,
            image: 'assets/prod-camiseta-bone.webp',
            desc: 'Algodón orgánico peinado de 260 g/m², hombro caído, cuello ribeteado grueso y corte boxy relajado.',
            sizes: { S: true, M: true, L: true, XL: true }
        },
        {
            id: 'kova-hoodie-charcoal',
            name: 'Sudadera Boxy Washed',
            color: 'Carbón Lavado',
            category: 'sudaderas',
            price: 69.90,
            oldPrice: null,
            badge: 'Best seller',
            featured: 2,
            isNew: true,
            stock: 6,
            image: 'assets/prod-sudadera-charcoal.webp',
            desc: 'Felpa francesa de 480 g/m² con lavado ácido artesanal. Capucha de doble capa y bolsillo canguro reforzado.',
            sizes: { S: true, M: true, L: true, XL: false }
        },
        {
            id: 'kova-bomber-black',
            name: 'Chaqueta Bomber Técnica',
            color: 'Negro Mate',
            category: 'chaquetas',
            price: 119.00,
            oldPrice: 139.00,
            badge: '-14%',
            isSale: true,
            featured: 3,
            isNew: false,
            stock: 5,
            image: 'assets/prod-chaqueta-nylon.webp',
            desc: 'Nylon repelente al agua con cremallera oculta minimalista, forro acolchado ligero y puños elásticos.',
            sizes: { S: true, M: true, L: false, XL: true }
        },
        {
            id: 'kova-cargo-olive',
            name: 'Pantalón Cargo Wide Twill',
            color: 'Oliva Oscuro',
            category: 'pantalones',
            price: 74.90,
            oldPrice: null,
            badge: 'Nuevo',
            featured: 4,
            isNew: true,
            stock: 9,
            image: 'assets/prod-pantalon-cargo.webp',
            desc: 'Sarga de algodón gruesa con pernera amplia, pinzas en rodilla y bolsillos cargo con fuelle limpio.',
            sizes: { S: true, M: true, L: true, XL: true }
        },
        {
            id: 'kova-hoodie-sand',
            name: 'Sudadera Boxy Washed',
            color: 'Arena Piedra',
            category: 'sudaderas',
            price: 69.90,
            oldPrice: null,
            badge: 'Nuevo',
            featured: 5,
            isNew: true,
            stock: 8,
            image: 'assets/prod-sudadera-sand.webp',
            desc: 'Edición en tono piedra lavado suave. Tacto seco exterior y felpa cálida interior para el día a día.',
            sizes: { S: false, M: true, L: true, XL: true }
        },
        {
            id: 'kova-tee-carbon',
            name: 'Camiseta Heavyweight 260gsm',
            color: 'Negro Carbón',
            category: 'camisetas',
            price: 34.90,
            oldPrice: 39.90,
            badge: '-12%',
            isSale: true,
            featured: 6,
            isNew: false,
            stock: 11,
            image: 'assets/prod-camiseta-carbon.webp',
            desc: 'Nuestro básico insignia en negro tinta. Mantiene la forma lavado tras lavado sin encoger.',
            sizes: { S: true, M: true, L: true, XL: true }
        },
        {
            id: 'kova-bomber-olive',
            name: 'Chaqueta Bomber Técnica',
            color: 'Oliva Militar',
            category: 'chaquetas',
            price: 124.00,
            oldPrice: null,
            badge: 'Limitada',
            featured: 7,
            isNew: true,
            stock: 3,
            image: 'assets/prod-chaqueta-olive.webp',
            desc: 'Tejido técnico cortavientos en verde oliva apagado con bolsillo interior oculto para el móvil.',
            sizes: { S: true, M: true, L: true, XL: false }
        },
        {
            id: 'kova-cargo-carbon',
            name: 'Pantalón Cargo Wide Twill',
            color: 'Carbón',
            category: 'pantalones',
            price: 74.90,
            oldPrice: null,
            badge: null,
            featured: 8,
            isNew: false,
            stock: 10,
            image: 'assets/prod-pantalon-carbon.webp',
            desc: 'Corte relajado de tiro medio con caída recta sobre zapatilla. Tejido de sarga resistente de 340 g/m².',
            sizes: { S: true, M: true, L: true, XL: true }
        },
        {
            id: 'kova-hoodie-espresso',
            name: 'Sudadera Boxy Washed',
            color: 'Espresso',
            category: 'sudaderas',
            price: 69.90,
            oldPrice: 79.90,
            badge: '-13%',
            isSale: true,
            featured: 9,
            isNew: false,
            stock: 4,
            image: 'assets/prod-sudadera-espresso.webp',
            desc: 'Tono marrón café con efecto desgastado sutil en costuras. Patrón unisex de caída estructurada.',
            sizes: { S: true, M: false, L: true, XL: true }
        },
        {
            id: 'kova-tee-sage',
            name: 'Camiseta Heavyweight 260gsm',
            color: 'Verde Salvia',
            category: 'camisetas',
            price: 34.90,
            oldPrice: null,
            badge: 'Nuevo',
            featured: 10,
            isNew: true,
            stock: 15,
            image: 'assets/prod-camiseta-sage.webp',
            desc: 'Teñido en prenda para un matiz orgánico único en cada unidad. Perfecta sola o bajo chaqueta.',
            sizes: { S: true, M: true, L: true, XL: true }
        }
    ];

    const CAT_LABELS = {
        camisetas: 'Camisetas',
        sudaderas: 'Sudaderas',
        chaquetas: 'Chaquetas',
        pantalones: 'Pantalones'
    };

    const fmt = (n) => `${n.toFixed(2).replace('.', ',')}€`;

    let state = {
        category: 'todo',
        search: '',
        sort: 'featured',
        cart: loadCart(),
        coupon: null,
        shipMethod: 'standard'
    };

    function loadCart() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch {
            return [];
        }
    }

    function saveCart() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
        } catch { /* ignore storage errors */ }
    }

    // Elements
    const productGrid = document.getElementById('productGrid');
    const catalogMeta = document.getElementById('catalogMeta');
    const emptyState = document.getElementById('emptyState');
    const searchInput = document.getElementById('searchInput');
    const sortSelect = document.getElementById('sortSelect');
    const catPills = Array.from(document.querySelectorAll('.cat-pill'));
    const toast = document.getElementById('toast');

    let toastTimer = null;
    const showToast = (msg) => {
        toast.textContent = msg;
        toast.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
    };

    // Catalog rendering
    function getFilteredProducts() {
        const q = state.search.trim().toLowerCase();
        let list = PRODUCTS.filter((p) => {
            const catOk = state.category === 'todo' || p.category === state.category;
            const searchOk = !q || `${p.name} ${p.color} ${CAT_LABELS[p.category]}`.toLowerCase().includes(q);
            return catOk && searchOk;
        });

        switch (state.sort) {
            case 'price-asc': list.sort((a, b) => a.price - b.price); break;
            case 'price-desc': list.sort((a, b) => b.price - a.price); break;
            case 'new': list.sort((a, b) => Number(b.isNew) - Number(a.isNew) || a.featured - b.featured); break;
            default: list.sort((a, b) => a.featured - b.featured); break;
        }
        return list;
    }

    function renderCatalog() {
        const list = getFilteredProducts();
        catalogMeta.textContent = list.length === 1 ? 'Mostrando 1 prenda' : `Mostrando ${list.length} prendas`;

        if (!list.length) {
            productGrid.innerHTML = '';
            emptyState.hidden = false;
            return;
        }
        emptyState.hidden = true;

        productGrid.innerHTML = list.map((p) => `
            <article class="product-card">
                <div class="product-media">
                    ${p.badge ? `<span class="prod-badge${p.isSale ? ' is-sale' : ''}">${p.badge}</span>` : ''}
                    <button type="button" class="product-open-overlay" data-open-product="${p.id}" aria-label="Ver detalles de ${p.name} — ${p.color}"></button>
                    <img src="${p.image}" alt="${p.name} en color ${p.color}" width="900" height="900" loading="lazy">
                    <button type="button" class="quick-add-btn" data-quick-add="${p.id}">+ Añadir rápido (M)</button>
                </div>
                <div class="product-info">
                    <span class="product-cat">${CAT_LABELS[p.category]} · ${p.color}</span>
                    <button type="button" class="product-title-btn" data-open-product="${p.id}">${p.name}</button>
                    <div class="product-price-row">
                        <span class="product-price">${fmt(p.price)}</span>
                        ${p.oldPrice ? `<span class="product-old-price">${fmt(p.oldPrice)}</span>` : ''}
                    </div>
                </div>
            </article>
        `).join('');
    }

    // Category buttons & header nav links
    const setCategory = (cat) => {
        state.category = cat;
        catPills.forEach((b) => {
            const active = b.dataset.cat === cat;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', String(active));
        });
        renderCatalog();
    };

    catPills.forEach((btn) => btn.addEventListener('click', () => setCategory(btn.dataset.cat)));
    document.querySelectorAll('[data-nav-cat]').forEach((link) => {
        link.addEventListener('click', () => setCategory(link.dataset.navCat));
    });

    searchInput.addEventListener('input', (e) => {
        state.search = e.target.value;
        renderCatalog();
    });

    sortSelect.addEventListener('change', (e) => {
        state.sort = e.target.value;
        renderCatalog();
    });

    document.getElementById('resetFiltersBtn').addEventListener('click', () => {
        state.search = '';
        searchInput.value = '';
        state.sort = 'featured';
        sortSelect.value = 'featured';
        setCategory('todo');
    });

    document.getElementById('heroCopyCoupon').addEventListener('click', () => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText('KABBABE10').catch(() => {});
        }
        showToast('Cupón KABBABE10 copiado (−10% en tu carrito)');
    });

    // Product modal
    const productModal = document.getElementById('productModal');
    const pmImg = document.getElementById('pmImg');
    const pmBadge = document.getElementById('pmBadge');
    const pmCat = document.getElementById('pmCat');
    const pmTitle = document.getElementById('pmTitle');
    const pmPrice = document.getElementById('pmPrice');
    const pmOldPrice = document.getElementById('pmOldPrice');
    const pmDesc = document.getElementById('pmDesc');
    const pmSizeGrid = document.getElementById('pmSizeGrid');
    const pmStock = document.getElementById('pmStock');
    const pmAddBtn = document.getElementById('pmAddBtn');
    const sizeGuideToggle = document.getElementById('sizeGuideToggle');
    const sizeGuidePanel = document.getElementById('sizeGuidePanel');

    let activeProduct = null;
    let selectedSize = 'M';

    function openProductModal(id) {
        const p = PRODUCTS.find((item) => item.id === id);
        if (!p) return;
        activeProduct = p;
        pmImg.src = p.image;
        pmImg.alt = `${p.name} — ${p.color}`;
        pmBadge.hidden = !p.badge;
        pmBadge.textContent = p.badge || '';
        pmCat.textContent = `${CAT_LABELS[p.category]} · ${p.color}`;
        pmTitle.textContent = p.name;
        pmPrice.textContent = fmt(p.price);
        pmOldPrice.hidden = !p.oldPrice;
        pmOldPrice.textContent = p.oldPrice ? fmt(p.oldPrice) : '';
        pmDesc.textContent = p.desc;
        pmStock.textContent = p.stock <= 5 ? `¡Últimas ${p.stock} unidades disponibles!` : `En stock · Envío 24/48h (${p.stock} disp.)`;
        pmStock.style.color = p.stock <= 5 ? '#D94E28' : '#1D7A4C';

        const sizeKeys = Object.keys(p.sizes);
        selectedSize = p.sizes.M ? 'M' : sizeKeys.find((s) => p.sizes[s]);
        pmSizeGrid.innerHTML = sizeKeys.map((sz) => `
            <button type="button" class="size-btn${sz === selectedSize ? ' is-selected' : ''}" data-size="${sz}" ${p.sizes[sz] ? '' : 'disabled'}>
                ${sz}
            </button>
        `).join('');

        sizeGuidePanel.hidden = true;
        sizeGuideToggle.setAttribute('aria-expanded', 'false');
        productModal.hidden = false;
        document.body.style.overflow = 'hidden';
    }

    pmSizeGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('.size-btn');
        if (!btn || btn.disabled) return;
        selectedSize = btn.dataset.size;
        pmSizeGrid.querySelectorAll('.size-btn').forEach((b) => b.classList.toggle('is-selected', b === btn));
    });

    sizeGuideToggle.addEventListener('click', () => {
        const isHidden = sizeGuidePanel.hidden;
        sizeGuidePanel.hidden = !isHidden;
        sizeGuideToggle.setAttribute('aria-expanded', String(isHidden));
    });

    pmAddBtn.addEventListener('click', () => {
        if (!activeProduct) return;
        addToCart(activeProduct.id, selectedSize);
        productModal.hidden = true;
        openCart();
    });

    // Delegate product grid clicks
    productGrid.addEventListener('click', (e) => {
        const quickBtn = e.target.closest('[data-quick-add]');
        if (quickBtn) {
            const p = PRODUCTS.find((item) => item.id === quickBtn.dataset.quickAdd);
            const fallbackSize = p.sizes.M ? 'M' : Object.keys(p.sizes).find((s) => p.sizes[s]);
            addToCart(p.id, fallbackSize);
            showToast(`Añadido: ${p.name} (${fallbackSize})`);
            return;
        }
        const openBtn = e.target.closest('[data-open-product]');
        if (openBtn) {
            openProductModal(openBtn.dataset.openProduct);
        }
    });

    // Cart logic
    function addToCart(productId, size) {
        const existing = state.cart.find((i) => i.id === productId && i.size === size);
        if (existing) {
            existing.qty += 1;
        } else {
            state.cart.push({ id: productId, size, qty: 1 });
        }
        saveCart();
        updateCartUI();
    }

    function calcTotals() {
        const subtotal = state.cart.reduce((sum, item) => {
            const p = PRODUCTS.find((pr) => pr.id === item.id);
            return sum + (p ? p.price * item.qty : 0);
        }, 0);

        let discount = 0;
        if (state.coupon === 'KABBABE10') {
            discount = subtotal * 0.10;
        }
        const afterDiscount = Math.max(0, subtotal - discount);

        let shipping = 0;
        if (subtotal > 0) {
            if (state.shipMethod === 'express') {
                shipping = EXPRESS_SHIPPING;
            } else if (afterDiscount >= FREE_SHIPPING_THRESHOLD || state.coupon === 'ENVIOGRATIS') {
                shipping = 0;
            } else {
                shipping = STANDARD_SHIPPING;
            }
        }
        return { subtotal, discount, afterDiscount, shipping, total: afterDiscount + shipping };
    }

    const cartDrawer = document.getElementById('cartDrawer');
    const cartCount = document.getElementById('cartCount');
    const drawerCount = document.getElementById('drawerCount');
    const cartItemsEl = document.getElementById('cartItems');
    const cartFooter = document.getElementById('cartFooter');
    const shippingBarText = document.getElementById('shippingBarText');
    const shippingFill = document.getElementById('shippingFill');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const discountRow = document.getElementById('discountRow');
    const discountLabel = document.getElementById('discountLabel');
    const cartDiscount = document.getElementById('cartDiscount');
    const cartShipping = document.getElementById('cartShipping');
    const cartTotal = document.getElementById('cartTotal');

    function updateCartUI() {
        const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
        cartCount.textContent = totalQty;
        drawerCount.textContent = totalQty;

        const totals = calcTotals();
        const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - totals.afterDiscount);
        const pct = Math.min(100, (totals.afterDiscount / FREE_SHIPPING_THRESHOLD) * 100);

        if (state.coupon === 'ENVIOGRATIS' || (remaining === 0 && totals.subtotal > 0)) {
            shippingBarText.textContent = '¡Genial! Tienes envío estándar GRATIS';
            shippingFill.style.width = '100%';
            shippingFill.classList.add('is-free');
        } else {
            shippingBarText.textContent = `Añade ${fmt(remaining)} para tener envío estándar gratis`;
            shippingFill.style.width = `${pct}%`;
            shippingFill.classList.remove('is-free');
        }

        if (!state.cart.length) {
            cartItemsEl.innerHTML = '<div class="cart-empty"><p>Tu carrito está vacío.</p><p style="margin-top:6px;font-size:0.84rem;">Añade cualquier prenda del catálogo para probar el flujo completo de compra.</p></div>';
            cartFooter.hidden = true;
            return;
        }
        cartFooter.hidden = false;

        cartItemsEl.innerHTML = state.cart.map((item) => {
            const p = PRODUCTS.find((pr) => pr.id === item.id);
            if (!p) return '';
            return `
                <div class="cart-item">
                    <img src="${p.image}" alt="${p.name}">
                    <div>
                        <div class="ci-top">
                            <span class="ci-title">${p.name}</span>
                            <button type="button" class="ci-remove" data-remove="${p.id}|${item.size}">Quitar</button>
                        </div>
                        <div class="ci-meta">${p.color} · Talla ${item.size}</div>
                        <div class="ci-bottom">
                            <div class="qty-ctrl">
                                <button type="button" data-qty-delta="-1" data-key="${p.id}|${item.size}" aria-label="Reducir cantidad">−</button>
                                <span>${item.qty}</span>
                                <button type="button" data-qty-delta="1" data-key="${p.id}|${item.size}" aria-label="Aumentar cantidad">+</button>
                            </div>
                            <strong>${fmt(p.price * item.qty)}</strong>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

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
        cartShipping.textContent = totals.shipping === 0 ? 'GRATIS' : fmt(totals.shipping);
        cartTotal.textContent = fmt(totals.total);
    }

    cartItemsEl.addEventListener('click', (e) => {
        const rm = e.target.closest('[data-remove]');
        if (rm) {
            const [id, size] = rm.dataset.remove.split('|');
            state.cart = state.cart.filter((i) => !(i.id === id && i.size === size));
            saveCart();
            updateCartUI();
            return;
        }
        const qBtn = e.target.closest('[data-qty-delta]');
        if (qBtn) {
            const [id, size] = qBtn.dataset.key.split('|');
            const delta = Number(qBtn.dataset.qtyDelta);
            const item = state.cart.find((i) => i.id === id && i.size === size);
            if (!item) return;
            item.qty += delta;
            if (item.qty <= 0) {
                state.cart = state.cart.filter((i) => !(i.id === id && i.size === size));
            }
            saveCart();
            updateCartUI();
        }
    });

    // Coupon form
    const couponForm = document.getElementById('couponForm');
    const couponInput = document.getElementById('couponInput');
    const couponMsg = document.getElementById('couponMsg');

    couponForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const code = couponInput.value.trim().toUpperCase();
        couponMsg.hidden = false;
        if (code === 'KABBABE10') {
            state.coupon = code;
            couponMsg.textContent = '✓ Cupón KABBABE10 aplicado (−10% en productos).';
            couponMsg.className = 'coupon-msg is-ok';
        } else if (code === 'ENVIOGRATIS') {
            state.coupon = code;
            couponMsg.textContent = '✓ Cupón ENVIOGRATIS aplicado (envío estándar 0€).';
            couponMsg.className = 'coupon-msg is-ok';
        } else {
            state.coupon = null;
            couponMsg.textContent = 'Código no válido. Prueba KABBABE10 o ENVIOGRATIS.';
            couponMsg.className = 'coupon-msg is-err';
        }
        updateCartUI();
    });

    // Open/close drawer
    const openCart = () => {
        cartDrawer.hidden = false;
        document.body.style.overflow = 'hidden';
        updateCartUI();
    };
    const closeCart = () => {
        cartDrawer.hidden = true;
        document.body.style.overflow = '';
    };

    document.getElementById('cartOpenBtn').addEventListener('click', openCart);
    document.getElementById('openCartPromoBtn').addEventListener('click', openCart);
    document.getElementById('cartCloseBtn').addEventListener('click', closeCart);
    document.getElementById('cartBackdrop').addEventListener('click', closeCart);

    // Close modals generically
    document.querySelectorAll('[data-close-modal]').forEach((el) => {
        el.addEventListener('click', () => {
            const modal = document.getElementById(el.dataset.closeModal);
            if (modal) modal.hidden = true;
            document.body.style.overflow = '';
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            productModal.hidden = true;
            cartDrawer.hidden = true;
            checkoutModal.hidden = true;
            document.body.style.overflow = '';
        }
    });

    // 3-step simulated Checkout
    const checkoutModal = document.getElementById('checkoutModal');
    const coStep1 = document.getElementById('coStep1');
    const coStep2 = document.getElementById('coStep2');
    const coStep3 = document.getElementById('coStep3');
    const coTotal1 = document.getElementById('coTotal1');
    const coError1 = document.getElementById('coError1');
    const coMiniSummary = document.getElementById('coMiniSummary');
    const coOrderNumber = document.getElementById('coOrderNumber');
    const coConfirmText = document.getElementById('coConfirmText');
    const coFinalSummary = document.getElementById('coFinalSummary');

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

    const syncCheckoutTotal = () => {
        const totals = calcTotals();
        coTotal1.textContent = fmt(totals.total);
    };

    document.getElementById('checkoutOpenBtn').addEventListener('click', () => {
        if (!state.cart.length) return;
        cartDrawer.hidden = true;
        checkoutModal.hidden = false;
        document.body.style.overflow = 'hidden';
        setStepIndicator(1);
        syncCheckoutTotal();
    });

    coStep1.querySelectorAll('input[name="shipMethod"]').forEach((radio) => {
        radio.addEventListener('change', (e) => {
            state.shipMethod = e.target.value;
            syncCheckoutTotal();
            updateCartUI();
        });
    });

    const buildSummaryHtml = () => {
        const totals = calcTotals();
        const itemsHtml = state.cart.map((item) => {
            const p = PRODUCTS.find((pr) => pr.id === item.id);
            return `<div>${item.qty}× ${p.name} (${p.color}, ${item.size}) — <strong>${fmt(p.price * item.qty)}</strong></div>`;
        }).join('');
        return `
            ${itemsHtml}
            <div style="border-top:1px solid var(--line);padding-top:6px;margin-top:4px;display:flex;justify-content:space-between;">
                <span>Total (envío ${totals.shipping === 0 ? 'GRATIS' : fmt(totals.shipping)})</span>
                <strong>${fmt(totals.total)}</strong>
            </div>
        `;
    };

    coStep1.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('coName').value.trim();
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
        coMiniSummary.innerHTML = buildSummaryHtml();
        setStepIndicator(2);
    });

    document.getElementById('coBackBtn').addEventListener('click', () => setStepIndicator(1));

    coStep2.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('coName').value.trim();
        const email = document.getElementById('coEmail').value.trim();
        const pay = coStep2.querySelector('input[name="payMethod"]:checked').value;
        const orderId = `#KOVA-2026-${Math.floor(1000 + Math.random() * 9000)}`;

        coOrderNumber.textContent = orderId;
        coConfirmText.textContent = `Gracias, ${name}. Hemos simulado la confirmación con ${pay}. En una tienda real, recibirías el correo en ${email}.`;
        coFinalSummary.innerHTML = buildSummaryHtml();
        setStepIndicator(3);

        // Empty cart after confirmed order
        state.cart = [];
        state.coupon = null;
        couponInput.value = '';
        couponMsg.hidden = true;
        saveCart();
        updateCartUI();
    });

    document.getElementById('coDoneBtn').addEventListener('click', () => {
        checkoutModal.hidden = true;
        document.body.style.overflow = '';
    });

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

    // Init
    renderCatalog();
    updateCartUI();
});

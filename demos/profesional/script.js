// Clínica Dental Sonríe — Demo Plan Profesional (499€ · 5 páginas)
document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Header scroll state
    const header = document.querySelector('.site-header');
    if (header) {
        const onScroll = () => {
            header.classList.toggle('is-scrolled', window.scrollY > 12);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    // 2. Mobile menu with backdrop & scroll lock
    const menuToggle = document.getElementById('menuToggle');
    const siteNav = document.getElementById('siteNav');
    const navBackdrop = document.getElementById('navBackdrop');

    const closeMenu = () => {
        if (!menuToggle || !siteNav) return;
        menuToggle.setAttribute('aria-expanded', 'false');
        siteNav.classList.remove('is-open');
        if (navBackdrop) navBackdrop.hidden = true;
        document.body.classList.remove('scroll-locked');
    };

    if (menuToggle && siteNav) {
        menuToggle.addEventListener('click', () => {
            const willOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
            menuToggle.setAttribute('aria-expanded', String(willOpen));
            siteNav.classList.toggle('is-open', willOpen);
            if (navBackdrop) navBackdrop.hidden = !willOpen;
            document.body.classList.toggle('scroll-locked', willOpen);
        });

        siteNav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', closeMenu);
        });

        if (navBackdrop) {
            navBackdrop.addEventListener('click', closeMenu);
        }
    }

    // 3. Scroll reveals & subtle counter animation
    const revealEls = document.querySelectorAll('[data-reveal], [data-reveal-stagger]');
    if (revealEls.length) {
        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
            revealEls.forEach((el) => el.classList.add('is-visible'));
        } else {
            const revealObserver = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        revealObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
            revealEls.forEach((el) => revealObserver.observe(el));
        }
    }

    const counters = document.querySelectorAll('[data-count]');
    if (counters.length && !prefersReducedMotion && 'IntersectionObserver' in window) {
        const counterObs = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const target = parseFloat(el.dataset.count);
                const prefix = el.dataset.prefix || '';
                const suffix = el.dataset.suffix || '';
                const decimals = parseInt(el.dataset.decimals || '0', 10);
                const duration = 900;
                const start = performance.now();

                const step = (now) => {
                    const t = Math.min((now - start) / duration, 1);
                    const eased = 1 - Math.pow(1 - t, 3);
                    const val = target * eased;
                    const formatted = decimals > 0
                        ? val.toFixed(decimals).replace('.', ',')
                        : Math.round(val).toLocaleString('es-ES');
                    el.textContent = `${prefix}${formatted}${suffix}`;
                    if (t < 1) requestAnimationFrame(step);
                };
                requestAnimationFrame(step);
                counterObs.unobserve(el);
            });
        }, { threshold: 0.35 });
        counters.forEach((c) => counterObs.observe(c));
    }

    // 4. Dynamic next business day on Home hero floating card
    const nextSlotLabel = document.getElementById('nextSlotLabel');
    if (nextSlotLabel) {
        const today = new Date();
        const day = today.getDay(); // 0=Sun, 5=Fri, 6=Sat
        if (day === 5 || day === 6 || day === 0) {
            nextSlotLabel.textContent = 'Próximo lunes · 11:30 h';
        } else {
            nextSlotLabel.textContent = 'Mañana · 11:30 h';
        }
    }

    // 5. Filter tabs (tratamientos.html & casos.html)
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

    // Hash highlight on tratamientos.html (#implantes, #ortodoncia, #estetica, #general)
    const highlightHashTarget = () => {
        const hash = window.location.hash.replace('#', '');
        if (!hash) return;
        const target = document.getElementById(hash);
        if (target && target.classList.contains('treatment-item')) {
            document.querySelectorAll('.treatment-item.is-highlighted').forEach((c) => c.classList.remove('is-highlighted'));
            target.classList.add('is-highlighted');
            setTimeout(() => target.classList.remove('is-highlighted'), 2600);
        }
    };
    highlightHashTarget();
    window.addEventListener('hashchange', highlightHashTarget);

    // 6. Interactive 0% TAE Financing Calculator (tratamientos.html)
    const financeRange = document.getElementById('financeRange');
    const financeAmountVal = document.getElementById('financeAmountVal');
    const financeMonthlyVal = document.getElementById('financeMonthlyVal');
    const financeTotalVal = document.getElementById('financeTotalVal');
    const financeMonthsLabel = document.getElementById('financeMonthsLabel');
    const financeCta = document.getElementById('financeCta');
    const presetChips = Array.from(document.querySelectorAll('.preset-chip'));
    const monthBtns = Array.from(document.querySelectorAll('.month-btn'));

    if (financeRange && financeMonthlyVal) {
        let selectedMonths = 12;
        let selectedTreatment = '1.ª visita y diagnóstico 3D';

        const updateFinance = () => {
            const amount = parseInt(financeRange.value, 10) || 1190;
            const monthly = amount / selectedMonths;
            if (financeAmountVal) {
                financeAmountVal.textContent = `${amount.toLocaleString('es-ES')} €`;
            }
            financeMonthlyVal.innerHTML = `${monthly.toFixed(2).replace('.', ',')} € <span>/ mes</span>`;
            if (financeTotalVal) {
                financeTotalVal.textContent = `${amount.toLocaleString('es-ES')} €`;
            }
            if (financeMonthsLabel) {
                financeMonthsLabel.textContent = `${selectedMonths} cuotas · 0% TAE`;
            }
            if (financeCta) {
                financeCta.href = `contacto.html?tratamiento=${encodeURIComponent(selectedTreatment)}`;
            }
        };

        financeRange.addEventListener('input', () => {
            presetChips.forEach((c) => c.classList.remove('is-active'));
            updateFinance();
        });

        presetChips.forEach((chip) => {
            chip.addEventListener('click', () => {
                presetChips.forEach((c) => c.classList.toggle('is-active', c === chip));
                financeRange.value = chip.dataset.amount;
                selectedTreatment = chip.dataset.treatment || '1.ª visita y diagnóstico 3D';
                updateFinance();
            });
        });

        monthBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                selectedMonths = parseInt(btn.dataset.months, 10) || 12;
                monthBtns.forEach((b) => {
                    const active = b === btn;
                    b.classList.toggle('is-active', active);
                    b.setAttribute('aria-pressed', String(active));
                });
                updateFinance();
            });
        });

        updateFinance();
    }

    // 7. Smooth CSS Grid FAQ accordion (tratamientos.html)
    document.querySelectorAll('.faq-trigger').forEach((trigger) => {
        trigger.addEventListener('click', () => {
            const item = trigger.closest('.faq-item');
            const expanded = trigger.getAttribute('aria-expanded') === 'true';
            trigger.setAttribute('aria-expanded', String(!expanded));
            if (item) item.classList.toggle('is-open', !expanded);
        });
    });

    // 8. Real-time clinic open/closed badge (contacto.html)
    const statusBadge = document.getElementById('clinicStatusBadge');
    if (statusBadge) {
        const now = new Date();
        const day = now.getDay();
        const mins = now.getHours() * 60 + now.getMinutes();
        const isWeekday = day >= 1 && day <= 5;
        const isMorning = mins >= 9 * 60 && mins < 14 * 60;
        const isAfternoon = mins >= 16 * 60 && mins < 20 * 60;
        const isOpen = isWeekday && (isMorning || isAfternoon);

        statusBadge.classList.toggle('is-open', isOpen);
        statusBadge.classList.toggle('is-closed', !isOpen);
        statusBadge.innerHTML = isOpen
            ? '<span class="clinic-status-dot" aria-hidden="true"></span> Abierta ahora'
            : '<span class="clinic-status-dot" aria-hidden="true"></span> Cerrada ahora · Cita online 24h';
    }

    // 9. Interactive appointment booking widget (contacto.html)
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        const treatmentSelect = document.getElementById('citaTratamiento');
        const assignedDoctorEl = document.getElementById('assignedDoctor');
        const slotButtons = Array.from(bookingForm.querySelectorAll('.slot-btn'));
        const slotInput = document.getElementById('citaHora');
        const dateInput = document.getElementById('citaFecha');
        const weekendNotice = document.getElementById('weekendNotice');
        const weekendFixBtn = document.getElementById('weekendFixBtn');
        const rgpdCheckbox = document.getElementById('pacRgpd');
        const submitBtn = document.getElementById('bookingSubmitBtn');
        const errorBox = document.getElementById('bookingError');
        const successBox = document.getElementById('bookingSuccess');
        const summaryBox = document.getElementById('bookingSummary');
        const downloadIcsBtn = document.getElementById('downloadIcsBtn');
        const resetBtn = document.getElementById('bookingReset');

        const doctorByTreatment = {
            '1.ª visita y diagnóstico 3D': 'Dra. Elena Navarro · Directora Médica',
            'Revisión y limpieza': 'Lucía Morales · Higiene y Prevención',
            'Ortodoncia invisible': 'Dra. Elena Navarro · Ortodoncia Invisible',
            'Implantes dentales': 'Dr. Marcos Vega · Cirugía e Implantología',
            'Estética dental': 'Dra. Elena Navarro · Estética Conservadora',
            'Urgencia dental': 'Equipo de guardia · Atención preferente'
        };

        const updateAssignedDoctor = () => {
            if (!assignedDoctorEl || !treatmentSelect) return;
            const doc = doctorByTreatment[treatmentSelect.value] || 'Dra. Elena Navarro · Directora Médica';
            assignedDoctorEl.innerHTML = `<span>Especialista asignado:</span> <strong>${escapeHtml(doc)}</strong>`;
        };

        const toIsoDate = (d) => {
            const y = d.getFullYear();
            const m = String(d.getMonth() + 1).padStart(2, '0');
            const day = String(d.getDate()).padStart(2, '0');
            return `${y}-${m}-${day}`;
        };

        const getNextBusinessDay = (offsetDays = 1) => {
            const d = new Date();
            d.setDate(d.getDate() + offsetDays);
            while (d.getDay() === 0 || d.getDay() === 6) {
                d.setDate(d.getDate() + 1);
            }
            return d;
        };

        const params = new URLSearchParams(window.location.search);
        const paramTratamiento = params.get('tratamiento');
        const paramSlot = params.get('slot');
        const paramNext = params.get('next');

        if (paramTratamiento && treatmentSelect) {
            const match = Array.from(treatmentSelect.options).find(
                (opt) => opt.value.toLowerCase() === paramTratamiento.toLowerCase()
            );
            if (match) treatmentSelect.value = match.value;
        }
        updateAssignedDoctor();
        if (treatmentSelect) {
            treatmentSelect.addEventListener('change', updateAssignedDoctor);
        }

        if (dateInput) {
            const todayIso = toIsoDate(new Date());
            dateInput.min = todayIso;
            if (!dateInput.value) {
                dateInput.value = toIsoDate(getNextBusinessDay(paramNext === '1' ? 1 : 2));
            }
        }

        const selectSlotBtn = (targetBtn) => {
            if (!targetBtn || targetBtn.disabled) return;
            slotButtons.forEach((b) => {
                const selected = b === targetBtn;
                b.classList.toggle('is-selected', selected);
                b.setAttribute('aria-pressed', String(selected));
            });
            slotInput.value = targetBtn.dataset.slot;
        };

        // Deterministically mark 1 occupied slot per date (never disabling a ?slot= param)
        const refreshSlotsForDate = () => {
            if (!dateInput || !dateInput.value) return;
            const [y, m, d] = dateInput.value.split('-').map(Number);
            const picked = new Date(y, m - 1, d);
            const isWeekend = picked.getDay() === 0 || picked.getDay() === 6;
            if (weekendNotice) weekendNotice.hidden = !isWeekend;

            const occupiedIdx = (y + m * 3 + d) % slotButtons.length;
            slotButtons.forEach((btn, idx) => {
                const isParamProtected = paramSlot && btn.dataset.slot === paramSlot;
                const occupied = !isWeekend && idx === occupiedIdx && !isParamProtected;
                btn.disabled = occupied;
                btn.classList.toggle('is-occupied', occupied);
                const sub = btn.querySelector('.slot-sub');
                if (sub) sub.textContent = occupied ? 'Ocupada' : 'Libre';
            });

            // Ensure a non-disabled slot is selected
            const currentSelected = slotButtons.find((b) => b.classList.contains('is-selected') && !b.disabled);
            if (!currentSelected) {
                const firstFree = slotButtons.find((b) => !b.disabled);
                if (firstFree) selectSlotBtn(firstFree);
            }
        };

        if (paramSlot) {
            const matchSlot = slotButtons.find((b) => b.dataset.slot === paramSlot);
            if (matchSlot) selectSlotBtn(matchSlot);
        }
        refreshSlotsForDate();

        if (dateInput) {
            dateInput.addEventListener('change', refreshSlotsForDate);
        }

        if (weekendFixBtn && dateInput) {
            weekendFixBtn.addEventListener('click', () => {
                const [y, m, d] = dateInput.value.split('-').map(Number);
                const picked = new Date(y, m - 1, d);
                while (picked.getDay() === 0 || picked.getDay() === 6) {
                    picked.setDate(picked.getDate() + 1);
                }
                dateInput.value = toIsoDate(picked);
                refreshSlotsForDate();
            });
        }

        slotButtons.forEach((btn) => {
            btn.addEventListener('click', () => selectSlotBtn(btn));
        });

        let lastBooking = null;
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
            const [y, m, d] = fecha.split('-').map(Number);
            const picked = new Date(y, m - 1, d);
            if (picked.getDay() === 0 || picked.getDay() === 6) {
                errorBox.textContent = 'La clínica atiende de lunes a viernes. Selecciona un día laborable.';
                errorBox.hidden = false;
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                errorBox.textContent = 'Introduce un correo electrónico válido.';
                errorBox.hidden = false;
                return;
            }
            if (rgpdCheckbox && !rgpdCheckbox.checked) {
                errorBox.textContent = 'Marca la casilla de protección de datos para continuar.';
                errorBox.hidden = false;
                return;
            }

            errorBox.hidden = true;
            const originalLabel = submitBtn ? submitBtn.innerHTML : '';
            if (submitBtn) {
                submitBtn.classList.add('is-loading');
                submitBtn.innerHTML = '<span class="btn-spinner" aria-hidden="true"></span> Reservando franja...';
            }

            const doctor = doctorByTreatment[tratamiento] || 'Dra. Elena Navarro';
            lastBooking = { nombre, tratamiento, doctor, fecha, hora, telefono, email };

            setTimeout(() => {
                if (submitBtn) {
                    submitBtn.classList.remove('is-loading');
                    submitBtn.innerHTML = originalLabel;
                }
                formFields.forEach((el) => { el.hidden = true; });
                summaryBox.innerHTML = `
                    <div><strong>Paciente:</strong> ${escapeHtml(nombre)}</div>
                    <div><strong>Tratamiento:</strong> ${escapeHtml(tratamiento)}</div>
                    <div><strong>Especialista:</strong> ${escapeHtml(doctor)}</div>
                    <div><strong>Fecha solicitada:</strong> ${escapeHtml(fecha)} a las ${escapeHtml(hora)}</div>
                    <div><strong>Contacto:</strong> ${escapeHtml(telefono)} · ${escapeHtml(email)}</div>
                `;
                successBox.hidden = false;
            }, 340);
        });

        if (downloadIcsBtn) {
            downloadIcsBtn.addEventListener('click', () => {
                if (!lastBooking) return;
                const [y, m, d] = lastBooking.fecha.split('-');
                const [hh, mm] = lastBooking.hora.split(':');
                const startHour = String(hh).padStart(2, '0');
                const startMin = String(mm).padStart(2, '0');
                const endDate = new Date(Number(y), Number(m) - 1, Number(d), Number(hh), Number(mm) + 45);
                const endHour = String(endDate.getHours()).padStart(2, '0');
                const endMin = String(endDate.getMinutes()).padStart(2, '0');

                const dtStart = `${y}${m}${d}T${startHour}${startMin}00`;
                const dtEnd = `${y}${m}${d}T${endHour}${endMin}00`;
                const ics = [
                    'BEGIN:VCALENDAR',
                    'VERSION:2.0',
                    'PRODID:-//Clinica Dental Sonrie//Demo Kabbabe Studio//ES',
                    'BEGIN:VEVENT',
                    `UID:sonrie-${Date.now()}@clinicasonrie-demo.es`,
                    `DTSTART:${dtStart}`,
                    `DTEND:${dtEnd}`,
                    `SUMMARY:Cita Clínica Dental Sonríe — ${lastBooking.tratamiento}`,
                    `DESCRIPTION:Paciente: ${lastBooking.nombre} | Especialista: ${lastBooking.doctor} | Demo interactiva de Kabbabe Studio.`,
                    'LOCATION:Av. de Mariano Vicén, 14, 42003 Soria',
                    'END:VEVENT',
                    'END:VCALENDAR'
                ].join('\r\n');

                const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `cita-clinica-sonrie-${lastBooking.fecha}.ics`;
                document.body.appendChild(a);
                a.click();
                a.remove();
                setTimeout(() => URL.revokeObjectURL(url), 1000);
            });
        }

        resetBtn.addEventListener('click', () => {
            bookingForm.reset();
            dateInput.value = toIsoDate(getNextBusinessDay(2));
            updateAssignedDoctor();
            refreshSlotsForDate();
            successBox.hidden = true;
            formFields.forEach((el) => { el.hidden = false; });
        });
    }

    // 10. Clinical WhatsApp Demo Popover (all 5 pages)
    const waFab = document.getElementById('whatsappFab');
    const waPopover = document.getElementById('whatsappPopover');
    const waClose = document.getElementById('waPopClose');
    const waTopicBtns = Array.from(document.querySelectorAll('.wa-topic-btn'));
    const waPreviewMsg = document.getElementById('waPreviewMsg');
    const waSimulateBtn = document.getElementById('waSimulateBtn');
    const waPopStatus = document.getElementById('waPopStatus');
    const waGoBooking = document.getElementById('waGoBooking');

    const waMessages = {
        '1.ª visita y diagnóstico 3D': 'Hola, me gustaría reservar una primera visita con escáner intraoral 3D para valorar mi caso.',
        'Ortodoncia invisible': 'Hola, quiero información sobre alineadores transparentes y opciones de financiación sin intereses.',
        'Urgencia dental': 'Hola, tengo una urgencia dental hoy y necesito saber si tenéis algún hueco preferente.'
    };

    let currentWaTopic = '1.ª visita y diagnóstico 3D';

    const toggleWaPopover = (forceOpen) => {
        if (!waPopover || !waFab) return;
        const willOpen = typeof forceOpen === 'boolean' ? forceOpen : waPopover.hidden;
        waPopover.hidden = !willOpen;
        waFab.setAttribute('aria-expanded', String(willOpen));
        if (willOpen && planSheet && !planSheet.hidden) togglePlanSheet(false);
    };

    if (waFab && waPopover) {
        waFab.addEventListener('click', () => toggleWaPopover());
        if (waClose) waClose.addEventListener('click', () => toggleWaPopover(false));

        waTopicBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                currentWaTopic = btn.dataset.waTopic;
                waTopicBtns.forEach((b) => b.classList.toggle('is-selected', b === btn));
                if (waPreviewMsg) waPreviewMsg.textContent = waMessages[currentWaTopic] || waMessages['1.ª visita y diagnóstico 3D'];
                if (waGoBooking) waGoBooking.href = `contacto.html?tratamiento=${encodeURIComponent(currentWaTopic)}`;
                if (waPopStatus) waPopStatus.hidden = true;
            });
        });

        if (waSimulateBtn && waPopStatus) {
            waSimulateBtn.addEventListener('click', () => {
                waPopStatus.textContent = `✓ Consulta simulada enviada (${currentWaTopic}). En tu web real abriría WhatsApp directo con este mensaje.`;
                waPopStatus.hidden = false;
            });
        }
    }

    // 11. GA4 + GTM Privacy Preferences Demo Modal (all 5 pages)
    const openPrivacyBtn = document.getElementById('openPrivacyModal');
    const privacyBackdrop = document.getElementById('privacyModalBackdrop');
    const closePrivacyBtn = document.getElementById('closePrivacyModal');
    const ga4Toggle = document.getElementById('toggleGa4');
    const gtmToggle = document.getElementById('toggleGtm');
    const savePrivacyBtn = document.getElementById('savePrivacyPrefs');
    const acceptAllPrivacyBtn = document.getElementById('acceptAllPrivacy');
    const privacyStatusNote = document.getElementById('privacyStatusNote');

    const loadConsent = () => {
        try {
            const saved = JSON.parse(localStorage.getItem('sonrie_consent_v1') || 'null');
            if (saved && ga4Toggle && gtmToggle) {
                ga4Toggle.checked = Boolean(saved.ga4);
                gtmToggle.checked = Boolean(saved.gtm);
            }
        } catch {
            // ignore storage errors
        }
    };

    const saveConsent = (ga4, gtm) => {
        try {
            localStorage.setItem('sonrie_consent_v1', JSON.stringify({ ga4, gtm, updatedAt: Date.now() }));
        } catch {
            // ignore storage errors
        }
        if (privacyStatusNote) {
            privacyStatusNote.textContent = `✓ Preferencias guardadas (GA4: ${ga4 ? 'Activo' : 'Desactivado'} · GTM: ${gtm ? 'Activo' : 'Desactivado'}).`;
            privacyStatusNote.hidden = false;
        }
    };

    const togglePrivacyModal = (open) => {
        if (!privacyBackdrop) return;
        privacyBackdrop.hidden = !open;
        document.body.classList.toggle('scroll-locked', open);
        if (open) {
            loadConsent();
            if (privacyStatusNote) privacyStatusNote.hidden = true;
        }
    };

    if (openPrivacyBtn && privacyBackdrop) {
        openPrivacyBtn.addEventListener('click', () => togglePrivacyModal(true));
        if (closePrivacyBtn) closePrivacyBtn.addEventListener('click', () => togglePrivacyModal(false));
        privacyBackdrop.addEventListener('click', (e) => {
            if (e.target === privacyBackdrop) togglePrivacyModal(false);
        });
        if (savePrivacyBtn) {
            savePrivacyBtn.addEventListener('click', () => {
                saveConsent(Boolean(ga4Toggle && ga4Toggle.checked), Boolean(gtmToggle && gtmToggle.checked));
            });
        }
        if (acceptAllPrivacyBtn) {
            acceptAllPrivacyBtn.addEventListener('click', () => {
                if (ga4Toggle) ga4Toggle.checked = true;
                if (gtmToggle) gtmToggle.checked = true;
                saveConsent(true, true);
            });
        }
    }

    // 12. Unified Kabbabe Studio Demo Bar & "¿Qué incluye?" Plan Sheet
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
        if (willOpen && waPopover && !waPopover.hidden) toggleWaPopover(false);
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

    // Global Escape handler
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        closeMenu();
        toggleWaPopover(false);
        togglePrivacyModal(false);
        togglePlanSheet(false);
    });

    function escapeHtml(str) {
        return String(str).replace(/[&<>"']/g, (c) => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[c]));
    }
});

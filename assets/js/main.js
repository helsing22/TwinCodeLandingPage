(function () {
    'use strict';

    var PHONE = '5356414536';
    var WA_GREETING = 'Hola TwinCode! \uD83D\uDC4B Quiero cotizar un proyecto.';
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ===== STICKY NAV ===== */
    var topNav = document.getElementById('topNav');
    window.addEventListener('scroll', function () {
        topNav.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });

    /* ===== MOBILE MENU ===== */
    var navToggle = document.getElementById('navToggle');
    var mobileMenu = document.getElementById('mobileMenu');

    function setMenu(open) {
        navToggle.classList.toggle('open', open);
        mobileMenu.classList.toggle('open', open);
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        document.body.style.overflow = open ? 'hidden' : '';
    }

    navToggle.addEventListener('click', function () {
        var willOpen = !mobileMenu.classList.contains('open');
        setMenu(willOpen);
        if (willOpen) {
            var firstLink = mobileMenu.querySelector('a');
            if (firstLink) firstLink.focus();
        }
    });

    document.querySelectorAll('.mobile-link').forEach(function (link) {
        link.addEventListener('click', function () {
            setMenu(false);
        });
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
            setMenu(false);
            navToggle.focus();
        }
    });

    /* ===== FADE-IN ON SCROLL ===== */
    var revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !reduceMotion) {
        var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revealEls.forEach(function (el) { revealObserver.observe(el); });
    } else {
        revealEls.forEach(function (el) { el.classList.add('visible'); });
    }

    /* ===== STATS ===== */
    var statsAnimated = false;
    function animateStats() {
        if (statsAnimated) return;
        statsAnimated = true;
        document.querySelectorAll('.stat-number[data-count]').forEach(function (el) {
            var target = parseInt(el.dataset.count, 10);
            /* Con objetivos pequeños (1, 2) la animación mostraría "0" casi todo el tiempo. */
            if (reduceMotion || target < 3) {
                el.textContent = target;
                return;
            }
            var duration = 1600;
            var startTime = performance.now();
            function update(currentTime) {
                var elapsed = currentTime - startTime;
                var progress = Math.min(elapsed / duration, 1);
                var eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.floor(target * eased);
                if (progress < 1) requestAnimationFrame(update);
                else el.textContent = target;
            }
            requestAnimationFrame(update);
        });
    }

    var heroStats = document.querySelector('.hero-stats');
    if (heroStats && 'IntersectionObserver' in window) {
        var statsObserver = new IntersectionObserver(function (entries) {
            if (entries[0].isIntersecting) {
                animateStats();
                statsObserver.disconnect();
            }
        }, { threshold: 0.3 });
        statsObserver.observe(heroStats);
    } else {
        animateStats();
    }

    /* ===== FOOTER: AÑO ACTUAL ===== */
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    /* ===== FORMULARIO -> WHATSAPP ===== */
    var contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            /* Honeypot anti-spam: si el campo oculto tiene valor, es un bot. */
            var honeypot = contactForm.querySelector('input[name="empresa_web"]');
            if (honeypot && honeypot.value.trim() !== '') return;

            var data = new FormData(contactForm);
            function val(name) {
                var v = data.get(name);
                return v ? String(v).trim() : '';
            }

            var nombre = val('nombre');
            var telefono = val('telefono');
            var servicio = val('servicio');
            var negocio = val('negocio');
            var descripcion = val('descripcion');
            var presupuesto = val('presupuesto');
            var plazo = val('plazo');

            var LINE = '\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501';
            var message = 'Hola TwinCode! \uD83D\uDC4B\n\n';
            message += '*Nueva solicitud de proyecto*\n';
            message += LINE + '\n\n';
            message += '*Nombre:* ' + nombre + '\n';
            message += '*Telefono:* ' + telefono + '\n';
            message += '*Negocio:* ' + (negocio || 'No especificado') + '\n';
            message += '*Servicio:* ' + servicio + '\n';
            message += '*Presupuesto:* ' + (presupuesto || 'No especificado') + '\n';
            message += '*Plazo:* ' + (plazo || 'No especificado') + '\n\n';
            message += '*Descripcion del proyecto:*\n' + descripcion;

            var whatsappURL = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(message);

            /*
             * Apertura síncrona: al ocurrir dentro del gesto del usuario evita
             * que los bloqueadores de popups la rechacen. Si falla, redirige.
             */
            var win = null;
            try {
                win = window.open(whatsappURL, '_blank', 'noopener');
            } catch (err) {
                win = null;
            }
            if (!win) window.location.href = whatsappURL;

            var btn = document.getElementById('submitBtn');
            if (btn) {
                var originalHTML = btn.innerHTML;
                btn.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Abriendo WhatsApp...';
                btn.style.pointerEvents = 'none';
                btn.style.opacity = '0.7';
                setTimeout(function () {
                    btn.innerHTML = originalHTML;
                    btn.style.pointerEvents = '';
                    btn.style.opacity = '';
                }, 3000);
            }
        });
    }

    /* ===== HERO PARALLAX (con rAF y respeto a reduce-motion) ===== */
    var heroBg = document.querySelector('.hero-bg');
    if (heroBg && !reduceMotion) {
        var ticking = false;
        window.addEventListener('scroll', function () {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(function () {
                var scrollY = window.scrollY;
                if (scrollY < window.innerHeight) {
                    heroBg.style.transform = 'translateY(' + (scrollY * 0.3) + 'px)';
                }
                ticking = false;
            });
        }, { passive: true });
    }
})();

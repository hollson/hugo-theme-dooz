/* Nav theme dropdown: applies the saved preset before first paint to avoid a flash, then takes over the panel on DOM ready */
(function () {
    var root = document.documentElement;
    try {
        var theme = localStorage.getItem('dooz-demo-theme');
        if (theme) root.setAttribute('data-color-theme', theme);
        if (localStorage.getItem('dooz-demo-slim') === '1') root.classList.add('demo-slim');
    } catch (e) { }

    function init() {
        (function () {
            var menu = document.querySelector('.demo-theme-menu');
            if (!menu) return;
            var root = document.documentElement;
            var trigger = menu.querySelector('.demo-theme-trigger');
            var panel = menu.querySelector('.demo-theme-panel');
            var defaultTheme = menu.getAttribute('data-default-theme') || 'default';
            var known = Array.prototype.map.call(
                document.querySelectorAll('.demo-theme-option[data-theme]'),
                function (btn) { return btn.getAttribute('data-theme'); }
            );
            /* Fall back: use the configured value when valid, else the built-in default (missing, renamed or typo) */
            var safeDefault = known.indexOf(defaultTheme) !== -1 ? defaultTheme
                : (known.indexOf('default') !== -1 ? 'default' : (known[0] || 'default'));
            if (known.length && known.indexOf(root.getAttribute('data-color-theme')) === -1) {
                root.setAttribute('data-color-theme', safeDefault);
                try { localStorage.setItem('dooz-demo-theme', safeDefault); } catch (err) { }
            }
            var home = panel.parentNode;
            var scrim = null;

            function isMobileView() {
                return window.innerWidth <= 1023;
            }

            function isSlim() {
                return root.classList.contains('demo-slim');
            }

            function modalOpen() {
                return panel.classList.contains('is-modal');
            }

            function paint() {
                var theme = root.getAttribute('data-color-theme') || 'default';
                /* The sheet moves the panel to body, so query the document, not just the menu */
                Array.prototype.forEach.call(document.querySelectorAll('.demo-theme-option[data-theme]'), function (btn) {
                    var on = btn.getAttribute('data-theme') === theme;
                    btn.classList.toggle('is-current', on);
                    btn.setAttribute('aria-checked', on ? 'true' : 'false');
                });
                var cur = document.querySelector('[data-theme-current]');
                var curName = document.querySelector('.demo-theme-option.is-current .demo-theme-name');
                if (cur) cur.textContent = curName ? curName.textContent : '';
                Array.prototype.forEach.call(document.querySelectorAll('[data-slim-state]'), function (state) {
                    state.textContent = isSlim()
                        ? (state.getAttribute('data-label-on') || state.getAttribute('data-on'))
                        : (state.getAttribute('data-label-off') || state.getAttribute('data-off'));
                });
            }

            function setOpen(open) {
                panel.hidden = !open;
                trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
            }

            function ensureScrim() {
                if (scrim) return scrim;
                scrim = document.createElement('div');
                scrim.className = 'demo-theme-scrim';
                scrim.addEventListener('click', function () { closeModal(); });
                document.body.appendChild(scrim);
                return scrim;
            }

            /* Close the drawer first so two scrims never stack */
            function closeNavDrawer() {
                var drawer = document.getElementById('nav-menu');
                var burger = document.querySelector('.navbar-burger');
                if (!drawer || !drawer.classList.contains('is-active')) return;
                drawer.classList.remove('is-active');
                if (burger) burger.classList.remove('is-active');
                document.body.classList.remove('nav-open');
            }

            function openModal() {
                closeNavDrawer();
                panel.classList.add('is-modal');
                document.body.appendChild(panel);
                panel.hidden = false;
                ensureScrim().classList.add('is-on');
                document.body.classList.add('demo-modal-open');
                trigger.setAttribute('aria-expanded', 'true');
                paint();
            }

            function closeModal() {
                if (!modalOpen()) return;
                panel.hidden = true;
                panel.classList.remove('is-modal');
                if (scrim) scrim.classList.remove('is-on');
                document.body.classList.remove('demo-modal-open');
                if (panel.parentNode !== home) home.appendChild(panel);
                trigger.setAttribute('aria-expanded', 'false');
            }

            var closeBtn = panel.querySelector('.demo-theme-close');
            if (closeBtn) {
                closeBtn.addEventListener('click', function (e) {
                    e.stopPropagation();
                    closeModal();
                });
            }

            trigger.addEventListener('click', function (e) {
                e.stopPropagation();
                if (isMobileView()) {
                    if (modalOpen()) closeModal();
                    else openModal();
                    return;
                }
                openedByHover = false;
                setOpen(panel.hidden);
            });

            var hoverTimer = null;
            var openedByHover = false;

            function canHover() {
                return !isMobileView() && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
            }

            menu.addEventListener('mouseenter', function () {
                if (!canHover()) return;
                clearTimeout(hoverTimer);
                if (panel.hidden) {
                    setOpen(true);
                    openedByHover = true;
                }
            });

            menu.addEventListener('mouseleave', function () {
                if (!canHover() || !openedByHover) return;
                clearTimeout(hoverTimer);
                hoverTimer = setTimeout(function () {
                    if (!menu.matches(':hover')) {
                        setOpen(false);
                        openedByHover = false;
                    }
                }, 160);
            });

            panel.addEventListener('click', function (e) {
                var btn = e.target.closest('.demo-theme-option');
                if (!btn) return;
                if (btn.hasAttribute('data-theme')) {
                    var theme = btn.getAttribute('data-theme');
                    root.setAttribute('data-color-theme', theme);
                    try { localStorage.setItem('dooz-demo-theme', theme); } catch (err) { }
                } else if (btn.hasAttribute('data-slim')) {
                    root.classList.toggle('demo-slim');
                    try { localStorage.setItem('dooz-demo-slim', isSlim() ? '1' : '0'); } catch (err) { }
                } else if (btn.hasAttribute('data-reset')) {
                    root.setAttribute('data-color-theme', safeDefault);
                    root.classList.remove('demo-slim');
                    try {
                        localStorage.removeItem('dooz-demo-theme');
                        localStorage.removeItem('dooz-demo-slim');
                    } catch (err) { }
                }
                paint();
                /* Collapse after choosing so the panel does not cover content */
                if (modalOpen()) closeModal();
                else setOpen(false);
            });

            document.addEventListener('click', function (e) {
                if (modalOpen()) return;      /* the sheet has its own scrim */
                if (!menu.contains(e.target)) setOpen(false);
            });

            document.addEventListener('keydown', function (e) {
                if (e.key !== 'Escape') return;
                if (modalOpen()) { closeModal(); return; }
                setOpen(false);
            });

            window.addEventListener('resize', function () {
                /* Widening to desktop closes the sheet and restores the nav dropdown */
                if (!isMobileView()) closeModal();
            });

            paint();
        })();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

/* Nav category dropdown and mobile drawer. Runs deferred after DOM parse; must load before dooz.js */

(function () {
    var root = document.querySelector('.site-header #nav .nav-catmenu');
    if (!root) return;
    var link = root.querySelector(':scope > .navbar-link');
    var panel = root.querySelector('.nav-catmenu-panel');
    if (!link || !panel) return;
    var l1 = panel.querySelector('.nav-catmenu-l1');
    var l2 = panel.querySelector('.nav-catmenu-l2');
    var groups = Array.prototype.slice.call(
        (l1 || panel).querySelectorAll('.nav-catmenu-group')
    );
    var subsList = Array.prototype.slice.call(
        (l2 || panel).querySelectorAll('.nav-catmenu-subs')
    );
    var menu = document.getElementById('nav-menu');
    /* Remember the last top-level category: re-entering the panel returns to it */
    var lastIndex = 0;

    /* Nothing to list means no second column at all, not an empty dark strip */
    if (l2 && !subsList.length) l2.classList.add('is-empty');

    function isMobile() {
        return window.innerWidth <= 1023 || window.matchMedia('(max-width: 1023px)').matches;
    }

    /* Touch and tablets have no hover, so sub-levels open on click only */
    function hasHover() {
        return !window.matchMedia || window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    }

    /* New markup pairs sub-levels in a right column by data-index; older markup nests them, still supported */
    function subsOf(group) {
        var idx = group.getAttribute('data-index');
        for (var i = 0; i < subsList.length; i++) {
            if (subsList[i].getAttribute('data-index') === idx) return subsList[i];
        }
        var nested = group.querySelector(':scope > .nav-catmenu-subs') || group.querySelector('.nav-catmenu-subs');
        return nested || null;
    }

    /* When the sub-column is taller, one bottom-left radius keeps it flush with the first column */
    function markTall(target) {
        if (!target || !l1) return;
        var tall = target.getBoundingClientRect().height > l1.getBoundingClientRect().height + 1;
        target.classList.toggle('subs-taller', tall);
    }

    /* Selecting a category highlights it on the left and swaps the right column */
    function activate(group) {
        var target = group ? subsOf(group) : null;
        if (group) lastIndex = group.getAttribute('data-index');
        groups.forEach(function (g) { g.classList.toggle('is-open', g === group); });
        subsList.forEach(function (s) { s.classList.toggle('is-active', s === target); });
        if (target) target.classList.add('is-active');
        panel.classList.toggle('has-subs', !!target);
        markTall(target);
    }

    window.addEventListener('resize', function () {
        /* Widening from mobile to desktop clears the layered state back to the hover two-column layout */
        if (!isMobile() && menu) {
            menu.classList.remove('is-cat');
            root.classList.remove('is-open');
        }
        markTall(panel.querySelector('.nav-catmenu-subs.is-active'));
    });

    function clearSubs() {
        groups.forEach(function (g) { g.classList.remove('is-open'); });
        panel.querySelectorAll('.nav-catmenu-subs').forEach(function (s) {
            s.classList.remove('is-active', 'subs-taller');
        });
        panel.classList.remove('has-subs');
    }

    /* Desktop: hovering or focusing a category previews its sub-levels */
    groups.forEach(function (group) {
        ['mouseenter', 'focusin'].forEach(function (ev) {
            group.addEventListener(ev, function () {
                if (isMobile()) return;
                if (group.classList.contains('is-leaf')) { clearSubs(); return; }
                activate(group);
            });
        });
    });

    root.addEventListener('mouseleave', function () {
        if (!isMobile()) clearSubs();
    });

    /* Mobile opens the category layer: wider drawer, full panel, back to the last category */
    function openCatLayer() {
        if (!menu) return;
        menu.classList.add('is-cat');
        root.classList.add('is-open');
        var target = null;
        for (var i = 0; i < groups.length; i++) {
            if (groups[i].getAttribute('data-index') === String(lastIndex)) target = groups[i];
        }
        if (!target || target.classList.contains('is-leaf')) {
            for (var j = 0; j < groups.length; j++) {
                if (!groups[j].classList.contains('is-leaf')) { target = groups[j]; break; }
            }
        }
        if (target) activate(target);
    }

    /* Back: leave the category layer and return to the menu */
    function closeCatLayer() {
        if (!menu) return;
        menu.classList.remove('is-cat');
        root.classList.remove('is-open');
        clearSubs();
    }

    var backBtn = panel.querySelector('.nav-catmenu-back');
    if (backBtn) backBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        closeCatLayer();
    });

    /* Category button: opens the layer on mobile; on desktop with hover it navigates as usual */
    link.addEventListener('click', function (e) {
        if (isMobile()) {
            e.preventDefault();
            openCatLayer();
            return;
        }
        if (hasHover()) return;
        e.preventDefault();
        var open = root.classList.toggle('is-open');
        if (!open) clearSubs();
    });

    /* Outside click or Esc closes the panel; only needed for click state on no-hover devices */
    document.addEventListener('click', function (e) {
        if (isMobile() || hasHover()) return;
        if (!root.contains(e.target)) {
            root.classList.remove('is-open');
            clearSubs();
        }
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && root.classList.contains('is-open')) closeCatLayer();
    });

    /* Mobile and no-hover tablets: tap a category to expand, tap again to collapse; leaves navigate */
    groups.forEach(function (group) {
        var title = group.querySelector('.nav-catmenu-title');
        if (!title) return;
        title.addEventListener('click', function (e) {
            /* A category without children goes straight to its page */
            if (group.classList.contains('is-leaf')) return;
            if (isMobile()) {
                e.preventDefault();
                activate(group);
                return;
            }
            if (hasHover()) return;
            e.preventDefault();
            root.classList.add('is-open');
            activate(group);
        });
    });

    /* On mobile the search box moves from the drawer behind the logo, and returns to the nav on desktop */
    var brand = document.querySelector('.site-header #nav .navbar-brand');
    var navEnd = document.querySelector('.site-header #nav .navbar-end');
    var searchItem = document.querySelector('.site-header #nav .nav-search');

    function placeSearch() {
        if (!brand || !navEnd || !searchItem) return;
        if (isMobile()) {
            var burger = brand.querySelector('.navbar-burger');
            if (searchItem.parentNode !== brand) brand.insertBefore(searchItem, burger || null);
        } else if (searchItem.parentNode !== navEnd) {
            navEnd.insertBefore(searchItem, navEnd.firstChild);
        }
    }

    if (window.matchMedia) {
        var mq = window.matchMedia('(max-width: 1023px)');
        placeSearch();
        if (mq.addEventListener) mq.addEventListener('change', placeSearch);
        else if (mq.addListener) mq.addListener(placeSearch);
    }
})();

/* Mobile left drawer: hamburger toggle, scrim, Esc to close */
(function () {
    var menu = document.getElementById('nav-menu');
    var burger = document.querySelector('.site-header #nav .navbar-burger');
    var scrim = document.querySelector('.nav-scrim');
    if (!menu || !burger) return;

    function setOpen(open) {
        menu.classList.toggle('is-active', open);
        burger.classList.toggle('is-active', open);
        document.body.classList.toggle('nav-open', open);
        /* Closing the drawer drops back to the menu layer, so it reopens as a menu, not the two-column panel */
        if (!open) {
            menu.classList.remove('is-cat');
            var cat = menu.querySelector('.nav-catmenu');
            if (cat) {
                cat.classList.remove('is-open');
                cat.querySelectorAll('.nav-catmenu-subs.is-active').forEach(function (s) {
                    s.classList.remove('is-active');
                });
            }
        }
    }

    /* dooz.js also toggles is-active on the same click, so sync body after it runs */
    burger.addEventListener('click', function () {
        setTimeout(function () {
            setOpen(menu.classList.contains('is-active'));
        }, 0);
    });

    if (scrim) scrim.addEventListener('click', function () { setOpen(false); });

    /* Touch gestures: a right swipe opens the drawer, a left swipe steps back inside it.
       The screen edge belongs to the system back gesture, so opening starts a little inwards,
       and horizontal scrollers keep their own swipe. */
    var swipe = null;

    function drawerWidth() {
        return window.matchMedia('(max-width: 1023px)').matches;
    }

    function inScroller(node) {
        return !!(node.closest && node.closest(
            '.highlight, .mermaid, .katex-display, table, input, textarea, select'
        ));
    }

    document.addEventListener('touchstart', function (e) {
        if (!drawerWidth() || e.touches.length !== 1) return;
        var touch = e.touches[0];
        if (menu.classList.contains('is-active')) {
            if (menu.contains(e.target)) {
                swipe = { x: touch.clientX, y: touch.clientY, mode: 'close' };
            }
            return;
        }
        /* 24-80px from the left: clear of the system edge, still easy to reach with a thumb */
        if (touch.clientX < 24 || touch.clientX > 80 || inScroller(e.target)) return;
        swipe = { x: touch.clientX, y: touch.clientY, mode: 'open' };
    }, { passive: true });

    document.addEventListener('touchmove', function (e) {
        if (!swipe) return;
        var touch = e.touches[0];
        var dx = touch.clientX - swipe.x;
        if (Math.abs(touch.clientY - swipe.y) > Math.abs(dx)) { swipe = null; return; }
        if (swipe.mode === 'open' && dx > 60) {
            swipe = null;
            burger.click();
            return;
        }
        if (swipe.mode === 'close' && dx < -60) {
            swipe = null;
            var back = menu.querySelector('.nav-catmenu-back');
            /* Sub-level first, then the category layer, then the drawer itself */
            if (menu.classList.contains('is-cat') && back) back.click();
            else setOpen(false);
        }
    }, { passive: true });

    ['touchend', 'touchcancel'].forEach(function (ev) {
        document.addEventListener(ev, function () { swipe = null; }, { passive: true });
    });

    var closeBtn = menu.querySelector('.nav-drawer-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            setOpen(false);
        });
    }

    /* The close button in the category bar closes the drawer directly */
    var catClose = menu.querySelector('.nav-catmenu-mclose');
    if (catClose) {
        catClose.addEventListener('click', function (e) {
            e.stopPropagation();
            setOpen(false);
        });
    }

    /* A real link closes the drawer; the category toggle cancels its default and does not count */
    menu.addEventListener('click', function (e) {
        var a = e.target.closest ? e.target.closest('a') : null;
        if (a && !a.classList.contains('nav-catmenu-title') && !a.classList.contains('navbar-link')) {
            setOpen(false);
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        /* In the category layer Esc steps back to the menu first, handled there, so this does not close */
        if (menu.classList.contains('is-cat')) return;
        setOpen(false);
    });

    /* Tapping the search box with the drawer open closes the drawer, then lets the input focus */
    var searchBox = document.querySelector('.site-header #nav .nav-search');
    if (searchBox) {
        var closeDrawerOnSearch = function () {
            if (menu.classList.contains('is-active')) setOpen(false);
        };
        searchBox.addEventListener('pointerdown', closeDrawerOnSearch);
        var searchInput = searchBox.querySelector('.nav-search-input');
        if (searchInput) searchInput.addEventListener('focus', closeDrawerOnSearch);
    }

    /* ===== Swipe-left to close: the panel follows the finger; release decides close or snap back ===== */
    (function () {
        var startX = 0, startY = 0, dx = 0, startTime = 0;
        var decided = false, dragging = false;

        function isMobileView() {
            return window.innerWidth <= 1023;
        }

        function drawerWidth() {
            return menu.getBoundingClientRect().width || 280;
        }

        function settle() {
            menu.style.transition = '';
            menu.style.transform = '';
            if (scrim) {
                scrim.style.transition = '';
                scrim.style.opacity = '';
            }
        }

        menu.addEventListener('touchstart', function (e) {
            if (!isMobileView() || !menu.classList.contains('is-active')) return;
            if (e.touches.length !== 1) return;
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            startTime = Date.now();
            dx = 0;
            decided = false;
            dragging = false;
        }, { passive: true });

        menu.addEventListener('touchmove', function (e) {
            if (!isMobileView() || !menu.classList.contains('is-active')) return;
            if (e.touches.length !== 1) return;
            var x = e.touches[0].clientX;
            var y = e.touches[0].clientY;
            var moveX = x - startX;
            var moveY = y - startY;

            /* Lock the axis first: only horizontal left swipes count, vertical goes to scrolling */
            if (!decided) {
                if (Math.abs(moveX) < 8 && Math.abs(moveY) < 8) return;
                decided = true;
                dragging = moveX < 0 && Math.abs(moveX) > Math.abs(moveY) * 1.2;
                if (dragging) {
                    menu.style.transition = 'none';
                    if (scrim) scrim.style.transition = 'none';
                }
            }
            if (!dragging) return;

            e.preventDefault();
            dx = Math.min(0, moveX);
            menu.style.transform = 'translateX(' + dx + 'px)';
            if (scrim) {
                scrim.style.opacity = String(Math.max(0, 1 + dx / drawerWidth()));
            }
        }, { passive: false });

        function endDrag() {
            if (!dragging) return;
            dragging = false;
            var width = drawerWidth();
            var elapsed = Math.max(1, Date.now() - startTime);
            var velocity = dx / elapsed;
            /* Past a third of the width, or a fast flick, it closes; otherwise it snaps back */
            var close = dx < -width * 0.33 || (velocity < -0.5 && dx < -40);
            settle();
            if (close) setOpen(false);
            decided = false;
        }

        menu.addEventListener('touchend', endDrag);
        menu.addEventListener('touchcancel', endDrag);
    })();

    window.addEventListener('resize', function () {
        if (window.innerWidth > 1023 && document.body.classList.contains('nav-open')) setOpen(false);
    });
})();

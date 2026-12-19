/* 导航分类下拉与移动端抽屉交互：DOM 解析后执行（defer），顺序须在 dooz.js 之前 */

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
    /* 记住上次看的一级分类：退出分类层再进来还回到它 */
    var lastIndex = 0;

    function isMobile() {
        return window.innerWidth <= 1023 || window.matchMedia('(max-width: 1023px)').matches;
    }

    /* 触屏/平板没有 hover，不能靠悬浮看二级，只能点击展开 */
    function hasHover() {
        return !window.matchMedia || window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    }

    /* 新结构二级在右列（按 data-index 配对）；老结构二级嵌在一级里，做兼容 */
    function subsOf(group) {
        var idx = group.getAttribute('data-index');
        for (var i = 0; i < subsList.length; i++) {
            if (subsList[i].getAttribute('data-index') === idx) return subsList[i];
        }
        var nested = group.querySelector(':scope > .nav-catmenu-subs') || group.querySelector('.nav-catmenu-subs');
        return nested || null;
    }

    /* 二级比一级高时，左下角单独收圆角（否则要和一级拼成一整块） */
    function markTall(target) {
        if (!target || !l1) return;
        var tall = target.getBoundingClientRect().height > l1.getBoundingClientRect().height + 1;
        target.classList.toggle('subs-taller', tall);
    }

    /* 选中某个一级：左列高亮它，右列换成它对应的二级 */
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
        /* 从移动端拉宽到桌面时，把分层状态清掉，回到悬浮两栏 */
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

    /* 桌面：悬浮 / 聚焦一级就预览它下面的二级 */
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

    /* 移动端进「分类」层：抽屉加宽，面板铺满，默认回到上次看的一级 */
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

    /* ‹ 返回：退出分类层，回到导航菜单 */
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

    /* 点「分类」：移动端进入分类层；桌面有 hover 时正常跳分类页 */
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

    /* 点击面板外部 / Esc 收起（仅无 hover 设备的点击态需要） */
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

    /* 移动端 / 无 hover 平板：点一级展开二级，再点一次收起；叶子直接跳转 */
    groups.forEach(function (group) {
        var title = group.querySelector('.nav-catmenu-title');
        if (!title) return;
        title.addEventListener('click', function (e) {
            /* 没有子级的一级：直接进该分类页 */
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

    /* 移动端把搜索框从抽屉里搬到 logo 后面；回到桌面再放回导航右侧 */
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

/* 移动端左侧抽屉：汉堡开合、遮罩、Esc 关闭 */
(function () {
    var menu = document.getElementById('nav-menu');
    var burger = document.querySelector('.site-header #nav .navbar-burger');
    var scrim = document.querySelector('.nav-scrim');
    if (!menu || !burger) return;

    function setOpen(open) {
        menu.classList.toggle('is-active', open);
        burger.classList.toggle('is-active', open);
        document.body.classList.toggle('nav-open', open);
        /* 关抽屉就退回导航层，下次打开仍是菜单，不是分类双栏 */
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

    /* dooz.js 也在同一个 click 上切 is-active，等它执行完再按最终状态对齐 body */
    burger.addEventListener('click', function () {
        setTimeout(function () {
            setOpen(menu.classList.contains('is-active'));
        }, 0);
    });

    if (scrim) scrim.addEventListener('click', function () { setOpen(false); });

    var closeBtn = menu.querySelector('.nav-drawer-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            setOpen(false);
        });
    }

    /* 分类层顶栏的 ✕ 直接关抽屉 */
    var catClose = menu.querySelector('.nav-catmenu-mclose');
    if (catClose) {
        catClose.addEventListener('click', function (e) {
            e.stopPropagation();
            setOpen(false);
        });
    }

    /* 点了真正的跳转项就关抽屉；“分类”一级标题是拦截过默认行为的，不算 */
    menu.addEventListener('click', function (e) {
        var a = e.target.closest ? e.target.closest('a') : null;
        if (a && !a.classList.contains('nav-catmenu-title') && !a.classList.contains('navbar-link')) {
            setOpen(false);
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        /* 分类层时 Esc 先退回导航层（由分类脚本处理），这里不直接关抽屉 */
        if (menu.classList.contains('is-cat')) return;
        setOpen(false);
    });

    /* 抽屉开着时点顶部搜索框：先收起抽屉，再让输入框正常聚焦 */
    var searchBox = document.querySelector('.site-header #nav .nav-search');
    if (searchBox) {
        var closeDrawerOnSearch = function () {
            if (menu.classList.contains('is-active')) setOpen(false);
        };
        searchBox.addEventListener('pointerdown', closeDrawerOnSearch);
        var searchInput = searchBox.querySelector('.nav-search-input');
        if (searchInput) searchInput.addEventListener('focus', closeDrawerOnSearch);
    }

    /* ===== 抽屉内左滑关闭：跟手位移 + 松手按距离/速度决定关或回弹 ===== */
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

            /* 先判方向：横向左滑才算手势，纵向交给列表滚动 */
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
            /* 划过 1/3 宽度，或快速左甩，就关掉；否则弹回 */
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

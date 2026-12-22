/* 站点内搜索：读取 /index.json，标题与正文匹配，结果带上下文片段并高亮关键词 */
(function () {
    'use strict';

    var root = document.querySelector('.search');
    var input = document.getElementById('search-input');
    var box = document.getElementById('search-results');
    if (!root || !input || !box) return;

    var indexUrl = root.getAttribute('data-index') || '/index.json';
    var indexAlt = root.getAttribute('data-index-alt') || '';
    var indexError = root.getAttribute('data-index-error') || '';
    var pages = null;
    var failed = false;
    var loading = false;
    var pendingQuery = '';
    var activeIndex = -1;

    function esc(str) {
        return String(str).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    /* 在文本中高亮第一个命中词 */
    function highlight(text, q) {
        var lower = text.toLowerCase();
        var i = lower.indexOf(q.toLowerCase());
        if (i === -1) return esc(text);
        return esc(text.slice(0, i)) +
            '<mark>' + esc(text.slice(i, i + q.length)) + '</mark>' +
            esc(text.slice(i + q.length));
    }

    /* 截取关键词附近的上下文，前后各留一段，命中词高亮 */
    function snippet(content, q) {
        if (!content) return '';
        var lower = content.toLowerCase();
        var i = lower.indexOf(q.toLowerCase());
        if (i === -1) {
            return esc(content.slice(0, 110)) + (content.length > 110 ? '…' : '');
        }
        var start = Math.max(0, i - 50);
        var end = Math.min(content.length, i + q.length + 90);
        return (start > 0 ? '…' : '') +
            esc(content.slice(start, i)) +
            '<mark>' + esc(content.slice(i, i + q.length)) + '</mark>' +
            esc(content.slice(i + q.length, end)) +
            (end < content.length ? '…' : '');
    }

    /* 索引优先读站点生成的 index.json；站点未开启 JSON 输出时退回主题自带的 search.json */
    function fetchIndex(url) {
        return fetch(url).then(function (r) {
            if (!r.ok) throw new Error('index ' + r.status);
            return r.json();
        });
    }

    function load() {
        if (pages || loading || failed) return;
        loading = true;
        var urls = [indexUrl];
        if (indexAlt && indexAlt !== indexUrl) urls.push(indexAlt);
        var chain = Promise.reject();
        urls.forEach(function (url) {
            chain = chain.catch(function () { return fetchIndex(url); });
        });
        chain
            .then(function (data) {
                pages = data || [];
                loading = false;
                if (pendingQuery) {
                    var q = pendingQuery;
                    pendingQuery = '';
                    render(q);
                }
            })
            .catch(function () {
                loading = false;
                failed = true;
                if (pendingQuery) {
                    var q = pendingQuery;
                    pendingQuery = '';
                    render(q);
                }
            });
    }

    function close() {
        activeIndex = -1;
        box.classList.remove('is-open');
        box.innerHTML = '';
    }

    function render(q) {
        activeIndex = -1;
        if (failed) {
            box.innerHTML = '<div class="search-empty">' + esc(indexError) + '</div>';
            box.classList.add('is-open');
            return;
        }
        if (!pages) return;
        var ql = q.toLowerCase();
        var hits = [];

        for (var i = 0; i < pages.length; i++) {
            var p = pages[i];
            var t = (p.title || '').toLowerCase();
            var c = (p.content || '').toLowerCase();
            var inTitle = t.indexOf(ql) !== -1;
            var inBody = c.indexOf(ql) !== -1;
            if (!inTitle && !inBody) continue;

            var score = inBody ? 20 : 0;
            if (inTitle) {
                if (t === ql) {
                    score = 120;
                } else if (t.indexOf(ql) === 0) {
                    score = 90 - Math.min(25, t.length);
                } else {
                    score = 60 - Math.min(20, t.length);
                }
            }
            hits.push({ page: p, score: score });
        }

        hits.sort(function (a, b) {
            if (b.score !== a.score) return b.score - a.score;
            return a.page.title.length - b.page.title.length;
        });

        if (!hits.length) {
            box.innerHTML = '<div class="search-empty">' + esc(root.getAttribute('data-no-results') || '') + '</div>';
        } else {
            box.innerHTML = hits.map(function (h) {
                var p = h.page;
                return '<a class="search-item" href="' + esc(p.url) + '">' +
                    '<span class="search-title">' + highlight(p.title || '', q) + '</span>' +
                    '<span class="search-snippet">' + snippet(p.content || '', q) + '</span>' +
                    '</a>';
            }).join('');
        }
        box.classList.add('is-open');
    }

    var timer = null;
    var focusGuardUntil = 0;
    var flipTimer = null;

    /* 移动端焦点态：搜索框从右上滑到导航中间是从“流内”变“绝对定位”，
       位置没法用 CSS 过渡，这里用 FLIP：先量旧位置，切状态后再用 transform 把视觉拉回去，
       然后过渡回零位移，看起来就是平滑滑过去的 */
    function flipSearchState(on) {
        clearTimeout(flipTimer);
        root.style.transition = 'none';
        root.style.transform = '';
        var first = root.getBoundingClientRect();
        document.body.classList.toggle('search-open', on);
        if (window.innerWidth > 1023) {
            root.style.transition = '';
            return;
        }
        var last = root.getBoundingClientRect();
        var dx = first.left - last.left;
        var dy = first.top - last.top;
        if (!dx && !dy) {
            root.style.transition = '';
            return;
        }
        root.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
        root.getBoundingClientRect();
        root.style.transition = 'transform 0.22s cubic-bezier(0.22, 0.61, 0.36, 1)';
        root.style.transform = 'translate(0, 0)';
        flipTimer = setTimeout(function () {
            root.style.transition = '';
            root.style.transform = '';
        }, 260);
    }

    input.addEventListener('focus', function () {
        load();
        /* 移动端：搜索框浮到中间后，手指抬起时的合成 click 会落在新位置（遮罩/body）上，
           把刚聚焦的输入框又关掉；这里留一个短暂的保护窗，期间忽略“点空白关闭” */
        focusGuardUntil = Date.now() + 500;
        /* 移动端：进入搜索态（输入框居中放大 + 页面毛玻璃），样式见 theme.css */
        flipSearchState(true);
    });
    input.addEventListener('blur', function () {
        flipSearchState(false);
    });
    input.addEventListener('input', function () {
        var q = input.value.trim();
        clearTimeout(timer);
        if (!q) { pendingQuery = ''; close(); return; }
        if (q.length < 2) {
            pendingQuery = '';
            box.innerHTML = '<div class="search-empty">' + esc(root.getAttribute('data-min-length') || '') + '</div>';
            box.classList.add('is-open');
            return;
        }
        pendingQuery = q;
        load();
        timer = setTimeout(function () {
            if (pages || failed) {
                pendingQuery = '';
                render(q);
            }
        }, 180);
    });
    /* 当前键盘选中的结果序号，-1 表示没有选中 */
    function listItems() {
        return box.querySelectorAll('.search-item');
    }

    function setActive(items) {
        for (var i = 0; i < items.length; i++) {
            items[i].classList.toggle('is-active', i === activeIndex);
        }
        if (items[activeIndex]) items[activeIndex].scrollIntoView({ block: 'nearest' });
    }

    input.addEventListener('keydown', function (e) {
        /* 中文/日文输入法正在组词时，回车是上屏候选、方向键是选词：
           一律让给输入法，不参与搜索交互 */
        if (e.isComposing || e.keyCode === 229) return;
        if (e.key === 'Escape') { close(); input.blur(); return; }
        var items = listItems();
        if (!items.length) return;
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            var step = e.key === 'ArrowDown' ? 1 : -1;
            activeIndex = activeIndex < 0
                ? (step > 0 ? 0 : items.length - 1)
                : (activeIndex + step + items.length) % items.length;
            setActive(items);
            return;
        }
        if (e.key === 'Enter') {
            e.preventDefault();
            /* 选中了就跳选中的那项，没动过键盘才退回第一条 */
            var target = items[activeIndex >= 0 ? activeIndex : 0];
            if (target) window.location.href = target.getAttribute('href');
        }
    });

    /* 鼠标移到某项上时同步键盘选中位置，避免两套高亮各指一处 */
    box.addEventListener('mouseover', function (e) {
        var item = e.target.closest ? e.target.closest('.search-item') : null;
        if (!item) return;
        var items = listItems();
        for (var i = 0; i < items.length; i++) {
            if (items[i] === item) {
                activeIndex = i;
                setActive(items);
                break;
            }
        }
    });

    /* 结果项点击显式跳转，避免被上层元素拦截默认行为 */
    box.addEventListener('click', function (e) {
        var item = e.target.closest ? e.target.closest('.search-item') : null;
        if (item) {
            e.preventDefault();
            window.location.href = item.getAttribute('href');
        }
    });

    document.addEventListener('click', function (e) {
        if (!root.contains(e.target)) {
            if (Date.now() < focusGuardUntil) return;
            close();
            if (document.body.classList.contains('search-open')) input.blur();
        }
    });
})();

/*
 * Dooz, ocean preset: full-page fish
 * Active only under data-color-theme="ocean": a viewport-sized canvas where
 * a few large fish cross at their own height, direction and speed. Decoration only, never blocking input.
 * Stops on preset change, on being backgrounded and under prefers-reduced-motion.
 */
(function () {
    'use strict';

    var canvas = document.getElementById('doozSeaFish');
    if (!canvas || !canvas.getContext) return;

    var ctx = canvas.getContext('2d');
    var root = document.documentElement;
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    var TAU = Math.PI * 2;

    var PALETTES = [
        { top: '#0b4a63', mid: '#1d7f9c', bot: '#8fd9e8', fin: '#0e5c74' },
        { top: '#123a5c', mid: '#2a86a8', bot: '#9fe2ee', fin: '#1b6183' },
        { top: '#0d5668', mid: '#1f8fa0', bot: '#86e0d8', fin: '#0f5870' }
    ];
    var COUNT = 3;

    var W = 0, H = 0, DPR = 1;
    var time = 0, last = 0, raf = 0, fish = [];

    function rand(a, b) { return a + Math.random() * (b - a); }
    function pick(arr) { return arr[(Math.random() * arr.length) | 0]; }

    function makeFish(spread) {
        var size = rand(54, 130);
        var dir = Math.random() < 0.5 ? 1 : -1;
        var pal = pick(PALETTES);
        return {
            size: size,
            dir: dir,
            x: spread ? rand(-size * 2, W + size * 2) : (dir > 0 ? -size * 3.2 : W + size * 3.2),
            baseY: rand(H * 0.14, H * 0.84),
            speed: rand(9, 25),
            phase: rand(0, TAU),
            wig: rand(1.7, 3.3),
            bobAmp: rand(7, 18),
            bobSpeed: rand(0.16, 0.48),
            alpha: rand(0.07, 0.13),
            tilt: 0,
            pal: pal
        };
    }

    function respawn(f) {
        f.size = rand(54, 130);
        f.baseY = rand(H * 0.14, H * 0.84);
        f.speed = rand(9, 25);
        f.phase = rand(0, TAU);
        f.wig = rand(1.7, 3.3);
        f.bobAmp = rand(7, 18);
        f.bobSpeed = rand(0.16, 0.48);
        f.alpha = rand(0.07, 0.13);
        f.pal = pick(PALETTES);
        f.dir = Math.random() < 0.5 ? 1 : -1;
        f.x = f.dir > 0 ? -f.size * 3.2 : W + f.size * 3.2;
    }

    function update(f, dt) {
        f.x += f.dir * f.speed * dt;
        var b = Math.sin(time * f.bobSpeed + f.phase);
        f.y = f.baseY + b * f.bobAmp;
        f.tilt = b * 0.05 * f.dir;

        var margin = f.size * 3.4;
        if ((f.dir > 0 && f.x > W + margin) || (f.dir < 0 && f.x < -margin)) respawn(f);
    }

    function draw(f) {
        var s = f.size;
        var wig = Math.sin(time * f.wig + f.phase);

        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.tilt);
        ctx.scale(f.dir * s, s);
        ctx.globalAlpha = f.alpha;

        /* Tail fin: swings side to side */
        ctx.beginPath();
        ctx.moveTo(-0.85, 0);
        ctx.quadraticCurveTo(-1.25, -0.50 + wig * 0.14, -1.92, -0.44 + wig * 0.30);
        ctx.quadraticCurveTo(-1.48, wig * 0.18, -1.92, 0.44 + wig * 0.30);
        ctx.quadraticCurveTo(-1.25, 0.50 + wig * 0.14, -0.85, 0);
        ctx.closePath();
        ctx.fillStyle = f.pal.fin;
        ctx.fill();

        /* Dorsal fin */
        ctx.beginPath();
        ctx.moveTo(0.16, -0.47);
        ctx.quadraticCurveTo(-0.16, -1.06 + wig * 0.05, -0.46, -0.42);
        ctx.closePath();
        ctx.fillStyle = f.pal.top;
        ctx.fill();

        /* Ventral fin */
        ctx.beginPath();
        ctx.moveTo(0.16, 0.49);
        ctx.quadraticCurveTo(-0.10, 0.96, -0.34, 0.45);
        ctx.closePath();
        ctx.fillStyle = f.pal.fin;
        ctx.fill();

        /* Body: dark on top, pale below, still readable over a light page */
        var bg = ctx.createLinearGradient(0, -0.62, 0, 0.62);
        bg.addColorStop(0, f.pal.top);
        bg.addColorStop(0.52, f.pal.mid);
        bg.addColorStop(1, f.pal.bot);
        ctx.beginPath();
        ctx.moveTo(0.96, 0);
        ctx.bezierCurveTo(0.56, -0.50, -0.34, -0.62, -0.88, -0.11);
        ctx.bezierCurveTo(-1.00, -0.03, -1.00, 0.03, -0.88, 0.11);
        ctx.bezierCurveTo(-0.34, 0.62, 0.56, 0.50, 0.96, 0);
        ctx.closePath();
        ctx.fillStyle = bg;
        ctx.fill();

        /* Lateral line: a thin highlight that gives volume */
        ctx.beginPath();
        ctx.moveTo(0.68, -0.09);
        ctx.bezierCurveTo(0.20, -0.30, -0.30, -0.32, -0.74, -0.05);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.lineWidth = 0.05;
        ctx.stroke();

        ctx.restore();
    }

    function paint() {
        ctx.clearRect(0, 0, W, H);
        for (var i = 0; i < fish.length; i++) draw(fish[i]);
    }

    function loop(now) {
        if (!last) last = now;
        var dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        time += dt;
        for (var i = 0; i < fish.length; i++) update(fish[i], dt);
        paint();
        raf = window.requestAnimationFrame(loop);
    }

    function resize() {
        DPR = Math.min(window.devicePixelRatio || 1, 2);
        W = canvas.clientWidth || window.innerWidth;
        H = canvas.clientHeight || window.innerHeight;
        canvas.width = Math.floor(W * DPR);
        canvas.height = Math.floor(H * DPR);
        ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
        fish.forEach(function (f) {
            f.baseY = Math.min(f.baseY, H * 0.86);
        });
        paint();
    }

    function build(staticOnly) {
        fish = [];
        for (var i = 0; i < COUNT; i++) {
            fish.push(makeFish(staticOnly));
            if (!staticOnly) fish[i].x = rand(-W * 0.2, W * 1.2);
        }
        if (staticOnly) fish.forEach(function (f) { f.y = f.baseY; });
    }

    function stop() {
        if (raf) window.cancelAnimationFrame(raf);
        raf = 0;
        last = 0;
        ctx.clearRect(0, 0, W, H);
    }

    function start() {
        stop();
        resize();
        build(reduceMotion.matches);
        paint();
        if (reduceMotion.matches) return;
        raf = window.requestAnimationFrame(loop);
    }

    function isOcean() {
        return root.getAttribute('data-color-theme') === 'ocean';
    }

    function sync() {
        if (isOcean() && !document.hidden) {
            canvas.style.display = 'block';
            start();
        } else {
            stop();
            canvas.style.display = '';
        }
    }

    /* Start and stop with preset changes (themeName comes from the server, the switcher mutates the attribute) */
    if (window.MutationObserver) {
        new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['data-color-theme'] });
    }
    document.addEventListener('visibilitychange', sync);
    if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', sync);

    var resizeTimer = 0;
    window.addEventListener('resize', function () {
        if (!isOcean() || reduceMotion.matches) return;
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(resize, 180);
    }, { passive: true });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', sync);
    } else {
        sync();
    }
})();

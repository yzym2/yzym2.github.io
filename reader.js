/* 首页阅读控件：三主题（纸白 / 棕褐 / 夜色）、正文字号、顶部阅读进度 */
(function () {
    'use strict';

    var KEY = 'yzym-theme';
    var FKEY = 'yzym-font';
    var root = document.documentElement;
    var body = document.body;

    function get(k) {
        try { return localStorage.getItem(k) || ''; } catch (e) { return ''; }
    }
    function set(k, v) {
        try { localStorage.setItem(k, v); } catch (e) {}
    }

    /* ---- 阅读主题 ---- */
    function applyTheme(theme) {
        if (theme === 'dark' || theme === 'sepia') root.setAttribute('data-theme', theme);
        else root.removeAttribute('data-theme');
        document.querySelectorAll('[data-theme-opt]').forEach(function (btn) {
            var on = btn.getAttribute('data-theme-opt') === theme;
            btn.classList.toggle('is-on', on);
            btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
    }

    var savedTheme = get(KEY);
    if (savedTheme === 'light') savedTheme = 'paper';
    if (['paper', 'sepia', 'dark'].indexOf(savedTheme) < 0) savedTheme = 'paper';
    applyTheme(savedTheme);

    document.querySelectorAll('[data-theme-opt]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var next = btn.getAttribute('data-theme-opt');
            applyTheme(next);
            set(KEY, next);
        });
    });

    /* ---- 正文字号 ---- */
    function applyFont(size) {
        body.classList.remove('fs-sm', 'fs-md', 'fs-lg');
        body.classList.add('fs-' + size);
        document.querySelectorAll('[data-fs]').forEach(function (btn) {
            var on = btn.getAttribute('data-fs') === size;
            btn.classList.toggle('is-on', on);
            btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
    }

    var savedFont = get(FKEY);
    if (['sm', 'md', 'lg'].indexOf(savedFont) < 0) savedFont = 'md';
    applyFont(savedFont);

    document.querySelectorAll('[data-fs]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var next = btn.getAttribute('data-fs');
            applyFont(next);
            set(FKEY, next);
        });
    });

    /* ---- 顶部阅读进度条 ---- */
    var bar = document.getElementById('readProgress');
    if (bar) {
        var ticking = false;
        function update() {
            var max = document.documentElement.scrollHeight - window.innerHeight;
            var top = window.scrollY || document.documentElement.scrollTop || 0;
            var pct = max > 0 ? (top / max) * 100 : 0;
            bar.style.width = Math.min(100, Math.max(0, pct)) + '%';
            ticking = false;
        }
        window.addEventListener('scroll', function () {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(update);
            }
        }, { passive: true });
        window.addEventListener('resize', update);
        update();
    }
})();

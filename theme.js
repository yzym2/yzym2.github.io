/* 全站深色模式切换（页面通过 #themeToggle 提供按钮） */
(function () {
    'use strict';

    const KEY = 'yzym-theme';
    const root = document.documentElement;
    const btn = document.getElementById('themeToggle');

    function apply(theme) {
        if (theme === 'dark') {
            root.setAttribute('data-theme', 'dark');
        } else {
            root.removeAttribute('data-theme');
        }
        if (btn) {
            const dark = theme === 'dark';
            const label = dark ? '切换到浅色模式' : '切换到深色模式';
            btn.setAttribute('aria-label', label);
            btn.setAttribute('title', label);
            btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
        }
    }

    let saved = '';
    try { saved = localStorage.getItem(KEY) || ''; } catch (e) { saved = ''; }
    apply(saved === 'dark' ? 'dark' : 'light');

    if (btn) {
        btn.addEventListener('click', function () {
            const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            apply(next);
            try { localStorage.setItem(KEY, next); } catch (e) { /* 隐私模式下忽略 */ }
        });
    }
})();

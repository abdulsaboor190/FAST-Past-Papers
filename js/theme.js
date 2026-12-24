// Theme toggle (Light / Dark mode) with localStorage persistence
(function() {
    const STORAGE_KEY = 'fast_theme';

    function applyTheme(theme) {
        const isDark = theme === 'dark';
        document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
        const btn = document.getElementById('themeToggleBtn');
        if (btn) {
            btn.textContent = isDark ? '☀️' : '🌙';
            btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
            btn.setAttribute('title', isDark ? 'Light mode' : 'Dark mode');
        }
    }

    let saved = 'light';
    try {
        saved = localStorage.getItem(STORAGE_KEY) || 'light';
    } catch (e) {}
    applyTheme(saved);

    document.addEventListener('DOMContentLoaded', function() {
        applyTheme(document.documentElement.getAttribute('data-theme') || 'light');
        const btn = document.getElementById('themeToggleBtn');
        if (!btn) return;
        btn.addEventListener('click', function() {
            const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
            const next = current === 'dark' ? 'light' : 'dark';
            try {
                localStorage.setItem(STORAGE_KEY, next);
            } catch (e) {}
            applyTheme(next);
        });
    });
})();

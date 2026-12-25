(function () {
    'use strict';

    var storageKey = 'sprintdoc-color-theme';
    var root = document.documentElement;
    var media = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-color-scheme: dark)') : null;

    function isTheme(theme) {
        return theme === 'light' || theme === 'dark';
    }

    function systemTheme() {
        return media && media.matches ? 'dark' : 'light';
    }

    function storedTheme() {
        try {
            var theme = window.localStorage.getItem(storageKey);
            return isTheme(theme) ? theme : null;
        } catch (e) {
            return null;
        }
    }

    function storeTheme(theme) {
        try {
            if (isTheme(theme)) {
                window.localStorage.setItem(storageKey, theme);
            } else {
                window.localStorage.removeItem(storageKey);
            }
        } catch (e) {}
    }

    function currentTheme() {
        var theme = root.getAttribute('data-theme');
        return isTheme(theme) ? theme : systemTheme();
    }

    function updateControls() {
        var nextTheme = currentTheme() === 'dark' ? 'light' : 'dark';
        var toggles = document.querySelectorAll('[data-theme-toggle]');
        Array.prototype.forEach.call(toggles, function (button) {
            var label = button.getAttribute('data-label-' + nextTheme);
            if (label) {
                button.setAttribute('aria-label', label);
                button.setAttribute('title', label);
            }
        });

        var automatic = root.getAttribute('data-theme-source') !== 'manual';
        var autoControls = document.querySelectorAll('[data-theme-auto-control]');
        Array.prototype.forEach.call(autoControls, function (control) {
            control.hidden = automatic;
        });
    }

    function applyTheme(theme, source) {
        if (!isTheme(theme)) {
            theme = systemTheme();
            source = 'system';
        }
        root.setAttribute('data-theme', theme);
        root.setAttribute('data-theme-source', source);
        storeTheme(source === 'manual' ? theme : null);
        updateControls();
    }

    function init() {
        var stored = storedTheme();
        applyTheme(stored || systemTheme(), stored ? 'manual' : 'system');

        var toggles = document.querySelectorAll('[data-theme-toggle]');
        Array.prototype.forEach.call(toggles, function (button) {
            button.addEventListener('click', function () {
                applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', 'manual');
            });
        });

        var autoButtons = document.querySelectorAll('[data-theme-auto]');
        Array.prototype.forEach.call(autoButtons, function (button) {
            button.addEventListener('click', function () {
                applyTheme(systemTheme(), 'system');
            });
        });

        if (media) {
            var onSystemChange = function () {
                if (root.getAttribute('data-theme-source') !== 'manual') {
                    applyTheme(systemTheme(), 'system');
                }
            };
            if (typeof media.addEventListener === 'function') {
                media.addEventListener('change', onSystemChange);
            } else if (typeof media.addListener === 'function') {
                media.addListener(onSystemChange);
            }
        }

        window.addEventListener('storage', function (event) {
            if (event.key !== storageKey) return;
            applyTheme(isTheme(event.newValue) ? event.newValue : systemTheme(), isTheme(event.newValue) ? 'manual' : 'system');
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

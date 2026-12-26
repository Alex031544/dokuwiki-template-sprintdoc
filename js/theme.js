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

    function currentState() {
        return root.getAttribute('data-theme-source') === 'system' ? 'system' : currentTheme();
    }

    function updateControls() {
        var state = currentState();
        root.setAttribute('data-theme-state', state);

        var toggle = document.querySelector('[data-theme-menu-toggle]');
        if (toggle) {
            var label = toggle.getAttribute('data-label-menu') + ': ' + toggle.getAttribute('data-label-' + state);
            toggle.setAttribute('aria-label', label);
            toggle.setAttribute('title', label);
        }

        var options = document.querySelectorAll('[data-theme-option]');
        Array.prototype.forEach.call(options, function (option) {
            option.setAttribute('aria-checked', option.getAttribute('data-theme-option') === state ? 'true' : 'false');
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

    function initMenu() {
        var toggle = document.querySelector('[data-theme-menu-toggle]');
        var menu = document.querySelector('[data-theme-menu]');
        if (!toggle || !menu) return;

        var options = menu.querySelectorAll('[data-theme-option]');

        function isOpen() {
            return !menu.hidden;
        }

        function selectedIndex() {
            var selected = -1;
            Array.prototype.forEach.call(options, function (option, index) {
                if (option.getAttribute('aria-checked') === 'true') selected = index;
            });
            return selected;
        }

        function focusOption(index) {
            if (!options.length) return;
            index = (index + options.length) % options.length;
            options[index].focus();
        }

        function openMenu(last) {
            menu.hidden = false;
            toggle.setAttribute('aria-expanded', 'true');
            var index = selectedIndex();
            focusOption(last ? options.length - 1 : (index < 0 ? 0 : index));
        }

        function closeMenu(returnFocus) {
            menu.hidden = true;
            toggle.setAttribute('aria-expanded', 'false');
            if (returnFocus) toggle.focus();
        }

        toggle.addEventListener('click', function () {
            if (isOpen()) {
                closeMenu(false);
            } else {
                openMenu(false);
            }
        });

        toggle.addEventListener('keydown', function (event) {
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                event.preventDefault();
                openMenu(event.key === 'ArrowUp');
            }
        });

        menu.addEventListener('keydown', function (event) {
            var index = Array.prototype.indexOf.call(options, document.activeElement);
            if (event.key === 'Escape') {
                event.preventDefault();
                closeMenu(true);
            } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                event.preventDefault();
                focusOption((index < 0 ? selectedIndex() : index) + (event.key === 'ArrowDown' ? 1 : -1));
            } else if (event.key === 'Home' || event.key === 'End') {
                event.preventDefault();
                focusOption(event.key === 'Home' ? 0 : options.length - 1);
            } else if (event.key === 'Tab') {
                closeMenu(true);
            }
        });

        Array.prototype.forEach.call(options, function (option) {
            option.addEventListener('click', function () {
                var state = option.getAttribute('data-theme-option');
                applyTheme(state === 'system' ? systemTheme() : state, state === 'system' ? 'system' : 'manual');
                closeMenu(true);
            });
        });

        document.addEventListener('click', function (event) {
            if (isOpen() && !menu.contains(event.target) && !toggle.contains(event.target)) {
                closeMenu(false);
            }
        });
    }

    function init() {
        var stored = storedTheme();
        applyTheme(stored || systemTheme(), stored ? 'manual' : 'system');
        initMenu();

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

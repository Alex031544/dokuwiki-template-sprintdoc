<?php if (!defined('DOKU_INC')) die(); ?>
<script type="text/javascript">
(function (H) {
    H.className = H.className.replace(/\bno-js\b/, 'js');
    var theme = null;
    try {
        theme = window.localStorage.getItem('sprintdoc-color-theme');
    } catch (e) {}
    if (theme === 'light' || theme === 'dark') {
        H.setAttribute('data-theme-source', 'manual');
    } else {
        theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        H.setAttribute('data-theme-source', 'system');
    }
    H.setAttribute('data-theme', theme);
})(document.documentElement);
</script>

<?php if (!defined('DOKU_INC')) die(); ?>
<li class="theme-control theme-toggle-control">
    <button type="button" class="menuitem theme-toggle" data-theme-toggle
            data-label-light="<?php echo hsc(tpl_getLang('theme_switch_light')) ?>"
            data-label-dark="<?php echo hsc(tpl_getLang('theme_switch_dark')) ?>"
            aria-label="<?php echo hsc(tpl_getLang('theme_switch_dark')) ?>"
            title="<?php echo hsc(tpl_getLang('theme_switch_dark')) ?>">
        <span><?php echo hsc(tpl_getLang('theme_switch_dark')) ?></span>
        <svg class="theme-icon theme-icon-moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"></path>
        </svg>
        <svg class="theme-icon theme-icon-sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <circle cx="12" cy="12" r="4"></circle>
            <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"></path>
        </svg>
    </button>
</li>
<li class="theme-control theme-auto-control" data-theme-auto-control hidden>
    <button type="button" class="menuitem theme-auto" data-theme-auto
            aria-label="<?php echo hsc(tpl_getLang('theme_system')) ?>"
            title="<?php echo hsc(tpl_getLang('theme_system')) ?>">
        <span><?php echo hsc(tpl_getLang('theme_system')) ?></span>
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <rect x="3" y="4" width="18" height="12" rx="2"></rect>
            <path d="M8 20h8M12 16v4"></path>
        </svg>
    </button>
</li>

<?php
if (!defined('DOKU_INC')) die();

$themeIcons = array(
    'light' => '<path d="M12 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0m0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13m8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5M3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8m10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0m-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0m9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707M4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708"/>',
    'dark' => '<path d="M6 .278a.77.77 0 0 1 .08.858 7.2 7.2 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277q.792-.001 1.533-.16a.79.79 0 0 1 .81.316.73.73 0 0 1-.031.893A8.35 8.35 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.75.75 0 0 1 6 .278"/><path d="M10.794 3.148a.217.217 0 0 1 .412 0l.387 1.162c.173.518.579.924 1.097 1.097l1.162.387a.217.217 0 0 1 0 .412l-1.162.387a1.73 1.73 0 0 0-1.097 1.097l-.387 1.162a.217.217 0 0 1-.412 0l-.387-1.162A1.73 1.73 0 0 0 9.31 6.593l-1.162-.387a.217.217 0 0 1 0-.412l1.162-.387a1.73 1.73 0 0 0 1.097-1.097zM13.863.099a.145.145 0 0 1 .274 0l.258.774c.115.346.386.617.732.732l.774.258a.145.145 0 0 1 0 .274l-.774.258a1.16 1.16 0 0 0-.732.732l-.258.774a.145.145 0 0 1-.274 0l-.258-.774a1.16 1.16 0 0 0-.732-.732l-.774-.258a.145.145 0 0 1 0-.274l.774-.258c.346-.115.617-.386.732-.732z"/>',
    'system' => '<path d="M8 15A7 7 0 1 0 8 1zm0 1A8 8 0 1 1 8 0a8 8 0 0 1 0 16"/>'
);
$themeOptions = array(
    'light' => tpl_getLang('theme_light'),
    'dark' => tpl_getLang('theme_dark'),
    'system' => tpl_getLang('theme_system')
);
?>
<li class="theme-control theme-menu-control">
    <button type="button" class="menuitem theme-menu-toggle" data-theme-menu-toggle
            data-label-menu="<?php echo hsc(tpl_getLang('theme_menu')) ?>"
            data-label-light="<?php echo hsc(tpl_getLang('theme_light')) ?>"
            data-label-dark="<?php echo hsc(tpl_getLang('theme_dark')) ?>"
            data-label-system="<?php echo hsc(tpl_getLang('theme_system')) ?>"
            aria-label="<?php echo hsc(tpl_getLang('theme_menu')) ?>"
            title="<?php echo hsc(tpl_getLang('theme_menu')) ?>"
            aria-haspopup="menu" aria-expanded="false" aria-controls="spr-theme-menu">
        <span><?php echo hsc(tpl_getLang('theme_menu')) ?></span>
        <?php foreach ($themeIcons as $state => $icon): ?>
            <svg class="theme-icon theme-icon-<?php echo $state ?>" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false"><?php echo $icon ?></svg>
        <?php endforeach; ?>
    </button>
    <div class="theme-menu" id="spr-theme-menu" role="menu" aria-label="<?php echo hsc(tpl_getLang('theme_menu')) ?>" data-theme-menu hidden>
        <?php foreach ($themeOptions as $state => $label): ?>
            <button type="button" class="theme-menu-option" role="menuitemradio" aria-checked="false" tabindex="-1" data-theme-option="<?php echo $state ?>">
                <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false"><?php echo $themeIcons[$state] ?></svg>
                <span><?php echo hsc($label) ?></span>
            </button>
        <?php endforeach; ?>
    </div>
</li>

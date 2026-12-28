<?php
if(!defined('DOKU_INC')) die();

    if ($conf['youarehere']): ?>
        <h6 class="sr-only" role="heading" aria-level="2"><?php echo tpl_getLang('head_breadcrumb_youarehere') ?></h6>
        <p>
            <?php
            \dokuwiki\template\sprintdoc\Template::getInstance()->youAreHere();
            \dokuwiki\template\sprintdoc\Template::getInstance()->breadcrumbSuffix();
            ?>
        </p>

<?php endif ?>

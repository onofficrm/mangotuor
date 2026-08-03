<?php
if (!defined('_GNUBOARD_')) {
    exit;
}

if (!function_exists('g5site_cfg')) {
    if (is_file(G5_PATH . '/_site.config.php')) {
        include_once G5_PATH . '/_site.config.php';
    }
}

$cmp_kakao = g5site_cfg('kakao_url', 'https://open.kakao.com/o/sJ3ksWci');
if ($cmp_kakao === '' || $cmp_kakao === '#') {
    $cmp_kakao = 'https://open.kakao.com/o/sJ3ksWci';
}
?>

<aside id="siteDock" class="site-dock site-dock--kakao-only cmp-floating is-all-pages" aria-label="카카오톡 상담">
    <a href="<?php echo htmlspecialchars($cmp_kakao, ENT_QUOTES, 'UTF-8'); ?>"
       class="site-dock__btn site-dock__btn--kakao site-dock__btn--kakao-float cmp-floating__btn cmp-floating__btn--kakao"
       target="_blank"
       rel="noopener noreferrer">
        <i class="fa fa-comment" aria-hidden="true"></i>
        <span>카톡 상담</span>
    </a>
</aside>

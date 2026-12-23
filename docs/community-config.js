/*
 * تنظیمات گفتگو.
 * COMMUNITY_API: آدرس api/index.php روی هاست اختصاصی (بعد از آپلود سرور).
 * خالی بماند: گفتگو روی همین دستگاه اجرا می‌شود (community-local.js) و تب گفتگو فعال است.
 * نسخهٔ انگلیسی گفتگو ندارد.
 */
window.COMMUNITY_API = '';

(function () {
  if (window.APP_LOCALE === 'en') return;
  function load(src, done) {
    var s = document.createElement('script');
    s.src = src;
    s.async = false;
    if (done) s.onload = done;
    document.head.appendChild(s);
  }
  var link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'community.css';
  document.head.appendChild(link);
  if (!window.COMMUNITY_API) {
    load('community-local.js');
  }
  load('community.js');
})();

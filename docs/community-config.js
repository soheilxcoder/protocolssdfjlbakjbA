/*
 * تنظیمات جامعه.
 * COMMUNITY_API آدرس api/index.php روی هاست شخصی است (بعد از آپلود سرور).
 * تا وقتی این مقدار خالی است، تب جامعه نمایش داده نمی‌شود.
 * نسخه‌های اندروید (Capacitor) جامعه را فعال نمی‌کنند.
 */
window.COMMUNITY_API = '';

(function () {
  var native = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  if (!window.COMMUNITY_API || native || window.APP_LOCALE === 'en') return;
  var link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'community.css';
  document.head.appendChild(link);
  var s = document.createElement('script');
  s.src = 'community.js';
  s.defer = true;
  document.head.appendChild(s);
})();

# روند تولید تصاویر — Protocols OS

فهرست و پرامپت‌های کامل در [`DESIGN_BLUEPRINT_FA.md`](../DESIGN_BLUEPRINT_FA.md) است. تصاویر این فهرست دارایی‌های تزئینی‌اند، نه جایگزین دکمه‌ها یا متن‌های واقعی.

| شناسه | دارایی | مسیر | وضعیت |
|---|---|---|---|
| A01 | پس‌زمینه عصبی | [`a01-neural-ambient.jpg`](../docs/assets/art/a01-neural-ambient.jpg) | ساخته و در Splash استفاده شده |
| A02 | مغز عصبی | [`brain-concept.png`](brain-concept.png) / [`a02-neural-brain.jpg`](../docs/assets/art/a02-neural-brain.jpg) | نمونه نوبت قبل؛ نسخه JPEG بهینه در Splash استفاده شده |
| A03 | تمرکز / معرفی | [`a03-focus-introduction.jpg`](../docs/assets/art/a03-focus-introduction.jpg) | ساخته و در معرفی استفاده شده |
| A04 | منظره نقل‌قول | [`a04-sunrise-quote.jpg`](../docs/assets/art/a04-sunrise-quote.jpg) | ساخته و در صفحه نقل‌قول استفاده شده |
| A05 | طلوع برای Hero | [`a05-daily-hero.jpg`](../docs/assets/art/a05-daily-hero.jpg) | ساخته و برای پروتکل‌های نور صبح در Home استفاده شده |
| A06 | طلوع برای Session | [`a06-session-sunrise.jpg`](../docs/assets/art/a06-session-sunrise.jpg) | ساخته و برای پروتکل‌های نور صبح در اجرا استفاده شده |
| A07 | Sleep | [`a07-sleep.jpg`](../docs/assets/art/a07-sleep.jpg) | ساخته و در کاشی دسته استفاده شده |
| A08 | Exercise | [`a08-exercise.jpg`](../docs/assets/art/a08-exercise.jpg) | ساخته و در کاشی دسته استفاده شده |
| A09 | Stress | [`a09-stress.jpg`](../docs/assets/art/a09-stress.jpg) | ساخته و در کاشی دسته استفاده شده |
| A10 | Nutrition | [`a10-nutrition.jpg`](../docs/assets/art/a10-nutrition.jpg) | ساخته و در کاشی دسته استفاده شده |
| A11 | Light | [`a11-light.jpg`](../docs/assets/art/a11-light.jpg) | ساخته و در کاشی دسته استفاده شده |
| A12 | Focus | [`a12-focus.jpg`](../docs/assets/art/a12-focus.jpg) | ساخته و در کاشی و جزئیات دسته استفاده شده |
| A13 | Growth | [`a13-growth.jpg`](../docs/assets/art/a13-growth.jpg) | ساخته و در کاشی و جزئیات دسته استفاده شده |
| A14 | Community | [`a14-community.jpg`](../docs/assets/art/a14-community.jpg) | ساخته و در اعلان عمومی انجمن استفاده شده |
| A15 | Premium | [`a15-premium.jpg`](../docs/assets/art/a15-premium.jpg) | ساخته و در کارت Premium استفاده شده |

**پیشرفت دارایی‌ها:** ۱۵ از ۱۵ تصویر آماده است؛ برای فهرست A01–A15 نوبت دیگری لازم نیست. تصویر A02 نوبت قبل ساخته و به JPEG بهینه برای اپ تبدیل شده است.

**موکاپ صفحات:** ۲۴ از ۲۴ موضوع UI-S ساخته شده است؛ برای این ۲۴ موضوع، **نوبت تولید اولیهٔ دیگری باقی نمانده است**. بعضی موضوع‌ها در سند شامل چند حالت هستند؛ انتخاب آن حالت‌های اضافه یا اصلاح موکاپ‌ها نوبت بیشتری می‌خواهد. **بازطراحی کدنویسی‌شدهٔ کل اپ جدا از تولید موکاپ است و هنوز کامل نیست.**

**نوبت اول:** A01 و A03 تا A11 با ابزار تولید تصویر و با تصویر مرجع پروژه ساخته شدند. پرامپت‌ها از بخش ۵ سند طراحی استفاده و برای یک تصویر مستقل بدون متن یا رابط تنظیم شدند. اندازه‌ها: A01/A05/A06 برابر ۱۳۷۶×۷۶۸؛ A03 برابر ۱۲۰۰×۸۹۶؛ A04 برابر ۹۲۸×۱۱۵۲؛ A07–A11 برابر ۱۰۲۴×۱۰۲۴. همه JPEG و مجموعاً کمتر از ۱ مگابایت‌اند. فایل‌ها تولیدی‌اند؛ بازبینی ظاهری، برش و حقوق استفاده قبل از انتشار تجاری لازم است.

**محدودیت:** اضافه‌کردن این تصاویر به چند ناحیه، بازطراحی کامل اپ محسوب نمی‌شود. صفحه‌های دیگر، قالب مشترک، حالات خالی و خطا، فارسی و RTL، و تست تصویری در مرورگر واقعی در مرحلهٔ پیاده‌سازی بعدی نیازمند رسیدگی‌اند. دارایی‌ها برای بازدید آفلاین در service worker ذخیره می‌شوند.


## نوبت دوم: موکاپ‌های ساخته‌شده

- [UI-S08 Home](../docs/design/mockups/ui-s08-home.jpg)
- [UI-S09 Library](../docs/design/mockups/ui-s09-library.jpg)
- [UI-S11 Protocol](../docs/design/mockups/ui-s11-protocol.jpg)
- [UI-S12 Session](../docs/design/mockups/ui-s12-session.jpg)
- [UI-S15 Progress](../docs/design/mockups/ui-s15-progress.jpg)
- [UI-S16 Community](../docs/design/mockups/ui-s16-community.jpg)

موکاپ‌ها تصویرسازی هوش مصنوعی و صرفاً پیشنهاد ظاهری هستند. متن‌ها، اعداد، ترتیب تب‌ها یا توصیه‌های پزشکی احتمالی در تصاویر ممکن است ساختگی یا نادرست باشند و به معنی محتوای محصول، دادهٔ واقعی یا توصیه پزشکی نیستند. کد محصول نباید این متن‌ها را کپی کند.

در این نوبت زبان بصری کارت، تایپوگرافی، نوار ناوبری، لیست، جزئیات پروتکل، تایمر، تصویر Splash، انجمن و Premium بازطراحی شده است؛ بخش‌های دیگر، RTL، بازبینی همهٔ حالات و تطبیق کامل با موکاپ‌ها همچنان نیازمند کار است. تست jsdom و تست موجودیت و کش تصاویر انجام شد. در آن نوبت تست Chromium به علت نبود NSS/NSPR انجام نشد؛ در نوبت سوم این وابستگی‌ها جداگانه برای تست آماده شد و آزمون مرورگر واقعی انجام گرفت.


## نوبت سوم: ۱۰ موکاپ جدید و تست مرورگر

[پوسته S01](../docs/design/mockups/ui-s01-shell.jpg) · [Splash S02](../docs/design/mockups/ui-s02-splash.jpg) · [معرفی S03](../docs/design/mockups/ui-s03-welcome.jpg) · [نقل‌قول S04](../docs/design/mockups/ui-s04-quote.jpg) · [اهداف S05](../docs/design/mockups/ui-s05-goals.jpg) · [Baseline S06](../docs/design/mockups/ui-s06-baseline.jpg) · [زمان‌بندی S07](../docs/design/mockups/ui-s07-schedule.jpg) · [دسته S10](../docs/design/mockups/ui-s10-category.jpg) · [پایان S13](../docs/design/mockups/ui-s13-complete.jpg) · [برنامه S14](../docs/design/mockups/ui-s14-plan.jpg).

موضوع‌های S17 تا S24 در نوبت چهارم ساخته شدند. بعضی موضوع‌ها شامل چند حالت‌اند و شمارش ۲۴ صرفاً یک موکاپ برای هر موضوع است.

کدنویسی واقعی: بازطراحی آنبوردینگ، دسته، پایان، کارت‌ها و پلن؛ افزودن آیکن جستجو/اعلان؛ خوانایی دکمهٔ شروع و جلوگیری از بیرون‌زدگی صفحه در عرض ۳۲۰px. همچنان بازطراحی تمام صفحه‌ها و تمام حالت‌ها و بررسی روی همه دستگاه‌ها تکمیل نشده است.

Chromium واقعی به‌صورت headless: آنبوردینگ، Home، Library، جزئیات پروتکل، شروع و حرکت تایمر، Plan، Progress، Community و Me؛ dark/light و فارسی؛ عرض ۳۹۰ و ۳۲۰؛ دکمه شروع و reload آفلاین پس از کش تست شدند. اجرای بازتولیدپذیر: سرور `python3 -m http.server 8010 --directory docs`، سپس `CHROMIUM_PATH=/path/to/chromium npm run test:browser`؛ خود Chromium و کتابخانه‌های سیستمی آن باید نصب باشند. این مجموعه تمام مرورگرها، دستگاه‌ها و هر کنترل را پوشش نمی‌دهد.


## نوبت چهارم: موکاپ‌های نهایی و تطبیق رابط

[Me S17](../docs/design/mockups/ui-s17-me.jpg) · [Editor S18](../docs/design/mockups/ui-s18-editor.jpg) · [Sheet S19](../docs/design/mockups/ui-s19-sheet.jpg) · [Plan sheet S20](../docs/design/mockups/ui-s20-plan-sheet.jpg) · [Check-in S21](../docs/design/mockups/ui-s21-checkin.jpg) · [Sleep utility S22](../docs/design/mockups/ui-s22-utilities.jpg) · [Share preview S23](../docs/design/mockups/ui-s23-share-preview.jpg) · [Empty state S24](../docs/design/mockups/ui-s24-empty.jpg). هر ۲۴ تصویر در گالری `docs/design/` هم در GitHub Pages نمایش داده می‌شوند.

در اپ واقعی، دکمه‌های اصلی/ثانویه، chips، سوئیچ، منو، hero، کارت‌ها، sheet، check-in، empty state، Me و Editor از نو استایل‌دهی شدند. محتوای زنده و کنترل‌های واقعی جایگزین عکس UI نشده‌اند. تطبیق با موکاپ‌ها **پیکسل‌به‌پیکسل کامل نیست** و بررسی و تکمیل همهٔ حالت‌ها، صفحه‌ها و دستگاه‌ها همچنان لازم است.

تست Chromium در نوبت چهارم شامل ثبت check-in، ذخیره محتوای ویرایشگر، بسته‌شدن sheet با Escape، حرکت تایمر، ناوبری، حالت روشن، فارسی، عرض‌های ۳۲۰ و ۳۹۰ و reload آفلاین بود؛ API انجمن در تست مرورگر شبیه‌سازی شد و ارسال واقعی با حساب GitHub در این نوبت تست نشد.

### اصلاح اپ پس از تکمیل موکاپ‌ها
صفحهٔ خانه، کتابخانه و اجرای پروتکل با استفاده از دارایی‌های موجود به مرجع نزدیک‌تر شدند؛ فیلترهای کتابخانه در بخش بازشونده باقی مانده‌اند. حلقه و نمودار پیشرفت در حالت صفر اصلاح شد، کشیدن آیتم‌های برنامه ساعت‌های موجود را حفظ می‌کند و خروج از جلسه تأیید می‌خواهد. متن زمان صفحهٔ پایان اکنون «زمان برنامه‌ریزی‌شده» است، نه زمان اندازه‌گیری‌شده. آزمون مرورگر مسیر جستجو، فیلتر، علاقه‌مندی، تایمر، خروج، جابه‌جایی برنامه، ثبت و پیشرفت را علاوه بر آزمون‌های قبلی پوشش می‌دهد. این تغییرات به معنی انطباق پیکسل‌به‌پیکسل همه صفحات یا آزمون تک‌تک کنترل‌ها و همه دستگاه‌ها نیست؛ انتشار پست واقعی انجمن نیز به حساب و مجوز GitHub نیاز دارد و در آزمون خودکار mock می‌شود.

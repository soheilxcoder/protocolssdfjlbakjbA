# Protocols — اپ پروتکل‌ها

اپی بر اساس کتاب **«Protocols: An Operating Manual for the Human Body»** نوشته‌ی Andrew Huberman؛
تبدیل کتاب به یک سیستم اجرایی شخصی:

> **Book → Understand → Choose → Plan → Execute → Track → Review → Adapt**

## فعال‌سازی GitHub Pages

اپ داخل پوشه‌ی [`docs/`](docs/) ساخته شده (بدون نیاز به build). برای آنلاین شدن:

1. برو به **Settings → Pages**
2. در بخش *Build and deployment* گزینه‌ی **Deploy from a branch** را انتخاب کن
3. Branch: همین شاخه (`arena/94ad0e27-protocolssdfjlbakjba`) یا بعد از merge، شاخه‌ی `main`
4. Folder: **`/docs`**
5. Save — بعد از چند دقیقه اپ روی آدرس `https://<username>.github.io/<repo>/` بالا می‌آید.

> نکته: اگر Pages را از شاخه‌ی فعلی فعال کنی مستقیم کار می‌کند؛ اگر بعداً به `main` مرج شد، در Settings صفحه را روی `main` + `/docs` بگذار.

## چه چیزی ساخته شده (MVP کامل طبق سند طراحی)

- **Splash** با شبکه‌ی عصبی متحرک — `Science → Protocol → Practice`
- **Onboarding**: خوش‌آمد + اسکرین نقل‌قول (دقیقاً مثل عکس مرجع) + انتخاب هدف + Baseline (خواب/انرژی/تمرکز/استرس ۱ تا ۵) + ساعت بیداری/خواب + زمان روزانه → ساخت پلن
- **Home**: سلام بر اساس ساعت روز، Hero کارت پروتکل روزانه، گرید دسته‌ها (مثل عکس)، پروتکل‌های امروز با تیک، تایم‌لاین روز بیولوژیک، امتیازهای Consistency، کارت Hydration، بنر «استرس داری؟» → تنفس Physiological Sigh
- **Library**: جستجوی هوشمند (intent مثل «stress right now» و «خوابم نمی‌بره»)، فیلتر دسته/مدت/سطح، تب‌های All/Favorites/Completed، ۶ کالکشن (Better Sleep، Morning Routine، Deep Focus، Stress Reset، Travel، 21-Day Foundation)
- **۷ دسته‌ی رسمی کتاب و هر ۴۷ پروتکل** (Sleep ‏۱۵، Exercise ‏۴، Stress ‏۶، Nutrition ‏۷، Light ‏۵، Focus ‏۶، Personal Growth ‏۴) — هر پروتکل: Why، Steps شماره‌دار، Science تعاملی (نودهای قابل‌لمس)، Evidence با نقطه و منابع، Safety، یادداشت شخصی
- **اجرای پروتکل (Session)**: قدم‌به‌قدم، تایمر حلقه‌ای با Pause و ±۱۰ ثانیه، Key Insight هر قدم، ویژوالایزر تنفس برای Physiological Sigh، صفحه‌ی پایان با استریک
- **My Plan**: تایم‌لاین روزانه، حذف/اضافه، درگ‌کردن برای جابه‌جایی (دسکتاپ)، **Build My Plan** (هدف + زمان + سطح + محدودیت‌هایی مثل No gym / No supplements / Night shift) با قانون «شروع با ۳ پروتکل، نه ۱۷ تا»
- **Progress**: حلقه‌ی Consistency، چارت هفته، نوار هر دسته، هیت‌مپ ۱۲ هفته‌ای (شبیه GitHub)، تقویم ماه، Weekly Review، تاریخچه، **Daily Check-in** (خواب/انرژی/تمرکز/استرس)، **Experiments** آزمایش ۷/۱۴/۲۱ روزه با برچسب «مشاهده‌ی شخصی — اثبات علیت نیست»
- **Me**: پروفایل و اسم، Goals، Journal نوشتن اکسپرسیو با تایمر (خصوصی، فقط روی دستگاه)، Settings: نوتیفیکیشن، Dark/Light/System، زبان EN/فارسی (رابط کاربری)،
- **Foundation First**: رفتارها همیشه قبل از مکمل‌ها و ابزارها (قانون اصلی کتاب)
- **Offline**: اپ روی دستگاه کش می‌شود (Service Worker)؛ داده‌های شخصی (پلن، تیک‌ها، چک‌این، یادداشت) در `localStorage` مرورگر ذخیره می‌شوند و خودکار آپلود نمی‌شوند. انجمن برای دریافت موضوع‌ها به GitHub متصل می‌شود و بدون اینترنت در دسترس نیست.
- داده‌ها کاملاً واقعی و از صفر شروع می‌شوند: Progress، استریک و Heatmap فقط از تکمیل‌های واقعی خودت پر می‌شوند. برای پاک‌کردن همه‌ی سابقه: **Me → Clear Progress Data**.

## انجمن و اشتراک برنامه

- در **Share & Import** کپی لینک برنامه فقط شناسه پروتکل‌ها و زمان‌ها را منتقل می‌کند، نه نام، یادداشت، چک‌این یا سوابق. هر کس لینک را داشته باشد برنامه را می‌بیند. گیرنده پیش‌نمایش و تأیید صریح دارد؛ واردکردن، برنامه فعلی را جایگزین می‌کند ولی تاریخچه را پاک نمی‌کند. این یک کپی است و همگام‌سازی زنده نیست.
- هرگز اطلاعات پزشکی، مشخصات خصوصی یا توصیه پزشکی شخصی در انجمن منتشر نکنید؛ محتوا آموزشی است.
- منابع روش: [ساخت Issue از لینک GitHub](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue)؛ [giscus و شرایط نصب](https://github.com/giscus/giscus). giscus نیازمند Discussions و نصب GitHub App است؛ روش مستقیم انتخاب شد تا به نصب اضافی وابسته نباشد.
- تست محلی: `npm ci && npm test` (Node.js و وابستگی توسعه jsdom، بدون نیاز به build برای اپ).

## درباره‌ی محتوای کتاب (مهم)

کتاب کامل (۲۰۲۶، Simon & Schuster) تحت کپی‌رایت است و نسخه‌ی کاملش را نمی‌توان قانونی در ریپو قرار داد — فایل‌های «دانلود کتاب کامل» از سایت‌های ناشناس هم غیرقانونی‌اند و عمداً استفاده نشدند.

کاری که انجام شد:
- ساختار ۷ فصل و هر ۴۷ پروتکل از **فهرست رسمی ناشر (Penguin/Cornerstone sample)** و صفحه‌ی رسمی Huberman Lab استخراج شد.
- برای هر پروتکل یک **خلاصه‌ی اورجینال** (قدم‌ها، دلیل علمی، ایمنی، سطح شواهد) به قلم خود اپ نوشته شده — متن کتاب بازنشر نشده است.
- منابع در [`SOURCES.md`](SOURCES.md) ثبت شده‌اند.

اگر نسخه‌ی دارای مجوز کتاب را داری، می‌توانی قدم بعدی را برداری: محتوای دقیق‌تر هر پروتکل را (با مجوز ناشر) جایگزین خلاصه‌ها کنی. معماری دیتا در `docs/data.js` از روز اول CMS-ready طراحی شده (`category → protocol → steps → evidence → references → version`).

## ساختار فایل‌ها

```
docs/
  index.html   # اسکلت همه‌ی صفحه‌ها (Splash تا Me)
  styles.css   # دیزاین سیستم: Dark #05070A · Primary #168BFF · کارت 20px · دکمه 54px
  data.js      # موتور محتوا: 7 دسته + 47 پروتکل + 6 کالکشن
  app.js       # موتور اپ: ناوبری، تایمر، پلن‌ساز، پیشرفت، چک‌این، آزمایش، انیمیشن‌ها
  sw.js        # کش آفلاین
  manifest.webmanifest / icon.svg
```

بدون build step اجرا می‌شود: کافی است `docs/index.html` را سرو کنی.

## اجرا روی لوکال

```bash
cd docs && python3 -m http.server 8000
# http://localhost:8000
```

## تست رابط و مرورگر

`npm ci && npm test` تست‌های داخلی را اجرا می‌کند. برای تست مرورگر واقعی، ابتدا `python3 -m http.server 8010 --directory docs` را اجرا کن، سپس با Chromium نصب‌شده `CHROMIUM_PATH=/path/to/chromium npm run test:browser` را اجرا کن. جزئیات پوشش و محدودیت تست و وضعیت موکاپ‌ها در [`design/ASSET_PROGRESS_FA.md`](design/ASSET_PROGRESS_FA.md) است.

## حریم خصوصی و سلب مسئولیت

- داده‌های شخصی اپ روی دستگاه می‌مانند (`localStorage`) و خودکار ارسال نمی‌شوند. نوشته‌های انجمن عمومی و در GitHub ذخیره می‌شوند؛ لینک برنامه شامل شناسه پروتکل‌ها و ساعت‌هاست و هر دارنده لینک آن را می‌بیند.
- این اپ آموزشی است و **مشاوره‌ی پزشکی نیست**؛ تشخیص نمی‌دهد و دوز یا محصولی را توصیه نمی‌کند. برای مکمل‌ها، سرما درمانی، ورزش سنگین و داروهای خواب با پزشک/داروساز مشورت کن.
- نام کتاب/نویسنده برای معرفی منبع آمده است. برای انتشار تجاری، مجوز استفاده از نام و محتوای کتاب را از ناشر بررسی کن (پیشنهاد سند طراحی: برند مستقل + عبارت «Inspired by Protocols»).

## وضعیت نسبت به اسناد طراحی (ممیزی V1)

مبنای قضاوت، فهرست V1 خود اسناد است (فایل دوم، بند ۷۵–۷۶ و فایل اول، بند ۷۸):

**پیاده‌سازی شده در V1:**
Splash، Onboarding (اهداف + Baseline + Schedule)، Home تطبیقی با ساعت روز و Dynamic Day Ring،
Library با جستجوی intent و فیلترها، هر ۷ دسته و هر ۴۷ پروتکل، صفحه پروتکل (Why/Steps/Science تعاملی/
Evidence/Safety/References/نسخه‌بندی v1.0/یادداشت)، اجرای قدم‌به‌قدم با تایمر و Breathing Visualizer،
Workout Log (وزن×تکرار + RPE)، My Plan (درگ دسکتاپ + جابه‌جایی موبایل + Build My Plan با محدودیت‌ها)،
Progress (Consistency، چارت هفته، Heatmap، Calendar، Weekly Review، History)، Daily Check-in،
Experiments (تست ۷/۱۴/۲۱ روزه)، Favorites، چالش ۷روزه، Hydration و Food Foundation Log،
Ask the Protocols منبع‌محور آفلاین، Safety Profile
با بنر Requires Review، تنظیمات (Appearance سه‌حالته، زبان EN/فارسی رابط، اعلان با Notification API)،
Journal اکسپرسیو، حالت آفلاین.

ممیزی بندبه‌بند هر دو سند (سند اول ۸۲ بند، سند دوم ۹۰ بند) در [`AUDIT.md`](AUDIT.md) است.

**طبق خود اسناد، عمداً در V2/V3 (نه در V1):**
Audio و Guided Voice (معماری آماده است: هر قدم `audioAsset?` می‌پذیرد)، اتصال Apple Health /
Health Connect و Wearables و Biometrics، AI Coach مبتنی بر LLM (نسخه فعلی منبع‌محور و آفلاین است)،
درگاه پرداخت واقعی

ترجمه متن ۴۷ پروتکل به فارسی (رابط کاربری کامل EN/فارسی است؛ متن پروتکل‌ها به زبان کتاب انگلیسی می‌ماند).

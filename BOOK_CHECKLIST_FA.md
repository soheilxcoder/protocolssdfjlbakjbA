# چک‌لیست کامل تطبیق اپ با کتاب «Protocols» (Andrew Huberman)

این فایل تمام اجزای اپ را فهرست می‌کند. هر ردیف یک «واحد بررسی» است. در هر دستور «ادامه» یک یا چند ردیف از بالای فهرست بررسی، با متن کتاب مقایسه و در صورت نیاز در اپ اصلاح می‌شود. ردیف‌ها بعد از بررسی و اصلاح تیک می‌خورند.

**قواعد بررسی:** فقط متن کتاب ملاک است؛ منبع خارجی استفاده نمی‌شود. هیچ نام کتاب یا منبعی در اپ نمایش داده نمی‌شود. عنوان‌ها دقیقاً عنوان فصل‌های کتاب‌اند. صفحه‌های داخل پرانتز شروع فصل در PDF کتاب‌اند (شمارهٔ صفحهٔ PDF).

**وضعیت:** `[ ]` بررسی نشده · `[x]` بررسی و منطبق با کتاب · `[~]` اصلاح شد، منتظر تأیید کاربر

## بخش ۱: اجزای عمومی اپ (ساختار، متن‌ها، منطق)

### ۱-۱ صفحهٔ شروع و خوشامد

- [~] `index.html` splash: عنوان «Protocols»، خط «Science. Performance. Longevity.» و زنجیرهٔ «Science → Protocol → Practice». بررسی: هر دو خط با کتاب هم‌خوان باشند و ادعای «Performance/Longevity» فقط اگر کتاب دارد. **اصلاح شد:** عبارت‌های برندینگ که در کتاب نیستند حذف شدند؛ splash فقط «Protocols» را نشان می‌دهد؛ «Protocols OS» در همهٔ جاها به «Protocols» تغییر کرد.
- [~] `<title>` صفحه: «Protocols — Your Personal Operating System». بررسی: با متن کتاب هم‌خوان باشد. **اصلاح شد:** عبارت‌های برندینگ که در کتاب نیستند حذف شدند؛ splash فقط «Protocols» را نشان می‌دهد؛ «Protocols OS» در همهٔ جاها به «Protocols» تغییر کرد.
- [ ] `index.html` onboarding مرحلهٔ 0: متن خوش‌آمد.
- [x] **منطبق:** نام را کاربر وارد می‌کند؛ پیش‌فرض ندارد. (توضیح «فقط روی همین دستگاه» با ذخیره‌سازی محلی هم‌خوان است.)
- [~] **اصلاح شد:** نقل‌قول ساختگی «Small, consistent daily steps add up over time.» حذف شد و جملهٔ کتاب جایگزین شد: «Better living through chemistry still requires better living.»
- [x] **منطبق:** حداکثر سه هدف؛ برچسب‌ها با نام فصل‌های کتاب هم‌خوان‌اند (Personal Growth، Focus، Sleep…).
- [x] **منطبق:** پرسش‌های خودارزیابی (خواب، انرژی، تمرکز، استرس، ورزش) متن کتاب نیستند و ادعای علمی ندارند.
- [ ] onboarding مرحلهٔ 5: سطح تجربه (مبتدی/متوسط/پیشرفته). بررسی: مبتدی پروتکل‌های پیشرفته (`ADVANCED_IDS`) را کنار می‌گذارد.
- [~] **اصلاح شد:** برچسب «YOUR PROTOCOL SYSTEM IS READY» به «YOUR PLAN» تغییر کرد.

### ۱-۲ ناوبری و عناوین کلی

- [~] نام برنامه: «Protocols» تأیید شده است. اما «Protocols OS» در `manifest.webmanifest`، `sw.js`، متن اشتراک‌گذاری (`app.js` ~568)، اعلان مرورگر (~1196)، و صفحهٔ «درباره» (~1283–1288) هنوز وجود دارد؛ همه باید «Protocols» شوند. **اصلاح شد:** عبارت‌های برندینگ که در کتاب نیستند حذف شدند؛ splash فقط «Protocols» را نشان می‌دهد؛ «Protocols OS» در همهٔ جاها به «Protocols» تغییر کرد.
- [ ] تب‌ها: Home، Library، My Plan، Progress، Community، Me (متن هر تب).
- [~] **اصلاح شد:** ۲۴ ترجمهٔ جدید برای متن‌های تغییرکرده اضافه شد (مثل یادآورها، سیستم خواب، پروفایل ایمنی، پاسخ‌های Ask AI). دیکشنری هیچ ذکری از کتاب یا منبع ندارد. کلمهٔ «Research» مربوط به کنترل سطح علم است و پنهان است.

### ۱-۳ دسته‌ها (`CATEGORIES`: هفت بخش کتاب)

- [~] **01 Sleep** — شعار: «Anchor the clock. Protect the night.» **اصلاح شد:** نام‌های دسته با سرفصل‌های کتاب هم‌خوان‌اند؛ شعارهای برندینگ که در کتاب نیستند حذف شدند.
  - **اصلاح شد:** زیرعنوان‌ها و نگاشت `SUBMAP` حذف شدند؛ صفحهٔ دسته فقط پروتکل‌های همان دسته را نشان می‌دهد.
  - بررسی: نام بخش، شعار و زیرعنوان‌ها با عنوان بخش‌های کتاب و محتوای واقعی پروتکل‌ها هم‌خوان باشند. (زیرعنوان‌ها برچسب‌های اپ‌اند؛ اگر در کتاب نیستند، حذف یا جایگزین شوند.)
- [~] **02 Exercise** — شعار: «Walk daily. Train with intent. Recover on purpose.» **اصلاح شد:** نام‌های دسته با سرفصل‌های کتاب هم‌خوان‌اند؛ شعارهای برندینگ که در کتاب نیستند حذف شدند.
  - **اصلاح شد:** زیرعنوان‌ها و نگاشت `SUBMAP` حذف شدند؛ صفحهٔ دسته فقط پروتکل‌های همان دسته را نشان می‌دهد.
  - بررسی: نام بخش، شعار و زیرعنوان‌ها با عنوان بخش‌های کتاب و محتوای واقعی پروتکل‌ها هم‌خوان باشند. (زیرعنوان‌ها برچسب‌های اپ‌اند؛ اگر در کتاب نیستند، حذف یا جایگزین شوند.)
- [~] **03 Stress Control** — شعار: «Lower the spike fast. Raise the threshold over time.» **اصلاح شد:** نام‌های دسته با سرفصل‌های کتاب هم‌خوان‌اند؛ شعارهای برندینگ که در کتاب نیستند حذف شدند.
  - **اصلاح شد:** زیرعنوان‌ها و نگاشت `SUBMAP` حذف شدند؛ صفحهٔ دسته فقط پروتکل‌های همان دسته را نشان می‌دهد.
  - بررسی: نام بخش، شعار و زیرعنوان‌ها با عنوان بخش‌های کتاب و محتوای واقعی پروتکل‌ها هم‌خوان باشند. (زیرعنوان‌ها برچسب‌های اپ‌اند؛ اگر در کتاب نیستند، حذف یا جایگزین شوند.)
- [~] **04 Nutrition** — شعار: «Foundation first: whole foods, protein, water, fiber.» **اصلاح شد:** نام‌های دسته با سرفصل‌های کتاب هم‌خوان‌اند؛ شعارهای برندینگ که در کتاب نیستند حذف شدند.
  - **اصلاح شد:** زیرعنوان‌ها و نگاشت `SUBMAP` حذف شدند؛ صفحهٔ دسته فقط پروتکل‌های همان دسته را نشان می‌دهد.
  - بررسی: نام بخش، شعار و زیرعنوان‌ها با عنوان بخش‌های کتاب و محتوای واقعی پروتکل‌ها هم‌خوان باشند. (زیرعنوان‌ها برچسب‌های اپ‌اند؛ اگر در کتاب نیستند، حذف یا جایگزین شوند.)
- [~] **05 Light** — شعار: «The right light, at the right time, sets every other system.» **اصلاح شد:** نام‌های دسته با سرفصل‌های کتاب هم‌خوان‌اند؛ شعارهای برندینگ که در کتاب نیستند حذف شدند.
  - **اصلاح شد:** زیرعنوان‌ها و نگاشت `SUBMAP` حذف شدند؛ صفحهٔ دسته فقط پروتکل‌های همان دسته را نشان می‌دهد.
  - بررسی: نام بخش، شعار و زیرعنوان‌ها با عنوان بخش‌های کتاب و محتوای واقعی پروتکل‌ها هم‌خوان باشند. (زیرعنوان‌ها برچسب‌های اپ‌اند؛ اگر در کتاب نیستند، حذف یا جایگزین شوند.)
- [~] **06 Focus, Motivation & Learning** — شعار: «Alert → focus → effort → errors → rest → recall → sleep.» **اصلاح شد:** نام‌های دسته با سرفصل‌های کتاب هم‌خوان‌اند؛ شعارهای برندینگ که در کتاب نیستند حذف شدند.
  - **اصلاح شد:** زیرعنوان‌ها و نگاشت `SUBMAP` حذف شدند؛ صفحهٔ دسته فقط پروتکل‌های همان دسته را نشان می‌دهد.
  - بررسی: نام بخش، شعار و زیرعنوان‌ها با عنوان بخش‌های کتاب و محتوای واقعی پروتکل‌ها هم‌خوان باشند. (زیرعنوان‌ها برچسب‌های اپ‌اند؛ اگر در کتاب نیستند، حذف یا جایگزین شوند.)
- [~] **07 Personal Growth** — شعار: «Presence, honesty, and writing what is true.» **اصلاح شد:** نام‌های دسته با سرفصل‌های کتاب هم‌خوان‌اند؛ شعارهای برندینگ که در کتاب نیستند حذف شدند.
  - **اصلاح شد:** زیرعنوان‌ها و نگاشت `SUBMAP` حذف شدند؛ صفحهٔ دسته فقط پروتکل‌های همان دسته را نشان می‌دهد.
  - بررسی: نام بخش، شعار و زیرعنوان‌ها با عنوان بخش‌های کتاب و محتوای واقعی پروتکل‌ها هم‌خوان باشند. (زیرعنوان‌ها برچسب‌های اپ‌اند؛ اگر در کتاب نیستند، حذف یا جایگزین شوند.)

### ۱-۴ مجموعه‌ها (`COLLECTIONS`)

- [~] **Better Sleep** — «The foundation stack for falling asleep on time, staying asleep, and waking sharp.» · پروتکل‌ها: sleep-1, sleep-4, sleep-11, sleep-5, sleep-3, sleep-14, sleep-8 **اصلاح شد:** توضیح به توصیف ساده‌ی محتوا تغییر کرد.
  - **اصلاح شد:** مجموعهٔ «21-Day Foundation» حذف شد، چون کتاب چنین برنامه‌ای ندارد.
- [~] **Morning Routine** — «A flexible morning of daylight, movement, awareness, and hydration.» · پروتکل‌ها: sleep-1, stress-5, stress-4, nut-2 **اصلاح شد:** توضیح به توصیف ساده‌ی محتوا تغییر کرد.
  - **اصلاح شد:** توضیح مجموعه به توصیف ساده‌ی محتوای همین مجموعه تغییر کرد.
- [~] **Deep Focus** — «Alertness, urgency, errors, rests, rehearsal, and sleep — the full learning loop.» · پروتکل‌ها: focus-1, focus-2, focus-3, focus-5, focus-6, focus-4 **اصلاح شد:** توضیح به توصیف ساده‌ی محتوا تغییر کرد.
  - **اصلاح شد:** توضیح مجموعه به توصیف ساده‌ی محتوای همین مجموعه تغییر کرد.
- [~] **Stress Reset** — «Fast downshift now, higher threshold over time.» · پروتکل‌ها: stress-1, stress-3, stress-2, stress-4, sleep-8 **اصلاح شد:** توضیح به توصیف ساده‌ی محتوا تغییر کرد.
  - **اصلاح شد:** توضیح مجموعه به توصیف ساده‌ی محتوای همین مجموعه تغییر کرد.
- [~] **Travel & Jet Lag** — «Plan jet-lag timing, rest, and screen use around your trip.» · پروتکل‌ها: sleep-15, sleep-7, sleep-14 **اصلاح شد:** توضیح به توصیف ساده‌ی محتوا تغییر کرد.
  - **اصلاح شد:** توضیح مجموعه به توصیف ساده‌ی محتوای همین مجموعه تغییر کرد.
- [x] ~~**21-Day Foundation**~~ (حذف شد) — «One protocol from each of the seven sections, added every three days. Start here.» · پروتکل‌ها: sleep-1, ex-1, stress-1, nut-1, light-3, focus-1, growth-1 **اصلاح شد:** توضیح به توصیف ساده‌ی محتوا تغییر کرد.
  - **اصلاح شد:** توضیح مجموعه به توصیف ساده‌ی محتوای همین مجموعه تغییر کرد.

### ۱-۵ منطق‌های اپ که به کتاب ربط دارند

- [x] **منطبق:** پیشنهادهای هر هدف از پروتکل‌های فصل‌های مرتبط کتاب‌اند.
- [~] `INTENT` (جستجوی هوشمند «Ask the Protocols» و جستجوی کتابخانه): کلیدواژه‌ها به پروتکل‌های درست برمی‌گردانند. مثال مشکوک: `tired/energy` به دسته‌ی `light` ارجاع می‌دهد. **اصلاح شد:** ورودی «خستگی/انرژی» به پروتکل‌های مشخص کتاب (`sleep-1`، `light-1`، `ex-1`، `nut-2`) وصل شد، نه به دستهٔ نور.
- [ ] `buildPlanIds` و `spreadEven`: مبتدی، تعداد روزانه، پخش زمانی (بعد از بیدار شدن +۳۰ دقیقه تا قبل از خواب −۶۰ دقیقه). اثر موارد ساختاری آن در متن کتاب نیست؛ فقط بررسی منطق.
- [ ] `SUPPLEMENT_IDS` = `sleep-9`، `stress-6`: فقط پروتکل‌های مکمل. بررسی: مکمل‌های این دو پروتکل فقط نام و دوزهای کتاب را دارند و هشدار پزشک دارند.
- [ ] `ADVANCED_IDS` = مکمل‌ها + `stress-2` + `sleep-10`: بررسی: چرا `stress-2` (سرمای عمدی) و `sleep-10` (داروی تجویزی) پیشرفته‌اند؛ این دلیل در متن کتاب باید باشد یا به دلیل ایمنی باشد.

### ۱-۶ امتیاز خواب «Sleep System» (کاملاً ساخته‌ی اپ)

- [x] **اصلاح شد:** چهار پرسش و پیشنهاد پروتکل‌های مرتبط؛ امتیازها و ضرایب ساختگی حذف شدند. (نمایش: «Show Protocols for My Answers»)
  - **اصلاح شد:** فهرست فصل‌های مرتبط با هر پاسخ جایگزین امتیازها شد.

### ۱-۷ پرسش‌های «Ask the Protocols» و پروفایل ایمنی

- [~] **اصلاح شد:** پاسخ‌ها فقط از پروتکل‌های همین اپ‌اند و متن‌های «knowledge base / approved source» حذف شدند. هشدار ایمنی فقط وقتی نشان داده می‌شود که متن هشدار داشته باشد.
- [~] **اصلاح شد:** پرچم‌های ساختگی (بیماری قلبی، فشار خون، بارداری، آسیب/جراحی) حذف شدند. فقط «دارو تجویزی» و «آسیب» مانده‌اند، چون کتاب برای مکمل‌ها و داروی تجویزی مشورت با پزشک و برای آسیب هشدار می‌دهد. قاعدهٔ «نیاز به بازبینی» هم فقط برای همین موارد است.

### ۱-۸ اعلان‌ها و یادآورها (`checkReminders`, `reminderText`)

- [~] **اصلاح شد:** عنوان یادآور نام پروتکل است. (`tests/reminders.mjs`)
- [~] **اصلاح شد:** متن یادآور «ساعت · قدم اول» است؛ توضیح طولانی قدم حذف شد. قدم اول همان کاری است که کاربر باید انجام دهد.
- [x] **منطبق:** `checkReminders` فقط پروتکل‌های برنامه‌ریزی‌شده و انجام‌نشده را یک‌بار و در زمان خودشان نشان می‌دهد.
- [~] **اصلاح شد:** پیام روشن‌شدن اعلان حالا زمان و نام پروتکل بعدی را می‌گوید. پیام‌های بلاک‌شدن هم همان‌اند.
- [ ] تنظیمات اعلان: دکمه‌ی روشن/خاموش و وضعیت مجوز را هم‌خوان نشان دهد.
- [x] **منطبق:** متن‌های یادآور هیچ نام کتاب یا منبعی ندارند.

### ۱-۹ بخش‌های علم، سطح تحقیق و هشدارها

- [ ] سطح نمایش «تحقیق» (Research) در کنترل سطح علم پنهان است (`2825e76`). بررسی: هیچ ادعای علمی بدون متن کتاب نمایش داده نشود.
- [ ] هشدار عمومی ایمنی در جزئیات پروتکل: اگر خالی باشد نمایش داده نمی‌شود. بررسی: هر پروتکل که هشدار کتاب دارد، آن را نشان دهد.

- [~] **شرایط استفاده، درباره، سلب مسئولیت پزشکی (Terms / About / Medical disclaimer):** **اصلاح شد.** ادعاهای «evidence-informed» و «operating system» و ریسک قلبی-عروقی حذف شدند. کاربرد مکمل و داروی تجویزی با مشورت پزشک، و سرما با متن کتاب (زمان ماندن و شش ساعت پس از تمرین مقاومتی) هم‌خوان شد. متن‌های فنی داخلی («V3»، «47 entities») حذف شدند. توضیح meta در `index.html` هم اصلاح شد.
- [ ] **زیرعنوان‌های Terms و About** به‌صورت پاراگراف انگلیسی در ترجمهٔ فارسی نیستند؛ ترجمهٔ بلند این متن‌ها در مرحلهٔ بعد لازم است.

### ۱-۱۲ جلسه (Session) و تمرین تنفس (`startBreathing`، `completeProtocol`)

- [~] **برچسب‌های تمرین تنفس:** «SMALL TOP-UP» و «EXHALE SLOWLY» به «SECOND SHARP INHALE» و «SLOW EXHALE» تغییر کردند، طبق متن کتاب (دم، دم دوم تند از بینی، بازدم آرام از دهان). «BREATHE NORMALLY» پس از ۳۰ ثانیه به «DONE» تغییر کرد. تعداد سه چرخه با متن کتاب هم‌خوان است. ریتم بصری انیمیشن (۳ + ۱ + ۶ ثانیه) زمان کتاب نیست و به کتاب نسبت داده نمی‌شود.
- [~] **پیام پایان پروتکل:** «Small daily protocols, massive long-term changes.» حذف شد و «Logged for today.» جایش آمد.
- [x] **تایمرهای قدم‌ها:** از ۲۶ تایمر، ۲۵ تایمر با متن کتاب هم‌خوان‌اند (مثلاً ۱۰ دقیقه در `sleep-1`، ۱۵ تا ۲۰ دقیقه در `growth-3`، ۴۵ دقیقه در `ex-3`). تایمر «۱ دقیقه» در `stress-5` قدم ۵ حذف شد، چون کتاب فقط نگه داشتن نفس ۳۰ تا ۶۰ ثانیه‌ای در هر دور و «دو تا سه دور» می‌گوید. **منطبق بعد از اصلاح.**
- [~] **اصلاح شد:** متن نوار به توضیح دقیق ثبت تغییر کرد (یک ست وزن و تکرار، بدون نام حرکت). باگ ثبت مقیاس شدت (RPE) رفع شد؛ برچسب «RPE» به «۱ تا ۱۰» تغییر کرد، چون اصطلاح در کتاب نیست. مقیاس شدت یک ابزار ثبت است و ادعای علمی ندارد.

### ۱-۱۳ پیشرفت (Progress)

- [~] **برچسب آماری اولیه:** «0 min» (از زمان تخمینی قدیمی) به «0 completed» تغییر کرد تا با متن نمایش‌داده‌شده یکی باشد.
- [~] **پیشنهاد خودکار برنامه:** «۳ پروتکل پایه» به «۳ پروتکل» تغییر کرد. «پایه» اصطلاح ساختهٔ اپ بود.
- [~] **متن نمودار ۱۲ هفته:** «Like a contribution graph for your biology» (شعار) به توضیح ساده تغییر کرد.
- [x] **منطبق:** شاخص‌های ثبات، زنجیرهٔ روزها، نمودار هفتگی، تقویم، پرسش‌های check-in (۱ تا ۵) و هشدارهای خودکار قاعده‌محور هستند و ادعای علمی ندارند.
- [ ] **آزمایش‌ها (Experiments):** متن «Pick one protocol, change one thing…» و «۱۴ روز» ساختهٔ اپ است. بررسی: آیا کتاب زمان آزمایش را می‌گوید؟ اگر نه، برچسب «Personal observation» کافی است.

### ۱-۱۰ گالری و متن‌های فنی

- [ ] `/design/` گالری: عنوان‌ها و متن‌های آن (اگر محتوای کتاب دارند).
- [ ] تصاویر هنری پروتکل‌ها (`PROTOCOL_ART`، `CAT_ART`، `COLLECTION_ART`): هر تصویر با موضوع پروتکل هم‌خوان باشد.
- [ ] `tests/`: تست‌ها به‌روز نگه داشته شوند؛ تست‌های حذف‌شده بازنویسی شوند.

### ۱-۱۱ بخش‌های رابط با متن ثابت

- [ ] Home: عنوان ساعت‌دار («DAILY PROTOCOL»)، حلقهٔ روز، timeline، کارت غذا (`renderFoodCard`) و متن‌های سازگاری.
- [ ] کتابخانه: فیلترها (All / Recommended / Popular)، جستجو، توضیح دسته‌ها.
- [ ] جلسهٔ پروتکل (`startSession`): تایمرها، مرحله‌ها، تمرین تنفس (`startBreathing`، الگوی تنفس)، پیام تکمیل (`completeProtocol`).
- [ ] Progress: نوار آمار، تقویم، `adaptiveInsight`، گزارش هفتگی، پرسش‌های check-in (`openCheckinSheet`)، پیشنهادهای آزمایش (`openExperimentSheet`).
- [ ] Me: زبان، ظاهر، تنظیمات، ویرایشگر محتوا (CMS)، مدیریت.
- [ ] Journal (`openJournalSheet`): پرسش‌ها و راهنماها.
- [ ] Community و اشتراک برنامه (`openCommunity`، `planLink`): متن‌های دعوت و کد برنامه.
- [ ] Reset (`reset.mjs`): متن تأیید پاک‌کردن داده.

## بخش ۲: پروتکل‌ها (۴۷ مورد)

هر پروتکل شامل این اجزاست: عنوان، خلاصه، «چرا» (why)، قدم‌ها (عنوان، توضیح، تایمر)، هشدار ایمنی، واژه‌های علمی و توضیح هر واژه. در هر بلوک، ردیف‌ها یک‌به‌یک با کتاب تطبیق داده می‌شوند.

### خواب (sleep)

#### sleep-1 — View Sunlight as Soon as Possible After Waking
*صفحهٔ شروع در PDF کتاب: 31*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `View Sunlight as Soon as Possible After Waking`
- [ ] **خلاصه**: Get morning sunlight in your eyes as soon as possible after waking, for at least five to ten minutes, ideally within the first thirty to sixty minutes.
- [ ] **چرا (why)**: Morning sunlight raises cortisol after waking, and morning light shuts off melatonin production, the hormone that promotes sleepiness.
- [ ] **هشدار ایمنی**: Do not stare at the sun. Never force your eyes to stay open; allow your natural squint and blink reflexes to protect your eyes.
- [ ] **قدم 1: Go outside in the morning** · تایمر 10 دقیقه: Get morning sunlight in your eyes as soon as possible after waking. Go outside and look in the direction of the sun for at least five to ten minutes each morning.
- [ ] **قدم 2: Aim for the first hour** · بدون تایمر: Your goal is to get sunlight in your eyes within the first thirty to sixty minutes of waking.
- [ ] **قدم 3: Keep the view clear** · بدون تایمر: View the sun without physical barriers such as awnings or buildings. Do not wear a brimmed hat or sunglasses. Viewing through a window or windshield filters out many relevant wavelengths.
- [ ] **قدم 4: Wait for sunrise or use daylight** · بدون تایمر: If you wake before sunrise, wait for the sun to rise. On overcast days, daylight still comes through once the sun is up, so view it anyway.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Retina`: The neural retina at the back of each eye detects sunlight and communicates its presence to the circadian clock.
  - [ ] `Suprachiasmatic nucleus`: The suprachiasmatic nucleus (SCN), a small cluster of neurons, is the master circadian clock that coordinates the body into a twenty-four-hour rhythm.
  - [ ] `Cortisol`: Cortisol is essential to health and energy; it becomes a problem only when it is elevated at the wrong time of day.
  - [ ] `Melatonin`: Morning light shuts off melatonin production, the hormone that promotes sleepiness.

#### sleep-2 — View Sunlight in the Late Afternoon
*صفحهٔ شروع در PDF کتاب: 49*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `View Sunlight in the Late Afternoon`
- [ ] **خلاصه**: Get sunlight in your eyes in the late afternoon or early evening: ideally ten to fifteen minutes outdoors before sunset, facing west, without sunglasses, a brimmed hat or a window.
- [ ] **چرا (why)**: After sundown, extremely little bright light is enough to suppress melatonin and shift your circadian clock. Late-day sunlight partly protects against some effects of artificial light at night.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Go outside before sunset** · تایمر 10 دقیقه: Go outside in the late afternoon or early evening and spend at least ten to fifteen minutes there before the sun sets. Seeing the sunset is a bonus.
- [ ] **قدم 2: Face west** · بدون تایمر: If possible, face or walk west toward the sun.
- [ ] **قدم 3: Keep the view direct** · بدون تایمر: View the sun directly, not through a window or windshield, and without sunglasses or a brimmed hat. A rooftop or a short walk can give an unobscured view.
- [ ] **قدم 4: Especially on overcast days** · بدون تایمر: Do this protocol especially on overcast days.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Afternoon sunlight`: Afternoon sunlight uses the same cells and circuits as morning light, with added benefits.
  - [ ] `Melatonin`: After sundown, extremely little bright light is enough to suppress melatonin and shift your circadian clock.
  - [ ] `Retina`: The same light-sensitive retinal cells carry afternoon light signals to the clock.
  - [ ] `Artificial light at night`: Late-day sunlight partly protects against some negative effects of artificial light at night.

#### sleep-3 — Avoid Viewing Bright Lights in the Final Hour Before Bedtime
*صفحهٔ شروع در PDF کتاب: 53*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Avoid Viewing Bright Lights in the Final Hour Before Bedtime`
- [ ] **خلاصه**: After sundown, limit nighttime light: dim the lights, use soft amber or red light indoors, or use candlelight. Keep cortisol low and melatonin high in the final hours before sleep.
- [ ] **چرا (why)**: LED lighting carries a risk to the circadian cycle. Shifting to amber or red lighting in the final hours before sleep can make a marked difference for some people's ability to fall and stay asleep.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Dim the lights** · بدون تایمر: After sundown, dim the lights in your home, or wherever you are, in the hours before sleep.
- [ ] **قدم 2: Use red or amber light** · بدون تایمر: Use soft amber or red light for indoor lighting after dark. These do not spike cortisol or suppress melatonin as much as many bright white LED lights do.
- [ ] **قدم 3: Use a switchable lamp** · بدون تایمر: Use a small portable lamp or bulb that can be switched from bright white to yellow to red, for example to find the bathroom at night.
- [ ] **قدم 4: Candlelight** · بدون تایمر: Use candlelight, and blow it out before you go to sleep.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Short-wavelength light`: Short-wavelength light stimulates cortisol release and inhibits melatonin; bright LEDs are short-wavelength enriched.
  - [ ] `Melatonin`: Bright light viewed late in the evening potently inhibits melatonin.
  - [ ] `Retina`: Light entering the eyes in the evening signals the clock, so dim, amber or red light is the aim in the final hours.
  - [ ] `Circadian clock`: LED lighting carries a risk to the circadian cycle; amber or red lighting can make a marked difference for some people.

#### sleep-4 — Find Your Ideal To-Sleep and Wake-Up Times and Strive to Adhere to Them
*صفحهٔ شروع در PDF کتاب: 60*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Find Your Ideal To-Sleep and Wake-Up Times and Strive to Adhere to Them`
- [ ] **خلاصه**: Find your chronotype and keep a consistent sleep-wake schedule. Most people sleep between 10 p.m. and midnight and wake between 6 and 8 a.m.; get at least six to eight hours of sleep.
- [ ] **چرا (why)**: Some people sleep best going to bed late and sleeping in, and others prefer early nights and early mornings. A week of camping with only sunlight and campfire light aligned participants' sleep with sunrise and sunset, and their differences in chronotype faded.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Find your chronotype** · بدون تایمر: Notice whether you are a late-night person, an early-morning person, or somewhere in between. Most people fall in between.
- [ ] **قدم 2: Choose a schedule** · بدون تایمر: Most people prefer going to sleep between 10:00 p.m. and midnight and waking between 6:00 and 8:00 a.m. As long as you sleep six to eight hours, pick a sleep-wake schedule that works for you.
- [ ] **قدم 3: Stick to it** · بدون تایمر: Try to stick to your schedule. Even shifting slightly closer to your chronotype gives you much more restorative sleep.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Chronotype`: Chronotype describes whether a person prefers late or early sleep and waking; many people sleep between 10 p.m. and midnight.
  - [ ] `Circadian clock`: Where six to eight hours of sleep fall in each twenty-four-hour cycle, and how consistently, has a profound effect on waking states.
  - [ ] `Sunrise and sunset`: A week of camping with only sunlight and campfire light aligned participants' sleep with sunrise and sunset.
  - [ ] `Sleep architecture`: The architecture of each sleep-wake cycle influences both sleeping and waking states.

#### sleep-5 — Lower Your Core Body Temperature at Night
*صفحهٔ شروع در PDF کتاب: 76*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Lower Your Core Body Temperature at Night`
- [ ] **خلاصه**: Keep your bedroom between 65 and 68 degrees Fahrenheit, and no more than 70. Warm your hands and feet before bed, then expose them to the cool air and avoid socks.
- [ ] **چرا (why)**: A cooler room helps sleep. Warming the hands and feet before bed triggers a drop in core body temperature, and the skin of the hands and feet is a primary way the body sheds heat.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Cool the bedroom** · بدون تایمر: Keep your bedroom between 65 and 68 degrees Fahrenheit, and a maximum of 70 degrees.
- [ ] **قدم 2: Warm your extremities** · بدون تایمر: Take a hot shower or bath, use a sauna, or wash your face with very warm water before bed, to warm your hands and feet.
- [ ] **قدم 3: Expose your hands and feet** · بدون تایمر: Make sure your feet and hands can be exposed from under the covers. Untuck the sheets at the foot and sides of the bed.
- [ ] **قدم 4: Skip socks** · بدون تایمر: Avoid wearing socks while you sleep, especially if you tend to wake in the middle of the night. People who run very cold at night may skip this recommendation.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Core body temperature`: Changes in core body temperature reflect and influence the circadian rhythm.
  - [ ] `Melatonin`: Core body temperature changes reflect and influence how much melatonin and other hormones are released.
  - [ ] `Thermoregulation`: Thermoregulation, the maintenance of core body temperature, is crucial for both falling and staying asleep.
  - [ ] `Deep and REM sleep`: Core temperature affects how much deep and REM sleep you get in a given night.

#### sleep-6 — Increase Your Core Body Temperature in the Final One to Two Hours of Sleep Before You Wake Up
*صفحهٔ شروع در PDF کتاب: 80*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Increase Your Core Body Temperature in the Final One to Two Hours of Sleep Before You Wake Up`
- [ ] **خلاصه**: Raise your core body temperature in the final one to two hours before you wake: program your heating to rise one to three degrees and keep warm clothing by your bed.
- [ ] **چرا (why)**: Raising core body temperature in the hours before waking increases the amount of REM sleep you get and helps you wake feeling energized.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Program the heating** · بدون تایمر: If your heating can be set to different times, program it to rise one to three degrees above your room temperature, starting one to two hours before your wake-up time.
- [ ] **قدم 2: Keep clothing by your bed** · بدون تایمر: Keep socks, sweats or even a knit cap by your bed.
- [ ] **قدم 3: Wake early, warm up, return to sleep** · بدون تایمر: If you wake one to two hours before your preferred wake-up time, or in the middle of the night to use the bathroom, put these on and go back to sleep until your preferred wake-up time.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Warming before waking`: Warming the core starting one to two hours before waking can leave you feeling more refreshed.
  - [ ] `Heat and sleep`: Hot temperatures are disruptive to falling and staying asleep, and the body tends not to adapt to them.
  - [ ] `REM sleep`: Raising core temperature before waking increases the amount of REM sleep you get.
  - [ ] `Waking energy`: Waking warm helps you lean into the day feeling energized.

#### sleep-7 — Nap (Correctly) to Offset Minor Sleep Deficits
*صفحهٔ شروع در PDF کتاب: 82*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Nap (Correctly) to Offset Minor Sleep Deficits`
- [ ] **خلاصه**: If you nap, keep it short: about fifteen to twenty minutes for an energy boost, and no more than about twenty minutes in general. Avoid late-day naps that interfere with your night's sleep.
- [ ] **چرا (why)**: Napping can increase focus and learning. Sleep spindles in early N2 sleep help process new learning, and a brief nap of about twenty minutes reaches N2 sleep.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Keep it short** · تایمر 20 دقیقه: If you need a nap, keep it to no more than about twenty minutes, and avoid naps longer than ninety minutes.
- [ ] **قدم 2: Avoid late naps** · بدون تایمر: Avoid late-day naps that interfere with your nighttime sleep. Note how groggy you feel afterward and whether you can still fall asleep at your regular bedtime.
- [ ] **قدم 3: Energy boost** · بدون تایمر: For an energy boost to sustain focus and drive for the rest of the day, aim for a fifteen- to twenty-minute nap. Five to ten minutes gives a mild boost that does not last long.
- [ ] **قدم 4: After heavy emotions** · بدون تایمر: After heavy emotions, such as from a loss, a rejection or an argument, aim for a longer nap, but no longer than ninety minutes. You may feel groggy after about forty-five minutes, because sleep is cut off before REM.
- [ ] **قدم 5: If you are sleep-deprived** · بدون تایمر: If you are sleep-deprived for any reason, a nap of thirty, sixty or even ninety minutes is fine. Avoid longer naps, which can split your circadian rhythm.
- [ ] **قدم 6: Consider NSDR instead** · بدون تایمر: If you have trouble falling asleep at night, consider non-sleep deep rest (NSDR) instead of napping.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `REM sleep`: Sufficient REM sleep matters for mental and physical health and for performance.
  - [ ] `Afternoon temperature shift`: It is normal to feel a bit sleepy in the afternoon as body temperature shifts.
  - [ ] `Sleep spindles`: Sleep spindles in early N2 sleep help process new learning, and a brief nap of about twenty minutes reaches N2 sleep.
  - [ ] `Napping views`: Experts disagree on napping; it is fine if you follow a few simple constraints, and no nap is needed if you do not crave one.

#### sleep-8 — Use Non-Sleep Deep Rest (NSDR) to Offset Sleep Deficits (and to Get Better at Falling and Staying Asleep at Night)
*صفحهٔ شروع در PDF کتاب: 88*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Use Non-Sleep Deep Rest (NSDR) to Offset Sleep Deficits (and to Get Better at Falling and Staying Asleep at Night)`
- [ ] **خلاصه**: Use non-sleep deep rest (NSDR) when you feel tired or have slept poorly. It can take as little as ten minutes; longer sessions of twenty to sixty minutes can be even more effective.
- [ ] **چرا (why)**: NSDR restores mental and physical vigor, is fast, safe and free, and there is evidence it can improve focus and learning. It is not meditation, breathwork or a nap; you stay awake without focusing on planning or action.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Do NSDR when tired** · تایمر 10 دقیقه: Do NSDR when you feel tired and need to restore mental and physical vigor. It takes as little as ten minutes; longer versions of twenty, thirty or even sixty minutes can be even more effective.
- [ ] **قدم 2: After a poor night** · بدون تایمر: If you did not get enough sleep the night before, do NSDR first thing in the morning. If you do not have time then, do it in the midmorning or afternoon; it will still help.
- [ ] **قدم 3: At night** · بدون تایمر: If you have trouble falling asleep, or wake in the night and cannot fall back asleep, do NSDR. It is far better than tossing and turning and worrying about the sleep you are not getting.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `NSDR`: NSDR is not meditation, breathwork or a nap: you stay awake while the body becomes extremely relaxed.
  - [ ] `Self-directed relaxation`: NSDR belongs to a category of techniques called self-directed relaxation and puts you in a unique brain state.
  - [ ] `Sleep deficit`: NSDR can help offset sleep deficits and improve falling and staying asleep at night.
  - [ ] `Vigor`: NSDR restores mental and physical vigor without sleep inertia.

#### sleep-9 — Consider Supplements to Support Sleep
*صفحهٔ شروع در PDF کتاب: 94*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Consider Supplements to Support Sleep`
- [ ] **خلاصه**: Consider a small supplement stack about thirty minutes before sleep, after behavioral tools: magnesium L-threonate or bisglycinate 145–250 mg, apigenin 50 mg, theanine 100–200 mg, and melatonin only 0.5–1.5 mg. Consult your physician first.
- [ ] **چرا (why)**: There is no pill to replace poor sleep habits, so behavioral tools come first. Supplements can interact with medicines, and product quality varies.
- [ ] **هشدار ایمنی**: Talk to a physician before taking any of these. Melatonin can be problematic for children and adolescents who are still growing; talk to a physician first. Some people experience digestive issues or gut discomfort with magnesium L-threonate.
- [ ] **قدم 1: Start with behavioral tools** · بدون تایمر: There is simply no pill to replace poor sleep habits. Try behavioral tools first.
- [ ] **قدم 2: Consult your physician** · بدون تایمر: Consult your physician to make sure any supplement is safe for you and does not interfere with medications you take. Buy supplements from reputable brands.
- [ ] **قدم 3: Magnesium, apigenin, theanine** · بدون تایمر: Take 145 to 250 mg of magnesium L-threonate or magnesium bisglycinate (interchangeable for sleep), 50 mg of apigenin, and 100 to 200 mg of theanine, about thirty minutes before sleep. Do not take theanine if you tend to have vivid dreams.
- [ ] **قدم 4: Melatonin, only at low doses** · بدون تایمر: Melatonin at 0.5 to 1.5 mg of rapid release, or sustained release, about thirty minutes before sleep. These are much lower doses of melatonin than you commonly see recommended.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Behavioral tools first`: Behavioral tools and environment changes come first; they carry no cost, cause no side effects, and often resolve persistent issues.
  - [ ] `Evidence`: The evidence for over-the-counter supplement sleep aids is difficult to parse.
  - [ ] `Interactions`: Supplements can interact with medicines and product quality varies, so discuss them with your doctor first.
  - [ ] `Melatonin dose`: Melatonin is used only at low doses of 0.5 to 1.5 mg, and only after talking with your doctor.

#### sleep-10 — Approach Prescription Sleep Drugs with Caution
*صفحهٔ شروع در PDF کتاب: 100*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Approach Prescription Sleep Drugs with Caution`
- [ ] **خلاصه**: If sleep problems persist after the behavioral and stress-management protocols, talk to your doctor; cognitive behavioral therapy has shown efficacy. Avoid prescription sleep aids unless your physician prescribes them as a last resort.
- [ ] **چرا (why)**: Prescription sleep aids can cause side effects such as confusion and daytime drowsiness, and some may harm sleep architecture and glymphatic function. Trazodone and DORAs appear safer, but dependence and withdrawal can still occur.
- [ ] **هشدار ایمنی**: Talk to your doctor before starting or stopping any prescription sleep aid. Dependence can develop, and withdrawal carries its own side effects.
- [ ] **قدم 1: Talk to your doctor** · بدون تایمر: If you are still struggling after the prior sleep protocols and the stress-management protocols, talk to your doctor. There may be an underlying health condition, or your sleep issues may warrant more intensive treatment.
- [ ] **قدم 2: Consider cognitive behavioral therapy** · بدون تایمر: Cognitive behavioral therapy has shown efficacy for sustained sleep disturbance.
- [ ] **قدم 3: Stay away from prescription sleep aids** · بدون تایمر: Stay away from prescription sleep aids if you can. They are best avoided unless your physician prescribes them as a last resort.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Prescription sleep aids`: Older sedatives such as benzodiazepines can be addictive, cause serious side effects, and have a hard withdrawal.
  - [ ] `Trazodone and DORAs`: Trazodone and DORAs appear safer than others, yet it is easy to become dependent on them once you begin.
  - [ ] `Talk to a doctor`: If sleep problems persist, talk to your doctor before using any sleep aid.
  - [ ] `Cognitive behavioral therapy`: Cognitive behavioral therapy has shown efficacy for sleep problems.

#### sleep-11 — Adjust Your Caffeine Schedule to Improve Your Sleep
*صفحهٔ شروع در PDF کتاب: 103*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Adjust Your Caffeine Schedule to Improve Your Sleep`
- [ ] **خلاصه**: Avoid caffeine in the eight to ten hours before bed, or twelve hours if you are sensitive. If you crash in the afternoon, try delaying your first caffeine thirty to ninety minutes after waking.
- [ ] **چرا (why)**: Caffeine is a stimulant with a long half-life. Even people who fall asleep after drinking coffee may not be getting their best sleep.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Set a caffeine cutoff** · بدون تایمر: Avoid caffeine in the eight to ten hours before bed. Caffeine should be avoided late in the day, especially if you have trouble falling asleep.
- [ ] **قدم 2: Adjust for sensitivity** · بدون تایمر: Some people who are especially caffeine sensitive may need to avoid caffeine in the twelve hours before bedtime.
- [ ] **قدم 3: Delay the morning caffeine** · بدون تایمر: If you tend to experience an energy crash in the afternoon despite sleeping well, consider delaying caffeine until thirty to ninety minutes after waking up.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Caffeine`: Caffeine is a stimulant with a long half-life; people who fall asleep after coffee may not be getting their best sleep.
  - [ ] `Adenosine`: Caffeine is an adenosine antagonist: it parks in adenosine receptors and masks sleep pressure without removing it.
  - [ ] `Sleep pressure`: Adenosine builds up through the day, creating the homeostatic sleep drive.
  - [ ] `Sleep quality`: Caffeine taken late in the day can reduce sleep quality even when you do fall asleep.

#### sleep-12 — Avoid Alcohol Within Eight Hours Before Sleep
*صفحهٔ شروع در PDF کتاب: 110*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Avoid Alcohol Within Eight Hours Before Sleep`
- [ ] **خلاصه**: Do not use alcohol as a sleep aid. If you drink, avoid alcohol within eight hours of the time you plan to sleep.
- [ ] **چرا (why)**: Alcohol severely disrupts the sequence of sleep. It reduces both deep sleep and REM sleep, so even if it helps you fall asleep, sleep quality suffers. Zero is better than any.
- [ ] **هشدار ایمنی**: Do not drink if you are driving, experiencing any kind of dependency, or too young to drink. Adolescents are at particular risk of turning to alcohol as a sleep aid.
- [ ] **قدم 1: Do not use alcohol as a sleep aid** · بدون تایمر: Alcohol should not be used as a sleep aid. Even if you sleep seven to eight hours after drinking, it reduces deep sleep and REM sleep.
- [ ] **قدم 2: Avoid alcohol within eight hours** · بدون تایمر: If you drink, avoid alcohol within eight hours of the time you plan to be asleep. This reduces the amount of alcohol in your body by bedtime.
- [ ] **قدم 3: If you drink close to bedtime** · بدون تایمر: Drink sufficient water before going to sleep and after waking, and take electrolytes if you can.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Alcohol as a sedative`: Alcohol is a sedative that decreases the time it takes to fall asleep.
  - [ ] `REM sleep`: During the first half of the night, alcohol suppresses REM sleep and delays reaching the REM sleep you do get.
  - [ ] `Deep sleep`: Alcohol reduces deep sleep as well as REM sleep, so sleep quality suffers even when it helps you fall asleep.
  - [ ] `Zero is better`: Zero to two drinks a week is considered fine for nonalcoholic adults without confounding medical issues, but zero is better than any.

#### sleep-13 — Avoid Cannabis as a Sleep Aid
*صفحهٔ شروع در PDF کتاب: 114*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Avoid Cannabis as a Sleep Aid`
- [ ] **خلاصه**: Do not use cannabis to fall asleep or to return to sleep after night wakings. Cannabis potently reduces REM sleep. Any CBD benefit for sleep is mainly due to reduced anxiety, and higher doses act as a sedative.
- [ ] **چرا (why)**: Cannabis potently reduces REM sleep. Some evidence exists for CBD and sleep, but its effects are mainly due to reduced anxiety it causes.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Do not use cannabis for sleep** · بدون تایمر: Do not use cannabis specifically for sleep. It should not be used to facilitate falling asleep or returning to sleep after night wakings.
- [ ] **قدم 2: Understand CBD** · بدون تایمر: CBD at higher dosages, such as 160 mg or more, is more of a sedative. The dose that works as a sleep aid varies with body weight and other factors.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `THC`: THC (delta-9-tetrahydrocannabinol) is the main psychoactive chemical in cannabis.
  - [ ] `CBD`: CBD's benefit for sleep is mainly due to reduced anxiety; at 160 mg or more it is more of a sedative.
  - [ ] `REM sleep`: Cannabis potently reduces REM sleep.
  - [ ] `Dose`: The CBD dose that is an effective sleep aid varies, so it is not a simple fixed amount.

#### sleep-14 — Avoid Screens Within an Hour or More Before Bedtime
*صفحهٔ شروع در PDF کتاب: 118*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Avoid Screens Within an Hour or More Before Bedtime`
- [ ] **خلاصه**: Keep screens out of the bedroom at night, and avoid electronic information for at least an hour before bed. If you use a screen before sleep, dim it or use its red mode.
- [ ] **چرا (why)**: Light from phones and other screens can disrupt your circadian clock. Blue light in particular poses a risk to sleep, and LED screens can interrupt melatonin production.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Keep screens out of the bedroom** · بدون تایمر: Avoid screens in the bedroom at night. This includes phones, laptops, tablets and TV screens.
- [ ] **قدم 2: Avoid information in the last hour** · بدون تایمر: Avoid consuming information on an electronic device within an hour, at least, of bedtime.
- [ ] **قدم 3: Dim the screen** · بدون تایمر: If you read or watch content on a screen in the hour before sleep, dim the screen: lower the brightness and/or activate the red screen function.
- [ ] **قدم 4: Blocking glasses** · بدون تایمر: You can also wear blue and green (short-wavelength) blocking glasses.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [x] `Screen use before bed`: A 2011 National Sleep Foundation poll found that 90 percent of respondents used a screen in the hour before bed. **منطبق:** کتاب (صفحهٔ ۱۱۸) نظرسنجی ۲۰۱۱ و ۹۰ درصد را ذکر می‌کند.
  - [ ] `Blue light`: Blue light in particular poses a risk to sleep, and LED screens can interrupt melatonin production.
  - [ ] `Dim and red modes`: Lower the screen brightness or activate the red screen function in the hour before sleep.
  - [ ] `Blocking glasses`: Blue and green (short-wavelength) blocking glasses are an option when screens cannot be avoided.

#### sleep-15 — A Tip Sheet for Avoiding Jet Lag
*صفحهٔ شروع در PDF کتاب: 121*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `A Tip Sheet for Avoiding Jet Lag`
- [ ] **خلاصه**: Use light, caffeine and exercise to shift your body clock before, during and after travel. Eastward travel means shifting earlier, and westward travel means shifting later.
- [ ] **چرا (why)**: Five factors shift the circadian clock: light, temperature, meal times, exercise and social factors, in descending order of influence. Light timing relative to your temperature minimum is the key tool.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Before traveling east** · بدون تایمر: Starting two days before you leave, wake thirty to forty-five minutes earlier than usual and view bright sunlight or bright artificial light as soon as you wake. Drink caffeine early, and exercise within sixty minutes of the new earlier wake-up time.
- [ ] **قدم 2: Before traveling west** · بدون تایمر: Shift everything thirty to forty-five minutes later: a slightly later wake-up time, caffeine and workouts. Still avoid caffeine in the eight to ten hours before bedtime, and view bright artificial light one to two hours after sunset.
- [ ] **قدم 3: Time your light to your temperature minimum** · بدون تایمر: Your temperature minimum occurs about two hours before your usual wake-up time. Bright light in the one to two hours after it shifts your clock earlier, which suits eastward travel. Bright light in the one to two hours before it shifts your clock later, which suits westward travel.
- [ ] **قدم 4: Eat on the local schedule** · بدون تایمر: When you arrive, eat breakfast, lunch and dinner at the local times, even if you are not hungry. The sooner you get on the local meal schedule, the better.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Temperature minimum`: Time your light exposure by knowing your temperature minimum; this is the real power tool to shift your clock fast.
  - [ ] `Circadian clock`: Five factors shift the circadian clock: light, temperature, meal times, exercise and social factors, in descending order of influence.
  - [ ] `Jet lag`: Your SCN stays entrained to where you have been for the prior week, so you cannot simply adopt the local schedule.
  - [ ] `Meal times`: Meal times are the third factor in shifting the clock, after light and temperature.

### ورزش (exercise)

#### ex-1 — Walk as Much as Possible Each Day
*صفحهٔ شروع در PDF کتاب: 150*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Walk as Much as Possible Each Day`
- [ ] **خلاصه**: Walk as much as you can each day. Walk for five to ten minutes after meals, and walk or pace for at least five minutes for every thirty minutes of sitting or standing. Seven thousand steps a day is a good goal, and ten thousand is even better.
- [ ] **چرا (why)**: Walking after meals is when its health benefits are amplified, and breaking up long periods of sitting with movement is part of the same approach. Step counters are helpful but not necessary.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Walk after meals** · تایمر 5 دقیقه: Walk for five to ten minutes after meals, when the health benefits of this activity are amplified.
- [ ] **قدم 2: Break up sitting** · تایمر 5 دقیقه: Walk or pace for at least five minutes for every thirty minutes of sitting or standing.
- [ ] **قدم 3: Consider a walk-and-work desk** · بدون تایمر: If you need to be at a desk for long stretches, a sit-stand desk may be a good investment. Even better is a walk-and-work desk with a treadmill that fits below.
- [ ] **قدم 4: Track your steps** · بدون تایمر: Seven thousand steps per day is a good goal, and ten thousand is even better. Accelerometers, step counters or your phone can help you keep track, but are not necessary.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `AMPK`: AMPK, an enzyme involved in movement, stimulates glucose uptake into muscle cells.
  - [ ] `Walking`: Walking has been linked to reduced risks of depression, diabetes and cardiovascular disease, and walking is the bedrock of a healthy lifestyle.
  - [ ] `Sitting`: Walking or pacing for at least five minutes for every thirty minutes of sitting or standing counters long periods of sitting.
  - [ ] `Daily steps`: Seven thousand steps per day is a good goal, and ten thousand is even better.

#### ex-2 — Resistance Train Three Times per Week
*صفحهٔ شروع در PDF کتاب: 158*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Resistance Train Three Times per Week`
- [ ] **خلاصه**: Do resistance training three times every seven days, with sessions of about sixty minutes: 4 to 9 work sets per muscle group, 2 to 3 exercises per muscle group, and 6 to 10 reps for compound exercises or 8 to 15 for isolation exercises, taken to failure.
- [ ] **چرا (why)**: Resistance training builds strength and muscle through progressive overload. Sixty to eighty minutes of effortful, highly focused work sets is more than enough; hard training that goes longer tends to be more fatiguing than is conducive for recovery.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Plan three sessions a week** · بدون تایمر: Follow a weekly template with three resistance training sessions every seven days: lower body on one day, torso on another, and shoulders, arms and core on a third. Cardiovascular training and rest fill the other days.
- [ ] **قدم 2: Warm up** · تایمر 5 دقیقه: Begin with a brief whole-body warm-up of about five minutes, then one to three warm-up sets per exercise. Most people do fifteen to twenty reps on the first warm-up set, then add resistance for fewer reps.
- [ ] **قدم 3: Choose compound and isolation exercises** · بدون تایمر: For each major muscle group, do at least one compound (multi-joint) exercise and one isolation (one-joint) exercise. A third compound movement can be added if needed.
- [ ] **قدم 4: Work sets** · بدون تایمر: Do 2 to 3 work sets per exercise, usually 2, with 4 to 9 total work sets per muscle group. Aim for failure after 6 to 10 reps for compound exercises or 8 to 15 reps for isolation exercises. Rest 2 to 5 minutes between work sets; compound exercises typically get 3 to 5 minutes and isolation exercises 90 seconds to 3 minutes.
- [ ] **قدم 5: Progressive overload** · بدون تایمر: Once you can perform 10 reps of a compound exercise, or 10 to 15 of an isolation exercise, in perfect form, increase the weight for that exercise in the next workout.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Muscle`: Resistance training builds strength and muscle, with work sets taken close to failure.
  - [ ] `Progressive overload`: Once you can perform 10 reps of a compound exercise, increase the weight in the next workout.
  - [ ] `Compound exercise`: Each major muscle group gets at least one compound (multi-joint) exercise.
  - [ ] `Isolation exercise`: Each major muscle group also gets at least one isolation (one-joint) exercise.

#### ex-3 — Do Cardiovascular Training Three Times per Week
*صفحهٔ شروع در PDF کتاب: 191*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Do Cardiovascular Training Three Times per Week`
- [ ] **خلاصه**: Do cardiovascular training three times per week, with three sessions of different intensity: a long, low-intensity session of 45 to 75 minutes; a moderate session of 25 to 30 minutes; and a brief, high-intensity session of 6 to 17 minutes.
- [ ] **چرا (why)**: Each cardiovascular session targets a different adaptation, and intensity is scaled inversely with duration: the long session is low intensity and the brief session is high intensity.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Long, low-intensity session** · تایمر 45 دقیقه: Day 1: cardiovascular training for 45 to 75 minutes at low intensity.
- [ ] **قدم 2: Moderate session** · تایمر 25 دقیقه: Day 5: cardiovascular training for 25 to 30 minutes at moderate intensity.
- [ ] **قدم 3: Brief, high-intensity session** · تایمر 6 دقیقه: Day 6: cardiovascular training for 6 to 17 minutes at high intensity.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Cardiovascular adaptation`: Cardio increases the heart's efficiency in delivering blood and oxygen, and triggers capillary growth in muscles.
  - [ ] `Intensity`: Intensity is scaled inversely with duration: long sessions are low intensity and brief sessions are high intensity.
  - [ ] `Session duration`: Three sessions a week last about 45 to 75, 25 to 30, and 6 to 17 minutes.
  - [ ] `Specific adaptation`: Each of the three sessions is planned to stimulate a different specific adaptation.

#### ex-4 — Incorporate Brief Mobility and Flexibility Work Two to Four Times per Week
*صفحهٔ شروع در PDF کتاب: 202*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Incorporate Brief Mobility and Flexibility Work Two to Four Times per Week`
- [ ] **خلاصه**: Do four mobility movements for about ten minutes, two to four times a week: a deep sumo squat with torso twist, a knee behind the glutes stretch, a reverse tabletop, and the Founder pose.
- [ ] **چرا (why)**: Wrist, back, knee, hip and shoulder injuries are common. The movements described here help ensure mobility in those areas.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Deep sumo squat, torso twist and look up** · بدون تایمر: Set your feet a few inches wider than your shoulders and squat as far as you can. Place your elbows against the insides of your knees, bring your hands to prayer position, twist your torso and look up at your index finger for three to ten seconds. Repeat three times for each side.
- [ ] **قدم 2: Knees behind your glutes** · بدون تایمر: In a standing lunge, bend the front knee and keep the rear leg straight or a bit bent, focusing on stretching the hip flexors of the rear leg. Repeat for each side three times.
- [ ] **قدم 3: Reverse tabletop** · بدون تایمر: Sit with your feet in front of you, knees bent and palms down beside your hips. Slowly push your pelvis up so the tops of your legs and torso are parallel to the floor, with your knees at a 90-degree angle.
- [ ] **قدم 4: Founder pose** · بدون تایمر: Stand with your feet a bit wider than your shoulders, toes pointing slightly out, and stand as tall as you can. This pose emphasizes the hamstrings, glutes, lower and upper back, and thoracic muscles.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Mobility`: Four movements target the wrist, back, knee, hip and shoulder areas where injuries are common.
  - [ ] `Range of motion`: Full-range resistance training can be as effective as static stretching for flexibility and mobility.
  - [ ] `Hip flexors`: The knee-behind-the-glutes movement stretches the hip flexors at the top of the back leg.
  - [ ] `Shoulder extension`: Desk work and forward-leaning posture make shoulder tightness and neck and back pain more likely.

### مدیریت استرس (stress)

#### stress-1 — Do One to Three Physiological Sighs to Reduce Stress Fast
*صفحهٔ شروع در PDF کتاب: 222*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Do One to Three Physiological Sighs to Reduce Stress Fast`
- [ ] **خلاصه**: Breathe in through the nose until the lungs are full, take a second sharp inhale through the nose, then exhale slowly through the mouth until the lungs are empty. Repeat up to three times in succession, as needed.
- [ ] **چرا (why)**: Breathing and state of mind influence each other, and specific breathing patterns connect to the brainstem circuits that modulate norepinephrine release. The physiological sigh is a fast and effective way to deliberately calm down.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Inhale through the nose** · بدون تایمر: Inhale deeply through the nose until the lungs are full; the belly should expand while you inhale.
- [ ] **قدم 2: Second sharp inhale** · بدون تایمر: Inhale sharply a second time through the nose to maximally inflate the lungs.
- [ ] **قدم 3: Slow exhale** · بدون تایمر: Exhale slowly through the mouth until the lungs are empty.
- [ ] **قدم 4: Repeat if needed** · بدون تایمر: Repeat this in-in-out pattern up to three times in succession, as needed to reduce your level of autonomic arousal.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Physiological sigh`: Breathing and state of mind influence each other, and one physiological sigh often does the trick.
  - [ ] `Norepinephrine`: Norepinephrine is released from the locus coeruleus to make us alert, and specific breathing patterns connect to that release.
  - [ ] `Brainstem`: Neurons in the brainstem that control breathing also extend down into the spinal cord.
  - [ ] `Locus coeruleus`: Norepinephrine is released from specific brain locations, including the locus coeruleus.

#### stress-2 — Use Deliberate Cold Exposure to Raise Your Stress Threshold
*صفحهٔ شروع در PDF کتاب: 229*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Use Deliberate Cold Exposure to Raise Your Stress Threshold`
- [ ] **خلاصه**: Put yourself in uncomfortably cold water three to seven times per week, as a cold shower or an ice bath. Choose either a timed session of one to three minutes or a count of mental "walls" to climb over.
- [ ] **چرا (why)**: Deliberate cold exposure increases your stress threshold rather than only reducing the intensity of the stress response. For most people, somewhere between 40 and 50 degrees Fahrenheit works well.
- [ ] **هشدار ایمنی**: Staying in the cold much longer than the protocol describes could be unsafe. Wait at least six hours after resistance training before deliberate cold exposure, or do it before training, or on another day. Never do cyclic hyperventilation before or during deliberate cold exposure, or near water.
- [ ] **قدم 1: Choose the cold water** · بدون تایمر: Use a cold shower or an ice bath. The water should be uncomfortably cold: enough to trigger the impulse to get out, but safe for up to three minutes.
- [ ] **قدم 2: Choose the duration** · تایمر 3 دقیقه: Option A: a timed session of one to three minutes. Option B: decide in advance a number of "walls" to climb over, where each wall is a moment you feel the impulse to exit and stay instead.
- [ ] **قدم 3: Frequency** · بدون تایمر: Do this three to seven times per week. If the water burns or causes a headache, it is probably too cold.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Stress threshold`: Deliberate cold exposure increases your stress threshold rather than only reducing the stress response.
  - [ ] `Norepinephrine`: One study found that full-body immersion in water at about 57 degrees Fahrenheit for one hour raised norepinephrine more than fivefold.
  - [ ] `Dopamine`: Dopamine is released in the brain and body and changes the activity of neural circuits along with norepinephrine.
  - [ ] `Metabolism claims`: The data are not strong enough to support claims that cold exposure increases metabolism.

#### stress-3 — Do Non-Sleep Deep Rest (NSDR) to Buffer Against Stress
*صفحهٔ شروع در PDF کتاب: 88*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Do Non-Sleep Deep Rest (NSDR) to Buffer Against Stress`
- [ ] **خلاصه**: Do a non-sleep deep rest (NSDR) session of ten to thirty minutes. Sit or, ideally, lie down in a quiet place and listen to a scripted session. Ideally do it once per day.
- [ ] **چرا (why)**: NSDR is particularly potent for limiting unhealthy stress. It restores mental and physical energy without sleep inertia, and it can be especially useful during high-stress periods that last weeks or longer.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Find a quiet place** · بدون تایمر: Sit or, ideally, lie down in a quiet place.
- [ ] **قدم 2: Listen to a scripted session** · تایمر 10 دقیقه: Play a scripted NSDR session for ten to thirty minutes.
- [ ] **قدم 3: Repeat daily** · بدون تایمر: Ideally do NSDR once per day. It is beneficial to reduce stress at any point, and it is especially useful in high-stress periods.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `NSDR session`: An NSDR session lasts ten to thirty minutes, sitting or lying in a quiet place with a scripted audio.
  - [ ] `Sleep inertia`: NSDR restores mental and physical energy without creating sleep inertia grogginess.
  - [ ] `High-stress periods`: NSDR is especially useful in high-stress periods lasting weeks or longer, such as intense work or school, or deadlines.
  - [ ] `Unhealthy stress`: NSDR is particularly potent for limiting unhealthy stress.

#### stress-4 — Do a Micro Meditation Immediately After Waking Up
*صفحهٔ شروع در PDF کتاب: 247*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Do a Micro Meditation Immediately After Waking Up`
- [ ] **خلاصه**: Do a five-minute daily meditation, ideally before getting out of bed in the morning. If you feel an urge to get up before five minutes have passed, stay put.
- [ ] **چرا (why)**: Mindfulness-based meditation practices buffer against stress and anxiety, which share an elevated sympathetic tone that exceeds the demands of the stressor. The aim is not to clear the mind but to build the capacity to sit with the stress that meditation itself can trigger.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Sit for five minutes** · تایمر 5 دقیقه: Practise a five-minute meditation, ideally before getting out of bed.
- [ ] **قدم 2: Stay with the urge to get up** · بدون تایمر: If you feel an urgency to get out of bed before five minutes have elapsed, stay put.
- [ ] **قدم 3: Practise sitting with stress** · بدون تایمر: Let the session build resilience: sit with the stress that meditation can trigger, rather than trying to clear your mind.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Meditation`: Mindfulness-based meditation practices buffer against stress and anxiety.
  - [ ] `Sympathetic tone`: Stress and anxiety share an elevated sympathetic tone that exceeds the demands of the stressor.
  - [ ] `Autonomic nervous system`: The autonomic nervous system has two arms: the parasympathetic and the sympathetic nervous systems.
  - [ ] `Anxiety`: Even brief daily sessions reduce anxiety; the aim is to build the capacity to sit with stress that meditation can trigger.

#### stress-5 — Boost Your Morning Cortisol and Catecholamine Peak
*صفحهٔ شروع در PDF کتاب: 250*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Boost Your Morning Cortisol and Catecholamine Peak`
- [ ] **خلاصه**: Stack three to four of the morning triggers that raise cortisol and catecholamines: bright light, hydration and caffeine, morning exercise, and a cold exposure or cyclic hyperventilation. Limit these triggers at night.
- [ ] **چرا (why)**: Cortisol and the catecholamines adrenaline and norepinephrine are often thought of as stress chemicals. Stacking morning triggers can raise the morning cortisol and catecholamine peak. Dopamine is the third catecholamine.
- [ ] **هشدار ایمنی**: Never do cyclic hyperventilation before or during deliberate cold exposure, near water, while driving, operating machinery, or doing anything that demands attention. Licorice root and grapefruit can raise blood pressure or cause fluid retention at high doses; use the minimal effective dose and consult your doctor first.
- [ ] **قدم 1: Get bright light** · تایمر 10 دقیقه: Get bright light, ideally sunlight, in your eyes for about ten minutes as soon as possible after waking. If you wake before sunrise, wait for the sun or use a 10,000 lux light.
- [ ] **قدم 2: Hydrate and have caffeine** · بدون تایمر: Drink 16 to 32 ounces of water and consume caffeine within the first two hours of your day: 100 to 400 mg depending on body weight and tolerance. A strong cup of coffee or yerba maté has 150 to 200 mg.
- [ ] **قدم 3: Exercise in the morning** · بدون تایمر: Do cardiovascular or resistance training within the first two to three hours of waking, the closer to waking the better. If you cannot, take a brief walk, do jumping jacks, skip rope, or light calisthenics for five to ten minutes.
- [ ] **قدم 4: Cold exposure before training** · تایمر 3 دقیقه: Do one of the deliberate cold exposure protocols, which takes one to three minutes, before resistance training rather than after. A cold shower also works.
- [ ] **قدم 5: Alternative: cyclic hyperventilation** · تایمر 1 دقیقه: Do 25 to 30 deep, vigorous inhales through the nose, each followed by a passive exhale through the mouth. Then exhale fully and hold for 30 to 60 seconds. Repeat for two to three more rounds.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Cortisol`: Cortisol is involved in the stress response, but it is essential to health and energy and is not purely a stress chemical.
  - [ ] `Catecholamines`: The catecholamines are adrenaline, norepinephrine and dopamine.
  - [ ] `Adrenal release`: Adrenaline and cortisol are released from the adrenal glands.
  - [ ] `Dopamine`: Dopamine escaped the stress-chemical label but is usually thought of as purely a pleasure chemical, which is also incorrect.

#### stress-6 — Consider Specific Supplements to Help Offset Excessive Stress
*صفحهٔ شروع در PDF کتاب: 260*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Consider Specific Supplements to Help Offset Excessive Stress`
- [ ] **خلاصه**: Consider a combination of supplements for severe or prolonged stress: ashwagandha, L-theanine, phosphatidylserine, or rhodiola rosea. Behavioral protocols remain the foundation, and consult a physician before taking any of them.
- [ ] **چرا (why)**: These supplements can increase parasympathetic activation and reduce sympathetic activation, directly or indirectly. They may help during periods such as two or three nights of poor sleep due to emotional strain, or when behavioral changes are not enough.
- [ ] **هشدار ایمنی**: Consult a physician before using these supplements, and make sure there is no dangerous interaction and that the product is reliable. Do not take ashwagandha above 600 mg per day for more than a few weeks without taking at least a few weeks off. Choose products with third-party testing.
- [ ] **قدم 1: Ashwagandha** · بدون تایمر: 200 to 300 mg, one to two times per 24 hours, taken only in the afternoon and/or evening.
- [ ] **قدم 2: L-theanine** · بدون تایمر: 100 mg or 200 mg, one to three times per day. If you drink caffeine regularly or are under unusually high stress, take it with your caffeine.
- [ ] **قدم 3: Phosphatidylserine** · بدون تایمر: 400 to 800 mg once per day, anytime after 4:00 p.m.
- [ ] **قدم 4: Rhodiola rosea** · بدون تایمر: 200 mg, once or twice per day.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Ashwagandha`: Ashwagandha: 200 to 300 mg, one to two times per 24 hours, taken only in the afternoon and/or evening.
  - [ ] `L-theanine`: L-theanine: 100 mg or 200 mg, one to three times per day; if you drink caffeine regularly, take it with your caffeine.
  - [ ] `Phosphatidylserine`: Phosphatidylserine: 400 to 800 mg once per day, anytime after 4:00 p.m.
  - [ ] `Rhodiola rosea`: Rhodiola rosea: 200 mg, once or twice per day.

### تغذیه (nutrition)

#### nut-1 — 90 Percent or More of the Food You Eat Should Be Unprocessed or Minimally Processed
*صفحهٔ شروع در PDF کتاب: 303*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `90 Percent or More of the Food You Eat Should Be Unprocessed or Minimally Processed`
- [ ] **خلاصه**: Center meals and snacks on single-ingredient, non-processed foods. Avoid packaged multi-ingredient foods and sugary sauces, keep nut butters moderate, and choose plain dairy.
- [ ] **چرا (why)**: Eating whole, minimally processed foods is linked to disease prevention, longevity, cognition, mood, energy and healthy weight management. Processed foods are linked to obesity, high blood pressure, heart disease, gastrointestinal disorders and cancer.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Eat single-ingredient foods** · بدون تایمر: Eat and cook with single-ingredient, non-processed foods such as meat, fish, eggs, poultry, fruit, vegetables, rice, lentils, beans, oatmeal, pasta, olive oil, avocado oil and, in small portions, butter. Spices, seasonings and salt are fine.
- [ ] **قدم 2: Avoid packaged foods** · بدون تایمر: Avoid ready-to-eat packaged foods and most pre-packaged sauces and condiments, which typically contain a fair amount of added sugar. Read nutrition labels.
- [ ] **قدم 3: Keep nut butters moderate** · بدون تایمر: Consume nut butters in moderation. Some contain processed oils and added sugar. If you are trying to lose body fat, abstain from nut butters entirely.
- [ ] **قدم 4: Choose plain dairy** · بدون تایمر: Eat full-fat yogurt, cottage cheese and other dairy in plain flavors. For taste, add fruit, a drizzle of honey, or a pinch of cinnamon rather than added sugar.
- [ ] **واژه‌های بخش علم** (3 مورد):
  - [ ] `Ultra-processed foods`: There is plenty of evidence linking ultra-processed foods with heart disease, type 2 diabetes, obesity, depression and impaired sleep.
  - [ ] `Processed foods and health`: Processed foods are linked to obesity, high blood pressure, heart disease, gastrointestinal disorders and cancer.
  - [ ] `Gut health`: Whole foods support a healthy gut, and the gut microbiome is a focal point of current health research.

#### nut-2 — Stay Hydrated
*صفحهٔ شروع در PDF کتاب: 6*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Stay Hydrated`
- [ ] **خلاصه**: Drink 18 to 24 ounces of water on waking, and about 80 ounces across the first ten hours of the day. Add water during exercise using the Galpin Equation.
- [ ] **چرا (why)**: Water is essential for every biological process. Hydrating properly can immediately improve energy, focus and general well-being; hydration is rarely discussed compared with dehydration.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Water on waking** · بدون تایمر: Drink 18 to 24 ounces of water first thing in the morning, before anything else, including coffee or other caffeine.
- [ ] **قدم 2: Spread water across the day** · بدون تایمر: Aim for about 80 ounces, roughly 2.4 liters, across the first ten hours of the day. You do not need 8 ounces every hour; the earlier in the day the better.
- [ ] **قدم 3: Ease off before bed** · بدون تایمر: Avoid a lot of water in the hours before bedtime, so you wake as infrequently as possible to use the bathroom.
- [ ] **قدم 4: Water during exercise** · بدون تایمر: Galpin Equation: body weight in pounds divided by 30 gives the ounces to drink every 15 to 20 minutes of workout time. For a 150-pound person, that is 5 ounces every 15 to 20 minutes.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Hydration`: Hydration can immediately improve energy, focus and well-being, and it is rarely discussed compared with dehydration.
  - [ ] `Water in biology`: Water is essential for every biological process we need in order to live and function.
  - [ ] `Body water`: By one estimate, an adult human is about 62 percent water.
  - [ ] `Hydration beyond heat`: Hydration matters not only in hot or dry environments, and under-hydration reduced performance in small studies.

#### nut-3 — Eat High CP:C Ratio Protein at Each Full Meal
*صفحهٔ شروع در PDF کتاب: 316*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Eat High CP:C Ratio Protein at Each Full Meal`
- [ ] **خلاصه**: Eat 30 to 50 grams of high complete-protein-to-calorie-ratio food at each meal or snack. Aim for about 1 gram of protein per pound of body weight per day.
- [ ] **چرا (why)**: Complete proteins contain all nine amino acids that the body cannot make itself. The body uses them to maintain a healthy immune system, produce certain hormones, and maintain and increase muscle mass.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: 30 to 50 grams per eating occasion** · بدون تایمر: Include 30 to 50 grams of high complete-protein-to-calorie-ratio foods at each meal or snack.
- [ ] **قدم 2: Daily goal** · بدون تایمر: Aim for a daily total of about 1 gram of protein per pound of body weight. This is the cornerstone of your diet.
- [ ] **قدم 3: Choose high CP:C sources** · بدون تایمر: Poultry, lean red meat, fish and shellfish are the best sources for animal-based diets. Eggs, whey protein, plain full-fat Greek yogurt and cottage cheese also work. Plant options include beans with rice, lentils, soy, seitan and quinoa, which have a less favorable ratio.
- [ ] **قدم 4: Limit nut butters** · بدون تایمر: Nuts, nut butters and most cheeses are calorie dense and are not high-quality protein sources. If you eat nut butter, limit it to a few tablespoons per week, with only nuts and salt as ingredients.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Amino acids`: The human body needs twenty amino acids, and nine of them cannot be made by the body.
  - [ ] `Complete proteins`: Foods that contain all nine essential amino acids are called complete proteins.
  - [ ] `Muscle`: These proteins help the body maintain and increase muscle mass.
  - [ ] `Immune system`: Complete proteins help maintain a healthy immune system, produce certain hormones, and maintain muscle mass.

#### nut-4 — Choose Fibrous Vegetables and (Some) Fruit as Your Major Sources of Carbohydrates
*صفحهٔ شروع در PDF کتاب: 320*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Choose Fibrous Vegetables and (Some) Fruit as Your Major Sources of Carbohydrates`
- [ ] **خلاصه**: Make vegetables the second major foundation of your diet and fruit the third. Aim for at least 35 g of fiber a day for men and at least 25 g a day for women.
- [ ] **چرا (why)**: Vegetables and fruit provide vitamins, minerals and flavonoids. Fiber comes in insoluble, soluble and prebiotic forms, each with its own role, and higher fiber intake is linked to a lower risk of metabolic syndrome and coronary heart disease.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Vegetables as the second foundation** · بدون تایمر: Build meals around vegetables, the second major foundation of your diet.
- [ ] **قدم 2: Fruit as the third foundation** · بدون تایمر: Add fruit as the third major foundation of your diet.
- [ ] **قدم 3: Fiber targets and sources** · بدون تایمر: Aim for at least 35 g of fiber a day for men and at least 25 g for women. Vary your sources: root vegetables and fruit with edible seeds for insoluble fiber; avocados, carrots and Brussels sprouts for soluble fiber; apples, asparagus, onions and garlic for prebiotic fiber.
- [ ] **قدم 4: Chew vegetables well** · بدون تایمر: Chew vegetables well so they digest properly.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Fiber types`: Fiber comes in insoluble, soluble and prebiotic forms, and we need all three.
  - [ ] `Soluble fiber`: Soluble fiber dissolves in water.
  - [ ] `Insoluble fiber`: Insoluble fiber does not dissolve in water and is present in root vegetables and fruits with edible seeds; it helps with stool formation.
  - [ ] `Prebiotic fiber`: Prebiotic fiber feeds the bacteria in the gut.

#### nut-5 — Consume Healthy Fats as Part of Most Meals and Snacks
*صفحهٔ شروع در PDF کتاب: 325*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Consume Healthy Fats as Part of Most Meals and Snacks`
- [ ] **خلاصه**: Make most of your fat unsaturated, using olive oil and avocado oil, and include omega-3 fats from fatty ocean fish or supplements.
- [ ] **چرا (why)**: Fat was feared for decades on the basis of history more than science. Low-fat products often replaced nutritious fats with ultra-processed foods that were worse than the fat they replaced.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Mostly unsaturated fats** · بدون تایمر: Most of your fat intake should come from unsaturated fats, such as olives, avocados, olive oil and avocado oil.
- [ ] **قدم 2: Cook and dress with olive oil** · بدون تایمر: Cook with olive oil and use it for salad dressing. For recipes that need a higher smoke point, use avocado oil.
- [ ] **قدم 3: Include omega-3 fats** · بدون تایمر: Eat omega-3 polyunsaturated fats from fatty ocean fish such as salmon with the skin, or from fish oil and krill supplements. See Nutrition Protocol 7.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Unsaturated fats`: Fats are broadly divided into saturated and unsaturated, and most of your fat should be unsaturated.
  - [ ] `Olive oil`: Olive oil is on the list of healthy foods, next to salmon, eggs and vegetables.
  - [ ] `Omega-3 fats`: Omega-3 polyunsaturated fats are present in fatty ocean fish, such as salmon with the skin.
  - [ ] `Fear of fat`: Fat was feared largely on the basis of history; low-fat products often replaced fat with ultra-processed foods.

#### nut-6 — Consume Low-Sugar Fermented Foods
*صفحهٔ شروع در PDF کتاب: 330*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Consume Low-Sugar Fermented Foods`
- [ ] **خلاصه**: Eat two to four servings of low-sugar fermented foods per day, such as sauerkraut, kimchi, kefir, miso or natto, to support a healthy gut microbiome.
- [ ] **چرا (why)**: The gut microbiome is shaped by diet, environment and exercise, and it supports all bodily functions, including brain function through the gut-brain axis.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Two to four servings daily** · بدون تایمر: Eat two to four servings of low-sugar fermented foods per day.
- [ ] **قدم 2: Choose refrigerated options** · بدون تایمر: Choose foods such as sauerkraut, kimchi, pickles in brine that require refrigeration, kefir, low-sugar kombucha, miso and natto.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Microbiome and diet`: The specific makeup of the microbiome, including its diversity, changes according to diet and environment.
  - [ ] `Gut-brain axis`: The gut-brain axis is the connection between cells in the digestive tract and specific areas of the brain.
  - [ ] `Exercise and microbiome`: Exercise also affects the microbiome, and moderate-to-high-intensity exercise has been studied for this effect.
  - [ ] `Fermented foods`: Low-sugar fermented foods such as sauerkraut or kimchi promote microbiome health.

#### nut-7 — Consume Fatty Ocean Fish and/or Consider Omega-3 Supplements
*صفحهٔ شروع در PDF کتاب: 335*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Consume Fatty Ocean Fish and/or Consider Omega-3 Supplements`
- [ ] **خلاصه**: Eat fatty cold-water fish once or twice a week, or take fish oil, krill oil or algae oil, to aim for about 1,000 mg of EPA per day.
- [ ] **چرا (why)**: Humans cannot make omega-3 fatty acids and must get them from the diet. Omega-3s have been linked to memory, cognition, mental health and heart health.
- [ ] **هشدار ایمنی**: King mackerel, swordfish and bigeye tuna are among the fish with the highest mercury levels. Some people may ask their doctor to prescribe an omega-3 product.
- [ ] **قدم 1: Fatty cold-water fish weekly** · بدون تایمر: Eat fatty, cold-water fish once or twice a week, such as salmon with the skin, sardines, mackerel or herring.
- [ ] **قدم 2: Fish, krill or algae oil** · بدون تایمر: Take fish oil or krill oil, or algae oil if you are vegan.
- [ ] **قدم 3: Aim for about 1,000 mg of EPA** · بدون تایمر: Aim for 1,000 milligrams of EPA per day. For most people, 1 gram per day is enough; some people benefit from 2 to 3 grams.
- [ ] **قدم 4: Choose lower-mercury fish** · بدون تایمر: Prefer cold-water fish with lower mercury levels, such as sardines and herring.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Omega-3s`: Humans cannot make omega-3 fatty acids and must get them from the diet.
  - [ ] `EPA`: Aim for about 1,000 milligrams of EPA per day; some people benefit from 2 to 3 grams.
  - [ ] `Mercury`: King mackerel, swordfish and bigeye tuna are among the fish with the highest mercury levels.
  - [ ] `Low-mercury fish`: Cold-water fish with the lowest mercury levels, such as sardines and herring, are excellent sources of omega-3s.

### نور (light)

#### light-1 — View Bright Light in the First Hour After Waking to (Further) Increase Your Morning Cortisol Levels
*صفحهٔ شروع در PDF کتاب: 347*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `View Bright Light in the First Hour After Waking to (Further) Increase Your Morning Cortisol Levels`
- [ ] **خلاصه**: View bright light in the first hour after waking: morning sunlight as soon as possible, or a 10,000 lux light if the sun is not out. Ten to thirty minutes is a good general rule.
- [ ] **چرا (why)**: Viewing bright light in the first hour after waking significantly elevates post-waking cortisol, which is highly beneficial when it occurs in the first hour of the day.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: View morning sunlight** · بدون تایمر: Get morning sunlight in your eyes as soon as possible after waking. If the sun has not risen or is otherwise inaccessible, view a 10,000 lux artificial light.
- [ ] **قدم 2: Choose the duration** · تایمر 10 دقیقه: Ten to thirty minutes is a good general rule: about ten minutes on clear mornings, twenty on partially cloudy days, and thirty on very overcast days. Even five minutes is better than none.
- [ ] **قدم 3: Use a 10,000 lux light if needed** · تایمر 10 دقیقه: Sit about one to two feet from a 10,000 lux light for at least ten minutes in the first hour after waking. It is not a replacement for sunlight, so once the sun is up, get five to twenty minutes of sunlight as well.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Lux`: A 10,000 lux artificial light can replace sunlight when the sun is not out, and it significantly elevates post-waking cortisol.
  - [ ] `Retina`: Light-sensitive cells in the eyes carry the morning light signal to the circadian clock.
  - [ ] `Cortisol`: Bright light in the first hour after waking raises cortisol, which is highly beneficial at that time of day.
  - [ ] `Duration`: About ten minutes on clear mornings, twenty on partially cloudy days, and thirty on very overcast days.

#### light-2 — View Sunlight in the Late Afternoon and/or Early Evening to Help Buffer Against Negative Effects of Artificial Light at Night
*صفحهٔ شروع در PDF کتاب: 49*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `View Sunlight in the Late Afternoon and/or Early Evening to Help Buffer Against Negative Effects of Artificial Light at Night`
- [ ] **خلاصه**: View sunlight in the afternoon and early evening for five to thirty minutes, facing the setting sun without sunglasses or a brimmed hat. Do not replace it with a 10,000 lux light.
- [ ] **چرا (why)**: Melatonin begins to rise in the late afternoon and early evening, and bright light suppresses it. Late-day sunlight helps buffer the effects of artificial light at night.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Go outside in the afternoon** · تایمر 5 دقیقه: View sunlight in the afternoon and early evening for five to thirty minutes.
- [ ] **قدم 2: Face the setting sun** · بدون تایمر: Take off your sunglasses (eyeglasses and contacts are fine) and face the direction of the setting sun. Do not wear a brimmed hat.
- [ ] **قدم 3: Blink, do not stare** · بدون تایمر: Do not stare at the sun; blink as needed.
- [ ] **قدم 4: Do not use a 10,000 lux light instead** · بدون تایمر: Do not replace late-afternoon or evening sunlight with a 10,000 lux artificial light. It is too bright, and its wavelengths can disrupt your sleep-wake cycle.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Vitamin D`: Sunlight on the skin triggers vitamin D production.
  - [ ] `Afternoon sunlight`: Late-day sunlight is not replaced by artificial light, which is too bright and can disrupt the sleep-wake cycle.
  - [ ] `Melatonin`: Melatonin begins to rise in the late afternoon and early evening, and bright light suppresses it.
  - [ ] `Full-spectrum sunlight`: Indoor lighting, even full-spectrum bulbs, does not replace sunlight.

#### light-3 — Avoid Viewing Bright Light One Hour Before Your Bedtime
*صفحهٔ شروع در PDF کتاب: 361*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Avoid Viewing Bright Light One Hour Before Your Bedtime`
- [ ] **خلاصه**: In the hour before bedtime, use only as much artificial light as you need, and avoid bright short-wavelength light from screens, white LEDs and fluorescent lights.
- [ ] **چرا (why)**: Short-wavelength light stimulates cortisol release and inhibits melatonin. Melatonin, the hormone that promotes sleepiness, is potently inhibited by viewing bright light at any time of day or night.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Use only necessary light** · بدون تایمر: In the hour before bedtime, use only as much artificial light as necessary to safely carry out your nighttime activities. Keep this until you wake the next morning.
- [ ] **قدم 2: Avoid short-wavelength light** · بدون تایمر: Avoid bright short-wavelength light, including blue-looking lights, bright white LEDs, fluorescent lights and screens.
- [ ] **قدم 3: Consider specific lenses** · بدون تایمر: If you cannot avoid bright short-wavelength light, consider short-wavelength light-blocking lenses. These are specific lenses, not simply blue blockers.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Short-wavelength light`: Short wavelengths stimulate cortisol release and inhibit melatonin, and bright LEDs, fluorescent lights and screens emit many of them.
  - [ ] `Evening wakefulness`: In the final hour of the day, very little bright light is needed to wake you up.
  - [ ] `Lenses`: Short-wavelength-blocking glasses are an option when bright short-wavelength light cannot be avoided.
  - [ ] `Cortisol and melatonin`: Bright LEDs, fluorescent lights and screens emit many short wavelengths that stimulate cortisol and inhibit melatonin.

#### light-4 — Expose Your Upper and Lower Body Skin to Sunlight During the Day
*صفحهٔ شروع در PDF کتاب: 370*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Expose Your Upper and Lower Body Skin to Sunlight During the Day`
- [ ] **خلاصه**: Get twenty to thirty minutes of outdoor sunlight on your skin at least three times per week, ideally every day, wearing minimal clothing and avoiding sunburn.
- [ ] **چرا (why)**: Sunlight on the skin triggers vitamin D production. Artificial light can serve as a health-promoting supplement on days when you cannot get enough sunlight, but it does not replace sunlight.
- [ ] **هشدار ایمنی**: Excessive UV light causes sunburn and increases the risk of certain forms of skin cancer. Do not stare at the sun.
- [ ] **قدم 1: Outdoor sunlight on your skin** · تایمر 20 دقیقه: Get twenty to thirty minutes of outdoor sunlight exposure to your skin at least three times per week, and ideally every day.
- [ ] **قدم 2: Wear minimal clothing** · بدون تایمر: Wear the minimum clothing that keeps you comfortable and is appropriate for your environment, without covering your entire body. Do not wear a hat during this time.
- [ ] **قدم 3: Avoid sunburn** · بدون تایمر: Avoid sunburn. Any amount of sunburn is bad for you. If you will be outside when UV is strong, use protection, such as a mineral sunscreen with zinc oxide as the active ingredient.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Melatonin`: Viewing bright lights too close to bedtime, especially LEDs, quashes melatonin.
  - [ ] `Short-wavelength light`: Short-wavelength light stimulates cortisol release and inhibits melatonin.
  - [ ] `Blood pressure`: Nighttime bright light increases blood pressure and heart rate.
  - [ ] `LED lighting`: LED lighting is short-wavelength enriched and disrupts the circadian rhythm.

#### light-5 — Expose Your Skin and Eyes to Long Wavelength Light (Red, Near-IR, and Infrared)
*صفحهٔ شروع در PDF کتاب: 378*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Expose Your Skin and Eyes to Long Wavelength Light (Red, Near-IR, and Infrared)`
- [ ] **خلاصه**: Use a long-wavelength light device for ten to thirty minutes, three to seven days per week, covering as much of your skin, face and head as you can.
- [ ] **چرا (why)**: Long-wavelength (red and near-infrared) light has been studied for skin appearance, exercise recovery and vision. Evidence for slowing vision loss is gaining support.
- [ ] **هشدار ایمنی**: Use a concentrated red light source, not a laser. Do not stare at the sun; blink as needed.
- [ ] **قدم 1: Use a long-wavelength light device** · تایمر 10 دقیقه: Use a long-wavelength-light (LWL) device for ten to thirty minutes, three to seven days per week.
- [ ] **قدم 2: Cover as much skin as you can** · بدون تایمر: For general health effects, illuminate the largest area of your skin, face and head that you can.
- [ ] **قدم 3: Optional vision protocol** · بدون تایمر: For vision health, expose your face to long-wavelength light from a concentrated red light source for five to ten minutes once or twice per week, within three hours of waking.
- [ ] **قدم 4: Eyes** · بدون تایمر: You may close your eyes; long-wavelength light reaches the eyes through the eyelids unless you wear sunglasses. Never force yourself to stare at the sun; blink as needed.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Infrared`: Infrared light is invisible to us, and it is one of the longer wavelengths used in this protocol.
  - [ ] `Mitochondria`: Studies suggest red, near-infrared and infrared light can enhance the functioning of mitochondria, the energy-producing parts of cells.
  - [ ] `Near-infrared`: Getting enough infrared and near-infrared light from the sun without excessive UV exposure is a challenge.
  - [ ] `Vision`: Long-wavelength light could improve vision, and the evidence for slowing vision loss is gaining support.

### تمرکز، انگیزه و یادگیری (focus)

#### focus-1 — Shift into a State of Alertness and Focus
*صفحهٔ شروع در PDF کتاب: 401*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Shift into a State of Alertness and Focus`
- [ ] **خلاصه**: Get alert and focused but not stressed, using foundational, behavioral or pharmacological tools. Put your phone away, even out of sight in a bag.
- [ ] **چرا (why)**: Getting alert and focused is the first step of SDAP. Having the phone in the room, even in a bag behind or under your chair, reduces the ability to focus on cognitive tasks and increases the energy that focus takes.
- [ ] **هشدار ایمنی**: Some pharmacological tools are prescription drugs, and amphetamines were made illegal for non-prescription use in the early 1970s. Children under eighteen should avoid energy drinks and pre-workout formulas.
- [ ] **قدم 1: Get alert, not stressed** · بدون تایمر: Reach a state of elevated autonomic (sympathetic) arousal, but not stress. Use tools from three categories: foundational, behavioral, and pharmacological.
- [ ] **قدم 2: Put your phone away** · بدون تایمر: Put the phone in another room or out of reach, not just face down.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Arousal`: Focus is a state of elevated autonomic arousal in which you funnel your attention, and it takes constant effort.
  - [ ] `Alertness`: Alertness sets the stage for focus; it is a precursor.
  - [ ] `Phone in the room`: Having a phone in the room, even in a bag behind or under your chair, reduces your ability to focus.
  - [ ] `Focus on the material`: SDAP requires you to focus on the material at hand.

#### focus-2 — Use Mental Contrasting to Achieve a “State of Urgency” and Reach Your Goals
*صفحهٔ شروع در PDF کتاب: 441*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Use Mental Contrasting to Achieve a “State of Urgency” and Reach Your Goals`
- [ ] **خلاصه**: Use WOOP: write your Wish, Outcome, Obstacles and Plan. It works best if you record your answers, and it works for both short- and long-term goals.
- [ ] **چرا (why)**: Mental contrasting creates a state of urgency by contrasting the goal visualization with the obstacles to reaching it. Too much positive thinking about the goal can undermine motivation.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Wish** · بدون تایمر: Name the big, overall goal: the skills, credentials, or proficiencies you want. Avoid general aims such as wanting to be happy and successful.
- [ ] **قدم 2: Outcome** · بدون تایمر: Describe what you want to feel once you have achieved the goal. Daydream freely at this step.
- [ ] **قدم 3: Obstacles** · بدون تایمر: Be hyperrealistic about the obstacles you expect, and how you will feel and react when they arise.
- [ ] **قدم 4: Plan** · بدون تایمر: Write if-then statements for each obstacle. These are action steps.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Mental contrasting`: Mental contrasting imagines your goals and the obstacles to achieving them in a structured way.
  - [ ] `Urgency`: A state of urgency drives action, and you can access it whether you love something or not.
  - [ ] `Obstacles`: Too much positive thinking can undermine motivation just as easily as it increases it.
  - [ ] `Positive thinking`: Positive thinking and visualization are great, but they are not enough on their own.

#### focus-3 — Embrace Errors to Improve Your Performance
*صفحهٔ شروع در PDF کتاب: 452*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Embrace Errors to Improve Your Performance`
- [ ] **خلاصه**: Work at a difficulty just beyond your current ability, so that about 15 percent of attempts are errors for cognitive skills and about 30 percent for motor skills. Do not make errors on purpose.
- [ ] **چرا (why)**: Errors that come from genuine attempts are the signal for plasticity. If you can do something with proficiency, your nervous system will not change; the gap between your ability and your goal drives learning.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Choose a level just beyond your ability** · بدون تایمر: Strive for a difficulty slightly beyond what you can currently do.
- [ ] **قدم 2: Aim for the right error rate** · بدون تایمر: Target an error rate of 15 to 30 percent: about 15 percent for cognitive skills and about 30 percent for motor skills.
- [ ] **قدم 3: Make genuine attempts** · بدون تایمر: Push past what you think you can do and use your mistakes as learning tools. Do not make errors deliberately.
- [ ] **واژه‌های بخش علم** (3 مورد):
  - [ ] `Ability gap`: The gap between your current ability, even if it is zero, and the level you strive for is what triggers learning and plasticity. No gap, no change.
  - [ ] `Error rate`: Studies show the right difficulty produces an error rate of 15 to 30 percent: about 30 percent for motor skills and about 15 percent for cognitive skills.
  - [ ] `Genuine attempts`: Errors from genuine attempts to learn are the signal for plasticity.

#### focus-4 — Prioritize Sleep the Night After a Learning Bout
*صفحهٔ شروع در PDF کتاب: 459*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Prioritize Sleep the Night After a Learning Bout`
- [ ] **خلاصه**: Get adequate sleep the night after a learning bout. You can also practise 10 to 30 minutes of NSDR at any point after a learning bout.
- [ ] **چرا (why)**: During sleep the brain replays the firing patterns of what you tried to learn, including errors to avoid. REM sleep on the first night after a learning bout appears most crucial, which is known as the night after learning effect.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Sleep the night after learning** · بدون تایمر: Get adequate sleep the night after a learning bout, since that is when plasticity occurs.
- [ ] **قدم 2: NSDR after learning** · تایمر 10 دقیقه: Practise ten to thirty minutes of NSDR at any point after the learning bout.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Errors`: Errors from genuine attempts to learn are the signal for plasticity.
  - [ ] `Plasticity`: Plasticity is the rewiring of neural circuits that underlies all forms of learning.
  - [ ] `Neuromodulators`: Neuromodulators can act as a highlighter pen for certain experiences, but most information is still forgotten.
  - [ ] `Night after learning`: REM sleep on the first night after a learning bout appears most crucial.

#### focus-5 — Incorporate Micro Rests into Your Learning Bouts
*صفحهٔ شروع در PDF کتاب: 461*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Incorporate Micro Rests into Your Learning Bouts`
- [ ] **خلاصه**: Pause between repetitions while practising. Rest for 5 to 30 seconds for motor skills, or 5 to 10 minutes for cognitive learning, doing nothing at all: no checking your phone.
- [ ] **چرا (why)**: Waking micro rests increase repetition density at the level of neural circuit activation, and they induce ten to twenty times accelerated replay of the firing pattern related to what you are learning.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Practise in bouts** · بدون تایمر: Pause now and then between repetitions as you practise a new motor or cognitive skill.
- [ ] **قدم 2: Rest for motor skills** · تایمر 0.5 دقیقه: Rest for five to thirty seconds and do nothing at all, with no checking your phone.
- [ ] **قدم 3: Rest for cognitive learning** · تایمر 5 دقیقه: Rest for five to ten minutes and do nothing at all, with no checking your phone.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Replay`: During sleep the brain rapidly replays what you tried to learn, including what errors to avoid.
  - [ ] `Learning consolidation`: Sleep reinforces the neural firing patterns that allow the brain to integrate new skills.
  - [ ] `Micro rests`: Waking micro rests induce ten to twenty times accelerated replay of the firing pattern related to what you are learning.
  - [ ] `Repetition density`: Micro rests increase repetition density at the level of neural circuit activation.

#### focus-6 — Increase Retention of New Skills and Information with Mental Rehearsal
*صفحهٔ شروع در PDF کتاب: 464*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Increase Retention of New Skills and Information with Mental Rehearsal`
- [ ] **خلاصه**: After a learning bout, spend one to five minutes testing yourself on what you did and did not retain or comprehend. For motor skills, think about where you were challenged and made errors.
- [ ] **چرا (why)**: All of learning is anti-forgetting: most information is forgotten, and testing yourself is the final step of SDAP because it shows what you do and do not remember or understand.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Test yourself** · بدون تایمر: For cognitive skills and new information, test yourself on the exact same material, informally in your head or more formally with a friend or ChatGPT.
- [ ] **قدم 2: Review challenges and errors** · بدون تایمر: For motor skills, think about where you were challenged and made errors.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Retention`: All of learning is anti-forgetting: most information is forgotten.
  - [ ] `Mental rehearsal`: Take one to five minutes to reflect on what you learned and mentally rehearse it.
  - [ ] `Self-testing`: Mental self-testing is especially effective for reinforcing newly formed brain connections.
  - [ ] `Forgetting`: Neuroplasticity underlies learning and forgetting alike.

### رشد فردی (growth)

#### growth-1 — Replace Mind Wandering with Present-Tethered Awareness
*صفحهٔ شروع در PDF کتاب: 474*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Replace Mind Wandering with Present-Tethered Awareness`
- [ ] **خلاصه**: Periodically ask yourself whether your thoughts are focused on what you are doing and where you are, or on the past or future. If they are elsewhere, return them to the present with questions about your surroundings.
- [ ] **چرا (why)**: A better mood gives access to more focus and creativity, and a cynical mindset limits problem-solving. Questions that can only be answered in the present return your perception to the here and now.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Check where your thoughts are** · بدون تایمر: Throughout the day, ask yourself whether your thoughts are focused on what you are doing and where you are, or on the past or future. Be honest in your response.
- [ ] **قدم 2: Re-tether to the present** · بدون تایمر: If your thoughts are elsewhere, ask questions anchored in your surroundings, such as: How cold or warm is it in this room? What does it smell like? How many people in line in front of me are on their phone?
- [ ] **واژه‌های بخش علم** (3 مورد):
  - [ ] `Mind wandering`: Mind wandering pulls thoughts to the past or future; re-tether them to the present.
  - [ ] `Present-tethered questions`: Questions about your surroundings can only be answered in the present.
  - [ ] `Mood`: A better mood allows more focus and creativity, while a cynical mindset limits problem-solving.

#### growth-2 — Apply James Hollis’s Guide to Creating Your Best Life
*صفحهٔ شروع در PDF کتاب: 482*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Apply James Hollis’s Guide to Creating Your Best Life`
- [ ] **خلاصه**: Practise two things every day. Shut Up: keep a daily gratitude practice instead of whining. Suit Up and Show Up: move between tasks tied to your outward roles and fulfil them. Allow your internal maps to update by stepping out of stimulus-response mode.
- [ ] **چرا (why)**: When your outward and inner lives are aligned, life is good; when they conflict, things take more energy, and you second-guess yourself and ruminate. The Shut Up, Suit Up, Show Up motto is intended to bring them into alignment.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Shut Up** · بدون تایمر: Do not whine. Incorporate a daily gratitude practice into your routine.
- [ ] **قدم 2: Suit Up** · بدون تایمر: Use a task-switching protocol to move between tasks associated with your outward roles.
- [ ] **قدم 3: Show Up** · بدون تایمر: Fulfil your outward roles, which moves your life forward and gives you real confidence.
- [ ] **قدم 4: Allow your internal maps to update** · بدون تایمر: Engage in an activity unrelated to any ambitions or outward roles, such as drawing, reading, thinking, staring at the sky or biking. Or close your eyes and let your thoughts emerge, without acting on them in that moment.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Stimulus-response mode`: Exit stimulus-response mode to let your internal maps update.
  - [ ] `Shut Up`: Do not whine; incorporate a daily gratitude practice into your routine.
  - [ ] `Suit Up`: Use a task-switching protocol to move between tasks associated with your outward roles.
  - [ ] `Internal maps`: Do an activity unrelated to ambitions or outward roles, and let your thoughts emerge without acting on them.

#### growth-3 — Resolve Inner Pain Points Through Expressive Writing
*صفحهٔ شروع در PDF کتاب: 497*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Resolve Inner Pain Points Through Expressive Writing`
- [ ] **خلاصه**: Write for fifteen to twenty minutes a day, for four consecutive days, about a challenging experience that affected your life. Do not write for longer than twenty minutes, and do not worry about the quality of your writing.
- [ ] **چرا (why)**: Writing about a challenging experience, including what you felt at the time, what you feel now and any lasting repercussions, is a way to work through it. No one will read it but you.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Choose the experience** · بدون تایمر: Choose a challenging experience that affected your life.
- [ ] **قدم 2: Write for fifteen to twenty minutes** · تایمر 15 دقیقه: Set a timer and write for fifteen to twenty minutes. Stop even if you feel you could keep going. Do not worry about the quality of your writing.
- [ ] **قدم 3: Cover what happened and how it feels** · بدون تایمر: Write about what happened, what you felt at the time, what you feel now, and any lasting repercussions, however large or small. Be honest about everything you felt and still feel.
- [ ] **قدم 4: Repeat for four days** · بدون تایمر: Do this exercise once per day for four consecutive days.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Expressive writing`: Write for fifteen to twenty minutes about a challenging experience, once a day for four days.
  - [ ] `Trauma`: Trauma can be destructive to your relationship with yourself and others; seek resources if you have experienced it.
  - [ ] `Lasting repercussions`: Write about what happened, what you felt, what you feel now, and any lasting repercussions.
  - [ ] `Private writing`: No one will read it but you, so the quality of the writing does not matter.

#### growth-4 — Reframe Loss to Effectively Move Through Grief
*صفحهٔ شروع در PDF کتاب: 502*

- [ ] **عنوان** (باید عنوان دقیق فصل باشد): `Reframe Loss to Effectively Move Through Grief`
- [ ] **خلاصه**: Spend ten to thirty minutes a day deeply feeling your attachment to what you are grieving, without trying to reduce the intensity, and avoid what-if thoughts about how else a situation might have gone.
- [ ] **چرا (why)**: Grief is a fracture in the brain's reward-prediction circuitry, and the brain must remap. The protocol aims to avoid maladaptive grief, also called prolonged grief disorder. It should not replace tools like cognitive behavioral therapy for prolonged grief.
- [ ] **هشدار ایمنی**: خالی (بررسی: آیا کتاب هشداری برای این پروتکل دارد؟)
- [ ] **قدم 1: Understand grief as a lack of reward** · بدون تایمر: Your brain has learned to predict certain events, such as a loved one's voice or smell. Grief draws on the expectation of a reward that is no longer there.
- [ ] **قدم 2: Feel your attachment** · تایمر 10 دقیقه: Spend ten to thirty minutes a day deeply feeling your attachment to the person, animal or thing you are grieving. Do not try to reduce the intensity of your reaction. Experience it fully.
- [ ] **قدم 3: Avoid what-if thoughts** · بدون تایمر: Try not to dwell on how else a situation might have gone.
- [ ] **واژه‌های بخش علم** (4 مورد):
  - [ ] `Reward`: Grief draws on the expectation of a reward that is no longer there.
  - [ ] `Prolonged grief`: The protocol aims to avoid maladaptive grief, also called prolonged grief disorder.
  - [ ] `Remap`: Grief requires the brain to remap; circuits that expected someone to walk in the room are reorganized over time.
  - [ ] `Attachment`: Spend ten to thirty minutes a day feeling your attachment fully, without trying to reduce it.


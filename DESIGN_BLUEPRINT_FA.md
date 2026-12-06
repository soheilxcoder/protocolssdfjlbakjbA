# نقشهٔ بازطراحی بصری Protocols OS

**وضعیت:** برنامهٔ طراحی و پرامپت‌ها، نه ادعای تکمیل بازطراحی. این سند از روی فایل مرجع `file_00000000c6f08210887f623f5bc2f46e.png` و اجزای موجود در `docs/index.html`، `docs/app.js` و `docs/styles.css` تهیه شده است. هدف: حفظ عملکرد واقعی، ولی رساندن کیفیت ظاهری همهٔ بخش‌ها به سطح مرجع و بالاتر.

## ۱) جهت هنری مشترک

مرجع یک اپ **تیره، علمی، سینمایی و آرام** با نور عصبی آبی، کارت‌های تیره، هایلایت فیروزه‌ای، گرادیان‌های طلایی محدود و تایپوگرافی سفید است. تفاوت‌های فعلی: بسیاری از تصویرها در اپ فعلی صرفاً آیکن SVG روی گرادیان هستند؛ عمق تصویری و کیفیت موکاپ مرجع را ندارند؛ بخش‌های جدید مثل Community، صفحات فرم، حالت‌های خالی و شیـت‌ها هنوز زبان تصویری اختصاصی ندارند. تصویر مرجع چند موکاپ است، نه فایل UI قابل استفاده؛ اعداد و نوشته‌هایش محتوای واقعی نیستند.

- پس‌زمینه پایه: `#05070A`؛ سطح `#0C1118`؛ کارت `#101822`؛ سطح مرتفع `#141E2C`.
- متن اصلی `#F2F6FC`، متن ثانویه `#8CA0B8`، آبی اصلی `#168BFF`، هایلایت `#4FB0FF`؛ خطوط بسیار ظریف سفید با opacity حدود ۸–۱۴٪.
- رنگ‌های کنترل‌شدهٔ موضوعی: Sleep آبی عمیق، Exercise نارنجی، Stress بنفش، Nutrition سبز، Light طلایی، Focus فیروزه‌ای، Growth سرخابی. طلایی Premium را از طلایی Light با بافت و کنتراست جدا کنیم.
- تایپوگرافی: Inter و Vazirmatn با fallback محلی؛ سلسله‌مراتب مشخص، فارسی خوانا، پشتیبانی RTL، اعداد و متن زنده با HTML نه عکس. بررسی مجوز و حالت بارگذاری‌نشدن فونت لازم است.
- شبکه و فاصله: پایه ۴px؛ حاشیهٔ موبایل ۲۰–۲۴px؛ فاصله‌های ۸/۱۲/۱۶/۲۴/۳۲px؛ کارت ۲۰–۲۴px؛ دکمه ۱۴–۱۶px؛ ارتفاع هدف لمسی حداقل ۴۴px و دکمه اصلی حدود ۵۴px.
- نور: یک منبع نور مشخص، محوشدگی ظریف و سایهٔ طبیعی؛ از افکت نئون زیاد، متن کم‌کنتراست، شلوغی، کارت‌های هم‌شکل و حس بازی کودکانه اجتناب شود.
- نه عکس جعلی کاربر، نه داده یا آمار ساختگی در محصول. استفاده از چهرهٔ واقعی Andrew Huberman یا ادعای تأیید رسمی به مجوز وابسته است؛ فعلاً از چهره استفاده نشود.
- دسترس‌پذیری: کنتراست متن معمولی حداقل ۴.۵:۱، متن بزرگ ۳:۱؛ فوکوس صفحه‌کلید واضح، هدف لمسی ۴۴px، کاهش حرکت با `prefers-reduced-motion`، محتوای غیرمتنی معنادار دارای متن جایگزین.
- تصاویر تولیدی فقط **لایهٔ تزئینی** باشند؛ متن، درصد، فیلتر، نمودار، تایمر، دکمه، فرم و همهٔ داده‌ها به‌صورت واقعی در HTML/CSS/SVG باقی می‌مانند. هیچ دکمه‌ای از عکس بریده نشود.

## ۲) فهرست جامع UI موجود و هدف بازطراحی

ستون «تصویر» یعنی نیاز احتمالی به دارایی تولیدشده؛ اجزای تعاملی همواره با کد ساخته می‌شوند. شناسه‌ها برای تطبیق با کد فعلی هستند.

| ناحیه / شناسه | اجزای دیده‌شونده و قابل لمس | حالت‌های ضروری | تصویر / پرامپت |
|---|---|---|---|
| بستر مشترک `#phone`, `#bgCanvas`, `.ambient` | پس‌زمینه عصبی، هاله، فریم دسکتاپ، اسکرول، safe area | موبایل، دسکتاپ، light/dark، کاهش حرکت | A01؛ UI-S01 |
| Splash `#splash` | لوگوی شبکهٔ مغز، نام، زیرعنوان، لودر، فوتر | لود عادی، کاهش حرکت، فونت جایگزین | A01/A02؛ UI-S02 |
| Onboarding 0–1 | بازگشت، Skip، نقاط مراحل، عنوان، تصویر معرفی، متن فارسی، CTA؛ سپس کارت نقل‌قول، پس‌زمینه و Continue | مرحله اول/دوم، متن بلند فارسی، اسکرول کوچک | A03/A04؛ UI-S03/S04 |
| Onboarding 2–3 | کارت‌های ۱۰ هدف با آیکن و انتخاب چندتایی؛ ردیف‌های Baseline و امتیاز ۱–۵، ورزش | انتخاب/عدم انتخاب، چند انتخاب، کوچک‌ترین viewport | UI-S05/S06 |
| Onboarding 4–5 | ساعت بیداری/خواب، تعهد زمانی و تجربه؛ خلاصهٔ برنامه، پروتکل‌ها و Start My Day | فوکوس، مقادیر معتبر، برنامهٔ کوتاه/بلند | UI-S07 |
| ناوبری اصلی `#tabbar` | Home، Library، My Plan، Progress، Community، Me؛ آیکن و لیبل | فعال/غیرفعال، فوکوس، ۳۲۰px، RTL، safe area | UI-S01؛ آیکن‌ها SVG |
| Home `#view-home` | آواتار حروف، خوشامد، جستجو، اعلان؛ Hero، عنوان، زمان، Start؛ ۱۰ کاشی دسته/میانبر، See All؛ Today با چک و نوار؛ بنر استرس؛ حلقه روز و timeline؛ Consistency؛ hydration با سه دکمه؛ food log | شروع با صفر، پر/خالی، تکمیل، اعلان صفر، صبح/عصر، hydration؛ محتوای طولانی | A05 و A07–A13؛ UI-S08 |
| Library `#view-library` | سربرگ و جستجو، All/Recommended/Popular/Favorites/Completed، چیپ دسته، فیلتر مدت/سطح/زمان/شواهد/بدون وسیله، تعداد، ردیف‌ها، Collections | جستجوی خالی/بی‌نتیجه، هر فیلتر، منتخب/تکمیل‌شده، تعداد زیاد و اسکرول | A07–A13؛ UI-S09 |
| Category `#view-category` | بازگشت، نام دسته، hero دسته، زیرموضوع‌ها، ردیف پروتکل؛ در Exercise کارت قدم و ورودی عدد/Log | هفت دسته، فیلتر بدون نتیجه، قدم صفر/ثبت‌شده | A07–A13؛ UI-S10 |
| Protocol `#view-protocol` | بازگشت، share/save، hero، عنوان و توضیح، chips زمان/فرکانس/سطح/ایمنی، نسخه، Test/Why، Why/Steps/Science/Evidence/Safety/Track، مراحل، نودهای علمی، references، warning، alternatives، note، دکمه‌های چسبان Add/Start | favorite، in-plan، هشدار ایمنی، Research قفل/باز، محتوای بلند، نداشتن نتایج | A07–A13؛ UI-S11 |
| Session `#view-session` | بازگشت، شماره مرحله، تصویر/عنوان، توضیح، حلقه تایمر و زمان، ±۱۰، Start/Pause، Skip/Next، key insight، breathing، workout input | در حال اجرا/مکث/پایان، تنفس، تمرین، صرفه‌جویی حرکت، جلسه کوتاه | A06؛ UI-S12 |
| Completion `#view-complete` | حلقهٔ تیک، عنوان، شمارش مراحل/دقیقه/امروز، streak، امتیاز RPE یا Focus، Done/View Progress | Focus، Exercise، بدون streak، ۱–۵/۱–۱۰ | UI-S13 |
| My Plan `#view-plan` | افزودن، timeline گروه‌بندی ساعت، کارت و زمان، جابه‌جایی بالا/پایین/drag، حذف، Build، Check-in | خالی/پر، reorder، گروه‌ها، هشدار | UI-S14 |
| Progress `#view-progress` | حلقه، شمارش، current/longest، نمودار هفته، نوار دسته‌ها، heatmap، calendar، weekly review، experiment، history | صفر داده، داده کم، طولانی، هفته/ماه، آزمایش خالی/فعال | UI-S15 |
| Community `#view-community` | Discussion/Share tabs، هشدار عمومی‌بودن، Start/Refresh، فید و لینک GitHub؛ اشتراک، کپی لینک/پیام، textarea واردکردن و Preview | بارگذاری، خالی، خطا، لیست واقعی، ورود نامعتبر، کپی دستی | A14 اختیاری؛ UI-S16 |
| Me `#view-me` | آواتار، نام، اهداف؛ کارت Premium، فعال‌سازی/restore؛ ردیف‌های Today، تنظیمات و About، toggle، appearance، زبان، واحد، کیفیت، Privacy/Terms، clear/delete | premium فعال/غیرفعال، dark/light/system، EN/FA، روشن/خاموش، destructive | A15؛ UI-S17 |
| Content Editor `#view-admin` | Back، جستجو، لیست، فرم عنوان/متن/مدت/سطح/شواهد/ایمنی/مراحل، publish/reset | نتیجه خالی، مقادیر طولانی، ویرایش/بازنشانی | UI-S18 |
| شیـت‌های مشترک `#sheetRoot` | backdrop، grab handle، تیتر، subtitle، close، بدنه، اسکرول، CTA، Toast | باز/بسته، صفحه‌کلید، اسکرول طولانی، خطا، destructive، safe area | UI-S19 |
| Stress / Reminders / Collection | انتخاب حالت استرس و شروع؛ لیست یادآوری؛ جزئیات کالکشن، اضافه‌کردن و تست ۷ روزه | خالی، طولانی، دکمهٔ برگشت | UI-S19 |
| Plan sheets | Add/search، Build wizard اهداف/زمان/تجربه/محدودیت، Reschedule time picker | مرحله‌های مختلف، انتخاب، بدون نتیجه، اعتبارسنجی | UI-S20 |
| Progress sheets | Daily Check-in و note؛ ساخت/جزئیات Experiment و مقایسه baseline؛ Adaptive action | خالی، انتخاب امتیاز، نداشتن baseline، تغییرات | UI-S21 |
| Me sheets | Goals، Premium فعال/غیرفعال، Journal و تایمر، AI آفلاین/منبع، Sleep System، Safety Profile، کیفیت دانلود، About/Sources/Disclaimer/Privacy/Terms، تأیید پاک‌کردن | فرم تکمیل/ناتمام، ریسک، اطلاعات طولانی، هشدار حذف، تایمر | UI-S22 |
| Community sheets | Preview shared plan / Replace / Cancel؛ Copy manually | ورودی نامعتبر، پیش‌نمایش، اخطار جایگزینی | UI-S23 |
| همهٔ صفحات و مؤلفه‌ها | toast، loading، empty، error، focus/hover/pressed/disabled، فارسی/انگلیسی، dark/light، کیبورد و کاهش حرکت | همه، بدون اتکا به دادهٔ آزمایشی در محصول | UI-S24 |

## ۳) فهرست دکمه‌ها و اجزای مشترک برای طراحی، نه تصویر جداگانه

1. Primary: شروع، ادامه، ساخت، ذخیره، تأیید؛ انواع full-width، کوچک، همراه آیکن و sticky. وضعیت‌ها default/pressed/focus/disabled/loading.
2. Secondary/ghost: بازگشت، لغو، مشاهده پیشرفت، افزودن به برنامه، پرش؛ link/text action؛ danger با تأیید دوم.
3. Icon-only: بازگشت، جستجو، اعلان، ذخیره، share، add، close، حذف، بالا/پایین، timer ±۱۰؛ آیکن یکپارچه SVG با نام دسترس‌پذیر.
4. Selection: chips، category tiles، segmented control، tabs، toggle، rating ۱–۵/۱–۱۰، checkbox completion؛ رنگ تنها علامت انتخاب نباشد.
5. Forms: search، متن، textarea، time، number، select، range، گروه دکمه؛ label دائمی، hint، error، focus و سازگاری RTL.
6. Cards: hero، پروتکل افقی، گروه برنامه، category، collection، notification، evidence، safety، premium، hydration، food، نمودار و topic؛ فشار انگشت و فضای تنفس یکسان.
7. Data visualizations: timer ring، day ring، progress ring، bar، weekly chart، heatmap، calendar، timeline، science chain، breathing circle؛ برداری و متکی بر دادهٔ واقعی، متن جایگزین و بدون رنگ به‌تنهایی.
8. Feedback: empty، loading، offline/error، confirmation، toast، skeleton واقعی فقط هنگام بارگیری، locked، safety warning. بدون دادهٔ جعلی.

## ۴) دستور ثابت برای همهٔ پرامپت‌های صفحه

برای ساخت **یک تصویر مستقل در هر فراخوانی**، پرامپت پایهٔ زیر را به همراه یکی از UI-Sها استفاده کن. خروجی UI، «مرجع طراحی» است و در محصول جایگزین HTML نمی‌شود. متن نمایش‌داده‌شده در تصویر نمونه است و نباید به‌عنوان داده واقعی وارد اپ شود.

**Base UI prompt (EN):**
> Design one high-fidelity mobile app screen, 390 × 844 portrait viewport, edge-to-edge UI, no device frame, no collage, no annotations. Use the supplied Protocols reference image as visual inspiration: deep near-black #05070A, dark navy surfaces #0C1118 and #101822, fine translucent borders, restrained electric blue #168BFF and icy cyan light, premium realistic neural illumination, crisp legible white typography, refined scientific wellness product, subtle spatial depth, calm and disciplined editorial hierarchy. Preserve 20–24 px side margins, 8-point spacing, 20 px card corners, 54 px primary controls, meaningful whitespace and accessible contrast. Render one coherent real screen with the content and controls listed below, consistent across future screens. No childish gamification, no coin/fire motifs, no fabricated biometric scores, no medical diagnosis, no celebrity portrait or endorsement. Visual text is illustrative only; real text and controls will be coded, not baked into assets.

**پرامپت‌های تک‌صفحه‌ای (هر مورد را به Base اضافه کن):**

- **UI-S01 — Shell:** نمایش یک Home ساده با پس‌زمینه عصبی ظریف، شش تب واقعی Home/Library/Plan/Progress/Community/Me، آیکن‌های خطی، حالت فعال واضح و ناحیهٔ امن. در عرض ۳۲۰px هم تداخل متن نداشته باشد.
- **UI-S02 — Splash:** لوگوی مغز عصبی در مرکز با رشته‌های نور ظریف، نام Protocols، زیرعنوان کوتاه و حلقهٔ لود پایین؛ کانون نوری کنترل‌شده و فضای خالی زیاد.
- **UI-S03 — Welcome:** سربرگ بازگشت/Skip/نقاط پیشرفت، تصویر قهرمان علمی متمرکز، عنوان و توضیح خوشامد، دکمه آبی در پایین. حالت واقعی readable برای فارسی و انگلیسی را در پیاده‌سازی بررسی کن.
- **UI-S04 — Quote:** پنل سینمایی منظرهٔ کوه در طلوع با نور ملایم؛ نقل‌قول نمونه خوانا و Continue پایین. منظره پشت متن را تیره و کم‌جزئیات نگه دار.
- **UI-S05 — Goals:** گرید دو ستونی کارت هدف با آیکن‌های موضوعی، عنوان، border روشن برای انتخاب و tick؛ بازگشت، پیشرفت، Continue. تمرکز روی تفاوت واضح منتخب و غیرمنتخب.
- **UI-S06 — Baseline:** فرم آرام با چهار ردیف Sleep/Energy/Focus/Stress و امتیاز ۱–۵، فرکانس Exercise، توضیح کوتاه و CTA. نه اسلایدرهای گیج‌کننده و نه آمار جعلی.
- **UI-S07 — Schedule & summary:** صفحهٔ انتخاب ساعت بیداری و خواب، انتخاب مدت/تجربه، و preview خوانا از توصیه‌ها با دکمهٔ شروع؛ برای هر مرحله یک تصویر مستقل، نه ترکیب دو صفحه.
- **UI-S08 — Home:** هدر خوشامد و آیکن‌های جستجو/اعلان؛ کارت پروتکل روز با تصویر سینمایی و CTA، گرید دسته‌های واقعی، Today's Protocols و نوار پیشرفت و شروع حلقهٔ روز؛ شش‌تب پایین. حفظ امکان اسکرول برای hydration و food پایین صفحه.
- **UI-S09 — Library:** سرچ با فوکوس واضح، تب‌های قابل اسکرول، فیلترهای واقعی، شمارش و ردیف‌های پروتکل با thumbnail موضوعی، مدت و فلش؛ collections پایین. از تراکم بیش از حد بپرهیز.
- **UI-S10 — Category:** عنوان دسته، hero تصویری با رنگ اختصاصی، chips زیرموضوع و ردیف‌های پروتکل؛ برای Exercise محل کارت ثبت قدم و ورودی واقعی در نظر بگیر.
- **UI-S11 — Protocol detail:** هدر بازگشت/share/bookmark، تصویر موضوعی، عنوان و متادیتا، badge ایمنی، Test/Why، تب‌های Why/Steps/Science/Evidence/Safety/Track، مراحل و CTA چسبان Add/Start. محتوا را نپوشاند.
- **UI-S12 — Execution:** مرحلهٔ جاری، تصویر محیطی، عنوان و دستور، حلقه تایمر خوانا، ±۱۰، Pause، Skip و Next، کارت Key Insight؛ حال‌وهوای آرام و تمرکز روی عمل.
- **UI-S13 — Complete:** تیک نورانی مینیمال، عنوان پایان، سه معیار واقعی، امتیازدهی اختیاری Focus یا RPE و دو CTA؛ بدون confetti یا امتیاز ساختگی.
- **UI-S14 — Plan:** هدر و دکمهٔ افزودن، گروه‌های روز با ساعت، ردیف‌های قابل جابه‌جایی و حذف، CTA برنامه‌ساز و check-in؛ حالتی واضح برای برنامه خالی.
- **UI-S15 — Progress:** حلقه consistency واقعی، هفتهٔ ستونی، نوار دسته‌ها، بخش استریک/heatmap و شروع تقویم؛ داده‌های تصویر صرفاً نمونه و در اپ دادهٔ زنده؛ حالت صفر حتماً طراحی شود.
- **UI-S16 — Community:** Discussion و Share tabs، بنر عمومی‌بودن با لحن محترمانه، Start/Refresh، فهرست گفتگوها یا empty state، لینک GitHub و تب پایین؛ بدون القای شبکه اجتماعی خصوصی.
- **UI-S17 — Me:** پروفایل ساده با آواتار حروف، کارت Premium با نور طلایی کنترل‌شده، ردیف‌های ابزار و تنظیمات با آیکن ظریف، switch و تنظیم زبان؛ حالت روشن و تاریک باید هر دو قابل پیاده‌سازی باشند.
- **UI-S18 — Editor:** ویرایشگر محتوای کاربردی با جستجو، ردیف انتخاب پروتکل، فرم طولانی با label واضح، evidence control و Publish/Reset؛ تفاوت محلی‌بودن تغییرات مشخص باشد.
- **UI-S19 — Generic sheet:** یک bottom sheet با backdrop تیره، گوشه‌های بالا، دستگیره، close، عنوان/متن و لیست انتخاب یا CTA، ناحیه اسکرول و safe area؛ یک state نه چند تصویر.
- **UI-S20 — Plan sheet:** bottom sheet ساخت برنامه با گام فعلی، گزینه‌های Goal/Time/Experience/Constraints و CTA؛ فضای خطا/محدودیت و navigation بین گام‌ها.
- **UI-S21 — Check-in / experiment:** فقط یک شیت Check-in با چهار ردیف امتیاز و note یا در تولید جداگانه یک شیت experiment با baseline، مدت، اخطار عدم اثبات علیت و CTA.
- **UI-S22 — Utility sheet:** فقط یک شیت Sleep System یا Journal یا Safety Profile یا Premium یا AI آفلاین؛ متن/ورودی بلند خوانا، CTA و پیام ایمنی. برای هر نوع یک خروجی مجزا تولید شود.
- **UI-S23 — Share preview:** شیت فهرست عنوان پروتکل‌ها و ساعت‌ها، هشدار جایگزینی، CTA جایگزینی و Cancel؛ وضعیت حریم خصوصی صریح، بدون دسترسی به سوابق کاربر.
- **UI-S24 — Empty/error:** فقط یک وضعیت مستقل، مثلاً انجمن آفلاین یا Progress خالی؛ متن مفید، CTA واقعی، تصویر بسیار ملایم؛ نه نمودار یا دادهٔ قلابی.

## ۵) پرامپت‌های دارایی تصویری مستقل

هر دستور زیر یک **دارایی مستقل** است، نه چند سبک داخل یک تصویر. در هر فراخوانی تصویر مرجع را به‌عنوان inspiration همراه کن. درخواست به مدل: بدون متن، لوگو، آیکن UI، واترمارک، دکمه، قاب گوشی یا تصویر مرکب. قبل از تولید هر دسته، یک نمونهٔ منتخب برای تأیید سبک ساخته شود. تصویرها باید قابل برش باشند و نقطه کانونی از ناحیهٔ متن فاصله داشته باشد؛ فرمت/اندازه نهایی پس از انتخاب و تست روی موبایل تعیین می‌شود.

- **A01 — Neural ambient (landscape, 16:9):** “A premium scientific neural network in a deep near-black navy space, delicate blue bioluminescent filaments and a few subtly glowing nodes, a gentle central vignette, low-contrast background texture, cinematic macro photography, dark edges and broad negative space for UI, no readable text.” کاربرد: بستر بیرونی/پس‌زمینه؛ خروجی target حدود 1600×900.
- **A02 — Neural brain (square, 1:1):** “One luminous anatomically suggestive human brain formed from electric-blue neural fibers, cyan highlights and subtle red synaptic sparks, floating centrally on nearly black navy, premium realistic scientific visualization, restrained bloom, isolated single subject, ample dark breathing space.” کاربرد: Splash و fallback تصویری؛ حدود 1024×1024.
- **A03 — Focus introduction (4:3):** “A single abstract cyan-blue neural pathway resolving into a crisp focal point, premium scientific visualization, rich dark navy negative space, nuanced depth of field, calm and clear, not a diagram, no labels.” کاربرد onboarding welcome.
- **A04 — Sunrise quote (4:5):** “Quiet distant mountain ridges at sunrise above a sea of clouds, cinematic blue-to-amber gradient, tiny anonymous silhouette optional and not identifiable, darker uncluttered upper two thirds for accessible white overlay text, photorealistic, tranquil.” کاربرد onboarding quote؛ حدود 960×1200.
- **A05 — Daily hero (16:9):** “Golden early morning sunlight emerging over distant mountain ridges, atmospheric haze, deep blue shadows, refined premium photography, subject concentrated right of center, dark negative space on left and lower edge for UI overlay, calm scientifically informed wellness mood.” کاربرد hero روزانه؛ واقعیت زمان روز را با برچسب HTML مشخص کن.
- **A06 — Session sunrise (16:9):** “Soft realistic sunrise viewed from a quiet open landscape, natural golden glow above mountains, subdued dark navy shadows, broad uncluttered central area, refined cinematic wellness photography, no text.” کاربرد یک illustration برای قدم نور صبح؛ دیگر قدم‌ها صرفاً براساس محتوای واقعی و پس از بررسی دسته ساخته شوند.
- **A07 — Sleep (1:1):** “A slender luminous crescent moon over subtle blue clouds and fine star points, deep midnight indigo, sophisticated minimal scientific wellness artwork, soft volumetric glow, single central subject, dark border, no lettering.”
- **A08 — Exercise (1:1):** “A single sculptural dark graphite dumbbell lit by restrained warm orange edge light on a near-black navy background, cinematic premium product photography, realistic anatomy-free subject, centered, no lettering.”
- **A09 — Stress (1:1):** “A calm flowing loop of soft violet light representing a slow breath, dark indigo-black backdrop, subtle realistic volumetric glow, centered quiet minimal premium visualization, no text.”
- **A10 — Nutrition (1:1):** “One fresh green leaf with subtle dew, realistic macro detail and restrained emerald rim light on a dark navy-black background, elegant scientific wellness photography, single subject, no lettering.”
- **A11 — Light (1:1):** “A small radiant golden sun emerging through a gentle dark atmospheric gradient, refined controlled rays, premium realistic illustration, central subject on navy-black, no lettering.”
- **A12 — Focus (1:1):** “A luminous cyan neural focal point with fine interconnected blue fibers, precise and calm, premium realistic scientific visualization, dark navy-black background, centralized, no labels.”
- **A13 — Growth (1:1):** “A small delicate sprout emerging from a dark surface, subtle magenta and blue rim light, photorealistic, restrained premium editorial composition, single centered subject on deep navy, no lettering.”
- **A14 — Community (1:1, optional):** “A small cluster of connected luminous points, warm human sense of connection without faces, restrained blue-cyan highlights, quiet scientific network visualization on near-black navy, elegant minimal single composition, no icons or text.”
- **A15 — Premium (1:1):** “One refined neural brain made of delicate warm amber and gold fibers, premium realistic scientific visualization against near-black, fine golden glints, controlled glow, dark negative space, no text, no crown, no endorsement.”

**نمونهٔ اولیهٔ تولیدشده:** `design/brain-concept.png`، دارایی A02، تصویر مرجع فوق به‌عنوان الهام، ابزار تولید تصویر، ۶ دسامبر ۲۰۲۶، ۱۰۲۴×۱۰۲۴ PNG. این صرفاً نمونهٔ اولیه است؛ هنوز انتخاب نهایی یا وارد اپ نشده است. پرامپت استفاده‌شده همان توصیف A02 با دستور ممنوعیت متن، لوگو، فرد، قاب و رابط بود.

**برای هر دارایی ثبت شود:** نام فایل/نسخه، prompt کامل، تصویر مرجع، مدل یا ابزار تولید در صورت در دسترس بودن، تاریخ، ابعاد، نوع استفاده، نتیجهٔ بررسی حقوقی، تصمیم انتخاب، نسبت برش، و محل نهایی. اگر حق استفاده یا شباهت به فرد واقعی مبهم است، قبل از انتشار بررسی شود.

## ۶) ترتیب پیشنهادی تولید و پیاده‌سازی

1. **تأیید هنر اصلی:** یک نمونهٔ A02 و یک نمونهٔ UI-S08 با مرجع، سپس انتخاب سبک. هر تصویر فقط یک خروجی مستقل؛ تصویری که متن یا اجزای کلیکی را می‌سوزاند تنها برای mockup است.
2. **Design tokens + shell:** رنگ، تایپوگرافی، فاصله، دکمه، card، حالت‌ها، شش‌تب، پس‌زمینه؛ تست در ۳۲۰×۶۴۰، ۳۹۰×۸۴۴، ۴۳۰×۹۳۲ و دسکتاپ، dark/light، EN/FA.
3. **مسیر اصلی:** Home → Library → Protocol → Session → Complete، همراه با بازطراحی واقعاً کدنویسی‌شده و داده‌های واقعی. سپس پلان و Progress.
4. **سایر صفحه‌ها:** Onboarding، Community، Me، Editor، سپس همهٔ bottom sheetها، هشدارها و حالت‌های خالی/خطا.
5. **هفت تصویر دسته:** پس از تأیید یک دسته، بقیه با همان سبک ساخته و بهینه شوند؛ هر کدام نسخهٔ جدا و بدون متن. هیچ تصویر واحدی جایگزین کل رابط نشود.
6. **کنترل نهایی:** مقایسه بصری با مرجع در موبایل واقعی؛ تست لمس و کیبورد؛ بررسی HTML و RTL؛ WebP/AVIF یا PNG مناسب، lazy-load، اندازه فایل و تأثیر بر PWA؛ بررسی offline و service worker و تفاوت اولین بار/بازدید مجدد.

## ۷) چک‌لیست تحویل هر صفحه

- [ ] همهٔ دکمه‌ها، مسیرهای بازگشت و حالت‌های قبلی سالم و قابل دسترسی‌اند؛ هیچ کنترل صرفاً تصویری نیست.
- [ ] دادهٔ خالی/واقعی، بارگذاری، خطا و متن بلند با چند اندازهٔ صفحه تست شده‌اند.
- [ ] کنتراست، فوکوس، ۴۴px، RTL/FA و EN و `prefers-reduced-motion` بررسی شده است.
- [ ] تصویر با برش‌های مختلف خوانا و سبک است؛ متن زنده بالای آن قرار می‌گیرد؛ مجوز و عدم القای تأیید رسمی مشخص است.
- [ ] در مرورگر واقعی، موبایل و دسکتاپ، dark/light و آفلاین تست و اسکرین‌شات ثبت شده است؛ تنها با jsdom نمی‌توان درباره ظاهر قضاوت کرد.

## ۸) نتیجهٔ تست فعلی و محدودیت‌ها

- `npm test`: تست Community برای بارگذاری آزمایشی، فیلتر و XSS، حالت خالی/خطا، محتوای لینک، پیش‌نمایش و تأیید، ورودی نامعتبر و routing؛ و تست حذف دادهٔ پیشرفت.
- بررسی نحوی `node --check` برای `app.js`، `data.js` و `sw.js`؛ دو smoke قبلی jsdom مسیرهای onboarding، ۴۷ پروتکل، جستجو، تایمر، ثبت تکمیل، Premium، زبان و محدودیت پلن را طی کردند. این تست‌ها همهٔ حالت‌ها را پوشش نمی‌دهند و برخی harnessهای تاریخی خارج از repository هستند.
- ایراد پیدا و رفع‌شده: Clear Progress Data قبلاً steps، focusLog و weeklyFeel را پاک نمی‌کرد. اکنون پاک می‌شوند؛ plan و notes حفظ می‌شوند و برای آن تست پایدار در `tests/reset.mjs` وجود دارد.
- این اجرا **تست تصویری مرورگر واقعی، تعامل با حساب واقعی GitHub، همه دستگاه‌ها یا همه دکمه‌ها را ثابت نمی‌کند**. برای تضمین ظاهر، گرفتن و بازبینی اسکرین‌شات مرورگر و اجرای تست end-to-end واقعی در مرحلهٔ پیاده‌سازی الزامی است.

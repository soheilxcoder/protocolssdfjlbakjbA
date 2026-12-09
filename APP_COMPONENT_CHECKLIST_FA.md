# فهرست کامل اجزای اپ برای انطباق با کتاب

> وضعیت‌ها بر اساس بررسی واقعی انجام‌شده در این شاخه است. «مطابق» فقط وقتی به کار رفته که در کد و متن کتاب بررسی شده باشد. «نیاز به بررسی خط‌به‌خط» یعنی هنوز تأیید نشده، نه این‌که اشتباه است. هیچ ردیفی `Reviewed` نیست؛ این وضعیت تا تأیید شما «بازبینی نشده» می‌ماند.

راهنمای ستون‌ها: **شناسه/جزء** · **عنوان یا توضیح** · **محل در کد** · **صفحهٔ کتاب** (شروع فصل در PDF) · **وضعیت** · **تایمرها** · **یادداشت** · **آخرین کامیت اصلاح**.

## ۱. دسته‌ها (۷ دسته)

| شناسه | نام در کد | محل | صفحهٔ کتاب | وضعیت | یادداشت | کامیت |
|---|---|---|---|---|---|---|
| sleep | Sleep | docs/data.js CATEGORIES | ۱۰ (فهرست) | مطابق (نام دسته) | — | — |
| exercise | Exercise | CATEGORIES | ۱۰ | مطابق (نام دسته) | — | — |
| stress | Stress Control | CATEGORIES | ۱۰ | مطابق (نام دسته، کتاب: stress control) | — | — |
| nutrition | Nutrition | CATEGORIES | ۱۰ | مطابق (نام دسته) | — | — |
| light | Light | CATEGORIES | ۱۰ | مطابق (نام دسته) | — | — |
| focus | Focus, Motivation & Learning | CATEGORIES | ۱۰ | مطابق (نام دسته، کتاب: focus, motivation, and learning) | — | — |
| growth | Personal Growth | CATEGORIES | ۱۰ | مطابق (نام دسته) | — | — |

> شمارهٔ دسته‌ها (۰۱ تا ۰۷) حذف شد. گالری حذف شد. تب جامعه غیرفعال شد (فید GitHub خاموش است؛ اشتراک و وارد کردن برنامه از لینک باقی است).

## ۲. مجموعه‌ها (۵ مورد در کد)

تعداد مجموعه‌ها در کد **۵** است، نه ۴. این مجموعه‌ها توسط اپ ساخته شده‌اند و در کتاب تعریف نشده‌اند.

| شناسه | عنوان | محل | صفحهٔ کتاب | وضعیت | یادداشت | کامیت |
|---|---|---|---|---|---|---|
| better-sleep | Better Sleep (۷ پروتکل) | COLLECTIONS | — | نیاز به تصمیم (گروه‌بندی اپ، نه کتاب) | توضیح مجموعه توسط اپ نوشته شده | — |
| morning-routine | Morning Routine (۴) | COLLECTIONS | — | نیاز به تصمیم | شامل nut-2 و stress-5 که از مجموعهٔ صبح نیستند؛ بررسی شود | — |
| deep-focus | Deep Focus (۶) | COLLECTIONS | — | نیاز به تصمیم | — | — |
| stress-reset | Stress Reset (۵) | COLLECTIONS | — | نیاز به تصمیم | شامل sleep-8 است؛ بررسی شود | — |
| travel | Travel & Jet Lag (۳) | COLLECTIONS | — (مجموعهٔ اپ است) | نیاز به تصمیم | — | — |

## ۳. هدف‌ها و نقشهٔ هدف (GOAL_MAP)

| جزء | محل | وضعیت | یادداشت |
|---|---|---|---|
| ۱۰ هدف: sleep، energy، focus، performance، stress، learning، growth، general، nutrition، light | GOAL_MAP در docs/data.js | نیاز به بررسی | این نقشه گروه‌بندی اپ است و در کتاب نیست. شناسه‌ها بعد از حذف زیرمجموعه‌ها دوباره بررسی شوند. |
| فهرست `FOUNDATION_FIRST` | docs/data.js | نیاز به بررسی | نیاز به تأیید اینکه پروتکل‌های پایه (خواب، نور، حرکت، استرس) منطبق بر کتاب انتخاب شده‌اند. |
| فهرست `SUPPLEMENT_IDS` (sleep-9، stress-6) | docs/data.js | مطابق با متن کتاب (با هشدار پزشکی) | — |

## ۴. پروتکل‌ها (۴۷ مورد)

ستون «وضعیت» برای همه به‌روز است: عنوان‌ها مطابق کتاب‌اند؛ تایمرها در `82e1dbd` بررسی شده‌اند؛ `why` و `sci` و `summary` هنوز همه خط‌به‌خط تأیید نشده‌اند. `ev` همه صفر و `evl` همه «بازبینی نشده» است.

| شناسه | عنوان | محل | صفحهٔ کتاب | وضعیت عنوان | تایمرها | متن (why/summary/steps) | آخرین کامیت |
|---|---|---|---|---|---|---|---|
| sleep-1 | View Sunlight as Soon as Possible After Waking | docs/data.js `sleep-1` | 31 | مطابق (عنوان) | 1 تایمر (۱۰ دقیقه، مرحلهٔ ۱ «Go outside in the morning») | مطابق: خط‌به‌خط با صفحات ۳۱–۴۴ بررسی شد (why، summary، steps، safety، sci، sciInfo) | بدون تغییر (بررسی) |
| sleep-2 | View Sunlight in the Late Afternoon | docs/data.js `sleep-2` | 49 | مطابق (عنوان) | ۱ تایمر (مرحلهٔ ۰: ۱۰ دقیقه؛ کتاب ۱۰ تا ۱۵ دقیقه) | مطابق: why، summary، steps، sci و sciInfo با صفحات ۴۹–۵۳ بررسی شد؛ safety خالی است (کتاب هشدار جداگانه‌ای برای این پروتکل ندارد) | بدون تغییر (بررسی) |
| sleep-3 | Avoid Viewing Bright Lights in the Final Hour Before Bedtime | docs/data.js `sleep-3` | 53 | مطابق (عنوان) | بدون تایمر (کتاب زمان مشخصی برای این پروتکل نمی‌دهد) | مطابق: why، summary، steps (شامل لامپ قابل‌حمل و شمع)، sci و sciInfo با صفحات ۵۳–۶۰ بررسی شد | بدون تغییر (بررسی) |
| sleep-4 | Find Your Ideal To-Sleep and Wake-Up Times and Strive to Adhere to Them | docs/data.js `sleep-4` | 60 | مطابق (عنوان) | بدون تایمر | مطابق: why (مطالعهٔ کمپینگ یک‌هفته‌ای)، summary، steps، sci و sciInfo با صفحات ۶۰–۷۶ بررسی شد | بدون تغییر (بررسی) |
| sleep-5 | Lower Your Core Body Temperature at Night | docs/data.js `sleep-5` | 76 | مطابق (عنوان) | بدون تایمر | مطابق: why، summary، steps (شامل جوراب و دما)، sci و sciInfo با صفحات ۷۶–۸۰ بررسی شد | بدون تغییر (بررسی) |
| sleep-6 | Increase Your Core Body Temperature in the Final One to Two Hours of Sleep Before You Wake Up | docs/data.js `sleep-6` | 80 | مطابق (عنوان) | بدون تایمر | مطابق: why، summary، steps (گرمایش، لباس کنار تخت، بازگشت به خواب)، sci و sciInfo با صفحات ۸۰–۸۲ بررسی شد | بدون تغییر (بررسی) |
| sleep-7 | Nap (Correctly) to Offset Minor Sleep Deficits | docs/data.js `sleep-7` | 82 | مطابق (عنوان) | ۱ تایمر (مرحلهٔ ۰: ۲۰ دقیقه، کتاب «حدود ۲۰ دقیقه» و «حداکثر ۹۰») | مطابق: why (دوک‌ها و N2)، summary، steps (شامل NSDR و زمان‌ها)، sci و sciInfo با صفحات ۸۲–۸۸ بررسی شد | بدون تغییر (بررسی) |
| sleep-8 | Use Non-Sleep Deep Rest (NSDR) to Offset Sleep Deficits (and to Get Better at Falling and Staying Asleep at Night) | docs/data.js `sleep-8` | 88 | مطابق (عنوان) | ۱ تایمر (۱۰ دقیقه، کتاب «حداقل ده دقیقه») | اصلاح شد: sciInfo «Vigor» به عبارت کتاب تغییر کرد (`without sleep inertia` حذف شد؛ کتاب می‌گوید «بدون گیجی یا اختلال در خواب شب»). بقیه با صفحات ۸۸–۹۴ مطابق است. | کامیت این مرحله |
| sleep-9 | Consider Supplements to Support Sleep | docs/data.js `sleep-9` | 94 | مطابق (عنوان) | بدون تایمر | اصلاح شد: ترکیبات باقی‌مانده از فهرست کتاب اضافه شدند (GABA ۲۵۰–۵۰۰ mg، گلیسین ۱–۲ g، میواینوزیتول ۹۰۰ mg، زعفران ۳۰ mg، والرین ۵۰–۷۵ mg)؛ کیوی و آلبالوی ترش طبق تصمیم شما اضافه نشدند. هشدار پزشک، ملاتونین و تئانین با صفحات ۹۴–۱۰۰ مطابق است. | کامیت این مرحله |
| sleep-10 | Approach Prescription Sleep Drugs with Caution | docs/data.js `sleep-10` | 100 | مطابق (عنوان) | بدون تایمر | اصلاح شد: هشدار ایمنی به «قبل از استفاده از هر داروی خواب با پزشک مشورت کنید» تغییر کرد (کتاب درباره قطع دارو چیزی نمی‌گوید). بقیه (CBT، ترازودون/DORA، Ambien و گلیمفاتیک، وابستگی) با صفحات ۱۰۰–۱۰۷ مطابق است. | کامیت این مرحله |
| sleep-11 | Adjust Your Caffeine Schedule to Improve Your Sleep | docs/data.js `sleep-11` | 103 | مطابق (عنوان) | بدون تایمر | اصلاح شد: sciInfo «Adenosine» به عبارت کتاب تغییر کرد («parks in adenosine receptors» و جلوگیری از فعالیت طبیعی خستگی‌آور آدنوزین؛ عبارت «masks sleep pressure» در کتاب نیست). بقیه (۸–۱۰ ساعت، ۱۲ ساعت برای حساس‌ها، تأخیر ۳۰ تا ۹۰ دقیقه، و کیفیت خواب) با صفحات ۱۰۳–۱۰۶ مطابق است. | کامیت این مرحله |
| sleep-12 | Avoid Alcohol Within Eight Hours Before Sleep | docs/data.js `sleep-12` | 110 | مطابق (عنوان) | بدون تایمر | اصلاح شد: هشدار ایمنی از «نباید بنوشید اگر…» به شرط‌های کتاب تغییر کرد (زیاد ننوشید، هنگام رانندگی ننوشید، وابستگی، زیر سن قانونی). «zero is better than any» و توضیح ۰ تا ۲ نوشیدنی در هفته با صفحات ۱۱۰–۱۱۴ مطابق است. | کامیت این مرحله |
| sleep-13 | Avoid Cannabis as a Sleep Aid | docs/data.js `sleep-13` | 114 | مطابق (عنوان) | بدون تایمر | اصلاح شد: sciInfo «Dose» به عبارت کتاب تغییر کرد («varies depending on weight and other factors»). بقیه (REM، CBD و اضطراب، ۱۶۰ mg و بیشتر، THC) با صفحات ۱۱۴–۱۲۱ مطابق است. | کامیت این مرحله |
| sleep-14 | Avoid Screens Within an Hour or More Before Bedtime | docs/data.js `sleep-14` | 118 | مطابق (عنوان) | بدون تایمر | اصلاح شد: «if you must use» به «if you opt to use» و «blocking glasses are an option when screens cannot be avoided» به «You can also wear» تغییر کرد (عبارت «cannot be avoided» در کتاب نیست). بقیه (نظرسنجی ۲۰۱۱، ۹۰٪، LED و ملاتونین، نور آبی) با صفحات ۱۱۸–۱۲۵ مطابق است. | کامیت این مرحله |
| sleep-15 | A Tip Sheet for Avoiding Jet Lag | docs/data.js `sleep-15` | 121 | مطابق (عنوان) | بدون تایمر | اصلاح شد: جملهٔ روزه ۱۴ تا ۱۶ ساعت قبل از صبحانهٔ محلی (کتاب: «Many find it effective…») به مرحلهٔ «Eat on the local schedule» اضافه شد. بقیه (پنج عامل به ترتیب تأثیر، سفر شرقی و غربی، زمان‌بندی نور نسبت به کمینهٔ دما، و SCN) با صفحات ۱۲۱–۱۲۴ مطابق است. | کامیت این مرحله |
| ex-1 | Walk as Much as Possible Each Day | docs/data.js `ex-1` | 150 | مطابق (عنوان) | ۲ تایمر (۵ دقیقه بعد از وعده، ۵ دقیقه برای هر ۳۰ دقیقه نشستن؛ حد پایین بازه کتاب) | مطابق: why، summary، مراحل (پیاده‌روی بعد از غذا، شکستن نشستن، میز راه‌رفتن، ۷ هزار و ۱۰ هزار قدم)، AMPK و گلوکز، افسردگی و دیابت با صفحات ۱۵۰–۱۵۷ بررسی شد. | بدون تغییر (بررسی) |
| ex-2 | Resistance Train Three Times per Week | docs/data.js `ex-2` | 158 | مطابق (عنوان) | ۱ تایمر (۵ دقیقه گرم‌کردن کلی؛ حد بازه کتاب «حدود ۵ دقیقه») | اصلاح شد: یادداشت کتاب دربارهٔ محدوده تکرار اضافه شد (اگر فقط ۵ تکرار می‌شود همان را انجام دهید؛ اگر بیش از ۱۰ یا ۱۵ تکرار با فرم خوب ممکن است، تا شکست ادامه دهید). بقیه (سه جلسه در هفته و الگوی روزها، ۶۰±۲۰ دقیقه، ۴ تا ۹ ست، ترکیبی و ایزوله، استراحت‌ها، اضافه‌بار پیش‌رونده) با صفحات ۱۵۸–۱۶۵ مطابق است. | کامیت این مرحله |
| ex-3 | Do Cardiovascular Training Three Times per Week | docs/data.js `ex-3` | 191 | مطابق (عنوان) | ۳ تایمر (۴۵ دقیقه، ۲۵ دقیقه، ۶ دقیقه؛ حد پایین بازه‌های کتاب) | مطابق: سه جلسه با شدت معکوس مدت (روز ۱: ۴۵–۷۵ دقیقه کم‌شدت؛ روز ۵: ۲۵–۳۰ دقیقه متوسط؛ روز ۶: ۶–۱۷ دقیقه پرشدت)، why، summary، heart stroke volume و کاپیلاری، و sciInfo با صفحات ۱۹۱–۱۹۷ بررسی شد. | بدون تغییر (بررسی) |
| ex-4 | Incorporate Brief Mobility and Flexibility Work Two to Four Times per Week | docs/data.js `ex-4` | 202 | مطابق (عنوان) | بدون تایمر | اصلاح شد: (الف) مرحلهٔ ۲ نگه‌داشتن ۱۰ تا ۳۰ ثانیه و نسخهٔ زانو زده اضافه شد؛ (ب) مرحلهٔ ۳ نگه‌داشتن ۱۰ ثانیه و پیشرفت هفتگی اضافه شد؛ (ج) sciInfo «Range of motion» با «Some studies find» تعدیل شد؛ (د) sciInfo «Shoulder extension» از «more likely» به «made worse» تغییر کرد (عبارت کتاب). حرکت ۱ و ۴، why و summary با صفحات ۲۰۲–۲۱۰ مطابق است. | کامیت این مرحله |
| stress-1 | Do One to Three Physiological Sighs to Reduce Stress Fast | docs/data.js `stress-1` | 222 | مطابق (عنوان؛ کتاب: STRESS CONTROL PROTOCOL 1) | بدون تایمر | مطابق: why، summary، ۴ مرحله (دم عمیق، دم دوم، بازدم آهسته، تکرار تا ۳ بار)، locus coeruleus و نورآدرنالین، ساقه مغز و نخاع با صفحات ۲۲۲–۲۲۶ بررسی شد. | بدون تغییر (بررسی) |
| stress-2 | Use Deliberate Cold Exposure to Raise Your Stress Threshold | docs/data.js `stress-2` | 229 | مطابق (عنوان؛ کتاب: STRESS CONTROL PROTOCOL 2) | ۱ تایمر (۱ تا ۳ دقیقه؛ کتاب «one to three minutes») | اصلاح شد: sciInfo «Norepinephrine» با «up to the neck» و «more than fivefold… compared to baseline» و sciInfo «Dopamine» با عبارت کتاب (دوپامین پس از خشک شدن و گرم شدن هم بالا می‌ماند) کامل شد. مراحل، ۳ تا ۷ بار در هفته، ۴۰ تا ۵۰ درجه، ایمنی (۶ ساعت بعد از وزنه)، و متابولیسم با صفحات ۲۲۹–۲۳۴ مطابق است. | کامیت این مرحله |
| stress-3 | Do Non-Sleep Deep Rest (NSDR) to Buffer Against Stress | docs/data.js `stress-3` | 243 | مطابق (عنوان؛ کتاب: STRESS CONTROL PROTOCOL 3) | ۱ تایمر (۱۰ دقیقه؛ کتاب «10 to 30 minutes») | مطابق: why (قدرتمند برای کاهش استرس ناسالم و بدون گیجی خواب)، summary، مراحل (محیط آرام، دراز کشیدن، جلسهٔ راهنما، یک بار در روز)، رایگان بودن جلسه‌ها، و sciInfo با صفحات ۲۴۳–۲۴۶ بررسی شد. | بدون تغییر (بررسی) |
| stress-4 | Do a Micro Meditation Immediately After Waking Up | docs/data.js `stress-4` | 247 | مطابق (عنوان؛ کتاب: STRESS CONTROL PROTOCOL 4) | ۱ تایمر (۵ دقیقه؛ کتاب «five-minute») | اصلاح شد: sciInfo «Autonomic nervous system» از «two arms» به مدل seesaw کتاب (پاراسمپاتیک در یک انتها و سمپاتیک در انتهای دیگر، ص. ۲۱۹) تغییر کرد. بقیه (why، summary، مراحل، «sit with stress»، اضطراب و تون سمپاتیک) با صفحات ۲۴۷–۲۴۹ مطابق است. | کامیت این مرحله |
| stress-5 | Boost Your Morning Cortisol and Catecholamine Peak | docs/data.js `stress-5` | 250 | مطابق (عنوان؛ کتاب: STRESS CONTROL PROTOCOL 5) | ۲ تایمر (۱۰ دقیقه نور صبح؛ ۳ دقیقه سرما؛ کتاب «one to three minutes») | اصلاح شد: (الف) مرحلهٔ اختیاری لیکوریس و گریپ‌فروت (یک یا دو بار در هفته، در یک تا سه ساعت اول روز، با هشدار فشار خون و مشورت پزشک) اضافه شد؛ (ب) sciInfo «Cortisol» از «essential to health» به عبارت کتاب (کار اصلی کورتیزول تأمین انرژی است) تغییر کرد. بقیه (نور، آب و کافئین، ورزش صبح، سرما قبل از تمرین، هایپرونتیلیشن چرخه‌ای و ایمنی، کاتکولامین‌ها و آدرنال) با صفحات ۲۵۰–۲۶۲ مطابق است. | کامیت این مرحله |
| stress-6 | Consider Specific Supplements to Help Offset Excessive Stress | docs/data.js `stress-6` | 260 | مطابق (عنوان؛ کتاب: STRESS CONTROL PROTOCOL 6) | بدون تایمر | اصلاح شد: هشدار آشواگندا از «Do not take» به «Avoid taking» تغییر کرد (کتاب: «suggest not taking… higher than 600 mg… for more than a few weeks»). دوزهای آشواگندا (۲۰۰–۳۰۰ mg)، L-theanine (۱۰۰ یا ۲۰۰ mg)، فسفاتیدیل‌سرین (۴۰۰–۸۰۰ mg بعد از ۴ بعدازظهر)، رودیولا (۲۰۰ mg)، why و تأثیر پاراسمپاتیک، دو یا سه شب خواب بد، و تست شخص ثالث با صفحات ۲۶۰–۲۶۸ مطابق است. | کامیت این مرحله |
| nut-1 | 90 Percent or More of the Food You Eat Should Be Unprocessed or Minimally Processed | docs/data.js `nut-1` | 303 | مطابق (عنوان؛ کتاب: NUTRITION PROTOCOL 1) | بدون تایمر | اصلاح شد: sciInfo «Gut health» به عبارت کتاب (میکروبیوم مرکز توجه تحقیقات است؛ رژیم نقش بزرگی در تنوع روده دارد؛ صفحات ۳۳۰ و ۳۳۲) تغییر کرد. بقیه (فهرست غذاهای تک‌ماده‌ای، پرهیز از بسته‌بندی و سس‌ها، کره بادام‌زمینی با احتیاط و حذف کامل برای کاهش چربی بدن، لبنیات ساده، why و سلامتی، و ultra-processed با صفحهٔ ۲۸۸) مطابق است. | کامیت این مرحله |
| nut-2 | Stay Hydrated | docs/data.js `nut-2` | 309 | مطابق (عنوان؛ کتاب: NUTRITION PROTOCOL 2) | بدون تایمر | اصلاح شد: در مرحلهٔ ۲ یادداشت کتاب اضافه شد که مقدارها راهنمای کلی هستند و لازم نیست دقیقاً به اونس یا میلی‌لیتر باشند. بقیه (۱۸–۲۴ اونس صبح، ۸۰ اونس در ۱۰ ساعت، آب قبل از خواب، فرمول Galpin، ۶۲٪ آب بدن، و کم‌آبی در مطالعات کوچک) با صفحات ۳۰۹–۳۱۱ مطابق است. | کامیت این مرحله |
| nut-3 | Eat High CP:C Ratio Protein at Each Full Meal | docs/data.js `nut-3` | 316 | مطابق (عنوان؛ کتاب: NUTRITION PROTOCOL 3) | بدون تایمر | اصلاح شد: (الف) تخم‌مرغ با نسبت کالری به پروتئین نسبتاً بالا، به کتاب نزدیک شد؛ (ب) کره بادام‌زمینی: «بدون شکر و روغن اضافه»، و ترجیح دانه و آجیل کامل؛ (ج) مرحلهٔ جدید «پروتئین اول» اضافه شد (اگر پرخوری می‌کنید: پروتئین، بعد نشاسته، بعد سبزی فیبری). why، ۳۰ تا ۵۰ گرم، ۱ گرم به ازای هر پوند، و sciInfo با صفحات ۳۱۶–۳۱۹ مطابق است. | کامیت این مرحله |
| nut-4 | Choose Fibrous Vegetables and (Some) Fruit as Your Major Sources of Carbohydrates | docs/data.js `nut-4` | 320 | مطابق (عنوان؛ کتاب: NUTRITION PROTOCOL 4) | بدون تایمر | مطابق: سبزی دومین پایه و میوه سومین پایه، هدف فیبر ۳۵ گرم مردان و ۲۵ گرم زنان، منابع فیبر نامحلول/محلول/پری‌بیوتیک (ریشه‌ها و میوه‌های دانه‌دار؛ آووکادو، هویج، کلم بروکلی؛ سیب، مارچوبه، پیاز و سیر)، جویدن خوب سبزی، why و sciInfo با صفحات ۳۲۰–۳۲۴ بررسی شد. | بدون تغییر (بررسی) |
| nut-5 | Consume Healthy Fats as Part of Most Meals and Snacks | docs/data.js `nut-5` | 325 | مطابق (عنوان؛ کتاب: NUTRITION PROTOCOL 5) | بدون تایمر | اصلاح شد: sciInfo «Olive oil» که می‌گفت زیتون کنار سالمون و تخم‌مرغ در فهرست غذاهای سالم است، در کتاب پیدا نشد؛ به بیان کتاب (روغن زیتون و آووکادو چربی غیراشباع؛ ۳۰ تا ۳۵ درصد کالری از چربی غالباً غیراشباع بدون افزایش وزن، ص. ۳۳۰) تغییر کرد. بقیه (زیتون و آووکادو، روغن زیتون برای سالاد و آووکادو برای نقطهٔ دود بالا، امگا-۳ از ماهی چرب و مکمل، و ترس تاریخی از چربی) با صفحات ۳۲۵–۳۳۰ مطابق است. | کامیت این مرحله |
| nut-6 | Consume Low-Sugar Fermented Foods | docs/data.js `nut-6` | 330 | مطابق (عنوان؛ کتاب: NUTRITION PROTOCOL 6) | بدون تایمر | اصلاح شد: sciInfo «Exercise and microbiome» از عبارت کلی به یافتهٔ کتاب (ورزش متوسط تا شدید، ۳۰ تا ۹۰ دقیقه، حداقل سه بار در هفته، حداقل دو ماه؛ ص. ۳۳۱) تغییر کرد. بقیه (۲ تا ۴ سرو، موارد یخچالی، why، gut-brain axis ص. ۳۰۵، تنوع میکروبیوم و رژیم) با صفحات ۳۳۰–۳۳۲ مطابق است. | کامیت این مرحله |
| nut-7 | Consume Fatty Ocean Fish and/or Consider Omega-3 Supplements | docs/data.js `nut-7` | 335 | مطابق (عنوان؛ کتاب: NUTRITION PROTOCOL 7) | بدون تایمر | مطابق: ماهی چرب سردآبی یک تا دو بار در هفته (سالمون با پوست، ساردین، ماکرل، هرینگ)، روغن ماهی/کریل و آلگا برای گیاه‌خواران، هدف ۱۰۰۰ mg EPA (۱ گرم برای اکثر افراد، ۲ تا ۳ گرم برای برخی)، جیوه (king mackerel، swordfish، bigeye tuna) و ماهی‌های کم‌جیوه (ساردین و شاه‌ماهی‌هرینگ)، و نسخه از پزشک با صفحات ۳۳۵–۳۴۱ بررسی شد. | بدون تغییر (بررسی) |
| light-1 | View Bright Light in the First Hour After Waking to (Further) Increase Your Morning Cortisol Levels | docs/data.js `light-1` | 347 | مطابق (عنوان؛ کتاب: LIGHT PROTOCOL 1) | ۲ تایمر (۱۰ دقیقه؛ کتاب: «ten to thirty minutes… even five») | اصلاح شد: (الف) sciInfo «Lux» که می‌گفت نور ۱۰٬۰۰۰ لوکس «می‌تواند جایگزین نور خورشید» باشد، به بیان کتاب (گزینه است، جایگزین نیست؛ ص. ۳۴۸) تغییر کرد؛ (ب) مرحلهٔ ۳ که «۵ تا ۲۰ دقیقه نور خورشید» می‌گفت، به «حدود نصف زمان نور خورشید» کتاب تغییر کرد. بقیه (نور خورشید، مدت ۱۰/۲۰/۳۰ دقیقه، فاصلهٔ ۱ تا ۲ فوت، شبکیه و SCN) با صفحات ۳۴۷–۳۵۶ مطابق است. | کامیت این مرحله |
| light-3 | Avoid Viewing Bright Light One Hour Before Your Bedtime | docs/data.js `light-3` | 361 | مطابق (عنوان؛ کتاب: LIGHT PROTOCOL 3) | بدون تایمر | بدون تغییر متن. بررسی شد: فقط نور لازم در یک ساعت قبل از خواب؛ پرهیز از نور کوتاه‌موج (چراغ‌های آبی‌رنگ، LED سفید روشن، فلورسنت، صفحه‌نمایش)؛ عینک با لنز مخصوص موج کوتاه، نه «blue blocker» ساده؛ «در ساعت آخر روز نور کمی برای بیدار شدن کافی است»؛ مهار شدید ملاتونین با نور روشن در هر زمان (ص. ۳۶۱–۳۶۲). | کامیت این مرحله |
| light-4 | Expose Your Upper and Lower Body Skin to Sunlight During the Day | docs/data.js `light-4` | 370 | مطابق (عنوان؛ کتاب: LIGHT PROTOCOL 4) | ۱ تایمر (۲۰ دقیقه؛ کتاب: «twenty to thirty minutes») | اصلاح شد: (الف) مرحلهٔ «لباس» حالا «بهتر است کلاه نپوشید» و توضیح هوای سرد (کلاه لبه‌دار نگذارید تا آفتاب به صورت برسد، ص. ۳۷۰–۳۷۱) را دارد؛ (ب) مرحلهٔ «آفتاب‌سوختگی» گزینهٔ کتاب (کلاه و آستین بلند، یا ضدآفتاب معدنی با اکسید روی «نه نانو») را دارد (ص. ۳۷۲–۳۷۳)؛ (ج) «Do not stare at the sun» از ایمنی حذف شد، چون در صفحات این پروتکل نیست و از پروتکل نور ۲ است؛ (د) sciInfo «LED» به «LEDها موج کوتاه منتشر می‌کنند که خواب را مختل می‌کند» (ص. ۳۶۵) تغییر کرد. بقیه (ویتامین D، ۳ بار در هفته، ۱۰ دقیقه، ضدآفتاب، فشار خون و ضربان، ملاتونین) مطابق است. | کامیت این مرحله |
| light-5 | Expose Your Skin and Eyes to Long Wavelength Light (Red, Near-IR, and Infrared) | docs/data.js `light-5` | 378 | مطابق (عنوان؛ کتاب: LIGHT PROTOCOL 5) | ۱ تایمر (۱۰ دقیقه؛ کتاب: «ten to thirty minutes») | اصلاح شد: (الف) sciInfo «Infrared» (که می‌گفت «نامرئی است») به بیان کتاب تغییر کرد: بیشتر دستگاه‌ها NIR و/یا IR هم منتشر می‌کنند (ص. ۳۸۰)؛ (ب) sciInfo «Near-infrared» به بیان کتاب تغییر کرد: خورشید سرشار از موج بلند است، ولی در روزهای ابری کمتر است و نزدیک طلوع و غروب UV کمتری دارد (ص. ۳۸۲)؛ (ج) sciInfo «Vision» به «در برخی مطالعات بینایی را بهبود داده، و توقف یا معکوس کردن کاهش بینایی پشتیبانی بیشتری می‌گیرد» (ص. ۳۸۶–۳۸۸)؛ (د) ایمنی: «هرگز، هرگز به زور به خورشید خیره نشوید» (ص. ۳۸۴). بقیه (۱۰ تا ۳۰ دقیقه، ۳ تا ۷ روز، پوشش بیشترین سطح، ۵ تا ۱۰ دقیقه نور قرمز متمرکز، نه لیزر، یک یا دو بار در هفته، ظرف سه ساعت از بیدار شدن، پلک‌ها، mitochondria) مطابق است. | کامیت این مرحله |
| focus-1 | Shift into a State of Alertness and Focus | docs/data.js `focus-1` | 401 | مطابق (عنوان؛ کتاب: FOCUS PROTOCOL 1 / ص. ۴۰۱) | بدون تایمر | اصلاح شد: (الف) مرحلهٔ گوشی: «گوشی را دور کنید» به «گوشی را کنار بگذارید» و توضیح کتاب (حواس‌پرتی احتمالی، و گوشی در همان اتاق یا کیف پشت صندلی هم تمرکز را کم می‌کند، ص. ۴۰۱) تغییر کرد؛ (ب) sciInfo «Arousal» («در آن تمرکز را قیف می‌کنید و تلاش مداوم می‌برد») به «تمرکز به برانگیختگی خودکار بالا نیاز دارد و برای بیشتر مردم سخت است» (ص. ۳۹۵، ۴۰۱)؛ (ج) sciInfo «Alertness» («پیش‌درآمد») به «هوشیاری گام اول SDAP است و با تمرکز حلقهٔ بازخورد مثبت دارد» (ص. ۳۹۷)؛ (د) sciInfo «Focus on the material» به «SDAP نیازمند تمرکز شدید روی چیزی است که می‌خواهید یاد بگیرید» (ص. ۳۹۵). ایمنی: داروهای نسخه‌ای و ممنوعیت آمفتامین‌ها در ۱۹۷۰ (ص. ۴۰۳) و زیر ۱۸ سال (ص. ۴۲۹، از بخش نوت‌روپیک کتاب) تأیید شد. | کامیت این مرحله |
| focus-2 | Use Mental Contrasting to Achieve a “State of Urgency” and Reach Your Goals | docs/data.js `focus-2` | 441 | مطابق (عنوان؛ کتاب: LEARNING PROTOCOL 2 / ص. ۴۴۱) | بدون تایمر | بدون تغییر در مراحل WOOP (Wish، Outcome، Obstacles، Plan)، یادداشت «ثبت پاسخ‌ها»، کوتاه‌بودن مثال‌های کلی مثل «خوشبخت و موفق» (ص. ۴۴۱–۴۴۲). اصلاح شد: (الف) sciInfo «Urgency» («بدون توجه به دوست داشتن») به بیان کتاب تغییر کرد: حس فوریت را در ذهن و بدن می‌شناسیم، ولی انگیزه مبهم و گذراست (ص. ۴۴۱)؛ (ب) sciInfo «Positive thinking» («برای خودش کافی نیست» که در کتاب نیست) به «تفکر مثبت بیش‌ازحد دربارهٔ نتیجهٔ هدف، عملکرد را تضعیف می‌کند» تغییر کرد (ص. ۴۴۱). | کامیت این مرحله |
| focus-3 | Embrace Errors to Improve Your Performance | docs/data.js `focus-3` | 452 | مطابق (عنوان؛ کتاب: LEARNING PROTOCOL 3 / ص. ۴۵۲) | بدون تایمر | بدون تغییر متن. بررسی شد: سطح دشواری کمی بالاتر از توانایی، نرخ خطای ۱۵ درصد برای مهارت شناختی و ۳۰ درصد برای حرکتی، خطای عمدی نداشتن، «بدون شکاف، بدون تغییر»، و اینکه مهارت‌های کاملاً تسلط‌یافته مغز را تغییر نمی‌دهند (ص. ۴۵۲–۴۵۴). | کامیت این مرحله |
| focus-4 | Prioritize Sleep the Night After a Learning Bout | docs/data.js `focus-4` | 459 | مطابق (عنوان؛ کتاب: LEARNING PROTOCOL 4 / ص. ۴۵۹) | ۲ تایمر: NSDR ۱۰ دقیقه (کتاب: «ten to thirty minutes… at any point after») | اصلاح شد: (الف) مرحلهٔ NSDR: یادداشت کتاب دربارهٔ انجام آن قبل از یادگیری و افزایش نشاط ذهنی و جسمی اضافه شد (ص. ۴۵۹)؛ (ب) sciInfo «Plasticity» به تعریف کتاب تغییر کرد: بازسازی مغز در یادگیری، و هر تغییر پایدار رفتاری و شناختی نتیجهٔ plasticity است (ص. ۳۹۲–۳۹۳)؛ (ج) sciInfo «Night after learning» محدودیت کتاب را دارد: بسته به مهارت، خواب موج‌آهستهٔ عمیق ممکن است مهم‌تر باشد (ص. ۴۶۰). بقیه (خواب شب بعد از یادگیری، بازپخش در خواب، «Neuromodulators» و «Errors») مطابق است. | کامیت این مرحله |
| focus-5 | Incorporate Micro Rests into Your Learning Bouts | docs/data.js `focus-5` | 461 | مطابق (عنوان؛ کتاب: LEARNING PROTOCOL 5 / ص. ۴۶۱) | ۲ تایمر: ۰٫۵ دقیقه (۳۰ ثانیه، کتاب: «پنج تا سی ثانیه» برای مهارت حرکتی) و ۵ دقیقه (کتاب: «پنج تا ده دقیقه» برای یادگیری شناختی) | بدون تغییر متن. بررسی شد: استراحت‌های کوتاه بدون هیچ کاری و بدون نگاه کردن به گوشی، ۱۰ تا ۲۰ برابر سرعت بازپخش، و افزایش تراکم تکرار (ص. ۴۶۱–۴۶۲). تایمر ۳۰ ثانیه در بازهٔ کتاب است. | کامیت این مرحله |
| focus-6 | Increase Retention of New Skills and Information with Mental Rehearsal | docs/data.js `focus-6` | 464 | مطابق (عنوان؛ کتاب: LEARNING PROTOCOL 6 / ص. ۴۶۴) | بدون تایمر (کتاب: «یک تا پنج دقیقه» در خلاصه) | اصلاح شد: (الف) sciInfo «Self-testing» به «تمرین از طریق خودآزمایی بهترین راه حفظ مهارت و اطلاعات تازه در برابر فراموشی است» (ص. ۴۶۴–۴۶۵)؛ (ب) sciInfo «Forgetting» به «حافظه و مهارت‌های تازه در روزها تا هفته‌ها محو می‌شوند، مگر با تمرین مرور» (ص. ۴۶۴). بقیه (عنوان، why، summary، مراحل خودآزمایی با دوست یا ChatGPT، و بازبینی خطاهای حرکتی) مطابق است. | کامیت این مرحله |
| light-3 | Avoid Viewing Bright Light One Hour Before Your Bedtime | docs/data.js `light-3` | 361 | مطابق (عنوان) | بدون تایمر | نیاز به بررسی خط‌به‌خط | 5c1d8e0 |
| light-4 | Expose Your Upper and Lower Body Skin to Sunlight During the Day | docs/data.js `light-4` | 370 | مطابق (عنوان) | 1 تایمر (بررسی‌شده در 82e1dbd) | نیاز به بررسی خط‌به‌خط | 5c1d8e0 |
| light-5 | Expose Your Skin and Eyes to Long Wavelength Light (Red, Near-IR, and Infrared) | docs/data.js `light-5` | 378 | مطابق (عنوان) | 1 تایمر (بررسی‌شده در 82e1dbd) | نیاز به بررسی خط‌به‌خط | 5c1d8e0 |
| focus-1 | Shift into a State of Alertness and Focus | docs/data.js `focus-1` | 401 | مطابق (عنوان) | بدون تایمر | نیاز به بررسی خط‌به‌خط | 917702a |
| focus-2 | Use Mental Contrasting to Achieve a “State of Urgency” and Reach Your Goals | docs/data.js `focus-2` | 441 | مطابق (عنوان) | بدون تایمر | نیاز به بررسی خط‌به‌خط | 917702a |
| focus-3 | Embrace Errors to Improve Your Performance | docs/data.js `focus-3` | 452 | مطابق (عنوان) | بدون تایمر | نیاز به بررسی خط‌به‌خط | 917702a |
| focus-4 | Prioritize Sleep the Night After a Learning Bout | docs/data.js `focus-4` | 459 | مطابق (عنوان) | 1 تایمر (بررسی‌شده در 82e1dbd) | نیاز به بررسی خط‌به‌خط | 917702a |
| focus-5 | Incorporate Micro Rests into Your Learning Bouts | docs/data.js `focus-5` | 461 | مطابق (عنوان) | 2 تایمر (بررسی‌شده در 82e1dbd) | نیاز به بررسی خط‌به‌خط | 917702a |
| focus-6 | Increase Retention of New Skills and Information with Mental Rehearsal | docs/data.js `focus-6` | 464 | مطابق (عنوان) | بدون تایمر | نیاز به بررسی خط‌به‌خط | 917702a |
| growth-1 | Replace Mind Wandering with Present-Tethered Awareness | docs/data.js `growth-1` | 474 | مطابق (عنوان) | بدون تایمر | نیاز به بررسی خط‌به‌خط | ebe4f08 |
| growth-2 | Apply James Hollis’s Guide to Creating Your Best Life | docs/data.js `growth-2` | 482 | مطابق (عنوان) | بدون تایمر | نیاز به بررسی خط‌به‌خط | ebe4f08 |
| growth-3 | Resolve Inner Pain Points Through Expressive Writing | docs/data.js `growth-3` | 497 | مطابق (عنوان) | 1 تایمر (بررسی‌شده در 82e1dbd) | نیاز به بررسی خط‌به‌خط | ebe4f08 |
| growth-4 | Reframe Loss to Effectively Move Through Grief | docs/data.js `growth-4` | 502 | مطابق (عنوان) | 1 تایمر (بررسی‌شده در 82e1dbd) | نیاز به بررسی خط‌به‌خط | ebe4f08 |

## ۵. صفحه‌ها، تب‌ها و جریان‌ها

| جزء | محل | وضعیت | یادداشت |
|---|---|---|---|
| اسپلش (Splash) و عنوان «Protocols» | docs/index.html `#splash` | مطابق (نام اپ تأیید شده) | زیرعنوان کتاب حذف شده است (45ac313). |
| آنبوردینگ مرحلهٔ ۰ تا ۶ | docs/index.html `.ob-step` data-step 0–6 | نیاز به بررسی | مرحلهٔ ۲ نقل‌قول «Better living through chemistry…» دارد که در کتاب صفحهٔ ۹ است: مطابق. مراحل دیگر خط‌به‌خط بررسی نشده‌اند. |
| نام کاربر (اولین اجرا) | index.html `#obName` و renderOnboarding | مطابق | نام را خود کاربر وارد می‌کند؛ پیش‌فرض «Soheil» حذف شده است. |
| تب خانه (Home) | renderHome | نیاز به بررسی | کارت تغذیه و کاشی‌ها بازبینی شده‌اند؛ بقیهٔ خانه بررسی نشده. |
| کارت تغذیهٔ امروز (renderFoodCard) | app.js | نیاز به بررسی | متن‌ها با کتاب تطبیق داده شده‌اند؛ هنوز تأیید خط‌به‌خط نشده‌اند. |
| بنر استرس (#stressBanner) | app.js | مطابق (با متن کتاب) | «under a minute» و «long exhales first» حذف شد؛ مسیر Anger حذف شد. |
| تب کتابخانه (Library) و فیلترها | renderLibrary | نیاز به بررسی | — |
| صفحهٔ دسته (openCategory) | app.js | مطابق | فهرست پروتکل‌ها بدون زیرمجموعه (5028844). |
| صفحهٔ جزئیات پروتکل (openProtocol) | app.js | نیاز به بررسی | شمارهٔ دسته (۰۱–۰۷) هنوز تصمیم‌گیری نشده است. |
| جلسهٔ پروتکل: مراحل و تایمرها (renderSessionStep, advanceStep) | app.js | مطابق (تایمرها) | تایمرهای غیرضروری حذف شدند (82e1dbd). |
| کارت «KEY INSIGHT» جلسه | app.js (`steps[i][3]`) | همهٔ ۱۶۳ مرحله پر شد؛ هر جمله از متن کتاب است | نیاز به بررسی: تایمر growth-3 (۱۵ دقیقه) حد پایین بازهٔ کتاب (۱۵–۲۰) است. |
| ثبت تمرین (ex-2) | advanceStep / #wkNote / RPE | مطابق (متن جدید) | برچسب RPE «How hard did it feel? · 1–10»؛ خطای ذخیره رفع شد. این کد هنوز تست نشده است. |
| Sleep System (openSleepSystem) | app.js | نیاز به تصمیم | امتیازدهی حذف شد و چهار پاسخ به پروتکل‌ها نگاشت می‌شوند. طراحی بدون امتیاز هنوز تأیید نشده است. |
| برنامه (My Plan) و تولید برنامه (buildPlanIds) | renderPlan | مطابق (تست planner) | تعداد پروتکل روزانه (۲ تا ۵) و زمان‌بندی؛ مدت‌های تخمینی حذف شد. |
| پیشرفت (Progress) | renderProgress | نیاز به بررسی | بررسی نشده. |
| یادآورها (reminderText, checkReminders) | app.js | نیاز به بررسی | تست reminders پاس شد؛ تطابق با اقدام کاربر هنوز خط‌به‌خط بررسی نشده. |
| جامعه (Community) | index.html / app.js | غیرفعال | تب و فید GitHub غیرفعال شد (COMMUNITY_FEED_ENABLED=false). اشتراک و وارد کردن برنامه از لینک باقی است. |
| من (Me) | renderMe | نیاز به تصمیم | عبارت‌های پرمیوم («All Protocols Unlocked»، «No Ads»، «Go Premium») در کتاب نیستند. |
| نام «PROTOCOLS OS» در پاورقی | index.html foot-note | نیاز به تأیید | — |
| ویرایشگر محتوا (CMS) | renderCmsList / openCmsEditor | نیاز به بررسی | فیلدهای حذف‌شده (goal, dur, mins, freq, timing, diff) از آن حذف شدند. |
| متن‌های ترجمه (FA_DICT) | app.js | نیاز به بررسی | پوشش قابل‌مشاهدهٔ `index.html` تقریباً کامل است؛ ۹ مورد باقی‌مانده نام یا عبارت‌های پرمیوم‌اند. رشته‌های JS کامل بررسی نشده‌اند. |

## ۶. مدل داده (فیلدها)

| فیلد | وضعیت | یادداشت |
|---|---|---|
| id, n, cat, title | مطابق | `title` برابر عنوان فصل کتاب است. |
| num (شمارهٔ دسته) | حذف‌شده | حذف شد؛ نمایش در صفحه‌های دسته و جزئیات هم حذف شد. |
| summary, why, steps | نیاز به بررسی خط‌به‌خط | — |
| steps[i][2] (دقیقهٔ تایمر) | مطابق | فقط در مراحلی که نیاز دارند. |
| steps[i][3] (KEY INSIGHT) | نیاز به تصمیم | خالی. |
| ev | صفر | بدون تغییر. |
| evl | «Not reviewed» | تأیید شما لازم است. |
| safety | نیاز به بررسی | — |
| sci, sciInfo | نیاز به بررسی | نام‌های sci بازنویسی شدند؛ sciInfo برای بخشی از پروتکل‌ها تأیید شده است. |
| goal, dur, mins, freq, timing, diff | حذف‌شده | در 7183671 حذف شدند. |

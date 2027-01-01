/* ============================================================
   PROTOCOLS — Content Engine
   Original summaries written for this app.
   Schema (CMS-ready): id, title, category, goal,
   summary, why, steps[], durationLabel, minutes, frequency,
   timing, difficulty, evidence (1-5), safety, science[]
   ============================================================ */

const CATEGORIES = [
  { id:"sleep",  name:"Sleep", icon:"moon", color:"#5B8CFF", color2:"#24407A", },
  { id:"exercise",  name:"Exercise", icon:"activity", color:"#FF8A3D", color2:"#7A3B12", },
  { id:"stress",  name:"Stress Control", icon:"wind", color:"#A78BFA", color2:"#3D2A6B", },
  { id:"nutrition",  name:"Nutrition", icon:"apple", color:"#3ECF8E", color2:"#14532D", },
  { id:"light",  name:"Light", icon:"sun", color:"#FFC24B", color2:"#7A5510", },
  { id:"focus",  name:"Focus, Motivation & Learning", icon:"target", color:"#22D3EE", color2:"#0E5566", },
  { id:"growth",  name:"Personal Growth", icon:"trend", color:"#F472B6", color2:"#6B1740", },
];

/* steps: [title, description, minutes, keyInsight] */
const PROTOCOLS = [
/* ---------------- 01 SLEEP (15) ---------------- */
{ id:"sleep-1", n:1, cat:"sleep", title:"View Sunlight as Soon as Possible After Waking", summary:"Get morning sunlight in your eyes as soon as possible after waking, for at least five to ten minutes, ideally within the first thirty to sixty minutes.",
  why:"Morning sunlight raises cortisol after waking, and morning light shuts off melatonin production, the hormone that promotes sleepiness.",
  steps:[["Go outside in the morning","Get morning sunlight in your eyes as soon as possible after waking. Go outside and look in the direction of the sun for at least five to ten minutes each morning.","10","Morning sunlight is the main cue that keeps your circadian clock on schedule."],["Aim for the first hour","Your goal is to get sunlight in your eyes within the first thirty to sixty minutes of waking.","","Morning sunlight differs in quality from sunlight at other times of the day."],["Keep the view clear","View the sun without physical barriers such as awnings or buildings. Do not wear a brimmed hat or sunglasses. Viewing through a window or windshield filters out many relevant wavelengths.","","Viewing sunlight through a window or windshield filters out many of the wavelengths that matter here."],["Wait for sunrise or use daylight","If you wake before sunrise, wait for the sun to rise. On overcast days, daylight still comes through once the sun is up, so view it anyway.","","Daylight still reaches you on overcast days, so cloudy mornings still count."]],
  ev:0, evl:"Not reviewed",
  safety:"Do not stare at the sun. Never force your eyes to stay open; allow your natural squint and blink reflexes to protect your eyes.",
  sci:["Retina", "Suprachiasmatic nucleus", "Cortisol", "Melatonin"],
  sciInfo:{
    "Retina": "The neural retina at the back of each eye detects sunlight and communicates its presence to the circadian clock.",
    "Suprachiasmatic nucleus": "The suprachiasmatic nucleus (SCN), a small cluster of neurons, is the master circadian clock that coordinates the body into a twenty-four-hour rhythm.",
    "Cortisol": "Cortisol is essential to health and energy; it becomes a problem only when it is elevated at the wrong time of day.",
    "Melatonin": "Morning light shuts off melatonin production, the hormone that promotes sleepiness."
  } },
{ id:"sleep-2", n:2, cat:"sleep", title:"View Sunlight in the Late Afternoon", summary:"Get sunlight in your eyes in the late afternoon or early evening: ideally go outside for at least ten to fifteen minutes before sunset, facing west, without sunglasses, a brimmed hat or a window.",
  why:"After sundown, your eyes become more sensitive to light, and as little as fifteen seconds of bright light can significantly shift your circadian clock. Late-day sunlight partly protects against some effects of artificial light at night.",
  steps:[["Go outside before sunset","Go outside in the late afternoon or early evening and spend at least ten to fifteen minutes there before the sun sets. Seeing the sunset is a bonus.","10","Even ambient outdoor light in the late afternoon is beneficial; you do not need to see the sunset."],["Face west","If possible, face or walk west toward the sun.","","Facing west toward the sun is the recommended direction in the late afternoon."],["Keep the view direct","View the sun directly, not through a window or windshield, and without sunglasses or a brimmed hat. A rooftop or a short walk can give an unobscured view.","","A rooftop or a short walk can give you an unobscured view when you cannot see the sun from where you work."],["Especially on overcast days","Do this protocol especially on overcast days.","","This protocol matters most on overcast days."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Afternoon sunlight", "Melatonin", "Retina", "Artificial light at night"],
  sciInfo:{
    "Afternoon sunlight": "Afternoon sunlight uses the same cells and circuits as morning light, with added benefits.",
    "Melatonin": "After sundown, extremely little bright light is enough to suppress melatonin and shift your circadian clock.",
    "Retina": "The same light-sensitive retinal cells carry afternoon light signals to the clock.",
    "Artificial light at night": "Late-day sunlight partly protects against some negative effects of artificial light at night."
  } },
{ id:"sleep-3", n:3, cat:"sleep", title:"Avoid Viewing Bright Lights in the Final Hour Before Bedtime", summary:"After sundown, limit nighttime light: dim the lights, use soft amber or red light indoors, wear blue and green light blocking glasses, or use candlelight. Keep cortisol low and melatonin high in the final hours before sleep.",
  why:"LED lighting carries a risk to the circadian cycle. Shifting to amber or red lighting in the final hours before sleep can make a marked difference for some people's ability to fall and stay deeply asleep.",
  steps:[["Dim the lights","After sundown, dim the lights in your home, or wherever you are, in the hours before sleep.","","Limiting light after sundown keeps cortisol low and melatonin high in the final hours before sleep."],["Use red or amber light","Use soft amber or red light for indoor lighting after dark. These do not spike cortisol or suppress melatonin as much as many bright white LED lights do.","","Amber and red light spike cortisol and suppress melatonin less than many bright white LED lights do."],["Use a switchable lamp","Use a small portable lamp or bulb that can be switched from bright white to yellow to red, for example to find the bathroom at night.","","A lamp that switches from bright white to amber or red lets you see at night without bright light."],["Use blue and green light blocking glasses","After sundown, use UV, blue and green light blocking glasses. Consider them if you need to be on a computer, look at a phone, or watch TV at night. They also help when you cannot control the lighting, such as at a restaurant or in an airport at night.","","Blue and green light blocking glasses are the most versatile option when you cannot control the lighting."],["Candlelight","Use candlelight, and blow it out before you go to sleep.","","Candlelight is a low-intensity option for the hours before sleep."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Short-wavelength light", "Melatonin", "Retina", "Circadian clock"],
  sciInfo:{
    "Short-wavelength light": "Short-wavelength light stimulates cortisol release and inhibits melatonin; bright LEDs are short-wavelength enriched.",
    "Melatonin": "Bright light viewed late in the evening potently inhibits melatonin.",
    "Retina": "Light entering the eyes in the evening signals the clock, so dim, amber or red light is the aim in the final hours.",
    "Circadian clock": "LED lighting carries a risk to the circadian cycle; amber or red lighting can make a marked difference for some people."
  } },
{ id:"sleep-4", n:4, cat:"sleep", title:"Find Your Ideal To-Sleep and Wake-Up Times and Strive to Adhere to Them", summary:"Find your chronotype and keep a consistent sleep-wake schedule. Most people sleep between 10 p.m. and midnight and wake between 6 and 8 a.m.; get at least six to eight hours of sleep.",
  why:"Some people sleep best going to bed late and sleeping in, and others prefer early nights and early mornings. A week of camping with only sunlight and campfire light aligned participants' sleep with sunrise and sunset, and their differences in chronotype faded.",
  steps:[["Find your chronotype","Notice whether you are a late-night person, an early-morning person, or somewhere in between. Most people fall in between.","","Most people fall somewhere between early and late chronotypes."],["Choose a schedule","Most people prefer going to sleep between 10:00 p.m. and midnight and waking between 6:00 and 8:00 a.m. As long as you sleep six to eight hours, pick a sleep-wake schedule that works for you.","","Most people prefer to sleep between 10 p.m. and midnight and to wake between 6 and 8 a.m."],["Stick to it","Try to stick to your schedule. Even shifting slightly closer to your chronotype gives you much more restorative sleep.","","Shifting your schedule closer to your chronotype gives you more restorative sleep."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Chronotype", "Circadian clock", "Sunrise and sunset", "Sleep architecture"],
  sciInfo:{
    "Chronotype": "Chronotype describes whether a person prefers late or early sleep and waking; many people sleep between 10 p.m. and midnight.",
    "Circadian clock": "Where six to eight hours of sleep fall in each twenty-four-hour cycle, and how consistently, has a profound effect on waking states.",
    "Sunrise and sunset": "A week of camping with only sunlight and campfire light aligned participants' sleep with sunrise and sunset.",
    "Sleep architecture": "The architecture of each sleep-wake cycle influences both sleeping and waking states."
  } },
{ id:"sleep-5", n:5, cat:"sleep", title:"Lower Your Core Body Temperature at Night", summary:"Keep your bedroom between 65 and 68 degrees Fahrenheit, and no more than 70. Warm your hands and feet before bed, then expose them to the cool air and avoid socks.",
  why:"A cooler room helps sleep. Warming the hands and feet before bed triggers a drop in core body temperature, and the skin of the hands and feet is a primary way the body sheds heat.",
  steps:[["Cool the bedroom","Keep your bedroom between 65 and 68 degrees Fahrenheit, and a maximum of 70 degrees.","","A cool bedroom, between 65 and 68 degrees Fahrenheit and no more than 70, supports sleep."],["Warm your extremities","Take a hot shower or bath, use a sauna, or wash your face with very warm water before bed, to warm your hands and feet.","","Warming your hands and feet triggers a drop in core body temperature in compensation."],["Expose your hands and feet","Make sure your feet and hands can be exposed from under the covers. Untuck the sheets at the foot and sides of the bed.","","The skin of your hands and feet is a primary way your body sheds heat."],["Skip socks","Avoid wearing socks while you sleep, especially if you tend to wake in the middle of the night. People who run very cold at night may skip this recommendation.","","Socks can block the natural cooling that happens through the feet."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Core body temperature", "Melatonin", "Thermoregulation", "Deep and REM sleep"],
  sciInfo:{
    "Core body temperature": "Changes in core body temperature reflect and influence the circadian rhythm.",
    "Melatonin": "Core body temperature changes reflect and influence how much melatonin and other hormones are released.",
    "Thermoregulation": "Thermoregulation, the maintenance of core body temperature, is crucial for both falling and staying asleep.",
    "Deep and REM sleep": "Core temperature affects how much deep and REM sleep you get in a given night."
  } },
{ id:"sleep-6", n:6, cat:"sleep", title:"Increase Your Core Body Temperature in the Final One to Two Hours of Sleep Before You Wake Up", summary:"Raise your core body temperature in the final one to two hours before you wake: program your heating to rise one to three degrees and keep warm clothing by your bed.",
  why:"Raising core body temperature in the hours before waking increases the amount of REM sleep you get and helps you wake feeling energized.",
  steps:[["Program the heating","If your heating can be set to different times, program it to rise one to three degrees above your room temperature, starting one to two hours before your wake-up time.","","Raising core body temperature near the end of sleep increases REM sleep and helps you wake up energized."],["Keep clothing by your bed","Keep socks, sweats or even a knit cap by your bed.","","Keeping warm clothing by the bed lets you warm up quickly if you wake early."],["Wake early, warm up, return to sleep","If you wake one to two hours before your preferred wake-up time, or in the middle of the night to use the bathroom, put these on and go back to sleep until your preferred wake-up time.","","Warming up after waking early and going back to sleep can add REM sleep."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Warming before waking", "Heat and sleep", "REM sleep", "Waking energy"],
  sciInfo:{
    "Warming before waking": "Warming the core starting one to two hours before waking can leave you feeling more refreshed.",
    "Heat and sleep": "Hot temperatures are disruptive to falling and staying asleep, and the body tends not to adapt to them.",
    "REM sleep": "Raising core temperature before waking increases the amount of REM sleep you get.",
    "Waking energy": "Waking warm helps you lean into the day feeling energized."
  } },
{ id:"sleep-7", n:7, cat:"sleep", title:"Nap (Correctly) to Offset Minor Sleep Deficits", summary:"If you nap, keep it short: about fifteen to twenty minutes for an energy boost, and no more than about twenty minutes in general. Avoid late-day naps that interfere with your night's sleep.",
  why:"Napping can increase focus and learning. Sleep spindles in early N2 sleep help process new learning, and a brief nap of about twenty minutes reaches N2 sleep.",
  steps:[["Keep it short","If you need a nap, keep it to no more than about twenty minutes, and avoid naps longer than ninety minutes.","20","Keep naps to about twenty minutes and avoid naps longer than ninety minutes."],["Avoid late naps","Avoid late-day naps that interfere with your nighttime sleep. Note how groggy you feel afterward and whether you can still fall asleep at your regular bedtime.","","Note whether you can still fall asleep at your regular bedtime after a nap; that shows whether it was too late."],["Energy boost","For an energy boost to sustain focus and drive for the rest of the day, aim for a fifteen- to twenty-minute nap. Five to ten minutes gives a mild boost that does not last long.","","A fifteen- to twenty-minute nap improves focus, mood and energy for the rest of the day."],["After heavy emotions","After heavy emotions, such as from a loss, a rejection or an argument, aim for a longer nap, but no longer than ninety minutes. You may feel groggy after about forty-five minutes, because sleep is cut off before REM.","","A nap of about forty-five minutes can leave you groggy because sleep is cut off before REM."],["If you are sleep-deprived","If you are sleep-deprived for any reason, a nap of thirty, sixty or even ninety minutes is fine. Avoid longer naps, which can split your circadian rhythm.","","When you are sleep-deprived, naps of thirty to ninety minutes help, but longer naps can split your circadian rhythm."],["Consider NSDR instead","If you have trouble falling asleep at night, consider non-sleep deep rest (NSDR) instead of napping.","","If you struggle to fall asleep at night, NSDR is a better choice than a nap."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["REM sleep", "Afternoon temperature shift", "Sleep spindles", "Napping views"],
  sciInfo:{
    "REM sleep": "Sufficient REM sleep matters for mental and physical health and for performance.",
    "Afternoon temperature shift": "It is normal to feel a bit sleepy in the afternoon as body temperature shifts.",
    "Sleep spindles": "Sleep spindles in early N2 sleep help process new learning, and a brief nap of about twenty minutes reaches N2 sleep.",
    "Napping views": "Experts disagree on napping; it is fine if you follow a few simple constraints, and no nap is needed if you do not crave one."
  } },
{ id:"sleep-8", n:8, cat:"sleep", title:"Use Non-Sleep Deep Rest (NSDR) to Offset Sleep Deficits (and to Get Better at Falling and Staying Asleep at Night)", summary:"Use non-sleep deep rest (NSDR) when you feel tired or have slept poorly. It can take as little as ten minutes; longer sessions of twenty to sixty minutes can be even more effective.",
  why:"NSDR restores mental and physical vigor, is fast, safe and free, and there is evidence it can improve focus and learning. It is not meditation, breathwork or a nap; you stay awake without focusing on planning or action.",
  steps:[["Do NSDR when tired","Do NSDR when you feel tired and need to restore mental and physical vigor. It takes as little as ten minutes; longer versions of twenty, thirty or even sixty minutes can be even more effective.","10","NSDR takes as little as ten minutes, and longer sessions can be even more effective."],["After a poor night","If you did not get enough sleep the night before, do NSDR first thing in the morning. If you do not have time then, do it in the midmorning or afternoon; it will still help.","","NSDR still helps when you do it later in the day after a poor night's sleep."],["At night","If you have trouble falling asleep, or wake in the night and cannot fall back asleep, do NSDR. It is far better than tossing and turning and worrying about the sleep you are not getting.","","NSDR is a far better option than tossing and turning and worrying about the sleep you are not getting."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["NSDR", "Self-directed relaxation", "Sleep deficit", "Vigor"],
  sciInfo:{
    "NSDR": "NSDR is not meditation, breathwork or a nap: you stay awake while the body becomes extremely relaxed.",
    "Self-directed relaxation": "NSDR belongs to a category of techniques called self-directed relaxation and puts you in a unique brain state.",
    "Sleep deficit": "NSDR can help offset sleep deficits and improve falling and staying asleep at night.",
    "Vigor": "NSDR can help you feel refreshed without grogginess or impairment to your nighttime sleep."
  } },
{ id:"sleep-9", n:9, cat:"sleep", title:"Consider Supplements to Support Sleep", summary:"Consider a small supplement stack about thirty minutes before sleep, after behavioral tools: magnesium L-threonate or bisglycinate 145–250 mg, apigenin 50 mg and theanine 100–200 mg. Melatonin (0.5–1.5 mg) and the other listed compounds are in the steps at their lower doses. Consult your physician first.",
  why:"There is no pill to replace poor sleep habits, so behavioral tools come first. Supplements can interact with medicines, and product quality varies.",
  steps:[["Start with behavioral tools", "There is simply no pill to replace poor sleep habits. Try behavioral tools first.", "", "There is no pill that replaces poor sleep habits, so behavioral tools come first."], ["Consult your physician", "Consult your physician to make sure any supplement is safe for you and will not interfere with any medication you take.", "", "Consult your physician before taking any supplement, especially if you take other medications."], ["Magnesium, apigenin, theanine", "Take 145 to 250 mg of magnesium L-threonate or magnesium bisglycinate (interchangeable for sleep), 50 mg of apigenin, and 100 to 200 mg of theanine, about thirty minutes before sleep. Do not take theanine if you tend to have intense dreams or nightmares, or if you sleepwalk, as it can enhance the vividness of your dreams.", "", "Magnesium L-threonate and magnesium bisglycinate are interchangeable for improving sleep."], ["Melatonin, only at low doses", "Melatonin at 0.5 to 1.5 mg of rapid release, or 0.5 to 1.5 mg of sustained release. These are much lower doses of melatonin than you commonly see recommended. Choose a reputable brand with third-party certification and use the minimal effective dose.", "", "The melatonin doses in this step are much lower than the doses commonly recommended."], ["Other listed compounds", "Also listed: GABA 250 to 500 mg, glycine 1 to 2 g, myo-inositol 900 mg, saffron 30 mg, and valerian 50 to 75 mg. Start with the lowest listed amount of any compound.", "", "Take one compound at a time for a few nights, then add another; this shows what works for you."]],
  ev:0, evl:"Not reviewed",
  safety:"Talk to a physician before taking any of these. Melatonin can be problematic for children and adolescents who are still growing; talk to a physician first. Some people experience digestive issues or gut discomfort with magnesium L-threonate.",
  sci:["Behavioral tools first", "Evidence", "Interactions", "Melatonin dose"],
  sciInfo:{
    "Behavioral tools first": "Behavioral tools and environment changes come first; they carry no cost, cause no side effects, and often resolve persistent issues.",
    "Evidence": "The evidence for over-the-counter supplement sleep aids is difficult to parse.",
    "Interactions": "Supplements can interact with medicines and product quality varies, so discuss them with your doctor first.",
    "Melatonin dose": "Melatonin is used only at low doses of 0.5 to 1.5 mg, and only after talking with your doctor."
  } },
{ id:"sleep-10", n:10, cat:"sleep", title:"Approach Prescription Sleep Drugs with Caution", summary:"If sleep problems persist after the behavioral and stress-management protocols, talk to your doctor; cognitive behavioral therapy has shown efficacy. Avoid prescription sleep aids unless your physician prescribes them as a last resort.",
  why:"Prescription sleep aids can cause side effects such as confusion and daytime drowsiness, and some may harm sleep architecture and glymphatic function. Trazodone and DORAs appear safer, but dependence and withdrawal can still occur.",
  steps:[["Talk to your doctor","If you are still struggling after the prior sleep protocols and the stress-management protocols, talk to your doctor. There may be an underlying health condition, or your sleep issues may warrant more intensive treatment.","","Persistent sleep problems may have an underlying health condition that a doctor should assess."],["Consider cognitive behavioral therapy","Cognitive behavioral therapy has shown efficacy for sustained sleep disturbance.","","Cognitive behavioral therapy has shown efficacy for sustained sleep disturbance."],["Stay away from prescription sleep aids","Stay away from prescription sleep aids if you can. They are best avoided unless your physician prescribes them as a last resort.","","Prescription sleep aids can cause confusion and daytime drowsiness, and dependence is easy to develop."]],
  ev:0, evl:"Not reviewed",
  safety:"Talk to your doctor before using any sleep aid. Dependence can develop, and withdrawal carries its own side effects.",
  sci:["Prescription sleep aids", "Trazodone and DORAs", "Talk to a doctor", "Cognitive behavioral therapy"],
  sciInfo:{
    "Prescription sleep aids": "Older sedatives such as benzodiazepines can be addictive, cause serious side effects, and have a hard withdrawal.",
    "Trazodone and DORAs": "Trazodone and DORAs appear safer than others, yet it is easy to become dependent on them once you begin.",
    "Talk to a doctor": "If sleep problems persist, talk to your doctor before using any sleep aid.",
    "Cognitive behavioral therapy": "Cognitive behavioral therapy has shown efficacy for sleep problems."
  } },
{ id:"sleep-11", n:11, cat:"sleep", title:"Adjust Your Caffeine Schedule to Improve Your Sleep", summary:"Avoid caffeine in the eight to ten hours before bed, or twelve hours if you are sensitive. If you crash in the afternoon, try delaying your first caffeine thirty to ninety minutes after waking.",
  why:"Caffeine is a stimulant with a long half-life. Even people who fall asleep after drinking coffee may not be getting their best sleep.",
  steps:[["Set a caffeine cutoff","Avoid caffeine in the eight to ten hours before bed. Caffeine should be avoided late in the day, especially if you have trouble falling asleep.","","Caffeine has a long half-life, so it should be avoided late in the day."],["Adjust for sensitivity","Some people who are especially caffeine sensitive may need to avoid caffeine in the twelve hours before bedtime.","","People who are especially sensitive to caffeine may need to avoid it in the twelve hours before bedtime."],["Delay the morning caffeine","If you tend to experience an energy crash in the afternoon despite sleeping well, consider delaying caffeine until thirty to ninety minutes after waking up.","","Delaying morning caffeine until thirty to ninety minutes after waking can help prevent an afternoon energy crash."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Caffeine", "Adenosine", "Sleep pressure", "Sleep quality"],
  sciInfo:{
    "Caffeine": "Caffeine is a stimulant with a long half-life; people who fall asleep after coffee may not be getting their best sleep.",
    "Adenosine": "Caffeine is an adenosine antagonist: it parks in adenosine receptors, which prevents adenosine from exerting its normal fatigue-inducing activity.",
    "Sleep pressure": "Adenosine builds up through the day, creating the homeostatic sleep drive.",
    "Sleep quality": "Caffeine taken late in the day can reduce sleep quality even when you do fall asleep."
  } },
{ id:"sleep-12", n:12, cat:"sleep", title:"Avoid Cannabis as a Sleep Aid", summary:"Do not use cannabis to fall asleep or to return to sleep after night wakings. Cannabis potently reduces REM sleep. Some evidence exists for a benefit of CBD for sleep, but it is mainly due to the reduced anxiety it causes. At higher doses, such as 160 mg or more, CBD is more of a sedative.",
  why:"Cannabis potently reduces REM sleep. Some evidence exists for CBD and sleep, but its effects are mainly due to reduced anxiety it causes.",
  steps:[["Do not use cannabis for sleep","Do not use cannabis specifically for sleep. It should not be used to facilitate falling asleep or returning to sleep after night wakings.","","Cannabis potently reduces REM sleep."],["Understand CBD","CBD at higher dosages, such as 160 mg or more, is more of a sedative. The dose that works as a sleep aid varies with body weight and other factors.","","At 160 mg or more, CBD is more of a sedative than a sleep aid."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["THC", "CBD", "REM sleep", "Dose"],
  sciInfo:{
    "THC": "THC (delta-9-tetrahydrocannabinol) is the main psychoactive chemical in cannabis.",
    "CBD": "CBD's benefit for sleep is mainly due to reduced anxiety; at 160 mg or more it is more of a sedative.",
    "REM sleep": "Cannabis potently reduces REM sleep.",
    "Dose": "The CBD dose that makes it an effective sleep aid varies depending on weight and other factors."
  } },
{ id:"sleep-13", n:13, cat:"sleep", title:"Avoid Screens Within an Hour or More Before Bedtime", summary:"Keep screens out of the bedroom at night, and avoid electronic information for at least an hour before bed. If you use a screen before sleep, dim it or use its red mode.",
  why:"Light from phones and other screens can disrupt your circadian clock. Blue light in particular poses a risk to sleep, and LED screens can interrupt melatonin production.",
  steps:[["Keep screens out of the bedroom","Avoid screens in the bedroom at night. This includes phones, laptops, tablets and TV screens.","","Light from phones and other screens can disrupt your circadian clock."],["Avoid information in the last hour","Avoid consuming information on an electronic device within an hour, at least, of bedtime.","","Avoid consuming information on an electronic device for at least an hour before bed."],["Dim the screen","If you read or watch content on a screen in the hour before sleep, dim the screen: lower the brightness and/or activate the red screen function.","","Dimming the screen or turning on the red screen function helps if you opt to use a screen before sleep."],["Blocking glasses","You can also wear blue and green (short-wavelength) blocking glasses.","","You can also wear blue and green blocking glasses if you use screens before bed."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Screen use before bed", "Blue light", "Dim and red modes", "Blocking glasses"],
  sciInfo:{
    "Screen use before bed": "A 2011 National Sleep Foundation poll found that 90 percent of respondents used a screen in the hour before bed.",
    "Blue light": "Blue light in particular poses a risk to sleep, and LED screens can interrupt melatonin production.",
    "Dim and red modes": "Lower the screen brightness or activate the red screen function in the hour before sleep.",
    "Blocking glasses": "You can also wear blue and green (short-wavelength) blocking glasses."
  } },
{ id:"sleep-14", n:14, cat:"sleep", title:"A Tip Sheet for Avoiding Jet Lag", summary:"Use light, caffeine and exercise to shift your body clock before, during and after travel. Eastward travel means shifting earlier, and westward travel means shifting later.",
  why:"Five factors shift the circadian clock: light, temperature, meal times, exercise and social factors, in descending order of influence. Light timing relative to your temperature minimum is the key tool.",
  steps:[["Before traveling east","Starting two days before you leave, wake thirty to forty-five minutes earlier than usual and view bright sunlight or bright artificial light as soon as you wake. Drink caffeine early, and exercise within sixty minutes of the new earlier wake-up time.","","Eastward travel is harder because most people find it easier to stay awake later than to fall asleep earlier."],["Before traveling west","Shift everything thirty to forty-five minutes later: a slightly later wake-up time, caffeine and workouts. Still avoid caffeine in the eight to ten hours before bedtime, and view bright artificial light one to two hours after sunset.","","Before westward travel, shift your light, caffeine and exercise later."],["Time your light to your temperature minimum","Your temperature minimum occurs about two hours before your usual wake-up time. Bright light in the one to two hours after it shifts your clock earlier, which suits eastward travel. Bright light in the one to two hours before it shifts your clock later, which suits westward travel.","","Your temperature minimum occurs about two hours before your usual wake-up time."],["Eat on the local schedule","When you arrive, eat breakfast, lunch and dinner at the local times, even if you are not hungry. The sooner you get on the local meal schedule, the better. Many find it effective to fast for fourteen to sixteen hours before the local breakfast time.","","Eating on the local meal schedule helps you adjust to the new time zone."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Temperature minimum", "Circadian clock", "Jet lag", "Meal times"],
  sciInfo:{
    "Temperature minimum": "Time your light exposure by knowing your temperature minimum; this is the real power tool to shift your clock fast.",
    "Circadian clock": "Five factors shift the circadian clock: light, temperature, meal times, exercise and social factors, in descending order of influence.",
    "Jet lag": "Your SCN stays entrained to where you have been for the prior week, so you cannot simply adopt the local schedule.",
    "Meal times": "Meal times are the third factor in shifting the clock, after light and temperature."
  } },

/* ---------------- 02 EXERCISE (4) ---------------- */
{ id:"ex-1", n:1, cat:"exercise", title:"Walk as Much as Possible Each Day", summary:"Incorporate walking into your daily life. Also, in these instances in particular, if you can:",
  why:"Walking after meals is when its health benefits are amplified, and breaking up long periods of sitting with movement is part of the same approach. Step counters are helpful but not necessary.",
  steps:[["Walk after meals","Walk for five to ten minutes after meals, when health benefits of this activity are amplified.","5","Walking for five to ten minutes after meals amplifies its health benefits."],["Break up sitting","Walk or pace for at least five minutes for every thirty minutes of sitting or standing.","5","Five minutes of walking for every thirty minutes of sitting or standing is the target."],["Consider a walk-and-work desk","Consider a walk-and-work desk. If you need to be at a desk for work for long stretches of time, a sit-stand desk may be a good investment. Even better is a walk-and-work desk, with a treadmill that fits below.","","A walk-and-work desk is better than a sit-stand desk for long stretches at a desk."],["Track your steps","Seven thousand steps per day is a good goal, and ten thousand is even better. Accelerometers, step counters, or even your phone can help you keep track, but are not necessary.","","Seven thousand steps a day is a good goal, and ten thousand is even better."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["AMPK", "Walking", "Sitting", "Daily steps"],
  sciInfo:{
    "AMPK": "AMPK, an enzyme involved in movement, stimulates glucose uptake into muscle cells.",
    "Walking": "Walking has been linked to reduced risks of depression, diabetes and cardiovascular disease, and walking is the bedrock of a healthy lifestyle.",
    "Sitting": "Walking or pacing for at least five minutes for every thirty minutes of sitting or standing counters long periods of sitting.",
    "Daily steps": "Seven thousand steps per day is a good goal, and ten thousand is even better."
  } },
{ id:"ex-2", n:2, cat:"exercise", title:"Resistance Train Three Times per Week", summary:"Adhere to a program, starting with this foundational template that features three resistance training sessions every seven days.",
  why:"Resistance training builds strength and muscle through progressive overload. Sixty to eighty minutes of effortful, highly focused work sets is more than enough; hard training that goes longer tends to be more fatiguing than is conducive for recovery.",
  steps:[["Plan three sessions a week","Day 1: Cardiovascular training (explained in Exercise Protocol 3) Day 2: Resistance training of major lower body muscles: quadriceps, hamstrings, calves Your glutes, core, and lower back are indirectly trained this day given the nature of the exercises involved, but direct glute training can be added. Day 3: Rest day Day 4: Resistance training of major torso muscles: chest, back, abdominals, and core (optional neck) Day 5: Cardiovascular training (explained in Exercise Protocol 3) Day 6: Cardiovascular training (explained in Exercise Protocol 3) Day 7: Resistance training of shoulders, biceps, triceps, abdominals/core (optional forearms and neck)","","Three resistance training sessions a week on a weekly template form the foundation of this protocol."],["Warm up","I suggest doing warm-up sets differently, so you can get more out of your work sets that follow. Regardless of the repetition range you have planned for your subsequent work sets, make your first warm-up set only six to ten reps. Use a moderately light weight for you, around 40 percent of the amount of resistance you will use for your first work set. Lift and lower the weight under control throughout every set to make sure that you mentally engage the muscles you are trying to train. Then rest one to two minutes, and do a second warm-up set, but this time perform only four to eight reps using about 65 percent of the weight you’ll use for your first work set. For some people that’s enough warm-up before the first work set. If your work sets are going to be heavy on a given exercise, meaning they will have you reaching failure (that is, again, the inability to continue moving the weight in good form) after completing just five to seven reps, then I suggest you rest an additional one to two minutes after your second warm-up set and do a third and final warm-up set. For that third warm-up, use about 75 percent of the weight you’ll use on your first work set. And for that third warm-up set, keep the reps low, to only two to four. Yes, you could do more, but that’s not the goal. You’re not trying to stimulate any adaptations with your warm-up sets. Rather, think of them—and especially that third warm- up set—as rehearsals for the real deal: the work sets to follow. Warm-up sets are about preparing your body and mind for the work sets.","5","Warm-up sets begin with many reps at light resistance, then use fewer reps at more resistance, with 1 to 2 minutes of rest between them."],["Choose compound and isolation exercises","It’s crucial that at least one of the two to three exercises for a muscle group be a compound (multi-joint) exercise. In most cases you’ll also want to do one isolation (single joint) exercise for the same muscle group. Doing two to three exercises (with two to three work sets for each exercise) brings you to four to nine work sets per muscle group. (I recommend not going above nine work sets total for a single muscle group in a workout, given that you are training multiple muscle groups in each workout. Indeed, aiming for six hard work sets per muscle group per workout is often better, provided that at least three of those sets are from a compound exercise and you take those work sets to failure.)","","Each major muscle group needs at least one compound exercise and one isolation exercise."],["Work sets","But if you can only get 5 reps, do that. Or if you can continue past 10 or 15 reps (reps in good form, that is!), keep going until you reach failure. Don’t stop simply because you’ve reached a given number of reps. Remember, too, that you must use progressive overload to get results. Once you can perform 10 reps of a compound exercise, or 10–15 of an isolation exercise, in perfect form, you’ll want to increase the amount of weight for work sets of that exercise in the next workout, which will very likely reduce the number of reps you can do until you progress further, and so on. This is absolutely key! Rest duration between warm-up sets: 1–2 minutes Rest duration between work sets: 2–5 minutes, depending on repetition range. Typically people rest longer (3–5 minutes) between work sets of compound exercises than between work sets of isolation exercises (90 seconds–3 minutes), and I suggest you do the same.","","Work sets should go to failure at about 6 to 10 reps for compound exercises and 8 to 15 for isolation exercises."],["Progressive overload","Progressive overload is key! I know that the requirement for progressive overload is a giant “duh” to many of you out there, but others may need this reminder. If you do the same workout every week, using the same weights, reps, and sets, take note. You might sweat, work hard, and feel the mood enhancements of exercise but your progress will halt. Because we’re keeping the work sets to just two or three, you must challenge your muscles by either increasing the amount of weight or the number of reps, or both, while keeping your form excellent. “More weight or more reps, perfect form, and pushing to failure.” That should be your resistance training mantra!","","Increase the weight once you can perform 10 reps of a compound exercise, or 10 to 15 of an isolation exercise, in perfect form."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Muscle", "Progressive overload", "Compound exercise", "Isolation exercise"],
  sciInfo:{
    "Muscle": "Resistance training builds strength and muscle, with work sets taken close to failure.",
    "Progressive overload": "Once you can perform 10 reps of a compound exercise, increase the weight in the next workout.",
    "Compound exercise": "Each major muscle group gets at least one compound (multi-joint) exercise.",
    "Isolation exercise": "Each major muscle group also gets at least one isolation (one-joint) exercise."
  } },
{ id:"ex-3", n:3, cat:"exercise", title:"Do Cardiovascular Training Three Times per Week", summary:"Elevate your heart rate for anywhere from six to seventy-five minutes, three times per week. Plan three sessions, each focused on stimulating a different specific adaptation: a long, a medium, and a brief cardiovascular workout, scaling the intensity inversely with the duration of each session. That means the long cardio workout should be of low intensity, the brief cardio workout should be of high intensity. Here is how to incorporate cardio into the overall program:",
  why:"Each cardiovascular session targets a different adaptation, and intensity is scaled inversely with duration: the long session is low intensity and the brief session is high intensity.",
  steps:[["Long, low-intensity session","Day 1: Cardiovascular training, 45–75 minutes (low intensity/long duration)","45","The long cardio session should be low intensity and continuous, lasting 45 to 75 minutes."],["Moderate session","Day 5: Cardiovascular training, 25–30 minutes (moderate intensity/moderate duration)","25","Medium cardio sessions last about 25 to 30 minutes at moderate intensity."],["Brief, high-intensity session","Day 6: Cardiovascular training, 6–17 minutes (high intensity/brief duration)","6","Intensity scales inversely with duration: the shorter the session, the higher the intensity."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Cardiovascular adaptation", "Intensity", "Session duration", "Specific adaptation"],
  sciInfo:{
    "Cardiovascular adaptation": "Cardio increases the heart's efficiency in delivering blood and oxygen, and triggers capillary growth in muscles.",
    "Intensity": "Intensity is scaled inversely with duration: long sessions are low intensity and brief sessions are high intensity.",
    "Session duration": "Three sessions a week last about 45 to 75, 25 to 30, and 6 to 16 minutes.",
    "Specific adaptation": "Each of the three sessions is planned to stimulate a different specific adaptation."
  } },
{ id:"ex-4", n:4, cat:"exercise", title:"Incorporate Brief Mobility and Flexibility Work Two to Four Times per Week", summary:"Do four specific movements to improve your mobility, two to four times a week. Refer to the instructions below to target areas susceptible to injury as you do these movements. Wrist, back, knee, hip, and shoulder injuries are common. The movements described here will ensure mobility in these areas. They aren't a guarantee against injuries, but they can help tremendously.",
  why:"Wrist, back, knee, hip and shoulder injuries are common. These movements target those areas. They are not a guarantee against injury, but they can help a lot.",
  steps:[["Deep sumo squat, torso twist and look up","Set your feet a few inches wider than your shoulders, then squat down as far as you can. Put your elbows against the insides of your knees and your palms and fingers together in “prayer” position, and push out gently with your elbows until you feel a stretch in your hips and inner thighs. Then raise one arm and, with your index finger, point directly up at the ceiling (or as high overhead as you can) while keeping your other elbow against the inside of your knee. Let your gaze follow your finger, which will naturally have you twist your torso and turn your neck to raise that arm. Look directly up at your index finger for three to ten seconds. Inhale and exhale. Then put your arm down, reset to the first squat position with both elbows against the insides of your knees. Place your hands in prayer position for three to ten seconds, and then raise your other arm up to point at the ceiling. Twist your torso and look up at your index finger for three to ten seconds. Repeat three times for each side. You may have to stand up between sets. That is fine. This is a great movement because it gets you squatting deep, it improves your thoracic spine and neck mobility, and you’ll also feel a decent stretch in your inner thighs and hips. It will also reveal if you have any asymmetries in your mobility (perhaps one side versus the other) which is common. I demonstrate this movement here: protocolsbook.com/videos. Note: If you can’t point and/or look all the way up to directly overhead, start by pointing and looking up at a lower angle. Gradually progress to pointing and looking directly overhead.","","Mobility work takes about ten minutes per session and can be done at the end of another workout."],["Knees behind your glutes","This is one I learned from mobility expert Kelly Starrett whom I mentioned earlier in this chapter. Since it may not be easy for most people to envision, try this: Start in a standing lunge by placing one foot in front of you and the other foot behind you. Bend your front knee and keep your rear leg straight or a bit bent. Now nudge the foot in front of you slightly farther out. Bend that front knee more and focus on stretching the hip flexors at the top of your back leg. You may need to lean your torso back a bit to really feel the hip flexor stretch. Okay, notice the knee of your back leg is now behind your glutes? That is what I mean by “get your knee behind your glutes.” Slowly ease into this hip flexor stretch for ten to thirty seconds while exhaling. It’s fine to reach up and look overhead while doing this, as that will help extend the hip flexor, but keep your attention on the back leg. Your front leg is there for stability and you can bend it to provide more rear-placed-leg hip stretch. Repeat for each side three times. I demonstrate this movement here: protocolsbook.com/videos. Next, you’re going to kneel on both knees. Then put one knee up in front of you (the foot of that same leg is thus flat on the ground). The shin of your rear leg is parallel to the ground. That means your back foot will be sole-facing-up. Place your hand on that raised front knee for stability and gently extend the back leg until you feel a stretch in your hip flexor. Again, think “I need to get my knee behind my glutes.” Keep your torso upright, your eyes forward or up, and even lean slightly back at the waist. Hold the stretch for ten to thirty seconds. Repeat three to four times. Don’t forget to breathe. I demonstrate these movements here: protocolsbook.com/videos. The reason to do this: Your hip flexors are located where your leg meets your pelvis. When you sit, your hip flexors are partially flexing. When you run, bike, or walk up a set of stairs, your hip flexors are repeatedly flexing as you bring your knee up and forward. Modern life has us flexing our hip flexors all the time. A key step toward good mobility is to make sure you can extend your hips. Hip extension is the opposite of hip flexion—it moves your knee away from the front of your pelvis, to a location behind you. Hence the directive here. Once you experience how good it feels during (and after!) this stretch, you’ll be looking for ways to do it more often.","","Wrist, back, knee, hip and shoulder injuries are common, and these movements target those areas."],["Reverse tabletop","Sit on the floor with your feet in front of you, the soles of your feet and butt on the ground, and with your knees bent. Place your hands at your sides a few inches away from your hips, with your palms down. Turn your hands so your fingers point away from you out to each side. See if you can slowly push your pelvis up so that the tops of your legs and torso are parallel to the floor, and your knees are at a 90 degree right angle. Many people find they can’t get into this “reverse tabletop” position for very long, if at all, but some can. See if you can hold that position for ten seconds. If you can’t do this, practice doing this each week for three sets of however long you can hold it until you can easily remain in this position for ten seconds. Once you can do that, move to the following progression: Sit on the floor with your feet in front of you, with the soles of your feet and butt on the ground, and your knees bent. Place your hands just behind your hips, with your palms down. Turn your hands so your fingers point backward. See if you can slowly push your pelvis up so that the tops of your legs and torso are parallel to the floor, and your knees are at a 90 degree right angle. Once again, the goal is to get into the flat reverse tabletop position and hold for ten seconds. For some people this will take a while to achieve. For others it will be easy depending on your level of shoulder mobility. These movements are also great for wrist mobility, too, by the way. Once that final “reverse tabletop” variation is achievable, then you can start to experiment SLOWLY with this next movement. Sit on the floor with your legs straight in front of you, heels on the ground and the soles of your feet facing forward. Place your hands flat on the ground just behind you, with your fingers pointed backward. Keep them there as you gently and slowly scoot your glutes forward. Remember, your hands stay flat on the ground and fixed in place. Keep scooting forward until you feel a stretch in your biceps and shoulders. Exhale, and see if you can ease into it another centimeter or so. Once you can extend your shoulders back behind you with the edges of your hands touching, you are getting to quite mobile shoulder status. The reason to do this: Tight shoulders can arise from many sources, but often there will be people who can raise their arms to the front or to the side without issue but who don’t have the mobility to raise their arms up behind them, meaning they don’t have much shoulder extension mobility. This is made worse by desk work, and the chin-down/forward-leaning posture that is nearly ubiquitous nowadays, thanks to excessive amounts of time texting and scrolling on our phones. Shoulder tightness and neck and back pain are often linked too. Improving your shoulder extension mobility is straightforward. It just requires a willingness to work through these progressions. Wrist, back, knee, hip, and shoulder injuries are super common and many can be avoided by a quality strength training program and by including some basic mobility exercises like the ones in this protocol. Some quick movements you can incorporate in your routine are the “face pulls,” which strengthen these and other areas, as well as neck training a few times a week, as described in Exercise Protocol 2 and shown at protocolsbook.com/videos. You will be amazed at how strong, mobile, and stable your shoulders, neck, and upper back will be if you do. Do not push too fast when it comes to mobility work! Work through the progressions listed above over the course of months or more. Make it painless but deliberate, and you will build and maintain much greater shoulder, hip, knee, back, and wrist mobility.","","Using a full range of motion in resistance training also supports mobility."],["Founder pose","The final mobility exercise is the Founder pose, made popular by chiropractor Eric Goodman, who has served as a conditioning coach for numerous top athletes in sports ranging from cycling to surfing to water polo. I was referred to his work by friends who previously had back pain and shoulder pain, and who sit a lot of the day. “You have to try this thing called Founder pose,” I kept hearing. Mind you, in my role, I hear that about a thousand times per day about a variety of things, so I’m not easily moved to try them. But I heard this decompresses the spine and trains your musculature to work properly as a functional unit. I tried Eric’s Founder pose and, wow, it’s great. Not just because it feels good while you do it but your posture improves. And it definitely made me more flexible. So what is it? It’s similar to the “chair pose” in yoga but while that mainly emphasizes the musculature of the front of the body, the Founder pose emphasizes mobility of your posterior and lateral chains: your hamstrings, glutes, lower and upper back, and thoracic muscles. Here is how you do it: Stand with your feet a bit wider than your shoulders, toes pointing slightly out. Stand as tall as you can by pressing your heels down and lifting your head up, as if a string were tied to the top of your head but your heels were fastened down to the ground. Hinge your hips so you lean slightly forward at the waist—almost as though you’re about to sit in a chair but freeze only about a third of the way down into the movement. Your hips and glutes are back behind your heels, and your knees are just slightly bent. Keep your head as far away from your glutes as possible. You should feel a stretch in your lower back and hamstrings. If not, lean farther forward at the waist until you do. Raise your chest, and with your arms at your sides, turn your thumbs out and away from the midline of your body (away from your belly button). Keeping your thumbs rotated out, start to slowly lift your arms. Stop when you feel more stretching in your lower back and/or the backs of your legs. Now move your hips back a few inches more. And raise your chest and head, aka “make your spine long,” still pressing your heels down. Raise your arms a bit more if you can (thumbs still pointed away from your navel in external rotation), all the while pushing your heels down. Hold this position for five more seconds then stand up straight. Repeat that one to two times, as often as every day or even just a few times a week. Thank me later. No, thank Eric Goodman! I demonstrate this movement here: protocolsbook.com/videos.","","These movements are not a guarantee against injury, but they can help tremendously."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Mobility", "Range of motion", "Hip flexors", "Shoulder extension"],
  sciInfo:{
    "Mobility": "Four movements target the wrist, back, knee, hip and shoulder areas where injuries are common.",
    "Range of motion": "Some studies find that full-range resistance training can be as effective as static stretching for flexibility and mobility.",
    "Hip flexors": "The knee-behind-the-glutes movement stretches the hip flexors at the top of the back leg.",
    "Shoulder extension": "Desk work and forward-leaning posture make shoulder tightness worse, and shoulder tightness and neck and back pain are often linked."
  } },

/* ---------------- 03 STRESS CONTROL (6) ---------------- */
{ id:"stress-1", n:1, cat:"stress", title:"Do One to Three Physiological Sighs to Reduce Stress Fast", summary:"Breathe in the pattern known as the physiological sigh. Inhale deeply through your nose until your lungs are full (your belly should expand out while you inhale), then sharply inhale a second time, also through your nose, to maximally inflate your lungs. Then slowly exhale through your mouth until your lungs are empty of air. Repeat this in-in-out breathing pattern up to three times, in succession, as needed to reduce your stress level (meaning, your level of autonomic arousal) fast.",
  why:"Breathing and state of mind influence each other, and specific breathing patterns connect to the brainstem circuits that modulate norepinephrine release. The physiological sigh is a fast and effective way to deliberately calm down.",
  steps:[["Inhale through the nose","Inhale deeply through the nose until the lungs are full; the belly should expand while you inhale.","","A physiological sigh starts with a full inhale through the nose that expands the belly."],["Second sharp inhale","Inhale sharply a second time through the nose to maximally inflate the lungs.","","A second sharp inhale through the nose maximally inflates the lungs."],["Slow exhale","Exhale slowly through the mouth until the lungs are empty.","","A slow exhale through the mouth empties the lungs."],["Repeat if needed","Repeat this in-in-out pattern up to three times in succession, as needed to reduce your level of autonomic arousal.","","Repeating the in-in-out pattern up to three times reduces autonomic arousal quickly."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Physiological sigh", "Norepinephrine", "Brainstem", "Locus coeruleus"],
  sciInfo:{
    "Physiological sigh": "Breathing and state of mind influence each other, and one physiological sigh often does the trick.",
    "Norepinephrine": "Norepinephrine is released from the locus coeruleus to make us alert, and specific breathing patterns connect to that release.",
    "Brainstem": "Neurons in the brainstem that control breathing also extend down into the spinal cord.",
    "Locus coeruleus": "Norepinephrine is released from specific brain locations, including the locus coeruleus."
  } },
{ id:"stress-2", n:2, cat:"stress", title:"Use Deliberate Cold Exposure to Raise Your Stress Threshold", summary:"Put yourself in uncomfortably cold water three to seven times per week. This can be as simple as a cold shower, or as involved as an ice bath. For the duration, choose one of these options:",
  why:"Deliberate cold exposure increases your stress threshold rather than only reducing the intensity of the stress response. For most people, somewhere between 40 and 50 degrees Fahrenheit works well.",
  steps:[["Choose the cold water","Use a cold shower or an ice bath. The water should be uncomfortably cold: enough to trigger the impulse to get out, but safe for up to three minutes.","","The water should be uncomfortably cold, enough to trigger the urge to get out, but safe for up to three minutes."],["Choose the duration","Option A: a timed session of one to three minutes. Option B: decide in advance a number of \"walls\" to climb over, where each wall is a moment you feel the impulse to exit and stay instead.","3","You can use a timed session of one to three minutes, or count the urges to exit that you choose to stay through."],["Frequency","Do this three to seven times per week. If the water burns or causes a headache, it is probably too cold.","","Water that burns or causes a headache is probably too cold; about 40 to 50 degrees Fahrenheit works well for most people."]],
  ev:0, evl:"Not reviewed",
  safety:"Staying in the cold much longer than the protocol describes could be unsafe. Wait at least six hours after resistance training before deliberate cold exposure, or do it before training, or on another day. Never do cyclic hyperventilation before or during deliberate cold exposure, or near water.",
  sci:["Stress threshold", "Norepinephrine", "Dopamine", "Metabolism claims"],
  sciInfo:{
    "Stress threshold": "Deliberate cold exposure increases your stress threshold rather than only reducing the stress response.",
    "Norepinephrine": "One study found that full-body (up to the neck) immersion in water at about 57 degrees Fahrenheit for one hour triggered a more than fivefold increase in norepinephrine levels compared to baseline.",
    "Dopamine": "Cold exposure increases adrenaline, norepinephrine and dopamine; dopamine in particular remains elevated long after you dry off and warm up.",
    "Metabolism claims": "The data are not strong enough to support claims that cold exposure increases metabolism."
  } },
{ id:"stress-3", n:3, cat:"stress", title:"Do Non-Sleep Deep Rest (NSDR) to Buffer Against Stress", summary:"Do a non-sleep deep rest (NSDR) session for 10 to 30 minutes. Sit or, ideally, lie down in a quiet place and listen to a scripted NSDR session. Guided NSDRs in different voices are available online (hubermanlab.com/nsdr) for zero cost and can be downloaded to use offline (also at no cost). NSDR is especially useful in high-stress times lasting weeks or longer, such as intense work or school periods, or when facing deadlines and life transitions, such as raising young kids or caring for an elder. Ideally you do NSDR once per day but it is beneficial to reduce stress at any point. I do it at least once a week, depending on my schedule.",
  why:"NSDR is particularly potent for limiting unhealthy stress. It restores mental and physical energy without creating sleep inertia grogginess, and it can be especially useful during high-stress periods that last weeks or longer.",
  steps:[["Find a quiet place","Sit or, ideally, lie down in a quiet place.","","Lying down in a quiet place is ideal for NSDR."],["Listen to a scripted session","Play a scripted NSDR session for ten to thirty minutes.","10","Guided NSDR sessions in different voices are available online at no cost and can be downloaded for offline use."],["Repeat daily","Ideally do NSDR once per day. It is beneficial to reduce stress at any point, and it is especially useful in high-stress periods.","","NSDR is especially useful during high-stress periods that last weeks or longer."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["NSDR session", "Sleep inertia", "High-stress periods", "Unhealthy stress"],
  sciInfo:{
    "NSDR session": "An NSDR session lasts ten to thirty minutes, sitting or lying in a quiet place while listening to a scripted NSDR session.",
    "Sleep inertia": "NSDR restores mental and physical energy without creating sleep inertia grogginess.",
    "High-stress periods": "NSDR is especially useful in high-stress periods lasting weeks or longer, such as intense work or school periods, deadlines, and life transitions.",
    "Unhealthy stress": "NSDR is particularly potent for limiting unhealthy stress."
  } },
{ id:"stress-4", n:4, cat:"stress", title:"Do a Micro Meditation Immediately After Waking Up", summary:"Incorporate a simple, five-minute daily meditation into your routine. Any time of day can be beneficial, but doing it before getting out of bed each morning ensures you don’t have to carve out time later and may offer distinct benefits as well. If you feel an urgency to get out of bed before five minutes have elapsed, stay put. Contrary to how it is usually framed, meditation is one of the best forms of resilience training. So see this as an opportunity to practice resilience. This meditation is not about clearing the mind. It’s about building the capacity to sit with the stress that even micro meditation can trigger. This will help you better deal with real-life stressors once your day starts.",
  why:"Mindfulness-based meditation practices buffer against stress and anxiety, which share an elevated sympathetic tone that exceeds the demands of the stressor. The aim is not to clear the mind but to build the capacity to sit with the stress that meditation itself can trigger.",
  steps:[["Sit for five minutes","Practise a five-minute meditation, ideally before getting out of bed.","5","Meditating for five minutes before getting out of bed means you do not need to find time for it later."],["Stay with the urge to get up","If you feel an urgency to get out of bed before five minutes have elapsed, stay put.","","Meditation is one of the best forms of resilience training."],["Practise sitting with stress","Let the session build resilience: sit with the stress that meditation can trigger, rather than trying to clear your mind.","","This meditation builds the capacity to sit with the stress it can trigger, rather than trying to clear your mind."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Meditation", "Sympathetic tone", "Autonomic nervous system", "Anxiety"],
  sciInfo:{
    "Meditation": "Mindfulness-based meditation practices buffer against stress and anxiety.",
    "Sympathetic tone": "Stress and anxiety share an elevated sympathetic tone that exceeds the demands of the stressor.",
    "Autonomic nervous system": "In the seesaw model, the parasympathetic is at one end and the sympathetic at the other.",
    "Anxiety": "Even brief daily sessions reduce anxiety; the aim is to build the capacity to sit with stress that meditation can trigger."
  } },
{ id:"stress-5", n:5, cat:"stress", title:"Boost Your Morning Cortisol and Catecholamine Peak", summary:"Stack three to four of the pro-cortisol and pro-catecholamine triggers below in the morning, and limit them at night.",
  why:"Cortisol and the catecholamines adrenaline and norepinephrine are often thought of as stress chemicals. Stacking morning triggers can raise the morning cortisol and catecholamine peak. Dopamine is the third catecholamine.",
  steps:[["Get bright light", "Get bright light, ideally sunlight, in your eyes for about ten minutes as soon as possible after waking. If you wake before sunrise, wait for the sun or use a 10,000 lux light.", "10", "Bright light in the first hours after waking is one of the morning triggers for cortisol and catecholamines."], ["Hydrate and have caffeine", "Drink 16 to 32 ounces of water and consume caffeine within the first two hours of your day: 100 to 400 mg depending on body weight and tolerance. A strong cup of coffee or yerba maté has 150 to 200 mg.", "", "Caffeine still has a positive effect on other catecholamines even for people who drink it regularly."], ["Exercise in the morning", "Do cardiovascular or resistance training within the first two to three hours of waking, the closer to waking the better. If you cannot, take a brief walk, do jumping jacks, skip rope, or light calisthenics for five to ten minutes.", "", "Morning exercise works best within the first two to three hours of waking, and the closer to waking the better."], ["Cold exposure before training", "Do one of the deliberate cold exposure protocols, which takes one to three minutes, before resistance training rather than after. A cold shower also works.", "3", "Cold exposure before resistance training is better than cold exposure after it."], ["Alternative: cyclic hyperventilation", "Do 25 to 30 deep, vigorous inhales through the nose, each followed by a passive exhale through the mouth. Then exhale fully and hold for 30 to 60 seconds. Repeat for two to three more rounds.", "", "Cyclic hyperventilation is an alternative to cold exposure, and it must never be done near water or while driving."], ["Optional: licorice root or grapefruit", "Consider occasional use, once or twice per week, of low-dose licorice root containing glycyrrhizin, or grapefruit, in the first one to three hours of your day. Both can significantly increase cortisol and the duration of cortisol action.", "", "Licorice root and grapefruit can increase cortisol and the feeling of morning energy and focus, but at high doses they can raise blood pressure or fluid retention."]],
  ev:0, evl:"Not reviewed",
  safety:"Never do cyclic hyperventilation before or during deliberate cold exposure, near water, while driving, operating machinery, or doing anything that demands attention. Licorice root and grapefruit can raise blood pressure or cause fluid retention at high doses; use the minimal effective dose and consult your doctor first.",
  sci:["Cortisol", "Catecholamines", "Adrenal release", "Dopamine"],
  sciInfo:{
    "Cortisol": "Cortisol is involved in the stress response, but its main function is to provide enough energy for the demands of life; it is not purely a stress chemical.",
    "Catecholamines": "The catecholamines are adrenaline, norepinephrine and dopamine.",
    "Adrenal release": "Adrenaline and cortisol are released from the adrenal glands.",
    "Dopamine": "Dopamine escaped the stress-chemical label but is usually thought of as purely a pleasure chemical, which is also incorrect."
  } },
{ id:"stress-6", n:6, cat:"stress", title:"Consider Specific Supplements to Help Offset Excessive Stress", summary:"Find a combination of supplements that might help you combat severe or prolonged periods of stress. Remember: Behavioral protocols are the foundation of mental and physical health and performance, and that is especially true when it comes to stress control. It’s also true that if your sleep duration and quality are not sufficient, no amount of pharmacology will help, at least not for long. Refer to chapter 1 for more on that topic. With that said, below is a list of supplements that have shown some efficacy for reducing various aspects of the stress response:",
  why:"These supplements can increase parasympathetic activation and reduce sympathetic activation, directly or indirectly. They may help during periods such as two or three nights of poor sleep due to emotional strain, or when behavioral changes are not enough.",
  steps:[["Ashwagandha","200 to 300 mg, one to two times per 24 hours, taken only in the afternoon and/or evening.","","Ashwagandha is taken only in the afternoon or evening."],["L-theanine","100 mg or 200 mg, one to three times per day. If you drink caffeine regularly or are under unusually high stress, take it with your caffeine.","","Take L-theanine with your caffeine if you drink caffeine regularly or are under unusually high stress."],["Phosphatidylserine","400 to 800 mg once per day, anytime after 4:00 p.m.","","Phosphatidylserine is taken once a day, anytime after 4:00 p.m."],["Rhodiola rosea","200 mg, once or twice per day.","","Consult a physician before taking any of these supplements, and proceed with caution."]],
  ev:0, evl:"Not reviewed",
  safety:"Proceed with caution. As always when discussing supplements or medication, it is important to consult with a physician. Make sure there is no dangerous interaction and that the product is reliable. Avoid taking ashwagandha at dosages higher than 600 mg per day for more than a few weeks without taking at least a few weeks off. Stick to major brands with third-party testing.",
  sci:["Ashwagandha", "L-theanine", "Phosphatidylserine", "Rhodiola rosea"],
  sciInfo:{
    "Ashwagandha": "Ashwagandha: 200 to 300 mg, one to two times per 24 hours, taken only in the afternoon and/or evening.",
    "L-theanine": "L-theanine: 100 mg or 200 mg, one to three times per day; if you drink caffeine regularly, take it with your caffeine.",
    "Phosphatidylserine": "Phosphatidylserine: 400 to 800 mg once per day, anytime after 4:00 p.m.",
    "Rhodiola rosea": "Rhodiola rosea: 200 mg, once or twice per day."
  } },

/* ---------------- 04 NUTRITION (7) ---------------- */
{ id:"nut-1", n:1, cat:"nutrition", title:"90 Percent or More of the Food You Eat Should Be Unprocessed or Minimally Processed", summary:"Eat and cook with single-ingredient, non-processed foods. These include meat, fish, eggs, poultry, fruit, vegetables, rice, lentils, beans, oatmeal, pasta, olive oil, avocado oil, and even butter (albeit in small portions). They can be consumed alone or combined in recipes, and of course you can use spices, seasonings, and salt as well. Avoid ready-to-eat packed foods or packaged multi-ingredient foods.",
  why:"Eating whole, minimally processed foods is linked to disease prevention, longevity, cognition, mood, energy and healthy weight management. Processed foods are linked to obesity, high blood pressure, heart disease, gastrointestinal disorders and cancer.",
  steps:[["Eat single-ingredient foods","Eat and cook with single-ingredient, non-processed foods such as meat, fish, eggs, poultry, fruit, vegetables, rice, lentils, beans, oatmeal, pasta, olive oil, avocado oil and, in small portions, butter. Spices, seasonings and salt are fine.","","Single-ingredient, non-processed foods are the basis of this protocol; spices, seasonings and salt are fine."],["Avoid packaged foods","Avoid ready-to-eat packaged foods and most pre-packaged sauces and condiments, which typically contain a fair amount of added sugar. Read nutrition labels.","","Most pre-packaged sauces and condiments contain a fair amount of added sugar."],["Keep nut butters moderate","Consume nut butters in moderation. Some contain processed oils and added sugar. If you are trying to lose body fat, abstain from nut butters entirely.","","Nut butters can be healthy, but some contain processed oils and added sugar, and abstaining from them helps if you are losing body fat."],["Choose plain dairy","Eat full-fat yogurt, cottage cheese and other dairy in plain flavors. For taste, add fruit, a drizzle of honey, or a pinch of cinnamon rather than added sugar.","","Plain full-fat dairy is the preferred choice in this protocol."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Ultra-processed foods", "Processed foods and health", "Gut health"],
  sciInfo:{
    "Ultra-processed foods": "There is plenty of evidence linking ultra-processed foods with heart disease, type 2 diabetes, obesity, depression and impaired sleep.",
    "Processed foods and health": "Processed foods are linked to obesity, high blood pressure, heart disease, gastrointestinal disorders and cancer.",
    "Gut health": "The microbiome has become a focal point of health research, and diet plays a huge role in a diverse, healthy gut."
  } },
{ id:"nut-2", n:2, cat:"nutrition", title:"Stay Hydrated", summary:"Regardless of what and when you choose to eat: Consume 18 to 24 ounces of water upon waking. Try to do this first thing in the morning before drinking or eating anything else, including coffee or other forms of caffeine. Aim to consume about 80 ounces of water across the first ten hours of the day. That’s about 2.4 liters.",
  why:"Water is essential for every biological process. Hydrating properly can immediately improve energy, focus and general well-being; hydration is rarely discussed compared with dehydration.",
  steps:[["Water on waking","Drink 18 to 24 ounces of water first thing in the morning, before anything else, including coffee or other caffeine.","","Drinking water first thing in the morning, before coffee or other caffeine, is the first step."],["Spread water across the day","Aim for about 80 ounces, roughly 2.4 liters, across the first ten hours of the day. You do not need 8 ounces every hour; the earlier in the day the better.","","About 80 ounces, roughly 2.4 liters, across the first ten hours of the day is the target. These quantities are general guidelines, not an exact ounce or milliliter."],["Ease off before bed","Avoid a lot of water in the hours before bedtime, so you wake as infrequently as possible to use the bathroom.","","Drinking less water in the hours before bed helps you wake less often to use the bathroom."],["Water during exercise","Galpin Equation: body weight in pounds divided by 30 gives the ounces to drink every 15 to 20 minutes of workout time. For a 150-pound person, that is 5 ounces every 15 to 20 minutes.","","During exercise, divide your body weight in pounds by 30 to get the ounces to drink every 15 to 20 minutes."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Hydration", "Water in biology", "Body water", "Hydration beyond heat"],
  sciInfo:{
    "Hydration": "Hydration can immediately improve energy, focus and well-being, and it is rarely discussed compared with dehydration.",
    "Water in biology": "Water is essential for every biological process we need in order to live and function.",
    "Body water": "By one estimate, an adult human is about 62 percent water.",
    "Hydration beyond heat": "Hydration matters not only in hot or dry environments, and under-hydration reduced performance in small studies."
  } },
{ id:"nut-3", n:3, cat:"nutrition", title:"Eat High CP:C Ratio Protein at Each Full Meal", summary:"Aim to include 30 to 50 grams of high complete-protein-to-calorie ratio foods at each meal or snack. Your daily goal should be around 1 gram per pound of body weight. This is the cornerstone of your diet.",
  why:"Complete proteins contain all nine amino acids that the body cannot make itself. The body uses them to maintain a healthy immune system, produce certain hormones, and maintain and increase muscle mass.",
  steps:[["30 to 50 grams per eating occasion", "Include 30 to 50 grams of high complete-protein-to-calorie-ratio foods at each meal or snack.", "", "Thirty to fifty grams of high complete-protein-to-calorie foods at each meal or snack is the target."], ["Daily goal", "Aim for a daily total of about 1 gram of protein per pound of body weight. This is the cornerstone of your diet.", "", "A daily protein goal of about one gram per pound of body weight is the cornerstone of the diet."], ["Choose high CP:C sources", "Poultry, lean red meat, fish and shellfish are the best sources for animal-based diets. Eggs also work, though they have a relatively high calorie-to-protein ratio. Whey protein, plain full-fat Greek yogurt and cottage cheese also work. Plant options include beans with rice, lentils, soy, seitan and quinoa, which have a less favorable ratio.", "", "Poultry, lean red meat, fish and shellfish are the best animal sources of high complete-protein-to-calorie foods."], ["Limit nut butters", "Nuts, nut butters and most cheeses are calorie dense and are not high-quality protein sources. If you eat nut butter, limit it to a few tablespoons per week, with only nuts and salt as ingredients and no sugar or added oils. Eating whole nuts and seeds instead is better.", "", "Nuts, nut butters and most cheeses are calorie dense and are not high-quality protein sources."], ["Protein first if you tend to overeat", "If you tend to overeat, whichever foods you choose, eat your high CP:C protein first, then any starches, then your fibrous vegetables. This improves satiety, appetite regulation and digestion.", "", "Eating protein first, then starches, then fibrous vegetables helps satiety and appetite regulation."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Amino acids", "Complete proteins", "Muscle", "Immune system"],
  sciInfo:{
    "Amino acids": "The human body needs twenty amino acids, and nine of them cannot be made by the body.",
    "Complete proteins": "Foods that contain all nine essential amino acids are called complete proteins.",
    "Muscle": "These proteins help the body maintain and increase muscle mass.",
    "Immune system": "Complete proteins help maintain a healthy immune system, produce certain hormones, and maintain muscle mass."
  } },
{ id:"nut-4", n:4, cat:"nutrition", title:"Choose Fibrous Vegetables and (Some) Fruit as Your Major Sources of Carbohydrates", summary:"Vegetables should form the second major brick in the foundation of your diet and fruit, the third. If protein is the cornerstone, these foods build on it by helping to ensure enough vitamin, mineral, and other micronutrient intake. These foods are also essential for our fiber intake. Men should aim for at least 35 grams per day, and women at least 25 grams per day.",
  why:"Vegetables and fruit provide vitamins, minerals and flavonoids. Fiber comes in insoluble, soluble and prebiotic forms, each with its own role, and higher fiber intake is linked to a lower risk of metabolic syndrome and coronary heart disease.",
  steps:[["Vegetables as the second foundation","Build meals around vegetables, the second major foundation of your diet.","","Vegetables should be the second major foundation of your diet."],["Fruit as the third foundation","Add fruit as the third major foundation of your diet.","","Fruit is the third major foundation of your diet."],["Fiber targets and sources","Aim for at least 35 g of fiber a day for men and at least 25 g for women. Vary your sources: root vegetables and fruit with edible seeds for insoluble fiber; avocados, carrots and Brussels sprouts for soluble fiber; apples, asparagus, onions and garlic for prebiotic fiber.","","Men should aim for at least 35 grams of fiber a day, and women at least 25 grams."],["Chew vegetables well","Chew vegetables well so they digest properly.","","Vegetables require more chewing, so chew them well to digest them properly."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Fiber types", "Soluble fiber", "Insoluble fiber", "Prebiotic fiber"],
  sciInfo:{
    "Fiber types": "Fiber comes in insoluble, soluble and prebiotic forms, and we need all three.",
    "Soluble fiber": "Soluble fiber dissolves in water.",
    "Insoluble fiber": "Insoluble fiber does not dissolve in water and is present in root vegetables and fruits with edible seeds; it helps with stool formation.",
    "Prebiotic fiber": "Prebiotic fiber feeds the bacteria in the gut."
  } },
{ id:"nut-5", n:5, cat:"nutrition", title:"Consume Healthy Fats as Part of Most Meals and Snacks", summary:"Most of your fat intake should come from unsaturated fats. These are present in olives, avocados, olive oil, and avocado oil, among other foods. Cook with olive oil, and use it for your salad dressing. If you need an oil with a higher smoke point for certain recipes, avocado oil is a good choice. Consume omega-3 polyunsaturated fats. These are present in fatty ocean fish, like salmon with the skin, and in various fish oil and krill supplements.",
  why:"The fear of fat is based less on science than on history. Low-fat products often replaced fat with ultra-processed foods, which were much worse for us than the fat we were avoiding.",
  steps:[["Mostly unsaturated fats","Most of your fat intake should come from unsaturated fats, such as olives, avocados, olive oil and avocado oil.","","Most of your fat intake should come from unsaturated fats."],["Cook and dress with olive oil","Cook with olive oil and use it for salad dressing. For recipes that need a higher smoke point, use avocado oil.","","Olive oil is for cooking and salad dressing; avocado oil is for recipes that need a higher smoke point."],["Include omega-3 fats","Eat omega-3 polyunsaturated fats from fatty ocean fish such as salmon with the skin, or from fish oil and krill supplements. See Nutrition Protocol 7.","","Omega-3 polyunsaturated fats come from fatty ocean fish such as salmon with the skin."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Unsaturated fats", "Olive oil", "Omega-3 fats", "Fear of fat"],
  sciInfo:{
    "Unsaturated fats": "Fats are broadly divided into saturated and unsaturated, and most of your fat should be unsaturated.",
    "Olive oil": "Olive oil and avocado oil are unsaturated fats; about 30 to 35 percent of calories from mostly unsaturated fat gives the benefits of fat without weight gain.",
    "Omega-3 fats": "Omega-3 polyunsaturated fats are present in fatty ocean fish, such as salmon with the skin.",
    "Fear of fat": "Fat was feared largely on the basis of history; low-fat products often replaced fat with ultra-processed foods."
  } },
{ id:"nut-6", n:6, cat:"nutrition", title:"Consume Low-Sugar Fermented Foods", summary:"Consume two to four servings of low-sugar fermented foods per day. Eating foods like sauerkraut, kimchi, pickles in brine (that require refrigeration), kefir, low-sugar kombucha, miso, and natto supports a healthy gut microbiome, which in turn supports all your bodily functions.",
  why:"The gut microbiome is shaped by diet, environment and exercise, and it supports all bodily functions, including brain function through the gut-brain axis.",
  steps:[["Two to four servings daily","Eat two to four servings of low-sugar fermented foods per day.","","Two to four servings of low-sugar fermented foods a day support a healthy gut microbiome."],["Choose refrigerated options","Choose foods such as sauerkraut, kimchi, pickles in brine that require refrigeration, kefir, low-sugar kombucha, miso and natto.","","Refrigerated fermented foods such as sauerkraut, kimchi and kefir are examples to choose."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Microbiome and diet", "Gut-brain axis", "Exercise and microbiome", "Fermented foods"],
  sciInfo:{
    "Microbiome and diet": "The specific makeup of the microbiome, including its diversity, changes according to diet and environment.",
    "Gut-brain axis": "The gut-brain axis is the connection between cells in the digestive tract and specific areas of the brain.",
    "Exercise and microbiome": "Moderate-to-high-intensity exercise for thirty to ninety minutes, at least three times per week for at least two months, is likely to change the gut microbiome.",
    "Fermented foods": "Low-sugar fermented foods such as sauerkraut or kimchi promote microbiome health."
  } },
{ id:"nut-7", n:7, cat:"nutrition", title:"Consume Fatty Ocean Fish and/or Consider Omega-3 Supplements", summary:"Make a point to consume some fatty, cold water fish once or twice a week. Consider including salmon with the skin, sardines, mackerel, or herring as part of your weekly diet. Take supplements of fish oil or krill oil, or, if you’re vegan, algae oil. Aim to consume 1,000 milligrams of eicosapentaenoic acid (EPA) per day.",
  why:"Humans cannot make omega-3 fatty acids and must get them from the diet. Omega-3s have been linked to memory, cognition, mental health and heart health.",
  steps:[["Fatty cold-water fish weekly","Eat fatty, cold-water fish once or twice a week, such as salmon with the skin, sardines, mackerel or herring.","","Fatty, cold-water fish once or twice a week is a key source of omega-3 fats."],["Fish, krill or algae oil","Take fish oil or krill oil, or algae oil if you are vegan.","","Fish oil, krill oil, or algae oil for vegans are the supplement options for omega-3s."],["Aim for about 1,000 mg of EPA","Aim for 1,000 milligrams of EPA per day. For most people, 1 gram per day is enough; some people benefit from 2 to 3 grams.","","About 1 gram of EPA per day is enough for most people, and some people benefit from 2 to 3 grams."],["Choose lower-mercury fish","Prefer cold-water fish with lower mercury levels, such as sardines and herring.","","King mackerel, swordfish and bigeye tuna have the highest mercury levels, so choose lower-mercury fish such as sardines and herring."]],
  ev:0, evl:"Not reviewed",
  safety:"King mackerel, swordfish and bigeye tuna are among the fish with the highest mercury levels. Some people may ask their doctor to prescribe an omega-3 product.",
  sci:["Omega-3s", "EPA", "Mercury", "Low-mercury fish"],
  sciInfo:{
    "Omega-3s": "Humans cannot make omega-3 fatty acids and must get them from the diet.",
    "EPA": "Aim for about 1,000 milligrams of EPA per day; some people benefit from 2 to 3 grams.",
    "Mercury": "King mackerel, swordfish and bigeye tuna are among the fish with the highest mercury levels.",
    "Low-mercury fish": "Cold-water fish with the lowest mercury levels, such as sardines and herring, are excellent sources of omega-3s."
  } },

/* ---------------- 05 LIGHT (5) ---------------- */
{ id:"light-1", n:1, cat:"light", title:"View Bright Light in the First Hour After Waking to (Further) Increase Your Morning Cortisol Levels", summary:"Get morning sunlight in your eyes as soon as possible after waking. If the sun hasn’t risen yet, or is otherwise inaccessible, view a 10,000 lux artificial light. Either one will significantly elevate your post-waking morning cortisol levels, which is highly beneficial if it occurs in the first hour of your day. The timing will vary based on when you wake up, and where you live. Refer to the information below to figure out what’s best for you. Ten to thirty minutes is a good general rule, but even if you can only grab five, do it. Some is better than none.",
  why:"Viewing bright light in the first hour after waking significantly elevates post-waking cortisol, which is highly beneficial when it occurs in the first hour of the day.",
  steps:[["View morning sunlight","Get morning sunlight in your eyes as soon as possible after waking. If the sun hasn’t risen yet, or is otherwise inaccessible, view a 10,000 lux artificial light.","","Bright light in the first hour of the day significantly raises post-waking cortisol, which is highly beneficial."],["Choose the duration","On clear mornings shoot for a minimum of ten minutes, on partially cloudy days, get a minimum of twenty minutes, and on very overcast days, thirty minutes. Ten to thirty minutes is a good general rule, but even if you can only grab five, do it. Some is better than none.","10","Ten minutes on clear mornings, twenty on partly cloudy days and thirty on very overcast days; even five minutes is better than none."],["Use a 10,000 lux light if needed","Just aim to be in front of it at a distance of about one to two feet for at least ten minutes total in the first hour after waking.","10","Sitting one to two feet from a 10,000 lux light for at least ten minutes in the first hour is an option when the sun is not available."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Lux", "Retina", "Cortisol", "Duration"],
  sciInfo:{
    "Lux": "A 10,000 lux artificial light is an option when the sun is not out. It is not a replacement for sunlight, but it significantly elevates post-waking cortisol.",
    "Retina": "Light-sensitive cells in the eyes carry the morning light signal to the circadian clock.",
    "Cortisol": "Bright light in the first hour after waking raises cortisol, which is highly beneficial at that time of day.",
    "Duration": "About ten minutes on clear mornings, twenty on partially cloudy days, and thirty on very overcast days."
  } },
{ id:"light-2", n:2, cat:"light", title:"View Sunlight in the Late Afternoon and/or Early Evening to Help Buffer Against Negative Effects of Artificial Light at Night", summary:"View sunlight in the afternoon and early evening, for five to thirty minutes. Follow the same general guidelines as for Light Protocol 1. Simply go outside, take off your sunglasses (eyeglasses and contacts are fine), and face in the direction of the setting sun. Don’t wear a brimmed hat. And again, don’t stare at the sun; blink as needed. Do not replace late afternoon/evening sunlight viewing with a 10,000 lux artificial light. It’s too bright, and the wavelengths these devices emit can mess up your sleep-wake cycle.",
  why:"Melatonin begins to rise in the late afternoon and early evening, and bright light suppresses it. Late-day sunlight helps buffer the effects of artificial light at night.",
  steps:[["Go outside in the afternoon","View sunlight in the afternoon and early evening, for five to thirty minutes.","5","Late-afternoon sunlight follows the same general guidelines as the morning sunlight protocol."],["Face the setting sun","Simply go outside, take off your sunglasses (eyeglasses and contacts are fine), and face in the direction of the setting sun. Don’t wear a brimmed hat.","","Facing the setting sun without sunglasses or a brimmed hat gives the most direct view."],["Blink, do not stare","And again, don’t stare at the sun; blink as needed.","","Blink as needed; the goal is light, not staring at the sun."],["Do not use a 10,000 lux light instead","Do not replace late afternoon/evening sunlight viewing with a 10,000 lux artificial light. It’s too bright, and the wavelengths these devices emit can mess up your sleep-wake cycle.","","A 10,000 lux artificial light is too bright here, and its wavelengths can disrupt your sleep-wake cycle."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Vitamin D", "Afternoon sunlight", "Melatonin", "Full-spectrum sunlight"],
  sciInfo:{
    "Vitamin D": "Sunlight on the skin triggers vitamin D production.",
    "Afternoon sunlight": "Late-day sunlight is not replaced by artificial light, which is too bright and can disrupt the sleep-wake cycle.",
    "Melatonin": "Melatonin begins to rise in the late afternoon and early evening, and bright light suppresses it.",
    "Full-spectrum sunlight": "Low-angle sunlight is lower in UV and short wavelengths, so its longer wavelengths tell the brain that night is coming."
  } },
{ id:"light-3", n:3, cat:"light", title:"Avoid Viewing Bright Light One Hour Before Your Bedtime", summary:"In the one hour before your bedtime, use only as much artificial light as necessary to safely carry out your nighttime activities. That recommendation holds until you wake up the next morning to begin your day. Be especially mindful to avoid viewing bright short wavelength light at this time. Avoid not just lights that appear blue, but also bright “white” LED lights, fluorescent lights, and screens, because they emit a lot of short wavelengths that stimulate cortisol release and inhibit melatonin. If you can’t avoid viewing bright short wavelength light, consider wearing short wavelength light blocking lenses. Not simply “blue blockers,” but these specific lenses. For anyone seeking an easier transition into sleep and better overall sleep, these glasses can be helpful.",
  why:"Short-wavelength light stimulates cortisol release and inhibits melatonin. Melatonin, the hormone that promotes sleepiness, is potently inhibited by viewing bright light at any time of day or night.",
  steps:[["Use only necessary light","In the one hour before your bedtime, use only as much artificial light as necessary to safely carry out your nighttime activities. That recommendation holds until you wake up the next morning to begin your day.","","In the hour before bed, use only as much artificial light as you need to carry out your nighttime activities."],["Avoid short-wavelength light","Be especially mindful to avoid viewing bright short wavelength light at this time. Avoid not just lights that appear blue, but also bright “white” LED lights, fluorescent lights, and screens, because they emit a lot of short wavelengths that stimulate cortisol release and inhibit melatonin.","","Bright white LEDs, fluorescent lights and screens emit short wavelengths that stimulate cortisol release and inhibit melatonin."],["Consider specific lenses","If you can’t avoid viewing bright short wavelength light, consider wearing short wavelength light blocking lenses. Not simply “blue blockers,” but these specific lenses.","","Light-blocking lenses that block short wavelengths are an option when you cannot avoid bright light; they are not simply blue blockers."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Short-wavelength light", "Evening wakefulness", "Lenses", "Cortisol and melatonin"],
  sciInfo:{
    "Short-wavelength light": "Short wavelengths stimulate cortisol release and inhibit melatonin, and bright LEDs, fluorescent lights and screens emit many of them.",
    "Evening wakefulness": "In the final hour of the day, very little bright light is needed to wake you up.",
    "Lenses": "Short-wavelength-blocking glasses are an option when bright short-wavelength light cannot be avoided.",
    "Cortisol and melatonin": "Bright LEDs, fluorescent lights and screens emit many short wavelengths that stimulate cortisol and inhibit melatonin."
  } },
{ id:"light-4", n:4, cat:"light", title:"Expose Your Upper and Lower Body Skin to Sunlight During the Day", summary:"Get twenty to thirty minutes of outdoor sunlight exposure to your skin at least three times per week, and ideally every day. Wear the minimum amount of clothing that allows you to be comfortable and that is appropriate for your environment, without covering your entire body (for example, shirtless with shorts, or shorts and a tank top, or a swimsuit. In some cases, jeans and a short-sleeved T-shirt may be what’s called for). It is best that you do not wear a hat during this time. I discuss cold weather options below.",
  why:"Sunlight on the skin triggers vitamin D production. Artificial light can serve as a health-promoting supplement on days when you cannot get enough sunlight, but it does not replace sunlight.",
  steps:[["Outdoor sunlight on your skin","Get twenty to thirty minutes of outdoor sunlight exposure to your skin at least three times per week, and ideally every day.","20","Twenty to thirty minutes of outdoor sunlight on your skin at least three times a week is the target."],["Wear minimal clothing","Wear the minimum amount of clothing that allows you to be comfortable and that is appropriate for your environment, without covering your entire body (for example, shirtless with shorts, or shorts and a tank top, or a swimsuit. In some cases, jeans and a short-sleeved T-shirt may be what’s called for). It is best that you do not wear a hat during this time.","","Wear the minimum clothing that keeps you comfortable without covering your entire body, and skip a hat."],["Avoid sunburn","So the takeaway message is to avoid sunburn at all costs.","","Any amount of sunburn is bad for you; a mineral sunscreen whose only active ingredient is zinc oxide is a good option when UV is strong."]],
  ev:0, evl:"Not reviewed",
  safety:"Excessive UV light causes sunburn and increases the risk of certain forms of skin cancer.",
  sci:["Melatonin", "Short-wavelength light", "Blood pressure", "LED lighting"],
  sciInfo:{
    "Melatonin": "Bright light in the hours before sleep, especially short-wavelength light from LEDs, suppresses melatonin.",
    "Short-wavelength light": "Short-wavelength light stimulates cortisol release and inhibits melatonin.",
    "Blood pressure": "Nighttime bright light increases blood pressure and heart rate.",
    "LED lighting": "LEDs emit short wavelengths that disrupt sleep."
  } },
{ id:"light-5", n:5, cat:"light", title:"Expose Your Skin and Eyes to Long Wavelength Light (Red, Near-IR, and Infrared)", summary:"Use a long-wavelength-light-emitting (LWL) device for ten to thirty minutes, three to seven days per week. For general health effects (energy, skin appearance, exercise recovery, etc.), the goal is to illuminate the largest area of your skin, face, and head that you can. This will obviously depend on what LWL device you have access to and the amount of time you can devote to this.",
  why:"Long-wavelength (red and near-infrared) light has been studied for skin appearance, exercise recovery and vision. Evidence for slowing vision loss is gaining support.",
  steps:[["Use a long-wavelength light device","Use a long-wavelength-light-emitting (LWL) device for ten to thirty minutes, three to seven days per week.","10","A long-wavelength light device used for ten to thirty minutes, three to seven days a week supports general health."],["Cover as much skin as you can","For general health effects (energy, skin appearance, exercise recovery, etc.), the goal is to illuminate the largest area of your skin, face, and head that you can.","","For general health, illuminate the largest area of skin, face and head you can."],["Optional vision protocol","Expose your face to long wavelength light from a concentrated red light source (not laser!) for five to ten minutes once or twice per week, and do it within three hours of waking.","","A concentrated red light source, not a laser, used for five to ten minutes within three hours of waking is an option for vision health."],["Eyes","However, in this and other long wavelength light protocols, you are welcome to close your eyes.","","Long-wavelength light passes through the eyelids to reach the photoreceptors, so you may close your eyes."]],
  ev:0, evl:"Not reviewed",
  safety:"Use a concentrated red light source, not a laser. Never, ever, force yourself to stare at the sun. Blink as needed.",
  sci:["Infrared", "Mitochondria", "Near-infrared", "Vision"],
  sciInfo:{
    "Infrared": "Most long-wavelength devices also emit near-infrared (NIR) and/or infrared (IR) light.",
    "Mitochondria": "Studies suggest red, near-infrared and infrared light can enhance the functioning of mitochondria, the energy-producing parts of cells.",
    "Near-infrared": "The sun is rich in long-wavelength light, but it is less available on overcast days, and UV is less of an issue when the sun is low around sunrise and sunset.",
    "Vision": "Long-wavelength light can boost vision in some studies, and the ability to slow, halt, or reverse vision loss is gaining more and more support."
  } },

/* ---------------- 06 FOCUS / LEARNING (6) ---------------- */
/* Evidence is not independently reviewed (ev:0). */
{ id:"focus-1", n:1, cat:"focus", title:"Shift into a State of Alertness and Focus", summary:"Get alert and focused but not stressed, using foundational, behavioral or pharmacological tools. Put your phone away, even out of sight in a bag.",
  why:"Getting alert and focused is the first step of self-directed adaptive plasticity (SDAP). Having the phone in the room, even in a bag behind or under your chair, reduces the ability to focus on cognitive tasks and increases the energy that focus takes.",
  steps:[["Get alert, not stressed","Reach a state of elevated autonomic (sympathetic) arousal, but not stress. Use tools from three categories: foundational, behavioral, and pharmacological.","","Reach a state of alertness that is not stress: elevated sympathetic arousal is what focus requires."],["Put your phone away","Put your phone away. You may think you have a focus problem, but you are likely distracted by something in your surroundings, most often the smartphone. Studies show that even having it in the same room, in a bag behind or under your chair, reduces your ability to focus on cognitive tasks and/or increases the energy it takes.","","Even a phone sitting in a bag near you reduces your ability to focus on cognitive tasks."]],
  ev:0, evl:"Not reviewed",
  safety:"Amphetamines were made illegal for non-prescription use in the early 1970s. It is suggested that kids under the age of eighteen avoid energy drinks or pre-workout formulas.",
  sci:["Arousal", "Alertness", "Phone in the room", "Focus on the material"],
  sciInfo:{
    "Arousal": "Focus requires elevated autonomic arousal, and focusing is hard for most people.",
    "Alertness": "Alertness is the first step of SDAP, and it works with focus in a positive feedback loop.",
    "Phone in the room": "Having a phone in the room, even in a bag behind or under your chair, reduces your ability to focus.",
    "Focus on the material": "SDAP requires you to focus intensely on what you are trying to learn."
  } },
{ id:"focus-2", n:2, cat:"focus", title:"Use Mental Contrasting to Achieve a “State of Urgency” and Reach Your Goals", summary:"Use WOOP: write your Wish, Outcome, Obstacles and Plan. It works best if you record your answers, and it works for both short- and long-term goals.",
  why:"Mental contrasting creates a state of urgency by contrasting the goal visualization with the obstacles to reaching it. Too much positive thinking about the goal can undermine motivation.",
  steps:[["Wish","Name the big, overall goal: the skills, credentials, or proficiencies you want. Avoid general aims such as wanting to be happy and successful.","","Mental contrasting is the most reliable way to create a state of urgency."],["Outcome","Describe what you want to feel once you have achieved the goal. Daydream freely at this step.","","Urgency is an experience you know in your mind and body, while motivation can be vague and ephemeral."],["Obstacles","Be hyperrealistic about the obstacles you expect, and how you will feel and react when they arise.","","Be hyperrealistic about the obstacles you expect and how you will feel when they arise."],["Plan","Write if-then statements for each obstacle. These are action steps.","","If-then statements for each obstacle are action steps."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Mental contrasting", "Urgency", "Obstacles", "Positive thinking"],
  sciInfo:{
    "Mental contrasting": "Mental contrasting imagines your goals and the obstacles to achieving them in a structured way.",
    "Urgency": "Urgency is an experience we all know in our mind and body, while motivation can be vague and ephemeral.",
    "Obstacles": "Too much positive thinking can undermine motivation just as easily as it increases it.",
    "Positive thinking": "Positive thinking and visualization are great, but too much positive thinking about goal outcomes undermines performance."
  } },
{ id:"focus-3", n:3, cat:"focus", title:"Embrace Errors to Improve Your Performance", summary:"Work at a difficulty just beyond your current ability, so that about 15 percent of attempts are errors for cognitive skills and about 30 percent for motor skills. Do not make errors on purpose.",
  why:"Errors that come from genuine attempts are the signal for plasticity. If you can do something with proficiency, your nervous system will not change; the gap between your ability and your goal drives learning. Some forms of learning do not require making errors.",
  steps:[["Choose a level just beyond your ability","Strive for a difficulty slightly beyond what you can currently do.","","Errors from genuine attempts to learn are the signal for plasticity to occur."],["Aim for the right error rate","Target an error rate of 15 to 30 percent: about 15 percent for cognitive skills and about 30 percent for motor skills.","","An error rate of about 15 percent suits cognitive skills, and about 30 percent suits motor skills."],["Make genuine attempts","Push past what you think you can do and use your mistakes as learning tools. Do not make errors deliberately.","","Making errors deliberately does not produce the same learning result."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Ability gap", "Error rate", "Genuine attempts"],
  sciInfo:{
    "Ability gap": "The gap between your current ability, even if it is zero, and the level you strive for is what triggers learning and plasticity. No gap, no change.",
    "Error rate": "Studies show the right difficulty produces an error rate of 15 to 30 percent: about 30 percent for motor skills and about 15 percent for cognitive skills.",
    "Genuine attempts": "Errors from genuine attempts to learn are the signal for plasticity."
  } },
{ id:"focus-4", n:4, cat:"focus", title:"Prioritize Sleep the Night After a Learning Bout", summary:"Get adequate sleep the night after a learning bout. You can also practise 10 to 30 minutes of NSDR at any point after a learning bout.",
  why:"During sleep the brain replays the firing patterns of what you tried to learn, including errors to avoid. REM sleep on the first night after a learning bout appears most crucial, which is known as the night after learning effect.",
  steps:[["Sleep the night after learning","Get adequate sleep the night after a learning bout, since that is when plasticity occurs.","","Adequate sleep the night after a learning bout is when plasticity actually occurs."],["NSDR after learning","Practise ten to thirty minutes of NSDR at any point after the learning bout. Done before a learning bout, as in the first protocol, it also increases mental and physical vigor.","10","Ten to thirty minutes of NSDR after a learning bout enhances plasticity."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Errors", "Plasticity", "Neuromodulators", "Night after learning"],
  sciInfo:{
    "Errors": "Errors from genuine attempts to learn are the signal for plasticity.",
    "Plasticity": "Plasticity is the rewiring of our brains as part of learning, and all sustained behavioral and cognitive change is the result of plasticity.",
    "Neuromodulators": "Neuromodulators can act as a highlighter pen for certain experiences, but most information is still forgotten.",
    "Night after learning": "REM sleep on the first night after a learning bout appears most crucial, but depending on the skill, deep slow-wave sleep may matter more."
  } },
{ id:"focus-5", n:5, cat:"focus", title:"Incorporate Micro Rests into Your Learning Bouts", summary:"Pause between repetitions while practising. Rest for 5 to 30 seconds for motor skills, or 5 to 10 minutes for cognitive learning, doing nothing at all: no checking your phone.",
  why:"Waking micro rests increase repetition density at the level of neural circuit activation, and they induce ten to twenty times accelerated replay of the firing pattern related to what you are learning.",
  steps:[["Practise in bouts","Pause now and then between repetitions as you practise a new motor or cognitive skill.","","Pausing between repetitions increases repetition density in the neural circuits you are training."],["Rest for motor skills","Rest for five to thirty seconds and do nothing at all, with no checking your phone.","0.5","Five to thirty seconds of doing nothing accelerates motor learning."],["Rest for cognitive learning","Rest for five to ten minutes and do nothing at all, with no checking your phone.","5","Five to ten minutes of doing nothing during cognitive learning has the same effect."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Replay", "Learning consolidation", "Micro rests", "Repetition density"],
  sciInfo:{
    "Replay": "During sleep the brain rapidly replays what you tried to learn, including what errors to avoid.",
    "Learning consolidation": "Sleep reinforces the neural firing patterns that allow the brain to integrate new skills.",
    "Micro rests": "Waking micro rests induce ten to twenty times accelerated replay of the firing pattern related to what you are learning.",
    "Repetition density": "Micro rests increase repetition density at the level of neural circuit activation."
  } },
{ id:"focus-6", n:6, cat:"focus", title:"Increase Retention of New Skills and Information with Mental Rehearsal", summary:"After a learning bout, spend one to five minutes testing yourself on what you did and did not retain or comprehend. For motor skills, think about where you were challenged and made errors.",
  why:"All of learning is anti-forgetting: most information is forgotten, and testing yourself is the final step of SDAP because it shows what you do and do not remember or understand.",
  steps:[["Test yourself","For cognitive skills and new information, test yourself on the exact same material, informally in your head or more formally with a friend or ChatGPT.","","Test yourself on what you do and do not remember or comprehend, using the same material you learned."],["Review challenges and errors","For motor skills, think about where you were challenged and made errors.","","For motor skills, review where you were challenged and made errors."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Retention", "Mental rehearsal", "Self-testing", "Forgetting"],
  sciInfo:{
    "Retention": "All of learning is anti-forgetting: most information is forgotten.",
    "Mental rehearsal": "Take one to five minutes to reflect on what you learned and mentally rehearse it.",
    "Self-testing": "Rehearsal in the form of self-testing is the best way to protect newly acquired skills and information against forgetting.",
    "Forgetting": "Both memories and new skills extinguish quickly, in days to weeks, unless they are locked in by rehearsal."
  } },

/* ---------------- 07 PERSONAL GROWTH (4) ---------------- */
{ id:"growth-1", n:1, cat:"growth", title:"Replace Mind Wandering with Present-Tethered Awareness", summary:"Periodically ask yourself whether your thoughts are focused on what you are doing and where you are, or on the past or future. If they are elsewhere, return them to the present with questions about your surroundings.",
  why:"A better mood gives access to more focus and creativity, and a cynical mindset limits problem-solving. Questions that can only be answered in the present return your perception to the here and now.",
  steps:[["Check where your thoughts are","Throughout the day, ask yourself whether your thoughts are focused on what you are doing and where you are, or on the past or future. Be honest in your response.","","Periodically check whether your thoughts are on the present or on the past or future."],["Re-tether to the present","If your thoughts are elsewhere, ask questions anchored in your surroundings, such as: How cold or warm is it in this room? What does it smell like? How many people in line in front of me are on their phone?","","Questions anchored in your surroundings return your perceptions to the present, because they can only be answered here and now."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Mind wandering", "Present-tethered questions", "Mood"],
  sciInfo:{
    "Mind wandering": "Mind wandering pulls thoughts to the past or future; re-tether them to the present.",
    "Present-tethered questions": "Questions about your surroundings can only be answered in the present.",
    "Mood": "A better mood allows more focus and creativity, while a cynical mindset limits problem-solving."
  } },
{ id:"growth-2", n:2, cat:"growth", title:"Apply James Hollis’s Guide to Creating Your Best Life", summary:"Practise two things every day. Shut Up: keep a daily gratitude practice instead of whining. Suit Up and Show Up: move between tasks tied to your outward roles and fulfil them. Allow your internal maps to update by stepping out of stimulus-response mode.",
  why:"When your outward and inner lives are aligned, life is good; when they conflict, things take more energy, and you second-guess yourself and ruminate. The Shut Up, Suit Up, Show Up motto is intended to bring them into alignment.",
  steps:[["Shut Up","Do not whine. Incorporate a daily gratitude practice into your routine.","","Shut Up, Suit Up, Show Up is a set of science-based tools for aligning your outward and inner lives."],["Suit Up","Use a task-switching protocol to move between tasks associated with your outward roles.","","Suit Up: use a task-switching protocol to move between tasks associated with your outward roles."],["Show Up","Fulfil your outward roles, which moves your life forward and gives you real confidence.","","Switching between tasks tied to your outward roles, and fulfilling those roles, builds real confidence."],["Allow your internal maps to update","Engage in an activity unrelated to any ambitions or outward roles, such as drawing, reading, thinking, staring at the sky or biking. Or close your eyes and let your thoughts emerge, without acting on them in that moment.","","Stepping out of stimulus-response mode lets your internal maps update."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Stimulus-response mode", "Shut Up", "Suit Up", "Internal maps"],
  sciInfo:{
    "Stimulus-response mode": "Exit stimulus-response mode to let your internal maps update.",
    "Shut Up": "Do not whine; incorporate a daily gratitude practice into your routine.",
    "Suit Up": "Use a task-switching protocol to move between tasks associated with your outward roles.",
    "Internal maps": "Do an activity unrelated to ambitions or outward roles, and let your thoughts emerge without acting on them."
  } },
{ id:"growth-3", n:3, cat:"growth", title:"Resolve Inner Pain Points Through Expressive Writing", summary:"Write for fifteen to twenty minutes a day, for four consecutive days, about a challenging experience that affected your life. Do not write for longer than twenty minutes, and do not worry about the quality of your writing.",
  why:"Writing about a challenging experience, including what you felt at the time, what you feel now and any lasting repercussions, is a way to work through it. No one will read it but you.",
  steps:[["Choose the experience","Choose a challenging experience that affected your life.","","Writing about a challenging experience that affected your life is the core of this exercise."],["Write for fifteen to twenty minutes","Set a timer and write for fifteen to twenty minutes. Stop even if you feel you could keep going. Do not worry about the quality of your writing.","15","Stop writing after twenty minutes, even if you feel you could keep going."],["Cover what happened and how it feels","Write about what happened, what you felt at the time, what you feel now, and any lasting repercussions, however large or small. Be honest about everything you felt and everything you still feel.","","Write about what happened, what you felt then, what you feel now, and any lasting repercussions."],["Repeat for four days","Do this exercise once per day for four consecutive days.","","Repeat the writing once a day for four consecutive days."]],
  ev:0, evl:"Not reviewed",
  safety:"",
  sci:["Expressive writing", "Trauma", "Lasting repercussions", "Private writing"],
  sciInfo:{
    "Expressive writing": "Write for fifteen to twenty minutes about a challenging experience, once a day for four days.",
    "Trauma": "Trauma and the shadow it leaves can be utterly destructive to our relationship to ourselves, and ultimately to those around us. If you have experienced trauma, seek out the resources to address it.",
    "Lasting repercussions": "Write about what happened, what you felt, what you feel now, and any lasting repercussions.",
    "Private writing": "No one will read it but you, so the quality of the writing does not matter."
  } },
{ id:"growth-4", n:4, cat:"growth", title:"Reframe Loss to Effectively Move Through Grief", summary:"Spend ten to thirty minutes a day deeply feeling your attachment to what you are grieving, without trying to reduce the intensity, and avoid what-if thoughts about how else a situation might have gone.",
  why:"The protocol aims to ensure you do not get stuck in maladaptive grief, also called complicated or prolonged grief disorder. Grief is a fracture in our reward-prediction brain circuitry, and it requires our brain to remap. This protocol should not replace tools and insights derived from extensive studies of bereavement, like cognitive behavioral therapy for prolonged grief.",
  steps:[["Understand grief as a lack of reward","Over time, your brain has learned to predict certain events, like our expectation of someone's voice or smell. It is a process that draws on our expectation of a reward that is no longer there.","","Grief is a lack of reward: the brain expects a reward that is no longer there."],["Feel your attachment","Spend ten to thirty minutes a day to deeply feel your attachment to the person, animal, or thing you are grieving. Do not try to reduce the intensity of your reaction to this attachment. Experience it fully.","10","Feel your attachment fully, without trying to reduce the intensity of your reaction."],["Avoid what-if thoughts","Try not to dwell on how else a situation might have gone.","","Avoid what-if thoughts about how a situation might have gone differently."]],
  ev:0, evl:"Not reviewed",
  safety:"This protocol should not replace tools like cognitive behavioral therapy for prolonged grief. Keep doing the things that keep you in the flow of life, like still holding dinner plans and getting exercise.",
  sci:["Reward", "Prolonged grief", "Remap", "Attachment"],
  sciInfo:{
    "Reward": "Grief draws on the expectation of a reward that is no longer there.",
    "Prolonged grief": "The protocol aims to avoid maladaptive grief, also called complicated or prolonged grief disorder.",
    "Remap": "Grief requires our brain to remap; circuits that once had us expecting someone we love to walk in the room are still there, and must be reorganized.",
    "Attachment": "Spend ten to thirty minutes a day feeling your attachment fully, without trying to reduce it."
  } },
];

const GOAL_MAP = {
  sleep:    ["sleep-1","sleep-4","sleep-3","sleep-11","sleep-5"],
  energy:   ["sleep-1","stress-5","ex-1","nut-2"],
  focus:    ["sleep-1","focus-1","focus-2","ex-1","sleep-4"],
  performance:["ex-2","ex-3","ex-1","nut-3","sleep-4"],
  stress:   ["stress-1","stress-3","sleep-1","ex-1","stress-4"],
  learning: ["focus-1","focus-3","focus-6","focus-4","sleep-1"],
  growth:   ["growth-1","growth-3","sleep-1","stress-4","ex-1"],
  general:  ["sleep-1","ex-1","stress-1","nut-1","light-3"],
  nutrition: ["nut-2","nut-1","nut-3","nut-4","nut-5"],
  light:     ["light-1","light-2","light-3"],
};
/* foundation-first ordering: behaviors before supplements/tools */
const FOUNDATION_FIRST = ["sleep","light","exercise","stress","nutrition","focus","growth"];
const SUPPLEMENT_IDS = ["sleep-9","stress-6"];

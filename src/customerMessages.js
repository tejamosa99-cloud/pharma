/**
 * What the customer sees after the pharmacist decides: fixed messages, never typed by the pharmacist.
 * English is the master copy; Telugu and Hindi are hand-written (please have a native speaker check them).
 * {name} and {n} are filled in by code.
 */
export const MESSAGES = {
  en: {
    "pv.msg.approved": "A pharmacist has checked your prescription. Your medicines are on the way.",
    "pv.msg.confirmed": "Your medicines are confirmed and on the way.",
    "pv.msg.photo": "We could not see your prescription clearly. Please take the photo again in good light.",
    "pv.msg.dose": "We could not read the dose on your prescription. Please take a clear photo again.",
    "pv.msg.regNo": "Your prescription does not show the doctor's registration number. Please ask your doctor, or talk to a 1mg doctor.",
    "pv.msg.date": "Your prescription does not show a date. Please ask your doctor, or talk to a 1mg doctor.",
    "pv.msg.expired": "Your prescription for {name} has ended. Please see your doctor, or talk to a 1mg doctor.",
    "pv.msg.notOnRx": "{name} is not on your prescription, so we cannot send it. Please ask your doctor, or talk to a 1mg doctor.",
    "pv.msg.strength": "You asked for {name}, but your doctor wrote a different strength. Only a doctor can change it. Please talk to a 1mg doctor.",
    "pv.msg.early": "You should still have {name} for about {n} days. We will remind you when it is time to order again.",
    "pv.msg.needRx": "{name} is new for you. Please send a photo of your doctor's prescription.",
    "pv.btn.track": "Track my order",
    "pv.btn.retake": "Take photo again",
    "pv.btn.doctor": "Talk to a 1mg doctor",
    "pv.btn.ok": "OK",
    "pv.btn.sendRx": "Send prescription photo",
  },
  te: {
    "pv.msg.approved": "ఫార్మసిస్ట్ మీ ప్రిస్క్రిప్షన్ చెక్ చేశారు. మీ మందులు బయలుదేరాయి.",
    "pv.msg.confirmed": "మీ మందులు కన్ఫర్మ్ అయ్యాయి, బయలుదేరాయి.",
    "pv.msg.photo": "మీ ప్రిస్క్రిప్షన్ స్పష్టంగా కనిపించలేదు. దయచేసి మంచి వెలుతురులో మళ్ళీ ఫోటో తీయండి.",
    "pv.msg.dose": "మీ ప్రిస్క్రిప్షన్‌లో మోతాదు చదవలేకపోయాం. దయచేసి మళ్ళీ స్పష్టమైన ఫోటో తీయండి.",
    "pv.msg.regNo": "మీ ప్రిస్క్రిప్షన్‌పై డాక్టర్ రిజిస్ట్రేషన్ నంబర్ లేదు. దయచేసి మీ డాక్టర్‌ని అడగండి, లేదా 1mg డాక్టర్‌తో మాట్లాడండి.",
    "pv.msg.date": "మీ ప్రిస్క్రిప్షన్‌పై తేదీ లేదు. దయచేసి మీ డాక్టర్‌ని అడగండి, లేదా 1mg డాక్టర్‌తో మాట్లాడండి.",
    "pv.msg.expired": "{name} కోసం మీ ప్రిస్క్రిప్షన్ గడువు ముగిసింది. దయచేసి మీ డాక్టర్‌ని కలవండి, లేదా 1mg డాక్టర్‌తో మాట్లాడండి.",
    "pv.msg.notOnRx": "{name} మీ ప్రిస్క్రిప్షన్‌లో లేదు, కాబట్టి పంపలేము. దయచేసి మీ డాక్టర్‌ని అడగండి, లేదా 1mg డాక్టర్‌తో మాట్లాడండి.",
    "pv.msg.strength": "మీరు {name} అడిగారు, కానీ డాక్టర్ వేరే మోతాదు రాశారు. మోతాదు డాక్టర్ మాత్రమే మార్చగలరు. దయచేసి 1mg డాక్టర్‌తో మాట్లాడండి.",
    "pv.msg.early": "మీ దగ్గర {name} ఇంకా సుమారు {n} రోజులకు సరిపడా ఉండాలి. మళ్ళీ ఆర్డర్ చేసే సమయానికి మేము గుర్తు చేస్తాం.",
    "pv.msg.needRx": "{name} మీకు కొత్త మందు. దయచేసి మీ డాక్టర్ ప్రిస్క్రిప్షన్ ఫోటో పంపండి.",
    "pv.btn.track": "నా ఆర్డర్ చూడండి",
    "pv.btn.retake": "మళ్ళీ ఫోటో తీయండి",
    "pv.btn.doctor": "1mg డాక్టర్‌తో మాట్లాడండి",
    "pv.btn.ok": "సరే",
    "pv.btn.sendRx": "ప్రిస్క్రిప్షన్ ఫోటో పంపండి",
  },
  hi: {
    "pv.msg.approved": "फ़ार्मासिस्ट ने आपका पर्चा जाँच लिया है। आपकी दवाइयाँ भेज दी गई हैं।",
    "pv.msg.confirmed": "आपकी दवाइयाँ पक्की हो गई हैं और रास्ते में हैं।",
    "pv.msg.photo": "आपका पर्चा साफ़ नहीं दिखा। कृपया अच्छी रोशनी में फिर से फ़ोटो लीजिए।",
    "pv.msg.dose": "आपके पर्चे पर ख़ुराक पढ़ी नहीं जा सकी। कृपया फिर से साफ़ फ़ोटो लीजिए।",
    "pv.msg.regNo": "आपके पर्चे पर डॉक्टर का रजिस्ट्रेशन नंबर नहीं है। कृपया अपने डॉक्टर से पूछिए, या 1mg डॉक्टर से बात कीजिए।",
    "pv.msg.date": "आपके पर्चे पर तारीख़ नहीं है। कृपया अपने डॉक्टर से पूछिए, या 1mg डॉक्टर से बात कीजिए।",
    "pv.msg.expired": "{name} के लिए आपका पर्चा पुराना हो गया है। कृपया अपने डॉक्टर से मिलिए, या 1mg डॉक्टर से बात कीजिए।",
    "pv.msg.notOnRx": "{name} आपके पर्चे में नहीं है, इसलिए हम इसे नहीं भेज सकते। कृपया अपने डॉक्टर से पूछिए, या 1mg डॉक्टर से बात कीजिए।",
    "pv.msg.strength": "आपने {name} माँगी, पर डॉक्टर ने अलग ताक़त लिखी है। ताक़त सिर्फ़ डॉक्टर बदल सकते हैं। कृपया 1mg डॉक्टर से बात कीजिए।",
    "pv.msg.early": "आपके पास {name} अभी लगभग {n} दिन की बची होनी चाहिए। दोबारा मँगाने का समय होने पर हम याद दिलाएँगे।",
    "pv.msg.needRx": "{name} आपके लिए नई दवा है। कृपया डॉक्टर के पर्चे की फ़ोटो भेजिए।",
    "pv.btn.track": "मेरा ऑर्डर देखें",
    "pv.btn.retake": "फिर से फ़ोटो लें",
    "pv.btn.doctor": "1mg डॉक्टर से बात करें",
    "pv.btn.ok": "ठीक है",
    "pv.btn.sendRx": "पर्चे की फ़ोटो भेजें",
  },
};

/** Fill "{name}"-style placeholders. */
export const fill = (template, vars = {}) =>
  String(template ?? "").replace(/\{(\w+)\}/g, (m, k) => (vars[k] ?? vars[k] === 0 ? String(vars[k]) : m));

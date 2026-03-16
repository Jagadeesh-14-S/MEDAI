import { useState, useEffect, useRef, useContext, createContext } from "react";

// ─────────────────────────────────────────────
// LANGUAGE SYSTEM
// ─────────────────────────────────────────────
const LANGUAGES = {
  en: { name: "English", flag: "🇬🇧", dir: "ltr" },
  hi: { name: "हिंदी", flag: "🇮🇳", dir: "ltr" },
  ta: { name: "தமிழ்", flag: "🇮🇳", dir: "ltr" },
  es: { name: "Español", flag: "🇪🇸", dir: "ltr" },
  fr: { name: "Français", flag: "🇫🇷", dir: "ltr" },
  ar: { name: "العربية", flag: "🇸🇦", dir: "rtl" },
  zh: { name: "中文", flag: "🇨🇳", dir: "ltr" },
  pt: { name: "Português", flag: "🇧🇷", dir: "ltr" },
  de: { name: "Deutsch", flag: "🇩🇪", dir: "ltr" },
  ru: { name: "Русский", flag: "🇷🇺", dir: "ltr" },
};

const T = {
  en: {
    appName: "MedAI", appTagline: "AI-Powered Health Risk Intelligence Platform",
    signIn: "Sign In", patient: "Patient", doctor: "Doctor",
    email: "Email", password: "Password", authenticating: "Authenticating...",
    signInAs: "Sign In as", quickDemo: "Quick Demo Access", patientDemo: "Patient Demo", doctorDemo: "Doctor Demo",
    dashboard: "Dashboard", newDiagnosis: "New Diagnosis", diseasePrediction: "Disease Prediction",
    healthHistory: "Health History", appointments: "Appointments", aiInsights: "AI Insights",
    vitalsTracker: "Vitals Tracker", medications: "Medications", profile: "Profile", signOut: "Sign Out",
    welcomeBack: "Welcome back", healthOverview: "Here's your health overview",
    totalAssessments: "Total Assessments", latestRiskScore: "Latest Risk Score",
    upcomingAppts: "Upcoming Appts", riskLevel: "Risk Level",
    recentDiagnoses: "Recent Diagnoses", upcomingAppointments: "Upcoming Appointments",
    latestAIInsight: "Latest AI Insight", noAssessments: "No assessments yet. Run your first one!",
    noAppointments: "No upcoming appointments",
    predictionEngine: "Disease Prediction Engine",
    predictionSubtitle: "Clinically accurate AI analysis of your vitals using WHO & AHA diagnostic guidelines",
    configureVitals: "Configure Vitals for Prediction",
    loadFromLatest: "Load from latest record",
    heartRate: "Heart Rate", oxygen: "Oxygen (SpO₂)", temperature: "Temperature",
    bmi: "BMI", systolicBP: "Systolic BP", diastolicBP: "Diastolic BP",
    runPrediction: "Run Clinically Accurate Disease Prediction",
    readReport: "Read Report", stop: "Stop",
    conditionsFound: "Conditions Found", critical: "Critical", highRisk: "High Risk", systemsAffected: "Systems Affected",
    claudeAnalysis: "Claude AI Clinical Analysis", generatingAnalysis: "Generating analysis...",
    probability: "probability", confidence: "Confidence",
    criticalAlert: "Critical Conditions Detected", criticalDesc: "critical-severity condition flagged — immediate medical attention recommended.",
    highAlert: "High-Severity Finding", highDesc: "Consult your doctor soon for proper evaluation.",
    allClear: "No critical findings — vitals are within manageable ranges. Monitor and maintain a healthy lifestyle.",
    allNormal: "All vitals appear within normal ranges. No disease markers detected from current readings.",
    disclaimer: "Medical Disclaimer: This prediction uses clinically validated thresholds (AHA, WHO, IDF guidelines) and is AI-assisted screening, not a confirmed diagnosis. Always consult a licensed healthcare provider.",
    commonCauses: "Common Causes", howToTackle: "How To Tackle",
    normalRange: "Normal range", normal: "Normal", abnormal: "Abnormal",
    tachycardia: "Tachycardia", bradycardia: "Bradycardia",
    fever: "Fever", highFever: "High Fever", lowGrade: "Low-grade", hypothermia: "Hypothermia",
    underweight: "Underweight", healthy: "Healthy", overweight: "Overweight", obese: "Obese",
    hypotension: "Hypotension", crisis: "Crisis",
    low: "Low", borderline: "Borderline", elevated: "Elevated",
    send: "Send", askHealth: "Ask about your health, symptoms, medications...",
    aiAssistant: "AI Health Assistant", aiSubtitle: "Powered by Claude AI · Personalized to your health profile",
    readLast: "Read Last", quickQuestions: ["What does my risk score mean?", "How can I lower my blood pressure?", "Is my BMI concerning?", "When should I see a doctor?"],
    myAppointments: "My Appointments", noApptFound: "No appointments found.",
    vitalsTracker2: "Vitals Tracker", vitalsSubtitle: "Monitor your key health metrics over time",
    noVitals: "No vitals data yet. Complete an assessment to start tracking.",
    medicationTracker: "Medication Tracker", medSubtitle: "Track daily medication adherence",
    addMedication: "+ Add Medication", save: "Save", cancel: "Cancel",
    medName: "Medication Name", frequency: "Frequency", notes: "Notes",
    adherence: "Adherence", days: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    profileTitle: "Profile", mySchedule: "My Appointments",
    invalidCredentials: "Invalid credentials. Try demo credentials below.",
    language: "Language", selectLanguage: "Select Language",
    NEW: "NEW",
  },
  hi: {
    appName: "मेडएआई", appTagline: "AI-संचालित स्वास्थ्य जोखिम विश्लेषण प्लेटफॉर्म",
    signIn: "साइन इन", patient: "मरीज़", doctor: "डॉक्टर",
    email: "ईमेल", password: "पासवर्ड", authenticating: "प्रमाणीकरण...",
    signInAs: "साइन इन करें", quickDemo: "त्वरित डेमो", patientDemo: "मरीज़ डेमो", doctorDemo: "डॉक्टर डेमो",
    dashboard: "डैशबोर्ड", newDiagnosis: "नया निदान", diseasePrediction: "रोग भविष्यवाणी",
    healthHistory: "स्वास्थ्य इतिहास", appointments: "अपॉइंटमेंट", aiInsights: "AI अंतर्दृष्टि",
    vitalsTracker: "वाइटल्स ट्रैकर", medications: "दवाइयां", profile: "प्रोफ़ाइल", signOut: "साइन आउट",
    welcomeBack: "वापस स्वागत है", healthOverview: "आपका स्वास्थ्य सारांश",
    totalAssessments: "कुल मूल्यांकन", latestRiskScore: "नवीनतम जोखिम स्कोर",
    upcomingAppts: "आगामी अपॉइंटमेंट", riskLevel: "जोखिम स्तर",
    recentDiagnoses: "हालिया निदान", upcomingAppointments: "आगामी अपॉइंटमेंट",
    latestAIInsight: "नवीनतम AI अंतर्दृष्टि", noAssessments: "अभी तक कोई मूल्यांकन नहीं।",
    noAppointments: "कोई आगामी अपॉइंटमेंट नहीं",
    predictionEngine: "रोग भविष्यवाणी इंजन",
    predictionSubtitle: "WHO और AHA दिशानिर्देशों का उपयोग करके आपके वाइटल्स का चिकित्सकीय AI विश्लेषण",
    configureVitals: "भविष्यवाणी के लिए वाइटल्स कॉन्फ़िगर करें",
    loadFromLatest: "नवीनतम रिकॉर्ड से लोड करें",
    heartRate: "हृदय गति", oxygen: "ऑक्सीजन (SpO₂)", temperature: "तापमान",
    bmi: "बीएमआई", systolicBP: "सिस्टोलिक बीपी", diastolicBP: "डायस्टोलिक बीपी",
    runPrediction: "रोग भविष्यवाणी चलाएं",
    readReport: "रिपोर्ट पढ़ें", stop: "रोकें",
    conditionsFound: "रोग मिले", critical: "गंभीर", highRisk: "उच्च जोखिम", systemsAffected: "प्रभावित प्रणाली",
    claudeAnalysis: "Claude AI नैदानिक विश्लेषण", generatingAnalysis: "विश्लेषण उत्पन्न हो रहा है...",
    probability: "संभावना", confidence: "विश्वसनीयता",
    criticalAlert: "गंभीर स्थितियां पाई गईं", criticalDesc: "गंभीर स्थिति — तुरंत चिकित्सा सहायता आवश्यक।",
    highAlert: "उच्च गंभीरता की खोज", highDesc: "उचित मूल्यांकन के लिए जल्द डॉक्टर से मिलें।",
    allClear: "कोई गंभीर निष्कर्ष नहीं — वाइटल्स प्रबंधनीय सीमा में हैं।",
    allNormal: "सभी वाइटल्स सामान्य सीमा में हैं। कोई रोग संकेतक नहीं मिला।",
    disclaimer: "चिकित्सा अस्वीकरण: यह भविष्यवाणी नैदानिक थ्रेशोल्ड (AHA, WHO) का उपयोग करती है। हमेशा लाइसेंस प्राप्त स्वास्थ्य सेवा प्रदाता से परामर्श करें।",
    commonCauses: "सामान्य कारण", howToTackle: "उपाय",
    normalRange: "सामान्य सीमा", normal: "सामान्य", abnormal: "असामान्य",
    tachycardia: "टैकीकार्डिया", bradycardia: "ब्रेडीकार्डिया",
    fever: "बुखार", highFever: "तेज बुखार", lowGrade: "हल्का बुखार", hypothermia: "हाइपोथर्मिया",
    underweight: "कम वजन", healthy: "स्वस्थ", overweight: "अधिक वजन", obese: "मोटापा",
    hypotension: "निम्न रक्तचाप", crisis: "संकट",
    low: "कम", borderline: "सीमावर्ती", elevated: "बढ़ा हुआ",
    send: "भेजें", askHealth: "अपने स्वास्थ्य के बारे में पूछें...",
    aiAssistant: "AI स्वास्थ्य सहायक", aiSubtitle: "Claude AI द्वारा संचालित",
    readLast: "अंतिम पढ़ें", quickQuestions: ["मेरे जोखिम स्कोर का अर्थ?", "BP कैसे कम करें?", "BMI चिंताजनक है?", "डॉक्टर कब मिलें?"],
    myAppointments: "मेरी अपॉइंटमेंट", noApptFound: "कोई अपॉइंटमेंट नहीं मिली।",
    vitalsTracker2: "वाइटल्स ट्रैकर", vitalsSubtitle: "समय के साथ स्वास्थ्य मेट्रिक्स ट्रैक करें",
    noVitals: "अभी तक कोई डेटा नहीं।",
    medicationTracker: "दवा ट्रैकर", medSubtitle: "दैनिक दवा अनुपालन ट्रैक करें",
    addMedication: "+ दवा जोड़ें", save: "सहेजें", cancel: "रद्द करें",
    medName: "दवा का नाम", frequency: "आवृत्ति", notes: "नोट्स",
    adherence: "अनुपालन", days: ["सो","मं","बु","गु","शु","श","र"],
    profileTitle: "प्रोफ़ाइल", mySchedule: "मेरी अपॉइंटमेंट",
    invalidCredentials: "अमान्य क्रेडेंशियल। नीचे डेमो क्रेडेंशियल आज़माएं।",
    language: "भाषा", selectLanguage: "भाषा चुनें", NEW: "नया",
  },
  ta: {
    appName: "மெட்AI", appTagline: "AI-இயங்கும் சுகாதார அபாய புலனாய்வு தளம்",
    signIn: "உள்நுழை", patient: "நோயாளி", doctor: "மருத்துவர்",
    email: "மின்னஞ்சல்", password: "கடவுச்சொல்", authenticating: "சரிபார்க்கிறது...",
    signInAs: "உள்நுழை", quickDemo: "விரைவு டெமோ", patientDemo: "நோயாளி டெமோ", doctorDemo: "மருத்துவர் டெமோ",
    dashboard: "டாஷ்போர்டு", newDiagnosis: "புதிய நோயறிதல்", diseasePrediction: "நோய் கணிப்பு",
    healthHistory: "சுகாதார வரலாறு", appointments: "சந்திப்புகள்", aiInsights: "AI நுண்ணறிவு",
    vitalsTracker: "உயிர்நிலை கண்காணிப்பு", medications: "மருந்துகள்", profile: "சுயவிவரம்", signOut: "வெளியேறு",
    welcomeBack: "மீண்டும் வரவேற்கிறோம்", healthOverview: "உங்கள் சுகாதார சுருக்கம்",
    totalAssessments: "மொத்த மதிப்பீடுகள்", latestRiskScore: "சமீபத்திய அபாய மதிப்பெண்",
    upcomingAppts: "வரவிருக்கும் சந்திப்புகள்", riskLevel: "அபாய நிலை",
    recentDiagnoses: "சமீபத்திய நோயறிதல்கள்", upcomingAppointments: "வரவிருக்கும் சந்திப்புகள்",
    latestAIInsight: "சமீபத்திய AI நுண்ணறிவு", noAssessments: "இன்னும் மதிப்பீடுகள் இல்லை.",
    noAppointments: "வரவிருக்கும் சந்திப்புகள் இல்லை",
    predictionEngine: "நோய் கணிப்பு இயந்திரம்",
    predictionSubtitle: "WHO மற்றும் AHA வழிகாட்டுதல்களைப் பயன்படுத்தி மருத்துவ AI பகுப்பாய்வு",
    configureVitals: "கணிப்புக்காக உயிர்நிலைகளை அமைக்கவும்",
    loadFromLatest: "சமீபத்திய பதிவிலிருந்து ஏற்று",
    heartRate: "இதய துடிப்பு", oxygen: "ஆக்சிஜன் (SpO₂)", temperature: "வெப்பநிலை",
    bmi: "உடல் நிறை குறியீடு", systolicBP: "சிஸ்டோலிக் BP", diastolicBP: "டயஸ்டோலிக் BP",
    runPrediction: "நோய் கணிப்பை இயக்கு",
    readReport: "அறிக்கையை படி", stop: "நிறுத்து",
    conditionsFound: "நோய்கள் கண்டறியப்பட்டன", critical: "மிக முக்கியம்", highRisk: "அதிக அபாயம்", systemsAffected: "பாதிக்கப்பட்ட அமைப்புகள்",
    claudeAnalysis: "Claude AI மருத்துவ பகுப்பாய்வு", generatingAnalysis: "பகுப்பாய்வு உருவாக்கப்படுகிறது...",
    probability: "நிகழ்தகவு", confidence: "நம்பகத்தன்மை",
    criticalAlert: "முக்கியமான நிலைமைகள் கண்டறியப்பட்டன", criticalDesc: "உடனடி மருத்துவ கவனிப்பு தேவை.",
    highAlert: "அதிக தீவிரம் கண்டுபிடிப்பு", highDesc: "உரிய மதிப்பீட்டிற்காக விரைவில் மருத்துவரை அணுகவும்.",
    allClear: "முக்கியமான கண்டுபிடிப்புகள் இல்லை — உயிர்நிலைகள் நிர்வகிக்கக்கூடிய அளவில் உள்ளன.",
    allNormal: "அனைத்து உயிர்நிலைகளும் இயல்பான வரம்பில் உள்ளன.",
    disclaimer: "மருத்துவ மறுப்பு: இந்த கணிப்பு மருத்துவ வரம்புகளைப் பயன்படுத்துகிறது. எப்போதும் உரிமம் பெற்ற சுகாதார வழங்குநரை அணுகவும்.",
    commonCauses: "பொதுவான காரணங்கள்", howToTackle: "சமாளிக்கும் வழிகள்",
    normalRange: "இயல்பான வரம்பு", normal: "இயல்பு", abnormal: "இயல்பற்றது",
    tachycardia: "இதய வேகம்", bradycardia: "மெதுவான இதயம்",
    fever: "காய்ச்சல்", highFever: "அதிக காய்ச்சல்", lowGrade: "மிதமான காய்ச்சல்", hypothermia: "குளிர்ச்சி",
    underweight: "குறைந்த எடை", healthy: "ஆரோக்கியம்", overweight: "அதிக எடை", obese: "உடல் பருமன்",
    hypotension: "குறைந்த இரத்த அழுத்தம்", crisis: "நெருக்கடி",
    low: "குறைவு", borderline: "எல்லையில்", elevated: "உயர்ந்த",
    send: "அனுப்பு", askHealth: "உங்கள் சுகாதாரம் பற்றி கேளுங்கள்...",
    aiAssistant: "AI சுகாதார உதவியாளர்", aiSubtitle: "Claude AI மூலம் இயக்கப்படுகிறது",
    readLast: "கடைசியை படி", quickQuestions: ["என் ஆபத்து மதிப்பெண் என்பது?", "BP எப்படி குறைப்பது?", "BMI கவலைப்படுகிறதா?", "மருத்துவரை எப்போது சந்திக்க?"],
    myAppointments: "என் சந்திப்புகள்", noApptFound: "சந்திப்புகள் இல்லை.",
    vitalsTracker2: "உயிர்நிலை கண்காணிப்பு", vitalsSubtitle: "காலப்போக்கில் உங்கள் சுகாதார அளவீடுகளை கண்காணிக்கவும்",
    noVitals: "இன்னும் தரவு இல்லை.",
    medicationTracker: "மருந்து கண்காணிப்பு", medSubtitle: "தினசரி மருந்து இணக்கத்தை கண்காணிக்கவும்",
    addMedication: "+ மருந்து சேர்க்கவும்", save: "சேமி", cancel: "ரத்து செய்",
    medName: "மருந்தின் பெயர்", frequency: "அதிர்வெண்", notes: "குறிப்புகள்",
    adherence: "இணக்கம்", days: ["தி","செ","பு","வி","வெ","ச","ஞா"],
    profileTitle: "சுயவிவரம்", mySchedule: "என் சந்திப்புகள்",
    invalidCredentials: "தவறான நற்சான்றிதழ்கள். கீழே டெமோ முயற்சிக்கவும்.",
    language: "மொழி", selectLanguage: "மொழியை தேர்ந்தெடு", NEW: "புதிய",
  },
  es: {
    appName: "MedIA", appTagline: "Plataforma de Inteligencia de Riesgo de Salud Impulsada por IA",
    signIn: "Iniciar Sesión", patient: "Paciente", doctor: "Doctor",
    email: "Correo", password: "Contraseña", authenticating: "Autenticando...",
    signInAs: "Iniciar como", quickDemo: "Acceso Demo", patientDemo: "Demo Paciente", doctorDemo: "Demo Doctor",
    dashboard: "Panel", newDiagnosis: "Nuevo Diagnóstico", diseasePrediction: "Predicción de Enfermedades",
    healthHistory: "Historial de Salud", appointments: "Citas", aiInsights: "Perspectivas IA",
    vitalsTracker: "Rastreador de Signos", medications: "Medicamentos", profile: "Perfil", signOut: "Cerrar Sesión",
    welcomeBack: "Bienvenido de nuevo", healthOverview: "Tu resumen de salud",
    totalAssessments: "Total Evaluaciones", latestRiskScore: "Puntaje de Riesgo",
    upcomingAppts: "Próximas Citas", riskLevel: "Nivel de Riesgo",
    recentDiagnoses: "Diagnósticos Recientes", upcomingAppointments: "Próximas Citas",
    latestAIInsight: "Última Perspectiva IA", noAssessments: "Sin evaluaciones aún.",
    noAppointments: "Sin citas próximas",
    predictionEngine: "Motor de Predicción de Enfermedades",
    predictionSubtitle: "Análisis clínico de IA usando pautas WHO y AHA",
    configureVitals: "Configurar Signos Vitales",
    loadFromLatest: "Cargar del último registro",
    heartRate: "Frecuencia Cardíaca", oxygen: "Oxígeno (SpO₂)", temperature: "Temperatura",
    bmi: "IMC", systolicBP: "PA Sistólica", diastolicBP: "PA Diastólica",
    runPrediction: "Ejecutar Predicción de Enfermedades",
    readReport: "Leer Informe", stop: "Detener",
    conditionsFound: "Condiciones Encontradas", critical: "Crítico", highRisk: "Alto Riesgo", systemsAffected: "Sistemas Afectados",
    claudeAnalysis: "Análisis Clínico Claude IA", generatingAnalysis: "Generando análisis...",
    probability: "probabilidad", confidence: "Confianza",
    criticalAlert: "Condiciones Críticas Detectadas", criticalDesc: "condición crítica detectada — se recomienda atención médica inmediata.",
    highAlert: "Hallazgo de Alta Severidad", highDesc: "Consulte a su médico pronto.",
    allClear: "Sin hallazgos críticos — los signos vitales están en rangos manejables.",
    allNormal: "Todos los signos vitales parecen normales.",
    disclaimer: "Aviso Médico: Esta predicción usa umbrales clínicos validados. Siempre consulte a un médico.",
    commonCauses: "Causas Comunes", howToTackle: "Cómo Tratarlo",
    normalRange: "Rango normal", normal: "Normal", abnormal: "Anormal",
    tachycardia: "Taquicardia", bradycardia: "Bradicardia",
    fever: "Fiebre", highFever: "Fiebre Alta", lowGrade: "Fiebre Leve", hypothermia: "Hipotermia",
    underweight: "Bajo Peso", healthy: "Saludable", overweight: "Sobrepeso", obese: "Obesidad",
    hypotension: "Hipotensión", crisis: "Crisis",
    low: "Bajo", borderline: "Limítrofe", elevated: "Elevado",
    send: "Enviar", askHealth: "Pregunta sobre tu salud...",
    aiAssistant: "Asistente de Salud IA", aiSubtitle: "Impulsado por Claude IA",
    readLast: "Leer Último", quickQuestions: ["¿Qué significa mi puntaje?", "¿Cómo bajar la PA?", "¿Es preocupante mi IMC?", "¿Cuándo ver al médico?"],
    myAppointments: "Mis Citas", noApptFound: "Sin citas encontradas.",
    vitalsTracker2: "Rastreador de Signos", vitalsSubtitle: "Monitorea tus métricas de salud",
    noVitals: "Sin datos de signos vitales aún.",
    medicationTracker: "Rastreador de Medicamentos", medSubtitle: "Rastrea la adherencia diaria",
    addMedication: "+ Agregar Medicamento", save: "Guardar", cancel: "Cancelar",
    medName: "Nombre del Medicamento", frequency: "Frecuencia", notes: "Notas",
    adherence: "Adherencia", days: ["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"],
    profileTitle: "Perfil", mySchedule: "Mis Citas",
    invalidCredentials: "Credenciales inválidas. Prueba las credenciales demo.",
    language: "Idioma", selectLanguage: "Seleccionar Idioma", NEW: "NUEVO",
  },
  fr: {
    appName: "MedIA", appTagline: "Plateforme d'Intelligence de Risque Santé par IA",
    signIn: "Connexion", patient: "Patient", doctor: "Médecin",
    email: "Email", password: "Mot de passe", authenticating: "Authentification...",
    signInAs: "Se connecter en tant que", quickDemo: "Accès Démo", patientDemo: "Démo Patient", doctorDemo: "Démo Médecin",
    dashboard: "Tableau de bord", newDiagnosis: "Nouveau Diagnostic", diseasePrediction: "Prédiction de Maladies",
    healthHistory: "Historique Santé", appointments: "Rendez-vous", aiInsights: "Analyses IA",
    vitalsTracker: "Suivi des Constantes", medications: "Médicaments", profile: "Profil", signOut: "Déconnexion",
    welcomeBack: "Bon retour", healthOverview: "Votre aperçu santé",
    totalAssessments: "Total Évaluations", latestRiskScore: "Score de Risque",
    upcomingAppts: "RDV à venir", riskLevel: "Niveau de Risque",
    recentDiagnoses: "Diagnostics Récents", upcomingAppointments: "Prochains Rendez-vous",
    latestAIInsight: "Dernière Analyse IA", noAssessments: "Aucune évaluation pour l'instant.",
    noAppointments: "Aucun rendez-vous à venir",
    predictionEngine: "Moteur de Prédiction des Maladies",
    predictionSubtitle: "Analyse clinique IA utilisant les directives WHO et AHA",
    configureVitals: "Configurer les Constantes",
    loadFromLatest: "Charger depuis le dernier dossier",
    heartRate: "Fréquence Cardiaque", oxygen: "Oxygène (SpO₂)", temperature: "Température",
    bmi: "IMC", systolicBP: "PA Systolique", diastolicBP: "PA Diastolique",
    runPrediction: "Lancer la Prédiction",
    readReport: "Lire le Rapport", stop: "Arrêter",
    conditionsFound: "Conditions Trouvées", critical: "Critique", highRisk: "Risque Élevé", systemsAffected: "Systèmes Affectés",
    claudeAnalysis: "Analyse Clinique Claude IA", generatingAnalysis: "Génération de l'analyse...",
    probability: "probabilité", confidence: "Confiance",
    criticalAlert: "Conditions Critiques Détectées", criticalDesc: "condition critique détectée — attention médicale immédiate recommandée.",
    highAlert: "Résultat de Haute Sévérité", highDesc: "Consultez votre médecin rapidement.",
    allClear: "Aucun résultat critique — les constantes sont dans des plages gérables.",
    allNormal: "Toutes les constantes semblent normales.",
    disclaimer: "Avis Médical: Cette prédiction utilise des seuils cliniques validés. Consultez toujours un professionnel de santé.",
    commonCauses: "Causes Communes", howToTackle: "Comment Traiter",
    normalRange: "Plage normale", normal: "Normal", abnormal: "Anormal",
    tachycardia: "Tachycardie", bradycardia: "Bradycardie",
    fever: "Fièvre", highFever: "Forte Fièvre", lowGrade: "Fièvre Légère", hypothermia: "Hypothermie",
    underweight: "Insuffisance Pond.", healthy: "Sain", overweight: "Surpoids", obese: "Obésité",
    hypotension: "Hypotension", crisis: "Crise",
    low: "Bas", borderline: "Limite", elevated: "Élevé",
    send: "Envoyer", askHealth: "Posez des questions sur votre santé...",
    aiAssistant: "Assistant Santé IA", aiSubtitle: "Propulsé par Claude IA",
    readLast: "Lire Dernier", quickQuestions: ["Que signifie mon score?", "Comment baisser la PA?", "Mon IMC est-il préoccupant?", "Quand voir un médecin?"],
    myAppointments: "Mes Rendez-vous", noApptFound: "Aucun rendez-vous trouvé.",
    vitalsTracker2: "Suivi des Constantes", vitalsSubtitle: "Suivez vos métriques de santé",
    noVitals: "Aucune donnée de constantes pour l'instant.",
    medicationTracker: "Suivi des Médicaments", medSubtitle: "Suivez l'adhérence quotidienne",
    addMedication: "+ Ajouter Médicament", save: "Enregistrer", cancel: "Annuler",
    medName: "Nom du Médicament", frequency: "Fréquence", notes: "Notes",
    adherence: "Adhérence", days: ["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"],
    profileTitle: "Profil", mySchedule: "Mes Rendez-vous",
    invalidCredentials: "Identifiants invalides. Essayez les identifiants démo.",
    language: "Langue", selectLanguage: "Sélectionner la Langue", NEW: "NOUVEAU",
  },
  ar: {
    appName: "ميد AI", appTagline: "منصة ذكاء اصطناعي لتقييم المخاطر الصحية",
    signIn: "تسجيل الدخول", patient: "مريض", doctor: "طبيب",
    email: "البريد الإلكتروني", password: "كلمة المرور", authenticating: "جارٍ التحقق...",
    signInAs: "تسجيل الدخول بصفة", quickDemo: "الوصول التجريبي", patientDemo: "تجريبي المريض", doctorDemo: "تجريبي الطبيب",
    dashboard: "لوحة التحكم", newDiagnosis: "تشخيص جديد", diseasePrediction: "التنبؤ بالأمراض",
    healthHistory: "السجل الصحي", appointments: "المواعيد", aiInsights: "رؤى الذكاء الاصطناعي",
    vitalsTracker: "تتبع العلامات الحيوية", medications: "الأدوية", profile: "الملف الشخصي", signOut: "تسجيل الخروج",
    welcomeBack: "مرحباً بعودتك", healthOverview: "نظرة عامة على صحتك",
    totalAssessments: "إجمالي التقييمات", latestRiskScore: "أحدث درجة مخاطر",
    upcomingAppts: "المواعيد القادمة", riskLevel: "مستوى المخاطر",
    recentDiagnoses: "التشخيصات الأخيرة", upcomingAppointments: "المواعيد القادمة",
    latestAIInsight: "أحدث رؤية للذكاء الاصطناعي", noAssessments: "لا توجد تقييمات بعد.",
    noAppointments: "لا توجد مواعيد قادمة",
    predictionEngine: "محرك التنبؤ بالأمراض",
    predictionSubtitle: "تحليل سريري بالذكاء الاصطناعي باستخدام إرشادات منظمة الصحة العالمية",
    configureVitals: "تكوين العلامات الحيوية",
    loadFromLatest: "تحميل من أحدث سجل",
    heartRate: "معدل ضربات القلب", oxygen: "الأكسجين (SpO₂)", temperature: "درجة الحرارة",
    bmi: "مؤشر كتلة الجسم", systolicBP: "ضغط الدم الانقباضي", diastolicBP: "ضغط الدم الانبساطي",
    runPrediction: "تشغيل التنبؤ بالأمراض",
    readReport: "قراءة التقرير", stop: "توقف",
    conditionsFound: "الحالات المكتشفة", critical: "حرج", highRisk: "خطر مرتفع", systemsAffected: "الأنظمة المتأثرة",
    claudeAnalysis: "تحليل كلود AI السريري", generatingAnalysis: "جارٍ إنشاء التحليل...",
    probability: "احتمالية", confidence: "الثقة",
    criticalAlert: "حالات حرجة مكتشفة", criticalDesc: "حالة حرجة — يوصى بالرعاية الطبية الفورية.",
    highAlert: "نتيجة عالية الخطورة", highDesc: "استشر طبيبك قريباً.",
    allClear: "لا توجد نتائج حرجة — العلامات الحيوية في نطاقات قابلة للإدارة.",
    allNormal: "تبدو جميع العلامات الحيوية طبيعية.",
    disclaimer: "إخلاء مسؤولية طبية: يستخدم هذا التنبؤ عتبات سريرية معتمدة. استشر دائماً مقدم الرعاية الصحية.",
    commonCauses: "الأسباب الشائعة", howToTackle: "كيفية المعالجة",
    normalRange: "النطاق الطبيعي", normal: "طبيعي", abnormal: "غير طبيعي",
    tachycardia: "تسرع القلب", bradycardia: "بطء القلب",
    fever: "حمى", highFever: "حمى عالية", lowGrade: "حمى خفيفة", hypothermia: "انخفاض حرارة",
    underweight: "نقص الوزن", healthy: "صحي", overweight: "زيادة الوزن", obese: "سمنة",
    hypotension: "انخفاض ضغط الدم", crisis: "أزمة",
    low: "منخفض", borderline: "حدودي", elevated: "مرتفع",
    send: "إرسال", askHealth: "اسأل عن صحتك...",
    aiAssistant: "مساعد الصحة بالذكاء الاصطناعي", aiSubtitle: "مدعوم بـ Claude AI",
    readLast: "قراءة الأخير", quickQuestions: ["ماذا يعني درجة المخاطر؟", "كيف أخفض ضغط الدم؟", "هل مؤشر كتلة الجسم مقلق؟", "متى أرى الطبيب؟"],
    myAppointments: "مواعيدي", noApptFound: "لم يتم العثور على مواعيد.",
    vitalsTracker2: "تتبع العلامات الحيوية", vitalsSubtitle: "راقب مقاييس صحتك بمرور الوقت",
    noVitals: "لا توجد بيانات حيوية بعد.",
    medicationTracker: "متتبع الأدوية", medSubtitle: "تتبع الالتزام اليومي بالأدوية",
    addMedication: "+ إضافة دواء", save: "حفظ", cancel: "إلغاء",
    medName: "اسم الدواء", frequency: "التكرار", notes: "ملاحظات",
    adherence: "الالتزام", days: ["إث","ثل","أر","خم","جم","سب","أح"],
    profileTitle: "الملف الشخصي", mySchedule: "جدولي",
    invalidCredentials: "بيانات غير صالحة. جرب بيانات الاعتماد التجريبية.",
    language: "اللغة", selectLanguage: "اختر اللغة", NEW: "جديد",
  },
  zh: {
    appName: "医疗AI", appTagline: "AI驱动的健康风险智能平台",
    signIn: "登录", patient: "患者", doctor: "医生",
    email: "电子邮件", password: "密码", authenticating: "正在验证...",
    signInAs: "登录为", quickDemo: "快速演示", patientDemo: "患者演示", doctorDemo: "医生演示",
    dashboard: "仪表板", newDiagnosis: "新诊断", diseasePrediction: "疾病预测",
    healthHistory: "健康历史", appointments: "预约", aiInsights: "AI洞察",
    vitalsTracker: "生命体征追踪", medications: "药物", profile: "个人资料", signOut: "退出登录",
    welcomeBack: "欢迎回来", healthOverview: "您的健康概览",
    totalAssessments: "总评估次数", latestRiskScore: "最新风险评分",
    upcomingAppts: "即将预约", riskLevel: "风险级别",
    recentDiagnoses: "近期诊断", upcomingAppointments: "即将到来的预约",
    latestAIInsight: "最新AI洞察", noAssessments: "暂无评估记录。",
    noAppointments: "暂无即将到来的预约",
    predictionEngine: "疾病预测引擎",
    predictionSubtitle: "使用WHO和AHA诊断指南的临床AI分析",
    configureVitals: "配置生命体征进行预测",
    loadFromLatest: "从最新记录加载",
    heartRate: "心率", oxygen: "血氧 (SpO₂)", temperature: "体温",
    bmi: "体质指数", systolicBP: "收缩压", diastolicBP: "舒张压",
    runPrediction: "运行疾病预测",
    readReport: "朗读报告", stop: "停止",
    conditionsFound: "发现病症", critical: "危急", highRisk: "高风险", systemsAffected: "受影响系统",
    claudeAnalysis: "Claude AI临床分析", generatingAnalysis: "正在生成分析...",
    probability: "概率", confidence: "置信度",
    criticalAlert: "检测到危急状况", criticalDesc: "危急情况 — 建议立即就医。",
    highAlert: "高严重性发现", highDesc: "请尽快咨询您的医生。",
    allClear: "未发现危急情况 — 生命体征在可管理范围内。",
    allNormal: "所有生命体征看起来正常。",
    disclaimer: "医疗免责声明：此预测使用经过验证的临床阈值。请始终咨询持牌医疗保健提供者。",
    commonCauses: "常见原因", howToTackle: "如何处理",
    normalRange: "正常范围", normal: "正常", abnormal: "异常",
    tachycardia: "心动过速", bradycardia: "心动过缓",
    fever: "发烧", highFever: "高烧", lowGrade: "低烧", hypothermia: "低体温",
    underweight: "体重不足", healthy: "健康", overweight: "超重", obese: "肥胖",
    hypotension: "低血压", crisis: "危象",
    low: "低", borderline: "边界", elevated: "升高",
    send: "发送", askHealth: "询问您的健康问题...",
    aiAssistant: "AI健康助手", aiSubtitle: "由Claude AI提供支持",
    readLast: "朗读最后一条", quickQuestions: ["我的风险评分意味着什么？", "如何降低血压？", "我的BMI令人担忧吗？", "何时应该看医生？"],
    myAppointments: "我的预约", noApptFound: "未找到预约。",
    vitalsTracker2: "生命体征追踪", vitalsSubtitle: "随时间监测您的健康指标",
    noVitals: "暂无生命体征数据。",
    medicationTracker: "药物追踪", medSubtitle: "追踪每日用药依从性",
    addMedication: "+ 添加药物", save: "保存", cancel: "取消",
    medName: "药物名称", frequency: "频率", notes: "备注",
    adherence: "依从性", days: ["周一","周二","周三","周四","周五","周六","周日"],
    profileTitle: "个人资料", mySchedule: "我的预约",
    invalidCredentials: "无效凭据。请尝试以下演示凭据。",
    language: "语言", selectLanguage: "选择语言", NEW: "新",
  },
  pt: {
    appName: "MedIA", appTagline: "Plataforma de Inteligência de Risco de Saúde com IA",
    signIn: "Entrar", patient: "Paciente", doctor: "Médico",
    email: "Email", password: "Senha", authenticating: "Autenticando...",
    signInAs: "Entrar como", quickDemo: "Acesso Demo", patientDemo: "Demo Paciente", doctorDemo: "Demo Médico",
    dashboard: "Painel", newDiagnosis: "Novo Diagnóstico", diseasePrediction: "Previsão de Doenças",
    healthHistory: "Histórico de Saúde", appointments: "Consultas", aiInsights: "Insights IA",
    vitalsTracker: "Monitor de Sinais", medications: "Medicamentos", profile: "Perfil", signOut: "Sair",
    welcomeBack: "Bem-vindo de volta", healthOverview: "Seu resumo de saúde",
    totalAssessments: "Total Avaliações", latestRiskScore: "Pontuação de Risco",
    upcomingAppts: "Próximas Consultas", riskLevel: "Nível de Risco",
    recentDiagnoses: "Diagnósticos Recentes", upcomingAppointments: "Próximas Consultas",
    latestAIInsight: "Último Insight IA", noAssessments: "Sem avaliações ainda.",
    noAppointments: "Sem consultas próximas",
    predictionEngine: "Motor de Previsão de Doenças",
    predictionSubtitle: "Análise clínica de IA usando diretrizes WHO e AHA",
    configureVitals: "Configurar Sinais Vitais",
    loadFromLatest: "Carregar do último registro",
    heartRate: "Frequência Cardíaca", oxygen: "Oxigênio (SpO₂)", temperature: "Temperatura",
    bmi: "IMC", systolicBP: "PA Sistólica", diastolicBP: "PA Diastólica",
    runPrediction: "Executar Previsão de Doenças",
    readReport: "Ler Relatório", stop: "Parar",
    conditionsFound: "Condições Encontradas", critical: "Crítico", highRisk: "Alto Risco", systemsAffected: "Sistemas Afetados",
    claudeAnalysis: "Análise Clínica Claude IA", generatingAnalysis: "Gerando análise...",
    probability: "probabilidade", confidence: "Confiança",
    criticalAlert: "Condições Críticas Detectadas", criticalDesc: "condição crítica detectada — atenção médica imediata recomendada.",
    highAlert: "Resultado de Alta Gravidade", highDesc: "Consulte seu médico em breve.",
    allClear: "Sem achados críticos — sinais vitais em faixas gerenciáveis.",
    allNormal: "Todos os sinais vitais parecem normais.",
    disclaimer: "Aviso Médico: Esta previsão usa limiares clínicos validados. Sempre consulte um profissional de saúde.",
    commonCauses: "Causas Comuns", howToTackle: "Como Tratar",
    normalRange: "Faixa normal", normal: "Normal", abnormal: "Anormal",
    tachycardia: "Taquicardia", bradycardia: "Bradicardia",
    fever: "Febre", highFever: "Febre Alta", lowGrade: "Febre Leve", hypothermia: "Hipotermia",
    underweight: "Abaixo do Peso", healthy: "Saudável", overweight: "Sobrepeso", obese: "Obesidade",
    hypotension: "Hipotensão", crisis: "Crise",
    low: "Baixo", borderline: "Limítrofe", elevated: "Elevado",
    send: "Enviar", askHealth: "Pergunte sobre sua saúde...",
    aiAssistant: "Assistente de Saúde IA", aiSubtitle: "Powered by Claude IA",
    readLast: "Ler Último", quickQuestions: ["O que significa minha pontuação?", "Como baixar a PA?", "Meu IMC é preocupante?", "Quando ver um médico?"],
    myAppointments: "Minhas Consultas", noApptFound: "Nenhuma consulta encontrada.",
    vitalsTracker2: "Monitor de Sinais", vitalsSubtitle: "Monitore suas métricas de saúde",
    noVitals: "Sem dados de sinais vitais ainda.",
    medicationTracker: "Monitor de Medicamentos", medSubtitle: "Monitore a adesão diária",
    addMedication: "+ Adicionar Medicamento", save: "Salvar", cancel: "Cancelar",
    medName: "Nome do Medicamento", frequency: "Frequência", notes: "Notas",
    adherence: "Adesão", days: ["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"],
    profileTitle: "Perfil", mySchedule: "Minhas Consultas",
    invalidCredentials: "Credenciais inválidas. Tente as credenciais demo.",
    language: "Idioma", selectLanguage: "Selecionar Idioma", NEW: "NOVO",
  },
  de: {
    appName: "MedKI", appTagline: "KI-gestützte Gesundheitsrisiko-Intelligenzplattform",
    signIn: "Anmelden", patient: "Patient", doctor: "Arzt",
    email: "E-Mail", password: "Passwort", authenticating: "Authentifizierung...",
    signInAs: "Anmelden als", quickDemo: "Demo-Zugang", patientDemo: "Patienten-Demo", doctorDemo: "Arzt-Demo",
    dashboard: "Dashboard", newDiagnosis: "Neue Diagnose", diseasePrediction: "Krankheitsvorhersage",
    healthHistory: "Gesundheitshistorie", appointments: "Termine", aiInsights: "KI-Einblicke",
    vitalsTracker: "Vitalzeichentracker", medications: "Medikamente", profile: "Profil", signOut: "Abmelden",
    welcomeBack: "Willkommen zurück", healthOverview: "Ihre Gesundheitsübersicht",
    totalAssessments: "Gesamtbewertungen", latestRiskScore: "Aktueller Risikoscore",
    upcomingAppts: "Bevorstehende Termine", riskLevel: "Risikoniveau",
    recentDiagnoses: "Aktuelle Diagnosen", upcomingAppointments: "Bevorstehende Termine",
    latestAIInsight: "Neuester KI-Einblick", noAssessments: "Noch keine Bewertungen.",
    noAppointments: "Keine bevorstehenden Termine",
    predictionEngine: "Krankheitsvorhersage-Engine",
    predictionSubtitle: "Klinische KI-Analyse nach WHO- und AHA-Richtlinien",
    configureVitals: "Vitalzeichen konfigurieren",
    loadFromLatest: "Aus letztem Datensatz laden",
    heartRate: "Herzfrequenz", oxygen: "Sauerstoff (SpO₂)", temperature: "Temperatur",
    bmi: "BMI", systolicBP: "Systolischer RR", diastolicBP: "Diastolischer RR",
    runPrediction: "Krankheitsvorhersage starten",
    readReport: "Bericht vorlesen", stop: "Stopp",
    conditionsFound: "Gefundene Erkrankungen", critical: "Kritisch", highRisk: "Hohes Risiko", systemsAffected: "Betroffene Systeme",
    claudeAnalysis: "Claude KI Klinische Analyse", generatingAnalysis: "Analyse wird erstellt...",
    probability: "Wahrscheinlichkeit", confidence: "Konfidenz",
    criticalAlert: "Kritische Erkrankungen erkannt", criticalDesc: "Kritische Erkrankung — sofortige medizinische Hilfe empfohlen.",
    highAlert: "Hochgradiger Befund", highDesc: "Konsultieren Sie bald Ihren Arzt.",
    allClear: "Keine kritischen Befunde — Vitalzeichen in beherrschbaren Bereichen.",
    allNormal: "Alle Vitalzeichen scheinen normal.",
    disclaimer: "Medizinischer Hinweis: Diese Vorhersage verwendet validierte klinische Schwellenwerte. Konsultieren Sie immer einen Arzt.",
    commonCauses: "Häufige Ursachen", howToTackle: "Behandlungsansätze",
    normalRange: "Normalbereich", normal: "Normal", abnormal: "Abnormal",
    tachycardia: "Tachykardie", bradycardia: "Bradykardie",
    fever: "Fieber", highFever: "Hohes Fieber", lowGrade: "Leichtes Fieber", hypothermia: "Hypothermie",
    underweight: "Untergewicht", healthy: "Gesund", overweight: "Übergewicht", obese: "Adipositas",
    hypotension: "Hypotonie", crisis: "Krise",
    low: "Niedrig", borderline: "Grenzwertig", elevated: "Erhöht",
    send: "Senden", askHealth: "Fragen Sie über Ihre Gesundheit...",
    aiAssistant: "KI-Gesundheitsassistent", aiSubtitle: "Unterstützt von Claude KI",
    readLast: "Letztes vorlesen", quickQuestions: ["Was bedeutet mein Score?", "Wie senke ich den RR?", "Ist mein BMI bedenklich?", "Wann zum Arzt gehen?"],
    myAppointments: "Meine Termine", noApptFound: "Keine Termine gefunden.",
    vitalsTracker2: "Vitalzeichentracker", vitalsSubtitle: "Überwachen Sie Ihre Gesundheitsmetriken",
    noVitals: "Noch keine Vitalzeichendaten.",
    medicationTracker: "Medikamenten-Tracker", medSubtitle: "Tägliche Medikamenten-Compliance verfolgen",
    addMedication: "+ Medikament hinzufügen", save: "Speichern", cancel: "Abbrechen",
    medName: "Medikamentenname", frequency: "Häufigkeit", notes: "Notizen",
    adherence: "Compliance", days: ["Mo","Di","Mi","Do","Fr","Sa","So"],
    profileTitle: "Profil", mySchedule: "Meine Termine",
    invalidCredentials: "Ungültige Anmeldedaten. Versuchen Sie die Demo-Anmeldedaten.",
    language: "Sprache", selectLanguage: "Sprache auswählen", NEW: "NEU",
  },
  ru: {
    appName: "МедИИ", appTagline: "Платформа интеллектуального анализа рисков для здоровья на основе ИИ",
    signIn: "Войти", patient: "Пациент", doctor: "Врач",
    email: "Email", password: "Пароль", authenticating: "Аутентификация...",
    signInAs: "Войти как", quickDemo: "Быстрый демо", patientDemo: "Демо пациент", doctorDemo: "Демо врач",
    dashboard: "Панель", newDiagnosis: "Новый диагноз", diseasePrediction: "Прогноз заболеваний",
    healthHistory: "История здоровья", appointments: "Приёмы", aiInsights: "ИИ-анализ",
    vitalsTracker: "Отслеживание показателей", medications: "Лекарства", profile: "Профиль", signOut: "Выйти",
    welcomeBack: "С возвращением", healthOverview: "Ваш обзор здоровья",
    totalAssessments: "Всего оценок", latestRiskScore: "Последний риск-балл",
    upcomingAppts: "Предстоящие приёмы", riskLevel: "Уровень риска",
    recentDiagnoses: "Последние диагнозы", upcomingAppointments: "Предстоящие приёмы",
    latestAIInsight: "Последний ИИ-анализ", noAssessments: "Оценок пока нет.",
    noAppointments: "Предстоящих приёмов нет",
    predictionEngine: "Механизм прогноза заболеваний",
    predictionSubtitle: "Клинический ИИ-анализ по рекомендациям ВОЗ и AHA",
    configureVitals: "Настройте показатели для прогноза",
    loadFromLatest: "Загрузить из последней записи",
    heartRate: "Частота пульса", oxygen: "Кислород (SpO₂)", temperature: "Температура",
    bmi: "ИМТ", systolicBP: "Систолическое АД", diastolicBP: "Диастолическое АД",
    runPrediction: "Запустить прогноз заболеваний",
    readReport: "Читать отчёт", stop: "Стоп",
    conditionsFound: "Найдено состояний", critical: "Критично", highRisk: "Высокий риск", systemsAffected: "Затронутые системы",
    claudeAnalysis: "Клинический анализ Claude ИИ", generatingAnalysis: "Создаётся анализ...",
    probability: "вероятность", confidence: "Достоверность",
    criticalAlert: "Обнаружены критические состояния", criticalDesc: "критическое состояние — рекомендуется немедленная медицинская помощь.",
    highAlert: "Обнаружено высокосерьёзное состояние", highDesc: "Обратитесь к врачу как можно скорее.",
    allClear: "Критических находок нет — показатели в управляемых пределах.",
    allNormal: "Все показатели в норме.",
    disclaimer: "Медицинский отказ от ответственности: Этот прогноз использует клинические пороги. Всегда консультируйтесь с врачом.",
    commonCauses: "Частые причины", howToTackle: "Как справиться",
    normalRange: "Норма", normal: "Норма", abnormal: "Отклонение",
    tachycardia: "Тахикардия", bradycardia: "Брадикардия",
    fever: "Жар", highFever: "Высокая температура", lowGrade: "Субфебрилитет", hypothermia: "Гипотермия",
    underweight: "Недовес", healthy: "Здоров", overweight: "Избыточный вес", obese: "Ожирение",
    hypotension: "Гипотония", crisis: "Криз",
    low: "Низко", borderline: "Граница", elevated: "Повышен",
    send: "Отправить", askHealth: "Спросите о вашем здоровье...",
    aiAssistant: "ИИ-помощник по здоровью", aiSubtitle: "Работает на Claude ИИ",
    readLast: "Прочитать последнее", quickQuestions: ["Что означает мой балл?", "Как снизить АД?", "ИМТ вызывает беспокойство?", "Когда идти к врачу?"],
    myAppointments: "Мои приёмы", noApptFound: "Приёмов не найдено.",
    vitalsTracker2: "Отслеживание показателей", vitalsSubtitle: "Отслеживайте показатели здоровья",
    noVitals: "Данных показателей пока нет.",
    medicationTracker: "Трекер лекарств", medSubtitle: "Отслеживайте ежедневный приём",
    addMedication: "+ Добавить лекарство", save: "Сохранить", cancel: "Отмена",
    medName: "Название лекарства", frequency: "Частота", notes: "Заметки",
    adherence: "Соблюдение", days: ["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],
    profileTitle: "Профиль", mySchedule: "Мои приёмы",
    invalidCredentials: "Неверные данные. Попробуйте демо-данные ниже.",
    language: "Язык", selectLanguage: "Выберите язык", NEW: "НОВОЕ",
  },
};

const LangContext = createContext({ lang: "en", t: T.en });

// ─────────────────────────────────────────────
// UTILITY
// ─────────────────────────────────────────────
const generateId = () => Math.random().toString(36).substr(2, 9);

// ─────────────────────────────────────────────
// DATABASE
// ─────────────────────────────────────────────
// ─────────────────────────────────────────────
// MONGODB API SERVICE
// Replaces the old in-memory DB object.
// Backend: Express + MongoDB at localhost:5000
// ─────────────────────────────────────────────
// ─────────────────────────────────────────────
// FIREBASE CONFIGURATION
// ─────────────────────────────────────────────
// 🔥 REPLACE THESE VALUES with your Firebase project config
// Firebase Console → Project Settings → Your Apps → SDK setup
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBZ1N-4FNYQsKbvd27tiDqHl8gafOjd5cI",
  authDomain: "medai-3fb01.firebaseapp.com",
  databaseURL: "https://medai-3fb01-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "medai-3fb01",
  storageBucket: "medai-3fb01.firebasestorage.app",
  messagingSenderId: "1077323669701",
  appId: "1:1077323669701:web:73588c7a6732ad67aad0ac"

};

// ─────────────────────────────────────────────
// FIREBASE SDK (loaded via CDN at runtime)
// No build step required — works in any React app
// ─────────────────────────────────────────────
let _fbAuth = null;
let _fbDb   = null;
let _fbApp  = null;

async function getFirebase() {
  if (_fbAuth && _fbDb) return { auth: _fbAuth, db: _fbDb };
  const { initializeApp, getApps } = await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js");
  const { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged, createUserWithEmailAndPassword } =
    await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js");
  const { getFirestore, collection, doc, addDoc, getDoc, getDocs, updateDoc, deleteDoc,
          query, where, orderBy, limit, serverTimestamp, writeBatch } =
    await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");

  _fbApp  = getApps().length ? getApps()[0] : initializeApp(FIREBASE_CONFIG);
  _fbAuth = getAuth(_fbApp);
  _fbDb   = getFirestore(_fbApp);

  // Attach Firestore helpers so they're accessible everywhere
  _fbDb._helpers = { collection, doc, addDoc, getDoc, getDocs, updateDoc, deleteDoc,
                     query, where, orderBy, limit, serverTimestamp, writeBatch };
  _fbAuth._helpers = { signInWithEmailAndPassword, signOut, onAuthStateChanged, createUserWithEmailAndPassword };
  return { auth: _fbAuth, db: _fbDb };
}

// ─────────────────────────────────────────────
// FIREBASE API SERVICE
// Drop-in replacement for the Express/MongoDB api object.
// Same method signatures — all components work unchanged.
// ─────────────────────────────────────────────
const api = {
  // ── Auth ──────────────────────────────────
  async login(email, password) {
    const { auth } = await getFirebase();
    const { signInWithEmailAndPassword } = auth._helpers;
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const uid  = cred.user.uid;
    const { db } = await getFirebase();
    const { doc, getDoc } = db._helpers;
    // Fetch profile from Firestore (users/{uid})
    const snap = await getDoc(doc(db, "users", uid));
    if (!snap.exists()) throw new Error("User profile not found in Firestore.");
    const profile = { id: uid, ...snap.data() };
    return { success: true, user: profile };
  },

  async logout() {
    const { auth } = await getFirebase();
    await auth._helpers.signOut(auth);
  },

  onAuthChange(callback) {
    getFirebase().then(({ auth }) => {
      auth._helpers.onAuthStateChanged(auth, callback);
    });
  },

  async getProfile(uid) {
    const { db } = await getFirebase();
    const { doc, getDoc } = db._helpers;
    const snap = await getDoc(doc(db, "users", uid));
    if (!snap.exists()) return null;
    return { id: uid, ...snap.data() };
  },

  // ── Diagnoses ─────────────────────────────
  async getDiagnoses(uid, role) {
    const { db } = await getFirebase();
    const { collection, query, where, orderBy, getDocs } = db._helpers;
    let q;
    if (role === "doctor") {
      // Doctors see all diagnoses
      q = query(collection(db, "diagnoses"), orderBy("createdAt", "desc"));
    } else {
      q = query(collection(db, "diagnoses"), where("patientId", "==", uid), orderBy("createdAt", "desc"));
    }
    const snap = await getDocs(q);
    const diagnoses = snap.docs.map(d => ({ _id: d.id, id: d.id, ...d.data() }));
    return { success: true, diagnoses };
  },

  async saveDiagnosis(uid, patientName, data) {
    const { db } = await getFirebase();
    const { collection, addDoc, serverTimestamp } = db._helpers;
    const ref = await addDoc(collection(db, "diagnoses"), {
      patientId: uid,
      patientName,
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    // Auto-create notification for high/critical risk
    if (["High","Critical"].includes(data.riskLevel)) {
      await addDoc(collection(db, "notifications"), {
        userId:   uid,
        message:  `⚠️ ${data.riskLevel} risk detected in your latest assessment. Please consult a doctor.`,
        type:     data.riskLevel === "Critical" ? "critical" : "warning",
        read:     false,
        relatedDiagnosisId: ref.id,
        createdAt: serverTimestamp(),
      });
    }
    return { success: true, diagnosis: { _id: ref.id, id: ref.id, patientId: uid, patientName, ...data } };
  },

  async reviewDiagnosis(diagId, doctorId, doctorName, note) {
    const { db } = await getFirebase();
    const { doc, updateDoc, serverTimestamp, getDoc, collection, addDoc } = db._helpers;
    await updateDoc(doc(db, "diagnoses", diagId), {
      doctorNote:  note,
      reviewedBy:  doctorId,
      reviewedName: doctorName,
      reviewedAt:  serverTimestamp(),
    });
    // Notify patient
    const snap = await getDoc(doc(db, "diagnoses", diagId));
    if (snap.exists()) {
      await addDoc(collection(db, "notifications"), {
        userId:    snap.data().patientId,
        message:   `Dr. ${doctorName} reviewed your health assessment and added notes.`,
        type:      "review",
        read:      false,
        relatedDiagnosisId: diagId,
        createdAt: serverTimestamp(),
      });
    }
    return { success: true };
  },

  // ── Medications ───────────────────────────
  async getMedications(uid) {
    const { db } = await getFirebase();
    const { collection, query, where, getDocs } = db._helpers;
    const q = query(collection(db, "medications"), where("patientId", "==", uid), where("active", "==", true));
    const snap = await getDocs(q);
    return { success: true, medications: snap.docs.map(d => ({ _id: d.id, id: d.id, ...d.data() })) };
  },

  async addMedication(uid, data) {
    const { db } = await getFirebase();
    const { collection, addDoc, serverTimestamp } = db._helpers;
    const ref = await addDoc(collection(db, "medications"), {
      patientId: uid,
      active: true,
      weeklyAdherence: [false,false,false,false,false,false,false],
      ...data,
      createdAt: serverTimestamp(),
    });
    return { success: true, medication: { _id: ref.id, id: ref.id, patientId: uid, active: true, weeklyAdherence: [false,false,false,false,false,false,false], ...data } };
  },

  async toggleAdherence(medId, dayIndex, taken) {
    const { db } = await getFirebase();
    const { doc, getDoc, updateDoc } = db._helpers;
    const snap = await getDoc(doc(db, "medications", medId));
    if (!snap.exists()) throw new Error("Medication not found");
    const arr = [...(snap.data().weeklyAdherence || [false,false,false,false,false,false,false])];
    arr[dayIndex] = taken;
    await updateDoc(doc(db, "medications", medId), { weeklyAdherence: arr });
    return { success: true, medication: { _id: medId, id: medId, ...snap.data(), weeklyAdherence: arr } };
  },

  async deleteMedication(medId) {
    const { db } = await getFirebase();
    const { doc, updateDoc } = db._helpers;
    await updateDoc(doc(db, "medications", medId), { active: false });
    return { success: true };
  },

  // ── Notifications ─────────────────────────
  async getNotifications(uid) {
    const { db } = await getFirebase();
    const { collection, query, where, orderBy, getDocs } = db._helpers;
    const q = query(collection(db, "notifications"), where("userId", "==", uid), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    const notifications = snap.docs.map(d => ({ _id: d.id, id: d.id, ...d.data() }));
    const unreadCount = notifications.filter(n => !n.read).length;
    return { success: true, notifications, unreadCount };
  },

  async markRead(notifId) {
    const { db } = await getFirebase();
    const { doc, updateDoc } = db._helpers;
    await updateDoc(doc(db, "notifications", notifId), { read: true });
    return { success: true };
  },

  async markAllRead(uid) {
    const { db } = await getFirebase();
    const { collection, query, where, getDocs, writeBatch, doc } = db._helpers;
    const q = query(collection(db, "notifications"), where("userId", "==", uid), where("read", "==", false));
    const snap = await getDocs(q);
    const batch = writeBatch(db);
    snap.docs.forEach(d => batch.update(doc(db, "notifications", d.id), { read: true }));
    await batch.commit();
    return { success: true };
  },
};

// ─────────────────────────────────────────────
// ★ CLINICALLY ACCURATE PREDICTION ENGINE ★
// Based on: AHA/ACC 2017, WHO, JNC8, GOLD, ADA, IDF guidelines
// ─────────────────────────────────────────────
const DISEASE_INFO = {
  "Hypertensive Crisis": { icon: "🚨", urgency: "Critical", causes: ["Missed antihypertensive doses", "Renal artery stenosis", "Primary hyperaldosteronism", "Pheochromocytoma"], howToTackle: ["Call emergency services immediately", "Do not lie flat — sit upright", "IV labetalol or nicardipine in ER", "Avoid sudden BP drop >25% in first hour", "ICU admission required"] },
  "Stage 2 Hypertension": { icon: "📊", urgency: "High", causes: ["High sodium diet (>2.3g/day)", "Obesity (BMI>30)", "Renal disease", "Primary hyperaldosteronism", "Chronic stress"], howToTackle: ["Start antihypertensive therapy immediately (ACE inhibitor/ARB + thiazide)", "DASH diet: reduce sodium to <1.5g/day", "Aerobic exercise 90–150 min/week", "Target BP <130/80 mmHg (AHA 2017)", "Monitor BP twice daily at home"] },
  "Stage 1 Hypertension": { icon: "📊", urgency: "Moderate", causes: ["High sodium intake", "Low potassium diet", "Overweight/obesity", "Sedentary lifestyle", "Excessive alcohol"], howToTackle: ["Lifestyle modifications for 3 months first", "DASH diet + sodium restriction", "Weight loss (1mmHg drop per kg lost)", "Antihypertensives if 10-yr CVD risk ≥10%", "Monthly BP monitoring"] },
  "Elevated Blood Pressure": { icon: "📈", urgency: "Low", causes: ["High-sodium diet", "Stress response", "Caffeine intake", "White-coat effect", "Insufficient sleep"], howToTackle: ["Lifestyle changes: reduce salt, alcohol", "Increase physical activity", "Stress reduction techniques", "Re-check BP after 3 months", "DASH diet trial"] },
  "Hypotension": { icon: "⬇️", urgency: "Moderate", causes: ["Dehydration", "Blood loss", "Heart failure", "Addison's disease", "Medications (diuretics, beta-blockers)", "Sepsis"], howToTackle: ["Increase fluid intake (oral rehydration)", "Increase sodium intake cautiously", "Compression stockings for orthostatic hypotension", "Review current medications with doctor", "Fludrocortisone if adrenal insufficiency confirmed"] },
  "Tachycardia — Possible SVT": { icon: "💓", urgency: "Moderate", causes: ["Anxiety/stress", "Fever/infection", "Dehydration", "Anemia", "Hyperthyroidism", "Stimulant use"], howToTackle: ["Valsalva maneuver (bear down) for SVT", "Vagal maneuvers under supervision", "12-lead ECG to classify rhythm", "Beta-blockers or calcium channel blockers if recurrent", "Electrolyte correction (potassium, magnesium)"] },
  "Severe Tachycardia — Possible VT/AF": { icon: "🫀", urgency: "High", causes: ["Coronary artery disease", "Heart failure", "Electrolyte imbalance (hypokalemia, hypomagnesemia)", "Cardiomyopathy", "Drug toxicity"], howToTackle: ["Immediate 12-lead ECG", "Cardiac monitoring in ER", "IV adenosine for SVT", "DC cardioversion if unstable", "Electrolyte repletion IV"] },
  "Bradycardia — Possible Sinus Bradycardia": { icon: "🫀", urgency: "Low", causes: ["Athletic adaptation (physiologic)", "Hypothyroidism", "High vagal tone", "Beta-blocker/CCB use", "Sick sinus syndrome"], howToTackle: ["Asymptomatic: often normal in athletes", "TSH test to rule out hypothyroidism", "Review medications causing bradycardia", "24-hr Holter monitor if symptomatic", "Atropine/pacemaker only if hemodynamically unstable"] },
  "Severe Bradycardia — Possible Complete Heart Block": { icon: "🚨", urgency: "Critical", causes: ["Complete AV block (third degree)", "Acute inferior MI", "Digitalis toxicity", "Lyme carditis", "Post-cardiac surgery"], howToTackle: ["Emergency 12-lead ECG", "Transcutaneous pacing immediately", "Atropine 0.5mg IV bolus", "Prepare for transvenous pacing", "Cardiology consult stat"] },
  "Hypoxemia": { icon: "💨", urgency: "High", causes: ["Pneumonia", "COPD exacerbation", "Pulmonary embolism", "Asthma attack", "Pulmonary edema", "COVID-19"], howToTackle: ["Supplemental oxygen immediately (target SpO₂ ≥94%)", "Sit upright / tripod position", "Emergency chest X-ray + ABG", "Bronchodilator nebulization for COPD/asthma", "CT pulmonary angiography if PE suspected"] },
  "Severe Hypoxemia": { icon: "🚨", urgency: "Critical", causes: ["ARDS", "Severe pneumonia", "Tension pneumothorax", "Massive pulmonary embolism", "Cardiogenic shock"], howToTackle: ["Call emergency services immediately", "High-flow oxygen 15L/min via non-rebreather mask", "Prepare for intubation if SpO₂ <85%", "IV access + monitoring in ICU", "Urgent CT chest + echo"] },
  "Mild Hypoxia": { icon: "🌬️", urgency: "Moderate", causes: ["Mild COPD", "Sleep apnea", "High altitude", "Mild anemia", "Respiratory muscle weakness"], howToTackle: ["Optimize inhaler technique for COPD", "Sleep study to rule out apnea", "Iron studies + CBC for anemia", "Pulmonary function tests", "Supplemental oxygen if SpO₂ <93% at rest"] },
  "Fever — Likely Infection": { icon: "🌡️", urgency: "Moderate", causes: ["Viral infection (influenza, COVID-19)", "Bacterial infection (pneumonia, UTI)", "Dengue fever", "Typhoid fever", "Post-vaccination reaction"], howToTackle: ["Antipyretics: Paracetamol 500–1000mg q4–6h", "Fluid rehydration (oral/IV)", "Blood cultures + CBC if fever >38.5°C", "Antibiotics only if bacterial cause confirmed", "Seek care if fever >39.5°C or >72h duration"] },
  "High Fever — Systemic Infection/Sepsis Risk": { icon: "🔥", urgency: "High", causes: ["Sepsis (bacterial or fungal)", "Malaria", "Dengue hemorrhagic fever", "Meningitis", "Endocarditis"], howToTackle: ["Emergency evaluation — sepsis possible", "Blood cultures x2 before antibiotics", "IV broad-spectrum antibiotics within 1 hour if sepsis", "IV fluid resuscitation 30mL/kg", "qSOFA score: RR>22, AMS, sBP<100 = ICU needed"] },
  "Metabolic Syndrome": { icon: "🔬", urgency: "High", causes: ["Insulin resistance (central obesity)", "Dyslipidemia", "Sedentary lifestyle", "Genetic predisposition", "PCOS in women"], howToTackle: ["IDF criteria: waist >94cm M/>80cm F + 2 of: TG>1.7, HDL low, BP>130/85, FBG>5.6", "Mediterranean diet + caloric restriction", "150 min/week moderate aerobic exercise", "Metformin if IFG/IGT confirmed", "Statin therapy if CV risk >10%"] },
  "Obesity (Class I)": { icon: "⚖️", urgency: "Moderate", causes: ["Caloric surplus", "Sedentary lifestyle", "Hormonal disorders (hypothyroidism, PCOS)", "Medications (steroids, antipsychotics)", "Genetic factors"], howToTackle: ["500–750 kcal/day deficit for 0.5–0.75kg/week loss", "Mediterranean or low-carb diet", "150–300 min/week aerobic exercise", "Behavioral therapy + food diary", "Consider pharmacotherapy if BMI≥30 with comorbidities"] },
  "Obesity (Class II/III)": { icon: "⚖️", urgency: "High", causes: ["Severe caloric surplus", "Endocrine disorders", "Psychiatric medication side effects", "Binge eating disorder", "Genetic syndromes (Prader-Willi)"], howToTackle: ["Bariatric surgery evaluation (BMI≥40 or ≥35 with comorbidities)", "Very low calorie diet (800kcal/day) under supervision", "GLP-1 agonists (semaglutide/liraglutide)", "Multidisciplinary team: dietitian, psychologist, physician", "Comorbidity management: OSA, T2DM, hypertension"] },
  "Overweight": { icon: "⚖️", urgency: "Low", causes: ["Mild caloric surplus", "Reduced activity", "Stress eating", "Insufficient sleep (ghrelin dysregulation)"], howToTackle: ["5–10% body weight reduction target", "Reduce ultra-processed foods", "Add 30 min daily walking", "Sleep 7–9h/night", "No need for medication — lifestyle first"] },
  "Underweight / Malnutrition": { icon: "🥗", urgency: "Moderate", causes: ["Inadequate caloric intake", "Malabsorption (celiac disease, IBD)", "Hyperthyroidism", "Eating disorders", "Chronic illness (cancer, TB)"], howToTackle: ["High-calorie, nutrient-dense diet", "Rule out malabsorption: celiac panel, fecal elastase", "Nutritional supplements (Ensure, Fortisip)", "Screen for eating disorders", "Investigate underlying cause with full workup"] },
  "Type 2 Diabetes Risk": { icon: "💉", urgency: "High", causes: ["Insulin resistance", "Abdominal obesity (waist >94cm/80cm)", "Physical inactivity", "Family history of T2DM", "Previous gestational diabetes"], howToTackle: ["Fasting blood glucose + HbA1c test", "ADA: FBG ≥126 mg/dL = diabetes, 100–125 = prediabetes", "Lifestyle intervention reduces T2DM risk by 58%", "Metformin if prediabetes + high risk", "Annual retinal and renal screening once diagnosed"] },
  "Iron-Deficiency Anemia": { icon: "🩸", urgency: "Moderate", causes: ["Chronic blood loss (heavy periods, GI bleeding)", "Inadequate dietary iron", "Malabsorption (celiac disease)", "Pregnancy", "Chronic kidney disease"], howToTackle: ["CBC + iron studies (serum ferritin <30 ng/mL confirms IDA)", "Ferrous sulfate 325mg 3x/day with Vitamin C", "Treat underlying blood loss (GI endoscopy if occult loss)", "IV iron (Ferric carboxymaltose) if oral not tolerated", "Re-check Hb after 4–6 weeks of therapy"] },
  "Anemia (Possible Non-Iron)": { icon: "🩸", urgency: "Moderate", causes: ["Vitamin B12/folate deficiency", "Anemia of chronic disease", "Hemolytic anemia", "Aplastic anemia", "Thalassemia"], howToTackle: ["Full CBC with differential + reticulocyte count", "B12, folate, ferritin levels", "Peripheral blood smear", "Bone marrow biopsy if unexplained pancytopenia", "Replace deficient nutrient (B12 IM injections if absorption issue)"] },
  "Hypothyroidism Risk": { icon: "🦋", urgency: "Moderate", causes: ["Hashimoto's thyroiditis (most common in adults)", "Post-thyroidectomy/radioiodine", "Iodine deficiency", "Lithium/amiodarone toxicity", "Postpartum thyroiditis"], howToTackle: ["TSH >4.5 mIU/L = hypothyroid; 2.5–4.5 = subclinical", "Levothyroxine: start 1.6 mcg/kg/day, titrate by TSH", "Recheck TSH in 6–8 weeks after dose change", "Take on empty stomach 30–60 min before food", "Annual TSH monitoring when stable"] },
  "Hyperthyroidism Risk": { icon: "⚡", urgency: "Moderate", causes: ["Graves' disease (TSI antibodies)", "Toxic multinodular goiter", "Toxic adenoma", "Excess iodine intake", "Subacute thyroiditis"], howToTackle: ["TSH <0.4 mIU/L + elevated FT4/FT3 = hyperthyroid", "Methimazole (preferred) or PTU for Graves'", "Beta-blockers (propranolol) for symptomatic control", "Radioactive iodine ablation therapy", "Thyroid ultrasound + technetium scan for nodules"] },
  "Coronary Artery Disease Risk": { icon: "🫀", urgency: "High", causes: ["Hypertension + hyperlipidemia (major RF)", "Diabetes mellitus", "Smoking", "Family history (1st-degree relative <55M/<65F)", "Obesity + sedentary lifestyle"], howToTackle: ["Framingham or ASCVD 10-year risk score calculation", "Statin therapy if 10-yr risk ≥7.5% (AHA/ACC)", "Target LDL <70 mg/dL in high-risk patients", "Aspirin 81mg/day if established CVD (not for primary prevention)", "Coronary calcium score (CTCA) for intermediate risk patients"] },
  "Cardiovascular Stress Syndrome": { icon: "❤️‍🔥", urgency: "Moderate", causes: ["Sympathetic nervous system overactivation", "Anxiety/panic disorder", "Stimulant use (caffeine, cocaine)", "Takotsubo (stress) cardiomyopathy", "Hyperthyroidism"], howToTackle: ["12-lead ECG to rule out arrhythmia", "Troponin levels to rule out ACS", "Reduce sympathetic triggers (caffeine, stress)", "Beta-blockers for symptomatic SVT", "Cardiology referral if recurrent"] },
  "Obstructive Sleep Apnea Risk": { icon: "😴", urgency: "Moderate", causes: ["Obesity (neck circumference >40cm M/>35cm F)", "Retrognathia/micrognathia", "Nasal obstruction", "Alcohol/sedative use", "Hypothyroidism", "Acromegaly"], howToTackle: ["STOP-BANG score ≥3 = high risk → polysomnography", "CPAP therapy: first-line for AHI >15/h", "Mandibular advancement device for mild-moderate OSA", "Weight loss: 10–15% weight loss can cure mild OSA", "Avoid alcohol and sedatives within 4h of sleep"] },
  "Sepsis Risk": { icon: "⚠️", urgency: "Critical", causes: ["Bacterial infection (pneumonia, UTI, peritonitis)", "Immunocompromised state (HIV, chemotherapy)", "Recent invasive procedure", "IV drug use", "Indwelling catheter/line infection"], howToTackle: ["Sepsis 'Hour-1 Bundle': blood cultures, lactate, antibiotics, IV fluids", "Lactate ≥2 mmol/L = sepsis; ≥4 = septic shock", "IV broad-spectrum antibiotics within 1 hour", "30mL/kg crystalloid bolus for hypotension", "ICU admission + vasopressors if MAP <65 despite fluids"] },
  "Pulmonary Hypertension Risk": { icon: "🫁", urgency: "High", causes: ["Left heart disease (most common)", "COPD/interstitial lung disease", "Chronic thromboembolic disease (CTEPH)", "Connective tissue disease", "Portal hypertension"], howToTackle: ["Echo: RVSP >35mmHg suggests PH → right heart cath confirmation", "6-minute walk test + NT-proBNP", "Treat underlying cause first", "Pulmonary vasodilators (sildenafil, bosentan) for PAH groups 1,4", "Anticoagulation for CTEPH; surgical thromboendarterectomy"] },
  "Autonomic Dysregulation": { icon: "🧠", urgency: "Moderate", causes: ["Diabetic autonomic neuropathy", "Parkinson's disease", "Multiple system atrophy", "Postural orthostatic tachycardia (POTS)", "Long COVID syndrome"], howToTackle: ["Tilt table test for POTS diagnosis", "Increased salt and fluid intake for POTS", "Compression garments", "Fludrocortisone or midodrine if POTS severe", "Blood glucose optimization if diabetic neuropathy"] },
  "Autonomic Dysregulation (POTS Risk)": { icon: "🧠", urgency: "Moderate", causes: ["Long COVID syndrome", "Ehlers-Danlos syndrome", "Small-fibre neuropathy", "Deconditioning after illness", "Autoimmune autonomic ganglionopathy"], howToTackle: ["Tilt-table test: HR rise ≥30 bpm on standing = POTS", "Salt 10 g/day + fluids 2–3 L/day", "Compression stockings 30–40 mmHg", "Ivabradine or low-dose propranolol for HR control", "Graded exercise rehabilitation"] },
  "Isolated Systolic Hypertension": { icon: "📊", urgency: "High", causes: ["Arterial stiffness (aortic aging)", "Atherosclerosis", "Hyperthyroidism", "Aortic regurgitation", "Anaemia"], howToTackle: ["Amlodipine or thiazide preferred in elderly ISH", "Target SBP <130 mmHg", "Avoid excessive diastolic lowering <65 mmHg", "Annual ECG + echo for LVH", "Ankle-brachial index to exclude PAD"] },
  "Stage 2 Hypertension (Severe)": { icon: "📊", urgency: "High", causes: ["Primary hypertension (90%)", "Renal artery stenosis", "Primary aldosteronism", "Renal parenchymal disease", "Medication non-adherence"], howToTackle: ["Two-drug combo: ACEi/ARB + CCB or thiazide", "Target BP <130/80 within 1 month", "ABPM for white-coat exclusion", "Renal function check 2–4 weeks after starting therapy", "Add spironolactone for resistant HTN"] },
  "Heart Failure Pattern": { icon: "💙", urgency: "High", causes: ["Coronary artery disease (HFrEF)", "Hypertension-induced LVH (HFpEF)", "Dilated cardiomyopathy", "Valvular heart disease", "Tachycardia-induced cardiomyopathy"], howToTackle: ["Echo: EF <40% = HFrEF; ≥50% = HFpEF", "BNP >100 pg/mL confirms HF", "4 pillars (HFrEF): ACEi/ARB/ARNI + beta-blocker + MRA + SGLT2i", "Daily weight; fluid restriction <1.5 L/day", "ICD if EF <35%; CRT if QRS ≥150 ms + LBBB"] },
  "Life-Threatening Hypoxaemia": { icon: "🚨", urgency: "Critical", causes: ["ARDS (Berlin 2012)", "Massive pulmonary embolism", "Tension pneumothorax", "Acute severe asthma", "Cardiogenic shock"], howToTackle: ["Emergency services immediately", "15 L/min O₂ via non-rebreather mask", "Prepare for immediate intubation if SpO₂ <80%", "ARDS: lung-protective ventilation TV 6 mL/kg + PEEP", "Prone positioning if P/F ratio <150 on ventilator"] },
  "Hypoxaemia — Significant": { icon: "💨", urgency: "High", causes: ["Pneumonia", "COPD exacerbation", "Pulmonary embolism", "Pulmonary oedema", "COVID-19 pneumonitis"], howToTackle: ["O₂ target SpO₂ 94–98% (88–92% COPD)", "ABG: PaO₂, PaCO₂, pH", "CTPA if Wells score ≥2 (PE)", "CXR for consolidation or vascular redistribution", "CPAP/NIV for type 2 respiratory failure"] },
  "Hypoxaemia — Moderate": { icon: "💨", urgency: "High", causes: ["Interstitial lung disease", "Moderate COPD GOLD 2–3", "Pleural effusion", "Anaemia", "High altitude"], howToTackle: ["Spirometry + DLCO", "CBC + iron studies for anaemia", "O₂ supplementation if SpO₂ <92% at rest", "HRCT chest for ILD", "Pulmonologist review"] },
  "Hyperpyrexia — Neurological Emergency": { icon: "🚨", urgency: "Critical", causes: ["Heat stroke", "Bacterial meningitis", "Viral encephalitis", "Malignant hyperthermia", "Neuroleptic malignant syndrome"], howToTackle: ["Active cooling: ice packs axilla/groin + cooling blanket", "IV fluids + electrolytes", "LP after CT: cell count, protein, glucose, culture", "Empiric ceftriaxone + aciclovir", "Dantrolene for malignant hyperthermia"] },
  "High Fever — Sepsis / CNS Infection Risk": { icon: "🔥", urgency: "High", causes: ["Bacterial sepsis", "Malaria", "Meningococcal meningitis", "Dengue haemorrhagic fever", "Endocarditis"], howToTackle: ["Blood cultures x2 before antibiotics", "CBC, CRP, procalcitonin, LFTs, U&E", "qSOFA ≥2: activate sepsis pathway", "Malaria RDT if travel history", "Ceftriaxone 2g IV empirically if meningitis suspected"] },
  "Significant Fever — Likely Bacterial/Viral": { icon: "🌡️", urgency: "Moderate", causes: ["Influenza / COVID-19", "Bacterial pneumonia", "Urinary tract infection", "Cellulitis", "Typhoid (endemic regions)"], howToTackle: ["Paracetamol 1g q4–6h + ibuprofen 400mg q8h alternating", "Oral rehydration 2+ L/day", "CXR if cough or chest pain", "Urine dipstick + MC&S if dysuria", "Blood cultures if fever persists >24h"] },
  "Dehydration / Febrile Hypovolaemia": { icon: "💧", urgency: "Moderate", causes: ["Fever insensible losses", "Vomiting or diarrhoea", "Reduced oral intake", "Diuretic use", "Hot environment"], howToTackle: ["ORS 500 mL/hour until urine pale yellow", "IV crystalloid 500 mL bolus if oral route not possible", "Monitor HR, BP, urine output >0.5 mL/kg/h", "Check electrolytes: K+ and Na+", "Treat underlying infection"] },
  "Sepsis Risk (Sepsis-3 qSOFA)": { icon: "⚠️", urgency: "Critical", causes: ["Bacterial sepsis (gram-negative)", "Immunosuppression or malignancy", "Indwelling catheters/lines", "Pneumonia, UTI, abdominal source", "Post-operative infection"], howToTackle: ["Cultures → lactate → antibiotics → IV fluids (Hour-1 bundle)", "Blood cultures x2 before antibiotics", "Piperacillin/tazobactam + vancomycin (empiric)", "30 mL/kg crystalloid for MAP <65 mmHg", "Vasopressors (noradrenaline) if MAP <65 despite fluids"] },
  "Morbid Obesity (Class III)": { icon: "⚖️", urgency: "High", causes: ["Severe caloric surplus", "Endocrine disorders (Cushing's, PCOS)", "Antipsychotic medications", "Binge eating disorder", "Genetic syndromes"], howToTackle: ["Bariatric surgery: Roux-en-Y or sleeve gastrectomy", "Semaglutide 2.4 mg weekly (15–17% weight loss)", "800 kcal/day diet under medical supervision", "MDT: endocrinologist, dietitian, surgeon, psychologist", "Annual HbA1c, lipids, liver USS, sleep study, ECG"] },
  "Super Obesity (Class III+)": { icon: "⚖️", urgency: "Critical", causes: ["Extreme caloric surplus", "Severe insulin resistance", "Multiple endocrine comorbidities", "Immobility cycle", "OSA → hypersomnolence → inactivity"], howToTackle: ["Bariatric surgery evaluation urgently", "ICU respiratory support if OHS", "LMWH prophylaxis for VTE", "Specialised high-capacity equipment", "Full comorbidity risk assessment before any procedure"] },
  "High Cardiovascular Risk (Elderly)": { icon: "👴", urgency: "High", causes: ["Age-related arterial stiffness", "Cumulative risk factor burden", "Polypharmacy interactions", "Orthostatic hypotension", "Atrial fibrillation (10% prevalence ≥80)"], howToTackle: ["ESC 2023 SCORE2-OP for ≥70 years", "Statin therapy regardless of age if high/very-high risk", "SBP target 130–139 (avoid <120 J-curve)", "Annual ECG + echo + ABPI", "Beers Criteria polypharmacy review"] },
};


// ─────────────────────────────────────────────
// ★ ENHANCED CLINICAL PREDICTION ENGINE v4 ★
// Sources: AHA/ACC 2017, WHO, JNC8, GOLD 2024,
// ADA 2024, IDF 2023, ESC 2023, Sepsis-3, STOP-BANG,
// Framingham, ASCVD Pooled Cohort, Billewicz scale
// ─────────────────────────────────────────────
function predictFromVitals(vitals, age, gender) {
  const predictions = [];
  const raw = vitals.bp || "120/80";
  const parts = raw.toString().split("/").map(Number);
  const bpSys = isNaN(parts[0]) ? 120 : parts[0];
  const bpDia = isNaN(parts[1]) ? 80  : parts[1];
  const hr    = Number(vitals.hr)   || 72;
  const spo2  = Number(vitals.spo2) || 98;
  const temp  = Number(vitals.temp) || 98.6;
  const bmi   = Number(vitals.bmi)  || 22;
  const isMale = (gender || "").toLowerCase().startsWith("m");
  const ageN   = Number(age) || 35;

  // ── Helper: sigmoid-style probability clamped 0-99 ──
  const clamp = (v, lo = 5, hi = 98) => Math.min(hi, Math.max(lo, Math.round(v)));

  const add = (condition, prob, system, severity, icon, color, reasoning) =>
    predictions.push({ condition, probability: clamp(prob), system, severity, icon, color, reasoning });

  // ══════════════════════════════════════════
  // MODULE 1 — BLOOD PRESSURE
  // AHA/ACC 2017 + JNC 8 thresholds
  // MAP = (bpSys + 2*bpDia) / 3
  // Pulse pressure = bpSys - bpDia
  // ══════════════════════════════════════════
  const MAP = Math.round((bpSys + 2 * bpDia) / 3);
  const PP  = bpSys - bpDia;

  if (bpSys >= 180 || bpDia >= 120) {
    // Hypertensive emergency: end-organ damage threshold
    const excess = Math.max(bpSys - 180, bpDia - 120, 0);
    add("Hypertensive Crisis", 90 + clamp(excess / 3, 0, 8),
      "Cardiovascular", "Critical", "🚨", "#ff1744",
      `BP ${bpSys}/${bpDia} mmHg — AHA: ≥180/120 = hypertensive emergency. MAP ${MAP} mmHg. ` +
      `End-organ damage (retina, kidney, heart, brain) risk is immediate. IV labetalol or nicardipine required.`);
  } else if (bpSys >= 160 || bpDia >= 100) {
    const p = 78 + clamp((bpSys - 160) / 2 + (bpDia - 100) * 1.5, 0, 16);
    add("Stage 2 Hypertension (Severe)", p,
      "Cardiovascular", "High", "📊", "#ff3b5c",
      `BP ${bpSys}/${bpDia} mmHg. JNC 8 / AHA 2017: ≥160/100 = severe Stage 2. ` +
      `Two-drug combination therapy (ACEi/ARB + CCB or thiazide) indicated. Target BP <130/80.`);
  } else if (bpSys >= 140 || bpDia >= 90) {
    const p = 66 + clamp((bpSys - 140) / 2.5, 0, 18);
    add("Stage 2 Hypertension", p,
      "Cardiovascular", "High", "📊", "#ff3b5c",
      `BP ${bpSys}/${bpDia} mmHg. AHA 2017: ≥140/90 = Stage 2 HTN. ` +
      `Pharmacotherapy + lifestyle modification. ASCVD risk calculation recommended.`);
  } else if (bpSys >= 130 || bpDia >= 80) {
    const p = 58 + clamp((bpSys - 130) / 2, 0, 20);
    add("Stage 1 Hypertension", p,
      "Cardiovascular", "Moderate", "📊", "#ff9500",
      `BP ${bpSys}/${bpDia} mmHg. AHA 2017: 130–139/80–89 = Stage 1 HTN. ` +
      `Lifestyle modification for 3 months; medication if ASCVD 10-yr risk ≥10%.`);
  } else if (bpSys >= 120 && bpSys <= 129 && bpDia < 80) {
    add("Elevated Blood Pressure", 72,
      "Cardiovascular", "Low", "📈", "#ffd60a",
      `BP ${bpSys}/${bpDia} mmHg. AHA: systolic 120–129 with diastolic <80 = elevated. ` +
      `Non-pharmacological: DASH diet, reduce sodium to <1.5 g/day, 150 min/week aerobic exercise.`);
  }

  if (bpSys < 90 || bpDia < 60) {
    const hemoCompromised = bpSys < 80;
    add("Hypotension", hemoCompromised ? 88 : 74,
      "Cardiovascular", hemoCompromised ? "High" : "Moderate", "⬇️", "#4facfe",
      `BP ${bpSys}/${bpDia} mmHg. MAP ${MAP} mmHg (critical threshold <65). ` +
      `Assess for dehydration (skin turgor, JVP), blood loss (HR/BP trend), ` +
      `cardiac output failure, or Addisonian crisis. IV fluid challenge if no contraindication.`);
  }

  // Isolated systolic hypertension (elderly pattern)
  if (bpSys >= 140 && bpDia < 70 && ageN >= 60) {
    add("Isolated Systolic Hypertension", 80,
      "Cardiovascular", "High", "📊", "#ff6b35",
      `Systolic ${bpSys} mmHg with diastolic ${bpDia} mmHg. ` +
      `Isolated systolic HTN: PP ${PP} mmHg — major predictor of CV events in patients ≥60. ` +
      `Aortic stiffness + arterial aging. Antihypertensive therapy reduces stroke risk 30%.`);
  }

  // ══════════════════════════════════════════
  // MODULE 2 — HEART RATE
  // ACC/AHA arrhythmia guidelines 2019
  // Context-adjusted (fever adds ~1 bpm/0.1°F, anemia ↑ HR)
  // ══════════════════════════════════════════
  const feverHRContrib = temp >= 100.4 ? Math.round((temp - 98.6) * 8) : 0;
  const adjustedHR = hr - feverHRContrib; // fever-corrected HR

  if (hr >= 180) {
    add("Severe Tachycardia — Ventricular Tachycardia Risk", 92,
      "Cardiovascular", "Critical", "🚨", "#ff1744",
      `HR ${hr} bpm. ≥180 bpm: haemodynamic compromise likely. ` +
      `VT, pre-excited AF, or accelerated junctional tachycardia. ` +
      `Immediate 12-lead ECG + synchronized cardioversion if unstable.`);
  } else if (hr >= 150) {
    add("Severe Tachycardia — Possible VT/AF", 88,
      "Cardiovascular", "High", "🫀", "#ff3b5c",
      `HR ${hr} bpm (fever-corrected: ~${adjustedHR} bpm). ≥150 bpm requires immediate ECG. ` +
      `Atrial flutter with 2:1 block presents classically at 150 bpm. ` +
      `VT, fast AF, or AVRT must be excluded. IV adenosine if regular narrow-complex SVT.`);
  } else if (hr >= 120) {
    add("Tachycardia — Possible SVT", 78,
      "Cardiovascular", "Moderate", "💓", "#ff9500",
      `HR ${hr} bpm (fever-adjusted: ~${adjustedHR} bpm). 120–149 bpm: evaluate for ` +
      `SVT, sinus tachycardia (fever/anxiety/pain), AF, or thyrotoxicosis. ` +
      `Vagal manoeuvres → ECG → beta-blocker/CCB if persistent.`);
  } else if (hr > 100) {
    const p = 50 + clamp((hr - 100) * 2, 0, 30);
    add("Sinus Tachycardia", p,
      "Cardiovascular", "Low", "💓", "#ffd60a",
      `HR ${hr} bpm. Sinus tachycardia >100 bpm. ` +
      `${feverHRContrib > 0 ? `Fever contributes ~${feverHRContrib} bpm. ` : ""}` +
      `Investigate: dehydration, pain, anxiety, anaemia, hyperthyroidism, caffeine. ` +
      `Treat underlying cause; propranolol only if no contraindication.`);
  } else if (hr < 40) {
    add("Severe Bradycardia — Complete Heart Block Risk", 90,
      "Cardiovascular", "Critical", "🚨", "#ff1744",
      `HR ${hr} bpm. <40 bpm = haemodynamically significant bradycardia. ` +
      `High-degree AV block (Mobitz II / complete), sick sinus syndrome, or inferior STEMI. ` +
      `Atropine 0.5 mg IV; transcutaneous pacing on standby. Cardiology emergency.`);
  } else if (hr < 50) {
    add("Bradycardia — Symptomatic Threshold", 78,
      "Cardiovascular", "Moderate", "🫀", "#4facfe",
      `HR ${hr} bpm. 40–50 bpm: symptomatic bradycardia. ` +
      `Exclude hypothyroidism (TSH), beta-blocker/CCB toxicity, sick sinus syndrome. ` +
      `24-hr Holter monitor; pacemaker evaluation if Mobitz II or CHB confirmed.`);
  } else if (hr < 60) {
    add("Bradycardia — Borderline", 55,
      "Cardiovascular", "Low", "🫀", "#4facfe",
      `HR ${hr} bpm. 50–59 bpm: often physiological (athletes, vagal tone). ` +
      `TSH to exclude hypothyroidism; review medications. ` +
      `No intervention needed if asymptomatic and QRS normal on ECG.`);
  }

  // ══════════════════════════════════════════
  // MODULE 3 — OXYGEN SATURATION
  // WHO/BTS 2017 + ARDS Berlin definition
  // P/F ratio approximated from SpO₂ via Ellis equation
  // ══════════════════════════════════════════
  // Approximate PaO₂ from SpO₂ (Severinghaus equation simplified)
  const estimatedPaO2 = spo2 >= 96 ? 80 + (spo2 - 96) * 5
    : spo2 >= 90 ? 60 + (spo2 - 90) * 3.3
    : spo2 >= 80 ? 40 + (spo2 - 80) * 2
    : 30;

  if (spo2 < 80) {
    add("Life-Threatening Hypoxaemia", 98,
      "Respiratory", "Critical", "🚨", "#ff1744",
      `SpO₂ ${spo2}% — estimated PaO₂ ~${Math.round(estimatedPaO2)} mmHg. ` +
      `WHO: <80% = life-threatening. ARDS (Berlin 2012): P/F ≤100 = severe ARDS. ` +
      `High-flow O₂ → NIV → intubation. Prone positioning if P/F <150 on ventilator.`);
  } else if (spo2 < 85) {
    add("Severe Hypoxaemia", 96,
      "Respiratory", "Critical", "🚨", "#ff1744",
      `SpO₂ ${spo2}% — estimated PaO₂ ~${Math.round(estimatedPaO2)} mmHg. ` +
      `BTS: <85% requires immediate supplemental O₂ (15 L/min NRM). ` +
      `ABG urgently. Rule out PE (CTPA), severe pneumonia, or cardiogenic pulmonary oedema.`);
  } else if (spo2 < 90) {
    add("Hypoxaemia — Significant", 92,
      "Respiratory", "High", "💨", "#ff3b5c",
      `SpO₂ ${spo2}% — estimated PaO₂ ~${Math.round(estimatedPaO2)} mmHg. ` +
      `BTS 2017: <90% = significant hypoxaemia. Target SpO₂ 94–98% (88–92% if COPD). ` +
      `Chest X-ray + ABG + ECG. Titrated O₂ therapy. Exclude PE (PERC/Wells score).`);
  } else if (spo2 < 93) {
    add("Hypoxaemia — Moderate", 84,
      "Respiratory", "High", "💨", "#ff3b5c",
      `SpO₂ ${spo2}% — estimated PaO₂ ~${Math.round(estimatedPaO2)} mmHg. ` +
      `WHO mild hypoxaemia threshold. Supplemental O₂ to achieve SpO₂ ≥94%. ` +
      `Pulmonary function tests, sleep study (OSA), and full blood count (anaemia) warranted.`);
  } else if (spo2 <= 94) {
    add("Mild Hypoxia", 70,
      "Respiratory", "Moderate", "🌬️", "#ff9500",
      `SpO₂ ${spo2}%. At lower acceptable limit (93–94%). ` +
      `May indicate mild COPD, chronic anaemia, obesity hypoventilation, or early interstitial lung disease. ` +
      `Spirometry + DLCO + CBE + iron studies recommended.`);
  }

  // ══════════════════════════════════════════
  // MODULE 4 — TEMPERATURE
  // CDC / IDSA / WHO fever guidelines
  // Fever response: ~1 bpm HR rise per 0.18°F (Liebermeister's rule)
  // ══════════════════════════════════════════
  if (temp >= 106) {
    add("Hyperpyrexia — Neurological Emergency", 95,
      "Infectious", "Critical", "🚨", "#ff1744",
      `Temp ${temp.toFixed(1)}°F (${((temp - 32) * 5/9).toFixed(1)}°C). ` +
      `≥106°F = hyperpyrexia. CNS dysfunction imminent (seizures, delirium). ` +
      `Heat stroke, bacterial meningitis, encephalitis, or malignant hyperthermia. ` +
      `Active external cooling + IV fluids + LP if meningitis suspected.`);
  } else if (temp >= 104) {
    add("High Fever — Sepsis / CNS Infection Risk", 88,
      "Infectious", "High", "🔥", "#ff3b5c",
      `Temp ${temp.toFixed(1)}°F (${((temp - 32) * 5/9).toFixed(1)}°C). ` +
      `≥104°F (40°C): high fever. Sepsis-3 criteria apply if HR > 100. ` +
      `Blood cultures x2 before antibiotics. CBC, CRP, procalcitonin, blood glucose. ` +
      `qSOFA ≥2 = organ dysfunction risk — ICU consideration.`);
  } else if (temp >= 102.2) {
    add("Significant Fever — Likely Bacterial/Viral", 82,
      "Infectious", "Moderate", "🌡️", "#ff9500",
      `Temp ${temp.toFixed(1)}°F (${((temp - 32) * 5/9).toFixed(1)}°C). ` +
      `≥102.2°F (39°C): significant fever. Bacterial infection increasingly likely. ` +
      `Paracetamol 1g q4–6h + fluid rehydration. Blood cultures if persisting >24h.`);
  } else if (temp >= 100.4) {
    add("Fever — Likely Infection", 75,
      "Infectious", "Moderate", "🌡️", "#ff9500",
      `Temp ${temp.toFixed(1)}°F (${((temp - 32) * 5/9).toFixed(1)}°C). ` +
      `CDC/WHO: ≥100.4°F (38°C) = clinical fever. Viral aetiology most common. ` +
      `Antipyretics + hydration. Seek care if fever persists >72h or ≥103°F.`);
  } else if (temp >= 99.5) {
    add("Low-Grade Fever", 62,
      "Infectious", "Low", "🌡️", "#ffd60a",
      `Temp ${temp.toFixed(1)}°F. 99.5–100.3°F = low-grade fever. ` +
      `Often early viral infection, post-vaccination, or mild inflammatory response. ` +
      `Monitor q4h; antipyretics if symptomatic; escalate if rises above 100.4°F.`);
  } else if (temp < 95.0) {
    add("Hypothermia — Clinical Emergency", 92,
      "Thermoregulatory", "Critical", "❄️", "#ff1744",
      `Temp ${temp.toFixed(1)}°F (${((temp - 32) * 5/9).toFixed(1)}°C). ` +
      `WHO: <35°C (95°F) = hypothermia. Severe (<30°C): cardiac arrhythmias, coma. ` +
      `Passive external warming; warmed IV saline (42°C); continuous cardiac monitoring.`);
  } else if (temp < 96.8) {
    add("Mild Hypothermia", 72,
      "Thermoregulatory", "Moderate", "❄️", "#4facfe",
      `Temp ${temp.toFixed(1)}°F (${((temp - 32) * 5/9).toFixed(1)}°C). ` +
      `95–96.7°F: mild hypothermia. Exclude hypothyroidism (TSH), adrenal insufficiency, ` +
      `hypothalamic dysfunction. Passive rewarming; warm environment and fluids.`);
  }

  // ══════════════════════════════════════════
  // MODULE 5 — BMI
  // WHO 2000 adult classification
  // BMI adjusted for Asian populations where applicable
  // ══════════════════════════════════════════
  const isAsianBMIRisk = bmi >= 23 && bmi < 25; // WHO Asian overweight threshold

  if (bmi >= 45) {
    add("Super Obesity (Class III+)", 99,
      "Metabolic", "Critical", "⚖️", "#ff1744",
      `BMI ${bmi.toFixed(1)}. WHO Class III+ (super obese). ` +
      `Highest all-cause mortality risk. Bariatric surgery strongly indicated. ` +
      `Annual HbA1c, lipids, liver USS (NAFLD), sleep study (OSA), ECG.`);
  } else if (bmi >= 40) {
    add("Morbid Obesity (Class III)", 99,
      "Metabolic", "High", "⚖️", "#ff3b5c",
      `BMI ${bmi.toFixed(1)}. WHO Class III (morbid obesity). ` +
      `Bariatric surgery evaluation indicated if comorbidities present. ` +
      `GLP-1 agonists (semaglutide 2.4 mg weekly) reduce weight 15–17%. ` +
      `ASCVD risk multiplied; target LDL <70 mg/dL.`);
  } else if (bmi >= 35) {
    add("Obesity Class II", 99,
      "Metabolic", "High", "⚖️", "#ff3b5c",
      `BMI ${bmi.toFixed(1)}. WHO Class II obesity. ` +
      `Bariatric surgery eligible (BMI ≥35 + T2DM/HTN/OSA). ` +
      `Very low calorie diet (800 kcal/day) under supervision or GLP-1 agonist therapy.`);
  } else if (bmi >= 30) {
    add("Obesity Class I", 99,
      "Metabolic", "Moderate", "⚖️", "#ff9500",
      `BMI ${bmi.toFixed(1)}. WHO Class I obesity (30–34.9). ` +
      `500–750 kcal/day deficit targets 0.5–0.75 kg/week loss. ` +
      `Mediterranean or low-carbohydrate diet. 150–300 min/week moderate aerobic exercise. ` +
      `Pharmacotherapy (orlistat, semaglutide) if lifestyle fails after 6 months.`);
  } else if (bmi >= 25) {
    add("Overweight", 99,
      "Metabolic", "Low", "⚖️", "#ffd60a",
      `BMI ${bmi.toFixed(1)}. WHO overweight (25–29.9). ` +
      `5–10% weight reduction reduces HTN risk 20%, T2DM risk 58%. ` +
      `Reduce ultra-processed food; add 30 min daily brisk walking. Target BMI <25.`);
  } else if (bmi < 16) {
    add("Severe Malnutrition / Eating Disorder Risk", 90,
      "Metabolic", "Critical", "🥗", "#ff1744",
      `BMI ${bmi.toFixed(1)}. WHO severe underweight (<16). ` +
      `Anorexia nervosa, severe malabsorption, or cachexia (cancer/TB). ` +
      `Refeeding syndrome risk on nutritional rehab — electrolytes must be monitored. ` +
      `Multidisciplinary team: dietitian, psychiatrist, internist.`);
  } else if (bmi < 18.5) {
    add("Underweight / Malnutrition", 99,
      "Metabolic", "Moderate", "🥗", "#4facfe",
      `BMI ${bmi.toFixed(1)}. WHO underweight (<18.5). ` +
      `Investigate: malabsorption (celiac, IBD), hyperthyroidism, eating disorder, ` +
      `chronic illness (TB, HIV, malignancy). High-calorie nutrient-dense diet; ` +
      `nutritional supplements (Ensure/Fortisip). Ferritin, B12, folate levels.`);
  }

  // ══════════════════════════════════════════
  // MODULE 6 — COMBINED CLINICAL SYNDROMES
  // Evidence-based multi-vital pattern recognition
  // ══════════════════════════════════════════

  // ── 6A. SEPSIS — Sepsis-3 qSOFA score ──
  // qSOFA: RR>22 (proxy: HR>100), altered mentation (proxy: temp extreme), sBP<100
  const qsofaScore =
    (hr > 100 ? 1 : 0) +
    (temp >= 100.4 || temp < 96.8 ? 1 : 0) +
    (bpSys < 100 ? 1 : 0);
  const lactateProxy = (hr > 110 && bpSys < 100) ? 1 : 0; // crude proxy for shock

  if (qsofaScore >= 2 || lactateProxy) {
    const sepsisSeverity = (qsofaScore >= 3 || (lactateProxy && qsofaScore >= 2)) ? "Critical" : "High";
    const sepsisProb = qsofaScore >= 3 ? 87 : 72;
    add("Sepsis Risk (Sepsis-3 qSOFA)", sepsisProb,
      "Infectious", sepsisSeverity, "⚠️", sepsisSeverity === "Critical" ? "#ff1744" : "#ff3b5c",
      `qSOFA score ${qsofaScore}/3: ` +
      `HR ${hr} bpm (${hr > 100 ? "✓" : "✗"}), ` +
      `Temp ${temp.toFixed(1)}°F (${(temp >= 100.4 || temp < 96.8) ? "✓" : "✗"}), ` +
      `sBP ${bpSys} mmHg (${bpSys < 100 ? "✓" : "✗"}). ` +
      `Sepsis-3: SOFA score ≥2 = organ dysfunction. Hour-1 bundle: cultures → lactate → antibiotics → fluids.`);
  }

  // ── 6B. METABOLIC SYNDROME — IDF 2023 criteria ──
  // Central obesity (proxy: BMI) + 2 of: raised TG, low HDL, raised BP, raised FPG
  const metSynScore =
    (bmi >= 27.5 ? 1 : 0) +  // abdominal obesity proxy
    (bpSys >= 130 || bpDia >= 85 ? 1 : 0) +
    (bmi >= 30 ? 1 : 0) +     // TG elevation proxy
    (ageN >= 40 ? 1 : 0);     // age-related FPG elevation risk

  if (metSynScore >= 3 && bmi >= 27 && (bpSys >= 130 || bpDia >= 85)) {
    const msp = 60 + metSynScore * 5 + (ageN > 50 ? 8 : 0);
    add("Metabolic Syndrome", clamp(msp),
      "Metabolic", "High", "🔬", "#ff3b5c",
      `IDF 2023: BMI ${bmi.toFixed(1)} (abdominal obesity proxy) + BP ${bpSys}/${bpDia} ` +
      `+ age ${ageN} (FPG risk). ` +
      `Criterion score ${metSynScore}/4. Fasting lipids + glucose + waist circumference required. ` +
      `Mediterranean diet + statin if 10-yr CVD risk ≥7.5% (ACC/AHA ASCVD calculator).`);
  }

  // ── 6C. TYPE 2 DIABETES — ADA 2024 risk score ──
  // Risk: age ≥35 + BMI ≥25 + HTN + family history proxy (BMI/BP combination)
  if (bmi >= 25 && (bpSys >= 130 || bpDia >= 80) && ageN >= 35) {
    const adaScore =
      (ageN >= 65 ? 4 : ageN >= 55 ? 3 : ageN >= 45 ? 2 : 1) +
      (bmi >= 35 ? 4 : bmi >= 30 ? 3 : bmi >= 27 ? 2 : 1) +
      (bpSys >= 140 ? 2 : bpSys >= 130 ? 1 : 0);
    const diabProb = clamp(42 + adaScore * 4.5);
    add("Type 2 Diabetes Risk", diabProb,
      "Metabolic", diabProb >= 70 ? "High" : "Moderate", "💉", "#ff9500",
      `ADA 2024 risk factors: BMI ${bmi.toFixed(1)} ≥25, BP ${bpSys}/${bpDia} ≥130/80, age ${ageN} ≥35. ` +
      `ADA score ${adaScore}. Fasting glucose ≥126 mg/dL = T2DM; 100–125 = prediabetes (HbA1c 5.7–6.4%). ` +
      `Lifestyle intervention reduces T2DM risk by 58%. Metformin if prediabetes + BMI ≥35.`);
  }

  // ── 6D. CORONARY ARTERY DISEASE — Framingham + ACC/AHA ASCVD ──
  // 10-year ASCVD risk approximated from available vitals
  if (ageN >= 40 && (bpSys >= 130 || bmi >= 27)) {
    const baseASCVD = isMale ? 6 : 4; // baseline population 10-yr ASCVD %
    const ageAdj   = ageN >= 70 ? 24 : ageN >= 60 ? 16 : ageN >= 50 ? 9 : 4;
    const bpAdj    = bpSys >= 160 ? 10 : bpSys >= 140 ? 7 : bpSys >= 130 ? 4 : 0;
    const bmiAdj   = bmi >= 35 ? 6  : bmi >= 30 ? 4  : bmi >= 27 ? 2  : 0;
    const genderAdj= isMale ? 6 : 0;
    const ascvdEst = clamp(baseASCVD + ageAdj + bpAdj + bmiAdj + genderAdj, 5, 90);
    const cardSev  = ascvdEst >= 70 ? "High" : ascvdEst >= 45 ? "High" : "Moderate";
    add("Coronary Artery Disease Risk", ascvdEst,
      "Cardiovascular", cardSev, "🫀", cardSev === "High" ? "#ff3b5c" : "#ff9500",
      `Framingham-informed ASCVD estimate ${ascvdEst}%: age ${ageN}, sBP ${bpSys}, BMI ${bmi.toFixed(1)}, ` +
      `sex ${isMale ? "M" : "F"}. ` +
      `ACC/AHA: statin therapy if ≥7.5% 10-yr risk. Target LDL <70 mg/dL if high-risk. ` +
      `Coronary calcium score (CAC) useful in intermediate-risk patients (7.5–20%).`);
  }

  // ── 6E. HEART FAILURE PATTERN ──
  // Suggestive: tachycardia + low BP + low SpO₂ (without fever)
  if (hr > 95 && bpSys < 110 && spo2 < 95 && temp < 100.4 && ageN >= 45) {
    add("Heart Failure Pattern", clamp(55 + (110 - bpSys) / 2 + (95 - spo2) * 2),
      "Cardiovascular", "High", "💙", "#4facfe",
      `Triad: tachycardia (HR ${hr}), low BP (${bpSys}/${bpDia}), hypoxia (SpO₂ ${spo2}%) without fever. ` +
      `Suggestive of reduced cardiac output — HFrEF or acute decompensated HF. ` +
      `Echo (EF), BNP/NT-proBNP, CXR for pulmonary oedema. Furosemide if fluid overload confirmed.`);
  }

  // ── 6F. ANAEMIA PATTERN ──
  // WHO anaemia proxy: tachycardia + low SpO₂ + low BMI
  if (hr > 88 && spo2 < 97 && bmi < 23 && temp < 100.4) {
    const anaemiaProb = clamp(50 + (97 - spo2) * 5 + (88 - Math.min(88, hr)) * 0 + (23 - bmi) * 3);
    const anaemiaType = (bpSys < 100 || bmi < 19) ? "Iron-Deficiency Anemia" : "Anemia (Possible Non-Iron)";
    add(anaemiaType, anaemiaProb,
      "Hematological", anaemiaProb >= 72 ? "Moderate" : "Low", "🩸", "#e040fb",
      `WHO anaemia proxy: HR ${hr} bpm (compensatory tachycardia) + SpO₂ ${spo2}% + BMI ${bmi.toFixed(1)}. ` +
      `CBC (Hb <12 g/dL women / <13 g/dL men = anaemia). ` +
      `Ferritin <30 ng/mL confirms IDA. MCV <80 fL = microcytic (iron/thalassaemia). ` +
      `B12/folate if macrocytic (MCV >100 fL).`);
  }

  // ── 6G. THYROID DYSFUNCTION ──
  // Hypothyroidism (Billewicz scale proxy): bradycardia + low temp + high BMI
  const billewiczHypo =
    (hr < 62 ? 2 : hr < 70 ? 1 : 0) +
    (temp < 97.6 ? 2 : temp < 98.2 ? 1 : 0) +
    (bmi > 28 ? 2 : bmi > 25 ? 1 : 0) +
    (ageN > 45 ? 1 : 0);

  if (billewiczHypo >= 4) {
    add("Hypothyroidism Risk", clamp(45 + billewiczHypo * 7),
      "Endocrine", "Moderate", "🦋", "#00c6fb",
      `Billewicz-informed score ${billewiczHypo}: bradycardia (${hr} bpm), ` +
      `low temp (${temp.toFixed(1)}°F), elevated BMI (${bmi.toFixed(1)}). ` +
      `TSH >4.5 mIU/L = overt hypothyroidism; 2.5–4.5 = subclinical. ` +
      `Levothyroxine 1.6 mcg/kg/day; recheck TSH in 6–8 weeks.`);
  }

  // Hyperthyroidism: tachycardia + high temp + low BMI
  const thyroHyperScore =
    (hr > 95 ? 2 : hr > 88 ? 1 : 0) +
    (temp >= 99.5 ? 2 : temp >= 99.0 ? 1 : 0) +
    (bmi < 22 ? 2 : bmi < 24 ? 1 : 0);

  if (thyroHyperScore >= 4 && hr > 90) {
    add("Hyperthyroidism Risk", clamp(40 + thyroHyperScore * 8),
      "Endocrine", "Moderate", "⚡", "#ffd60a",
      `Clinical triad: tachycardia (${hr} bpm), ` +
      `elevated temp (${temp.toFixed(1)}°F), low BMI (${bmi.toFixed(1)}). ` +
      `TSH <0.4 mIU/L + free T4/T3 elevation = hyperthyroidism (Graves', toxic adenoma). ` +
      `Methimazole (preferred) + propranolol for symptomatic relief.`);
  }

  // ── 6H. OBSTRUCTIVE SLEEP APNOEA — STOP-BANG simplified ──
  const stopBang =
    (bmi >= 35 ? 2 : bmi >= 30 ? 1 : 0) +
    (ageN >= 50 ? 1 : 0) +
    (isMale ? 1 : 0) +
    (spo2 <= 94 ? 2 : spo2 <= 96 ? 1 : 0) +
    (bpSys >= 140 ? 1 : 0);  // HTN is independent OSA risk factor

  if (stopBang >= 3 && bmi >= 28) {
    add("Obstructive Sleep Apnoea Risk", clamp(38 + stopBang * 9),
      "Sleep", "Moderate", "😴", "#a78bfa",
      `STOP-BANG estimate score ${stopBang}: BMI ${bmi.toFixed(1)} ≥28, ` +
      `${ageN >= 50 ? `age ${ageN}` : ""} ${isMale ? "(male)" : ""}${spo2 <= 96 ? `, SpO₂ ${spo2}%` : ""}. ` +
      `Score ≥3 = high risk. Polysomnography (PSG) gold standard. ` +
      `CPAP first-line for AHI ≥15/h; mandibular device for mild–moderate OSA.`);
  }

  // ── 6I. PULMONARY HYPERTENSION pattern ──
  if (spo2 < 95 && hr > 90 && bpSys < 115 && !(temp >= 100.4) && ageN >= 35) {
    add("Pulmonary Hypertension Risk", clamp(45 + (95 - spo2) * 4 + (115 - bpSys) / 3),
      "Respiratory", "High", "🫁", "#e040fb",
      `Pattern: SpO₂ ${spo2}% + HR ${hr} bpm + low systolic BP ${bpSys} mmHg (no fever). ` +
      `Right heart strain triad. Echo: TR velocity >2.8 m/s (RVSP >36 mmHg) suggests PH. ` +
      `ESC 2022: right heart catheterisation is diagnostic gold standard. 6MWT + NT-proBNP.`);
  }

  // ── 6J. DEHYDRATION / HYPOVOLAEMIA ──
  if (hr > 95 && bpSys < 105 && temp >= 100.4) {
    add("Dehydration / Febrile Hypovolaemia", clamp(55 + hr - 95 + (105 - bpSys) / 2),
      "Fluid", "Moderate", "💧", "#4facfe",
      `Febrile tachycardia (HR ${hr}) + low BP (${bpSys}/${bpDia}) = likely dehydration. ` +
      `Insensible losses: ~200 mL/day per 1°F fever above 98.6°F. ` +
      `Oral rehydration (ORS 500 mL/h) or IV crystalloid 500 mL bolus if unable to drink. ` +
      `Monitor urine output >0.5 mL/kg/h.`);
  }

  // ── 6K. AUTONOMIC DYSREGULATION (POTS / Long COVID) ──
  if (hr > 100 && bpSys < 105 && spo2 < 96 && temp < 99.5) {
    add("Autonomic Dysregulation (POTS Risk)", clamp(48 + (105 - bpSys) + (hr - 100) / 2),
      "Neurological", "Moderate", "🧠", "#a78bfa",
      `POTS pattern: HR ${hr} bpm (compensatory), low BP ${bpSys}/${bpDia}, SpO₂ ${spo2}% (non-febrile). ` +
      `Postural tachycardia syndrome: HR increase ≥30 bpm on standing. ` +
      `Common in Long COVID, EDS, small-fibre neuropathy. ` +
      `Tilt-table test; increased salt/fluid; compression garments; ivabradine or fludrocortisone.`);
  }

  // ── 6L. CARDIOVASCULAR STRESS SYNDROME ──
  if (bpSys >= 135 && hr > 88 && hr < 140 && !(bpSys >= 180) && !(temp >= 100.4)) {
    add("Cardiovascular Stress Syndrome", clamp(45 + (bpSys - 135) / 3 + (hr - 88) / 4),
      "Cardiovascular", "Moderate", "❤️‍🔥", "#ff6b35",
      `BP ${bpSys}/${bpDia} + HR ${hr} bpm (no fever): sympathetic overdrive pattern. ` +
      `Anxiety/panic, caffeine excess, stimulants, or Takotsubo cardiomyopathy. ` +
      `12-lead ECG (QTc, ST changes), troponin if chest pain, thyroid function.`);
  }

  // ── 6M. ELDERLY HIGH-RISK CARDIOVASCULAR ──
  if (ageN >= 70 && (bpSys >= 130 || bpSys < 100) && (hr > 90 || hr < 55) && bmi >= 27) {
    add("High Cardiovascular Risk (Elderly)", clamp(60 + (ageN - 70) * 2),
      "Cardiovascular", "High", "👴", "#ff3b5c",
      `Age ${ageN} + BP ${bpSys}/${bpDia} + HR ${hr} + BMI ${bmi.toFixed(1)}. ` +
      `ESC 2023: patients ≥70 with ≥2 major risk factors = very high CV risk. ` +
      `Annual ECG, echo, fasting lipids. Polypharmacy review for drug interactions. ` +
      `Fall risk assessment (antihypertensives may worsen orthostatic hypotension in elderly).`);
  }

  // ── Deduplication + sort by severity then probability ──
  const seen = new Set();
  const sevOrder = { Critical: 0, High: 1, Moderate: 2, Low: 3 };
  return predictions
    .filter(p => { if (seen.has(p.condition)) return false; seen.add(p.condition); return true; })
    .sort((a, b) => {
      if (sevOrder[a.severity] !== sevOrder[b.severity])
        return sevOrder[a.severity] - sevOrder[b.severity];
      return b.probability - a.probability;
    })
    .slice(0, 14);
}


// ─────────────────────────────────────────────
// STYLE CONSTANTS
// ─────────────────────────────────────────────
const RISK_COLORS = { High: "#ff3b5c", Moderate: "#ff9500", Low: "#34c759", Minimal: "#30d5c8", Critical: "#ff1744" };
const RISK_BG = { High: "rgba(255,59,92,0.12)", Moderate: "rgba(255,149,0,0.12)", Low: "rgba(52,199,89,0.12)", Minimal: "rgba(48,213,200,0.12)", Critical: "rgba(255,23,68,0.15)" };
const SEV_COLOR = { Critical: "#ff1744", High: "#ff3b5c", Moderate: "#ff9500", Low: "#ffd60a" };
const SEV_BG = { Critical: "rgba(255,23,68,0.12)", High: "rgba(255,59,92,0.1)", Moderate: "rgba(255,149,0,0.1)", Low: "rgba(255,214,10,0.1)" };
const SYS_COLOR = { Cardiovascular: "#ff3b5c", Respiratory: "#4facfe", Metabolic: "#ff9500", Infectious: "#ff6b35", Hematological: "#e040fb", Endocrine: "#00c6fb", Neurological: "#a78bfa", Sleep: "#64b5f6", Thermoregulatory: "#4fc3f7" };

// ─────────────────────────────────────────────
// VOICE
// ─────────────────────────────────────────────
function speakText(text, lang = "en", onEnd) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.rate = 0.92; utt.pitch = 1; utt.volume = 1;
  const langMap = { en: "en-US", hi: "hi-IN", ta: "ta-IN", es: "es-ES", fr: "fr-FR", ar: "ar-SA", zh: "zh-CN", pt: "pt-BR", de: "de-DE", ru: "ru-RU" };
  utt.lang = langMap[lang] || "en-US";
  const voices = window.speechSynthesis.getVoices();
  const pref = voices.find(v => v.lang.startsWith(utt.lang.split("-")[0])) || voices.find(v => v.lang.startsWith("en")) || voices[0];
  if (pref) utt.voice = pref;
  if (onEnd) utt.onend = onEnd;
  window.speechSynthesis.speak(utt);
}

// ─────────────────────────────────────────────
// SHARED UI COMPONENTS
// ─────────────────────────────────────────────
function GlowCard({ children, style }) {
  return <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: 16, padding: 24, backdropFilter: "blur(20px)", boxShadow: "0 4px 32px rgba(0,0,0,0.25)", ...style }}>{children}</div>;
}
function RiskBadge({ level, score }) {
  return <span style={{ background: RISK_BG[level] || RISK_BG.Low, color: RISK_COLORS[level] || RISK_COLORS.Low, border: `1px solid ${(RISK_COLORS[level] || RISK_COLORS.Low)}44`, borderRadius: 20, padding: "4px 14px", fontSize: 13, fontWeight: 700 }}>{level}{score !== undefined ? ` (${score}%)` : ""}</span>;
}
function CircularProgress({ score, size = 120, strokeWidth = 10 }) {
  const r = (size - strokeWidth) / 2, circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const color = score >= 70 ? RISK_COLORS.High : score >= 45 ? RISK_COLORS.Moderate : RISK_COLORS.Low;
  return (
    <svg width={size} height={size}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={strokeWidth} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={strokeWidth} strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round" style={{ transform:"rotate(-90deg)", transformOrigin:"50% 50%", transition:"stroke-dashoffset 1s ease" }} />
      <text x="50%" y="50%" textAnchor="middle" dy=".35em" fill={color} fontSize={size*0.22} fontWeight="700">{score}%</text>
    </svg>
  );
}
function Pill({ label, color = "#6e8eff", bg = "rgba(110,142,255,0.12)" }) {
  return <span style={{ background: bg, color, borderRadius: 20, padding: "3px 12px", fontSize: 12, fontWeight: 600, marginRight: 6, marginBottom: 4, display: "inline-block", border: `1px solid ${color}33` }}>{label}</span>;
}

// ─────────────────────────────────────────────
// LANGUAGE SELECTOR (floating widget)
// ─────────────────────────────────────────────
function LanguageSelector({ lang, setLang }) {
  const [open, setOpen] = useState(false);
  const t = T[lang];
  return (
    <div style={{ position: "relative" }}>
      <button onClick={() => setOpen(!open)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 12px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.06)", color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.15s" }}>
        <span style={{ fontSize: 16 }}>{LANGUAGES[lang].flag}</span>
        <span style={{ display: lang === "ar" ? "none" : "inline" }}>{LANGUAGES[lang].name}</span>
        <span style={{ fontSize: 10, opacity: 0.6 }}>▼</span>
      </button>
      {open && (
        <div style={{ position: "absolute", top: 44, right: 0, width: 200, background: "#0d1528", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, boxShadow: "0 8px 32px rgba(0,0,0,0.5)", zIndex: 500, overflow: "hidden" }}>
          <div style={{ padding: "10px 14px", borderBottom: "1px solid rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.45)", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5 }}>{t.selectLanguage}</div>
          {Object.entries(LANGUAGES).map(([code, info]) => (
            <button key={code} onClick={() => { setLang(code); setOpen(false); }} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", border: "none", background: lang === code ? "rgba(79,172,254,0.1)" : "transparent", color: lang === code ? "#4facfe" : "rgba(255,255,255,0.65)", fontSize: 14, cursor: "pointer", textAlign: "left", transition: "background 0.15s" }}>
              <span style={{ fontSize: 18 }}>{info.flag}</span>
              <span style={{ fontWeight: lang === code ? 700 : 400 }}>{info.name}</span>
              {lang === code && <span style={{ marginLeft: "auto", fontSize: 12 }}>✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// LOGIN PAGE
// ─────────────────────────────────────────────
function LoginPage({ onLogin, lang, setLang }) {
  const t = T[lang];
  const isRTL = LANGUAGES[lang].dir === "rtl";
  const [tab, setTab] = useState("patient");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const handleLogin = async () => {
    if (!email || !password) { setError("Please enter email and password."); return; }
    setLoading(true); setError("");
    try {
      const data = await api.login(email, password);
      onLogin(data.user);
    } catch (err) {
      const msg = err.code === "auth/invalid-credential" || err.code === "auth/wrong-password" || err.code === "auth/user-not-found"
        ? t.invalidCredentials
        : err.message?.includes("not found") ? t.invalidCredentials
        : `⚠️ Firebase not configured yet. Add your config to FIREBASE_CONFIG. (${err.message})`;
      setError(msg);
    } finally { setLoading(false); }
  };
  const demoFill = (type) => {
    if (type === "patient") { setEmail("patient@demo.com"); setPassword("demo123"); setTab("patient"); }
    else { setEmail("doctor@demo.com"); setPassword("doctor123"); setTab("doctor"); }
    setError("");
  };
  return (
    <div dir={isRTL ? "rtl" : "ltr"} style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0a0e1a 0%, #0d1528 50%, #0a1020 100%)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "10%", left: "5%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(100,180,255,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "15%", right: "8%", width: 350, height: 350, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,80,120,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />
      {/* Lang selector top right */}
      <div style={{ position: "absolute", top: 20, right: 20, zIndex: 10 }}>
        <LanguageSelector lang={lang} setLang={setLang} />
      </div>
      <div style={{ width: "100%", maxWidth: 440, padding: "0 20px" }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: "linear-gradient(135deg, #4facfe, #00f2fe)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, boxShadow: "0 0 24px rgba(79,172,254,0.4)" }}>⚕️</div>
            <span style={{ fontSize: 28, fontWeight: 800, color: "#fff" }}>Med<span style={{ color: "#4facfe" }}>AI</span></span>
          </div>
          <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, margin: 0 }}>{t.appTagline}</p>
        </div>
        <GlowCard>
          <div style={{ display: "flex", background: "rgba(255,255,255,0.05)", borderRadius: 10, padding: 4, marginBottom: 24 }}>
            {["patient","doctor"].map(tp => (
              <button key={tp} onClick={() => { setTab(tp); setError(""); }} style={{ flex: 1, padding: "8px 0", borderRadius: 8, border: "none", cursor: "pointer", fontWeight: 600, fontSize: 14, background: tab === tp ? "rgba(79,172,254,0.2)" : "transparent", color: tab === tp ? "#4facfe" : "rgba(255,255,255,0.4)" }}>
                {tp === "patient" ? `👤 ${t.patient}` : `🩺 ${t.doctor}`}
              </button>
            ))}
          </div>
          {[["email","Email","email"],["password","Password","password"]].map(([key,label,type]) => (
            <div key={key} style={{ marginBottom: 16 }}>
              <label style={{ display: "block", color: "rgba(255,255,255,0.5)", fontSize: 12, fontWeight: 600, marginBottom: 6, textTransform: "uppercase" }}>{t[key]}</label>
              <input type={type} value={key==="email"?email:password} onChange={e => key==="email"?setEmail(e.target.value):setPassword(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()} style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.05)", color: "#fff", fontSize: 14, boxSizing: "border-box", outline: "none" }} />
            </div>
          ))}
          {error && <div style={{ background: "rgba(255,59,92,0.1)", border: "1px solid rgba(255,59,92,0.3)", borderRadius: 8, padding: "10px 14px", color: "#ff3b5c", fontSize: 13, marginBottom: 16 }}>{error}</div>}
          <button onClick={handleLogin} disabled={loading} style={{ width: "100%", padding: "13px", borderRadius: 10, border: "none", background: loading ? "rgba(79,172,254,0.3)" : "linear-gradient(135deg, #4facfe, #00c6fb)", color: "#fff", fontWeight: 700, fontSize: 15, cursor: loading ? "not-allowed" : "pointer", boxShadow: loading ? "none" : "0 4px 20px rgba(79,172,254,0.3)" }}>
            {loading ? t.authenticating : `${t.signInAs} ${tab === "doctor" ? t.doctor : t.patient}`}
          </button>
          <div style={{ marginTop: 20, padding: 14, background: "rgba(255,255,255,0.03)", borderRadius: 10, border: "1px solid rgba(255,255,255,0.06)" }}>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, fontWeight: 600, textTransform: "uppercase", margin: "0 0 10px" }}>{t.quickDemo}</p>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => demoFill("patient")} style={{ flex: 1, padding: "8px", borderRadius: 8, border: "1px solid rgba(79,172,254,0.3)", background: "rgba(79,172,254,0.08)", color: "#4facfe", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>👤 {t.patientDemo}</button>
              <button onClick={() => demoFill("doctor")} style={{ flex: 1, padding: "8px", borderRadius: 8, border: "1px solid rgba(52,199,89,0.3)", background: "rgba(52,199,89,0.08)", color: "#34c759", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>🩺 {t.doctorDemo}</button>
            </div>
          </div>
        </GlowCard>
        <p style={{ textAlign: "center", color: "rgba(255,255,255,0.2)", fontSize: 11, marginTop: 20 }}>MedAI v3.0 · {Object.keys(LANGUAGES).length} Languages · WHO/AHA Clinical Guidelines</p>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// SIDEBAR
// ─────────────────────────────────────────────
function Sidebar({ user, activeTab, setActiveTab, onLogout, lang, setLang }) {
  const t = T[lang];
  const isDoctor = user.role === "doctor";
  const patientNav = [
    { id: "dashboard", icon: "📊", label: t.dashboard },
    { id: "predict", icon: "🧬", label: t.diseasePrediction, badge: t.NEW },
    { id: "history", icon: "📋", label: t.healthHistory },
    { id: "appointments", icon: "📅", label: t.appointments },
    { id: "insights", icon: "💡", label: t.aiInsights },
    { id: "vitals", icon: "❤️", label: t.vitalsTracker },
    { id: "medications", icon: "💊", label: t.medications },
    { id: "profile", icon: "⚙️", label: t.profile },
  ];
  const doctorNav = [{ id: "appointments", icon: "📅", label: t.mySchedule }];
  const nav = isDoctor ? doctorNav : patientNav;
  const isRTL = LANGUAGES[lang].dir === "rtl";
  return (
    <div dir={isRTL ? "rtl" : "ltr"} style={{ width: 232, background: "rgba(8,12,24,0.97)", borderRight: isRTL ? "none" : "1px solid rgba(255,255,255,0.07)", borderLeft: isRTL ? "1px solid rgba(255,255,255,0.07)" : "none", height: "100vh", display: "flex", flexDirection: "column", padding: "20px 0", position: "fixed", top: 0, left: isRTL ? "unset" : 0, right: isRTL ? 0 : "unset", zIndex: 100 }}>
      <div style={{ padding: "0 20px 20px", borderBottom: "1px solid rgba(255,255,255,0.07)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, #4facfe, #00f2fe)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>⚕️</div>
          <span style={{ fontSize: 18, fontWeight: 800, color: "#fff" }}>Med<span style={{ color: "#4facfe" }}>AI</span></span>
        </div>
      </div>
      {/* Language selector in sidebar */}
      <div style={{ padding: "12px 16px", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>🌐 {t.language}</div>
        <LanguageSelector lang={lang} setLang={setLang} />
      </div>
      <div style={{ padding: "14px 20px", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg, ${isDoctor?"#34c759":"#4facfe"}, ${isDoctor?"#00b341":"#00c6fb"})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, marginBottom: 6 }}>{isDoctor?"🩺":"👤"}</div>
        <div style={{ color: "#fff", fontWeight: 700, fontSize: 13 }}>{user.name}</div>
        <div style={{ color: isDoctor?"#34c759":"#4facfe", fontSize: 11, fontWeight: 600, textTransform: "uppercase" }}>{isDoctor ? user.specialty : t.patient}</div>
      </div>
      <nav style={{ flex: 1, padding: "10px 10px", overflowY: "auto" }}>
        {nav.map(item => (
          <button key={item.id} onClick={() => setActiveTab(item.id)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 10, border: "none", cursor: "pointer", marginBottom: 2, background: activeTab===item.id ? "rgba(79,172,254,0.15)" : "transparent", color: activeTab===item.id ? "#4facfe" : "rgba(255,255,255,0.5)", fontWeight: activeTab===item.id ? 700 : 500, fontSize: 13, textAlign: isRTL ? "right" : "left", position: "relative" }}>
            <span style={{ fontSize: 16, flexShrink: 0 }}>{item.icon}</span>
            <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.label}</span>
            {item.badge && <span style={{ fontSize: 9, fontWeight: 800, background: "linear-gradient(135deg,#ff416c,#ff9500)", color: "#fff", borderRadius: 20, padding: "2px 5px", flexShrink: 0 }}>{item.badge}</span>}
          </button>
        ))}
      </nav>
      <div style={{ padding: "12px 10px", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
        <button onClick={onLogout} style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: "1px solid rgba(255,59,92,0.2)", background: "rgba(255,59,92,0.06)", color: "#ff3b5c", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
          <span>🚪</span>{t.signOut}
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// ★★★ DISEASE PREDICTION PANEL ★★★
// ─────────────────────────────────────────────
function DiseasePredictionPanel({ user, lang, diagnoses = [], onSaveDiagnosis }) {
  const t = T[lang];
  const [vitals, setVitals] = useState({ bp: "120/80", hr: 72, temp: 98.6, spo2: 98, bmi: 22.5 });
  const [bpSys, setBpSys] = useState(120);
  const [bpDia, setBpDia] = useState(80);
  const [predictions, setPredictions] = useState(null);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [filterSystem, setFilterSystem] = useState("All");
  const [expanded, setExpanded] = useState(null);
  const [speaking, setSpeaking] = useState(false);
  const myDiags = diagnoses;
  const latestDiag = myDiags[0];

  useEffect(() => {
    if (latestDiag?.vitals) {
      const v = latestDiag.vitals;
      const [s, d] = (v.bp || "120/80").split("/").map(Number);
      setBpSys(s || 120); setBpDia(d || 80);
      setVitals({ bp: v.bp || "120/80", hr: v.hr || 72, temp: v.temp || 98.6, spo2: v.spo2 || 98, bmi: v.bmi || 22.5 });
    }
  }, [user.id]);

  const run = async () => {
    const preds = predictFromVitals(vitals, user.age || 35, user.gender || "Unknown");
    setPredictions(preds);
    setAnalyzed(true);
    setFilterSystem("All");
    setExpanded(null);
    setAiAnalysis(null);
    if (preds.length > 0) fetchAI(preds);
    // Save to MongoDB
    if (onSaveDiagnosis && preds.length > 0) {
      const topLevel = preds[0]?.severity === "Critical" ? "Critical" : preds[0]?.severity === "High" ? "High" : preds[0]?.severity === "Moderate" ? "Moderate" : "Low";
      const topScore = preds[0]?.probability || 0;
      onSaveDiagnosis({
        riskLevel: topLevel,
        riskScore: topScore,
        vitals: { ...vitals, systolic: bpSys, diastolic: bpDia },
        conditions: preds.map(p => p.condition),
        predictions: preds,
      }).catch(console.error);
    }
  };

  const fetchAI = async (preds) => {
    setLoadingAI(true);
    try {
      const langName = LANGUAGES[lang].name;
      const prompt = `You are a clinical AI assistant. Analyze patient vitals and provide a medical summary.

Patient: Age ${user.age || "unknown"}, Gender: ${user.gender || "unknown"}
Vitals: BP ${vitals.bp} mmHg, Heart Rate ${vitals.hr} bpm, SpO₂ ${vitals.spo2}%, Temperature ${vitals.temp}°F, BMI ${vitals.bmi}

Top Predicted Conditions (based on AHA/WHO clinical thresholds):
${preds.slice(0, 5).map((p, i) => `${i+1}. ${p.condition} (${p.probability}% — ${p.severity}) — ${p.reasoning}`).join("\n")}

CRITICAL: Respond ENTIRELY in ${langName} language. Do not use any other language.

Provide a 4-sentence clinical narrative:
1. Overall vital sign pattern assessment
2. Most clinically significant finding and its implication
3. Recommended immediate action for the patient
4. Reassurance note with disclaimer that this is AI screening only

Keep tone clear, clinical yet accessible. Write naturally without headers or bullet points.`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, messages: [{ role: "user", content: prompt }] })
      });
      const data = await response.json();
      setAiAnalysis(data.content?.map(i => i.text || "").join("") || "");
    } catch { setAiAnalysis(""); }
    setLoadingAI(false);
  };

  const updateBP = (sys, dia) => { setBpSys(sys); setBpDia(dia); setVitals(v => ({ ...v, bp: `${sys}/${dia}` })); };
  const systems = predictions ? ["All", ...new Set(predictions.map(p => p.system))] : ["All"];
  const filtered = predictions ? (filterSystem === "All" ? predictions : predictions.filter(p => p.system === filterSystem)) : [];
  const criticalCount = predictions?.filter(p => p.severity === "Critical").length || 0;
  const highCount = predictions?.filter(p => p.severity === "High").length || 0;
  const isRTL = LANGUAGES[lang].dir === "rtl";

  const VitalCard = ({ icon, label, value, unit, statusLabel, color, min, max, step = 1, valForSlider, onChange }) => {
    const pct = ((valForSlider - min) / (max - min)) * 100;
    return (
      <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 12, padding: "14px 16px", border: `1px solid ${color}22` }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
          <div><div style={{ fontSize: 20 }}>{icon}</div><div style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, marginTop: 2 }}>{label}</div></div>
          <div style={{ textAlign: "right" }}>
            <div style={{ color, fontSize: 22, fontWeight: 900, lineHeight: 1 }}>{value}</div>
            <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 10 }}>{unit}</div>
            <div style={{ color, fontSize: 10, fontWeight: 700 }}>{statusLabel}</div>
          </div>
        </div>
        <input type="range" min={min} max={max} step={step} value={valForSlider} className="vs2"
          style={{ width: "100%", height: "5px", borderRadius: "99px", outline: "none", cursor: "pointer", WebkitAppearance: "none", appearance: "none", background: `linear-gradient(to right, ${color} ${pct}%, rgba(255,255,255,0.1) ${pct}%)` }}
          onChange={e => onChange(step < 1 ? parseFloat(e.target.value) : Number(e.target.value))} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 3 }}>
          <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 9 }}>{min}</span>
          <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 9 }}>{max} {unit}</span>
        </div>
      </div>
    );
  };

  const hrColor = vitals.hr > 100 ? (vitals.hr >= 150 ? "#ff1744" : "#ff3b5c") : vitals.hr < 50 ? "#ff1744" : vitals.hr < 60 ? "#4facfe" : "#34c759";
  const hrLabel = vitals.hr >= 150 ? "Severe Tachy" : vitals.hr > 100 ? t.tachycardia : vitals.hr < 50 ? "Severe Brady" : vitals.hr < 60 ? t.bradycardia : t.normal;
  const spo2Color = vitals.spo2 < 85 ? "#ff1744" : vitals.spo2 < 93 ? "#ff3b5c" : vitals.spo2 < 95 ? "#ff9500" : vitals.spo2 < 97 ? "#ffd60a" : "#00c6fb";
  const spo2Label = vitals.spo2 < 85 ? "Critical" : vitals.spo2 < 93 ? "Hypoxemia" : vitals.spo2 < 95 ? t.low : vitals.spo2 < 97 ? t.borderline : t.normal;
  const tempColor = vitals.temp >= 105 ? "#ff1744" : vitals.temp >= 103 ? "#ff3b5c" : vitals.temp >= 100.4 ? "#ff9500" : vitals.temp >= 99.5 ? "#ffd60a" : vitals.temp < 95 ? "#ff1744" : vitals.temp < 96.8 ? "#4facfe" : "#34c759";
  const tempLabel = vitals.temp >= 105 ? "Hyperpyrexia" : vitals.temp >= 103 ? t.highFever : vitals.temp >= 100.4 ? t.fever : vitals.temp >= 99.5 ? t.lowGrade : vitals.temp < 95 ? "Severe Hypo" : vitals.temp < 96.8 ? t.hypothermia : t.normal;
  const bmiColor = vitals.bmi < 18.5 ? "#4facfe" : vitals.bmi < 25 ? "#34c759" : vitals.bmi < 30 ? "#ffd60a" : vitals.bmi < 35 ? "#ff9500" : "#ff3b5c";
  const bmiLabel = vitals.bmi < 18.5 ? t.underweight : vitals.bmi < 25 ? t.healthy : vitals.bmi < 30 ? t.overweight : vitals.bmi < 35 ? "Obese I" : "Obese II+";
  const bpSysColor = bpSys >= 180 ? "#ff1744" : bpSys >= 140 ? "#ff3b5c" : bpSys >= 130 ? "#ff9500" : bpSys >= 120 ? "#ffd60a" : bpSys < 90 ? "#4facfe" : "#34c759";
  const bpSysLabel = bpSys >= 180 ? t.crisis : bpSys >= 140 ? "Stage 2 HTN" : bpSys >= 130 ? "Stage 1 HTN" : bpSys >= 120 ? t.elevated : bpSys < 90 ? t.hypotension : t.normal;
  const bpDiaColor = bpDia >= 120 ? "#ff1744" : bpDia >= 90 ? "#ff3b5c" : bpDia >= 80 ? "#ff9500" : bpDia < 60 ? "#4facfe" : "#34c759";
  const bpDiaLabel = bpDia >= 120 ? t.crisis : bpDia >= 90 ? "Stage 2 HTN" : bpDia >= 80 ? t.elevated : bpDia < 60 ? t.hypotension : t.normal;

  return (
    <div dir={isRTL ? "rtl" : "ltr"} style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`.vs2{-webkit-appearance:none;appearance:none;}.vs2::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;border-radius:50%;cursor:pointer;box-shadow:0 0 0 3px rgba(255,255,255,0.06),0 2px 6px rgba(0,0,0,0.4);transition:transform 0.15s;background:white;}.vs2::-webkit-slider-thumb:hover{transform:scale(1.3);}@keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}.shimmer{background:linear-gradient(90deg,rgba(255,255,255,0.04) 25%,rgba(255,255,255,0.09) 50%,rgba(255,255,255,0.04) 75%);background-size:200% 100%;animation:shimmer 1.5s infinite;}.pred-card:hover{transform:translateY(-2px);transition:transform 0.2s;}`}</style>

      {/* Header */}
      <div style={{ marginBottom: 22 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 4 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: "linear-gradient(135deg,rgba(255,59,92,0.2),rgba(255,149,0,0.2))", border: "1px solid rgba(255,59,92,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🧬</div>
          <h2 style={{ color: "#fff", fontSize: 21, fontWeight: 800, margin: 0 }}>{t.predictionEngine}</h2>
          {analyzed && (
            <button onClick={speaking ? () => { window.speechSynthesis?.cancel(); setSpeaking(false); } : () => { if (!predictions) return; setSpeaking(true); const text = `${predictions.slice(0,3).map(p=>p.condition).join(", ")}. ${aiAnalysis||""}`; speakText(text, lang, () => setSpeaking(false)); }}
              style={{ marginLeft: "auto", padding: "7px 14px", borderRadius: 10, border: `1px solid ${speaking?"rgba(255,59,92,0.3)":"rgba(79,172,254,0.3)"}`, background: speaking?"rgba(255,59,92,0.1)":"rgba(79,172,254,0.1)", color: speaking?"#ff3b5c":"#4facfe", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
              {speaking ? `⏹ ${t.stop}` : `🔊 ${t.readReport}`}
            </button>
          )}
        </div>
        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, margin: 0 }}>{t.predictionSubtitle}</p>
      </div>

      {/* Vitals Panel */}
      <GlowCard style={{ marginBottom: 18 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
          <h3 style={{ color: "#fff", margin: 0, fontSize: 15, fontWeight: 700 }}>⚙️ {t.configureVitals}</h3>
          {latestDiag && (
            <button onClick={() => { const v=latestDiag.vitals; const [s,d]=(v.bp||"120/80").split("/").map(Number); setBpSys(s); setBpDia(d); setVitals({bp:v.bp,hr:v.hr,temp:v.temp,spo2:v.spo2,bmi:v.bmi}); }}
              style={{ color: "#4facfe", fontSize: 12, background: "rgba(79,172,254,0.1)", border: "1px solid rgba(79,172,254,0.2)", borderRadius: 20, padding: "4px 12px", cursor: "pointer" }}>
              📋 {t.loadFromLatest}
            </button>
          )}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 14 }}>
          <VitalCard icon="❤️" label={t.heartRate} value={vitals.hr} unit="bpm" statusLabel={hrLabel} color={hrColor} min={30} max={200} valForSlider={vitals.hr} onChange={v => setVitals(vit=>({...vit,hr:v}))} />
          <VitalCard icon="💨" label={t.oxygen} value={vitals.spo2} unit="%" statusLabel={spo2Label} color={spo2Color} min={80} max={100} valForSlider={vitals.spo2} onChange={v => setVitals(vit=>({...vit,spo2:v}))} />
          <VitalCard icon="🌡️" label={t.temperature} value={vitals.temp.toFixed(1)} unit="°F" statusLabel={tempLabel} color={tempColor} min={94} max={108} step={0.1} valForSlider={vitals.temp} onChange={v => setVitals(vit=>({...vit,temp:v}))} />
          <VitalCard icon="⚖️" label={t.bmi} value={vitals.bmi.toFixed(1)} unit="kg/m²" statusLabel={bmiLabel} color={bmiColor} min={10} max={50} step={0.1} valForSlider={vitals.bmi} onChange={v => setVitals(vit=>({...vit,bmi:v}))} />
          <VitalCard icon="🫀" label={t.systolicBP} value={bpSys} unit="mmHg" statusLabel={bpSysLabel} color={bpSysColor} min={70} max={200} valForSlider={bpSys} onChange={v => updateBP(v, bpDia)} />
          <VitalCard icon="💓" label={t.diastolicBP} value={bpDia} unit="mmHg" statusLabel={bpDiaLabel} color={bpDiaColor} min={40} max={130} valForSlider={bpDia} onChange={v => updateBP(bpSys, v)} />
        </div>
        {/* Summary bar */}
        <div style={{ display: "flex", gap: 8, padding: "10px 14px", background: "rgba(255,255,255,0.03)", borderRadius: 10, border: "1px solid rgba(255,255,255,0.06)", marginBottom: 14, flexWrap: "wrap" }}>
          {[{icon:"🫀",l:"BP",v:`${bpSys}/${bpDia}`},{icon:"❤️",l:"HR",v:`${vitals.hr} bpm`},{icon:"💨",l:"SpO₂",v:`${vitals.spo2}%`},{icon:"🌡️",l:"Temp",v:`${vitals.temp.toFixed(1)}°F`},{icon:"⚖️",l:"BMI",v:vitals.bmi.toFixed(1)}].map(v=>(
            <div key={v.l} style={{ display:"flex",alignItems:"center",gap:5,padding:"5px 10px",background:"rgba(255,255,255,0.04)",borderRadius:8,border:"1px solid rgba(255,255,255,0.07)" }}>
              <span style={{fontSize:12}}>{v.icon}</span><span style={{color:"rgba(255,255,255,0.4)",fontSize:11}}>{v.l}</span><span style={{color:"#fff",fontWeight:700,fontSize:12}}>{v.v}</span>
            </div>
          ))}
        </div>
        <button onClick={run} style={{ width:"100%",padding:"14px",borderRadius:12,border:"none",background:"linear-gradient(135deg,#ff416c,#ff4b2b,#ff9500)",color:"#fff",fontWeight:800,fontSize:15,cursor:"pointer",boxShadow:"0 6px 24px rgba(255,65,108,0.35)",letterSpacing:0.3 }}>
          🧬 {t.runPrediction}
        </button>
      </GlowCard>

      {/* Results */}
      {analyzed && predictions && (
        <div style={{ animation: "fadeUp 0.4s ease" }}>
          {/* Alerts */}
          {criticalCount > 0 && <div style={{ background:"rgba(255,23,68,0.1)",border:"1px solid rgba(255,23,68,0.4)",borderRadius:12,padding:"14px 18px",marginBottom:12,display:"flex",alignItems:"center",gap:12 }}><span style={{fontSize:22}}>🚨</span><div><div style={{color:"#ff1744",fontWeight:800,fontSize:14}}>{t.criticalAlert}</div><div style={{color:"rgba(255,255,255,0.6)",fontSize:13}}>{criticalCount} {t.criticalDesc}</div></div></div>}
          {highCount > 0 && criticalCount === 0 && <div style={{ background:"rgba(255,59,92,0.08)",border:"1px solid rgba(255,59,92,0.3)",borderRadius:12,padding:"14px 18px",marginBottom:12,display:"flex",alignItems:"center",gap:12 }}><span style={{fontSize:18}}>⚠️</span><div><div style={{color:"#ff3b5c",fontWeight:700,fontSize:14}}>{highCount} {t.highAlert}</div><div style={{color:"rgba(255,255,255,0.5)",fontSize:13}}>{t.highDesc}</div></div></div>}
          {criticalCount===0 && highCount===0 && predictions.length>0 && <div style={{background:"rgba(52,199,89,0.07)",border:"1px solid rgba(52,199,89,0.2)",borderRadius:12,padding:"14px 18px",marginBottom:12,display:"flex",alignItems:"center",gap:12}}><span>✅</span><div style={{color:"#34c759",fontWeight:700,fontSize:13}}>{t.allClear}</div></div>}
          {predictions.length===0 && <div style={{background:"rgba(52,199,89,0.07)",border:"1px solid rgba(52,199,89,0.2)",borderRadius:12,padding:"14px 18px",marginBottom:12,display:"flex",alignItems:"center",gap:12}}><span>🎉</span><div style={{color:"#34c759",fontWeight:700,fontSize:13}}>{t.allNormal}</div></div>}

          {/* Stats */}
          {predictions.length > 0 && (
            <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:18 }}>
              {[{l:t.conditionsFound,v:predictions.length,c:"#4facfe",i:"🔍"},{l:t.critical,v:criticalCount,c:"#ff1744",i:"🚨"},{l:t.highRisk,v:highCount,c:"#ff3b5c",i:"⚠️"},{l:t.systemsAffected,v:new Set(predictions.map(p=>p.system)).size,c:"#a78bfa",i:"🏥"}].map(s=>(
                <GlowCard key={s.l} style={{textAlign:"center",padding:"14px 10px",border:`1px solid ${s.c}18`}}>
                  <div style={{fontSize:20,marginBottom:4}}>{s.i}</div>
                  <div style={{color:s.c,fontSize:24,fontWeight:900,lineHeight:1}}>{s.v}</div>
                  <div style={{color:"rgba(255,255,255,0.4)",fontSize:11,marginTop:3}}>{s.l}</div>
                </GlowCard>
              ))}
            </div>
          )}

          {/* Claude AI Analysis */}
          <GlowCard style={{ marginBottom:18,border:"1px solid rgba(79,172,254,0.18)",background:"rgba(79,172,254,0.03)" }}>
            <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:10 }}>
              <div style={{width:30,height:30,borderRadius:10,background:"linear-gradient(135deg,#4facfe,#00c6fb)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:15}}>🤖</div>
              <h3 style={{color:"#fff",margin:0,fontSize:14,fontWeight:700}}>{t.claudeAnalysis}</h3>
              <span style={{marginLeft:"auto",fontSize:12,color:LANGUAGES[lang].flag?"rgba(255,255,255,0.4)":"transparent"}}>{LANGUAGES[lang].flag} {LANGUAGES[lang].name}</span>
              {loadingAI && <span style={{color:"#4facfe",fontSize:12,fontStyle:"italic"}}>{t.generatingAnalysis}</span>}
            </div>
            {loadingAI ? (
              <div>{[1,0.85,0.65].map((o,i)=><div key={i} className="shimmer" style={{height:14,borderRadius:7,marginBottom:8,opacity:o,width:i===2?"55%":"100%"}} />)}</div>
            ) : (
              <p style={{color:"rgba(255,255,255,0.75)",fontSize:13.5,lineHeight:1.8,margin:0,direction:isRTL?"rtl":"ltr"}}>{aiAnalysis || "—"}</p>
            )}
          </GlowCard>

          {/* System filter */}
          {predictions.length > 0 && (
            <>
              <div style={{display:"flex",gap:8,marginBottom:14,flexWrap:"wrap"}}>
                {systems.map(sys=>(
                  <button key={sys} onClick={()=>setFilterSystem(sys)} style={{padding:"7px 14px",borderRadius:20,border:`1px solid ${filterSystem===sys?(SYS_COLOR[sys]||"#4facfe")+"55":"rgba(255,255,255,0.08)"}`,background:filterSystem===sys?`${SYS_COLOR[sys]||"#4facfe"}18`:"rgba(255,255,255,0.03)",color:filterSystem===sys?(SYS_COLOR[sys]||"#4facfe"):"rgba(255,255,255,0.45)",fontWeight:filterSystem===sys?700:500,fontSize:12,cursor:"pointer"}}>
                    {sys==="All"?`🔬 ${sys} (${predictions.length})`:sys}
                  </button>
                ))}
              </div>
              <div style={{display:"grid",gap:10}}>
                {filtered.map((pred,idx)=>{
                  const isExp = expanded === pred.condition;
                  const info = DISEASE_INFO[pred.condition];
                  const sc = SEV_COLOR[pred.severity] || "#4facfe";
                  const sb = SEV_BG[pred.severity] || "rgba(79,172,254,0.1)";
                  const sysc = SYS_COLOR[pred.system] || "#4facfe";
                  return (
                    <div key={pred.condition} className="pred-card" onClick={()=>setExpanded(isExp?null:pred.condition)} style={{background:"rgba(255,255,255,0.03)",border:`1px solid ${isExp?sc+"44":"rgba(255,255,255,0.07)"}`,borderRadius:14,overflow:"hidden",cursor:"pointer",animation:`fadeUp ${0.1+idx*0.05}s ease`}}>
                      <div style={{padding:"16px 18px"}}>
                        <div style={{display:"flex",alignItems:"center",gap:12}}>
                          <div style={{width:44,height:44,borderRadius:12,background:sb,border:`1px solid ${sc}33`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>{pred.icon||info?.icon||"⚕️"}</div>
                          <div style={{flex:1,minWidth:0}}>
                            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:3,flexWrap:"wrap"}}>
                              <span style={{color:"#fff",fontWeight:800,fontSize:14}}>{pred.condition}</span>
                              <span style={{color:sysc,fontSize:10,fontWeight:700,background:`${sysc}18`,border:`1px solid ${sysc}30`,borderRadius:20,padding:"2px 8px",flexShrink:0}}>{pred.system}</span>
                            </div>
                            <div style={{color:"rgba(255,255,255,0.4)",fontSize:11.5,lineHeight:1.5}}>{pred.reasoning}</div>
                          </div>
                          <div style={{textAlign:"right",flexShrink:0}}>
                            <div style={{color:sc,fontSize:24,fontWeight:900,lineHeight:1}}>{pred.probability}%</div>
                            <div style={{color:"rgba(255,255,255,0.3)",fontSize:10,marginBottom:4}}>{t.probability}</div>
                            <span style={{background:sb,color:sc,border:`1px solid ${sc}33`,borderRadius:20,padding:"3px 10px",fontSize:11,fontWeight:700}}>{pred.severity}</span>
                          </div>
                        </div>
                        <div style={{marginTop:10,height:4,background:"rgba(255,255,255,0.06)",borderRadius:99,overflow:"hidden"}}>
                          <div style={{height:"100%",width:`${pred.probability}%`,background:`linear-gradient(90deg,${sc}77,${sc})`,borderRadius:99,transition:"width 1.2s cubic-bezier(0.34,1.56,0.64,1)"}} />
                        </div>
                        <div style={{display:"flex",justifyContent:"space-between",marginTop:3}}>
                          <span style={{color:"rgba(255,255,255,0.2)",fontSize:9}}>0%</span>
                          <span style={{color:sc,fontSize:10,fontWeight:600}}>{t.confidence}: {pred.probability}%</span>
                          <span style={{color:"rgba(255,255,255,0.2)",fontSize:9}}>100%</span>
                        </div>
                      </div>
                      {isExp && info && (
                        <div style={{padding:"0 18px 18px",borderTop:"1px solid rgba(255,255,255,0.06)"}}>
                          <p style={{color:"rgba(255,255,255,0.6)",fontSize:13,lineHeight:1.7,marginTop:14,marginBottom:14}}>{info.description || pred.reasoning}</p>
                          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                            <div style={{background:"rgba(255,149,0,0.05)",border:"1px solid rgba(255,149,0,0.15)",borderRadius:10,padding:"12px 14px"}}>
                              <div style={{color:"#ff9500",fontWeight:700,fontSize:11,textTransform:"uppercase",letterSpacing:0.5,marginBottom:8}}>⚡ {t.commonCauses}</div>
                              <ul style={{margin:0,padding:0,listStyle:"none"}}>
                                {info.causes.map(c=><li key={c} style={{color:"rgba(255,255,255,0.6)",fontSize:12,lineHeight:1.7,paddingLeft:12,position:"relative"}}><span style={{position:"absolute",left:0,color:"#ff9500"}}>·</span>{c}</li>)}
                              </ul>
                            </div>
                            <div style={{background:"rgba(52,199,89,0.05)",border:"1px solid rgba(52,199,89,0.15)",borderRadius:10,padding:"12px 14px"}}>
                              <div style={{color:"#34c759",fontWeight:700,fontSize:11,textTransform:"uppercase",letterSpacing:0.5,marginBottom:8}}>✅ {t.howToTackle}</div>
                              <ul style={{margin:0,padding:0,listStyle:"none"}}>
                                {info.howToTackle.map(h=><li key={h} style={{color:"rgba(255,255,255,0.6)",fontSize:12,lineHeight:1.7,paddingLeft:12,position:"relative"}}><span style={{position:"absolute",left:0,color:"#34c759"}}>·</span>{h}</li>)}
                              </ul>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}
          <div style={{marginTop:18,padding:"12px 16px",background:"rgba(255,255,255,0.03)",borderRadius:10,border:"1px solid rgba(255,255,255,0.07)"}}>
            <p style={{color:"rgba(255,255,255,0.3)",fontSize:12,margin:0,lineHeight:1.7}}>⚕️ <strong style={{color:"rgba(255,255,255,0.5)"}}>Medical Disclaimer:</strong> {t.disclaimer}</p>
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// PATIENT DASHBOARD
// ─────────────────────────────────────────────
function PatientDashboard({ user, setActiveTab, lang, diagnoses = [], appointments = [] }) {
  const t = T[lang];
  const myDiags = diagnoses;
  const latest = myDiags[0];
  const myApts = appointments;
  const stats = [
    { label: t.totalAssessments, value: myDiags.length, icon: "🔬", color: "#4facfe" },
    { label: t.latestRiskScore, value: latest ? `${latest.riskScore}%` : "—", icon: "📊", color: RISK_COLORS[latest?.riskLevel] || "#34c759" },
    { label: t.upcomingAppts, value: myApts.filter(a => a.status === "Upcoming").length, icon: "📅", color: "#ff9500" },
    { label: t.riskLevel, value: latest?.riskLevel || "—", icon: "⚠️", color: RISK_COLORS[latest?.riskLevel] || "#34c759" },
  ];
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <h2 style={{ color: "#fff", fontSize: 22, fontWeight: 800, marginBottom: 4 }}>{t.welcomeBack}, {user.name.split(" ")[0]} 👋</h2>
      <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, marginBottom: 20 }}>{t.healthOverview}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
        {stats.map(s => (
          <GlowCard key={s.label} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 26, marginBottom: 6 }}>{s.icon}</div>
            <div style={{ color: s.color, fontSize: 20, fontWeight: 800, marginBottom: 4 }}>{s.value}</div>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11 }}>{s.label}</div>
          </GlowCard>
        ))}
      </div>
      {/* Disease Prediction CTA */}
      <GlowCard style={{ marginBottom: 18, background: "linear-gradient(135deg,rgba(255,65,108,0.08),rgba(255,149,0,0.08))", border: "1px solid rgba(255,65,108,0.25)", cursor: "pointer" }} onClick={() => setActiveTab("predict")}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: "linear-gradient(135deg,rgba(255,65,108,0.3),rgba(255,149,0,0.3))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>🧬</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
              <span style={{ color: "#fff", fontWeight: 800, fontSize: 15 }}>{t.diseasePrediction}</span>
              <span style={{ fontSize: 9, fontWeight: 800, background: "linear-gradient(135deg,#ff416c,#ff9500)", color: "#fff", borderRadius: 20, padding: "2px 7px" }}>{t.NEW}</span>
            </div>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, margin: 0 }}>{t.predictionSubtitle}</p>
          </div>
          <span style={{ color: "#ff9500", fontSize: 20 }}>→</span>
        </div>
      </GlowCard>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <GlowCard>
          <h3 style={{ color: "#fff", fontSize: 14, fontWeight: 700, marginBottom: 14 }}>📋 {t.recentDiagnoses}</h3>
          {myDiags.slice(0,3).map(d => (
            <div key={d.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <div><div style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>{d.date}</div><div style={{ color: "rgba(255,255,255,0.4)", fontSize: 12 }}>{d.conditions.slice(0,2).join(", ") || "General"}</div></div>
              <RiskBadge level={d.riskLevel} score={d.riskScore} />
            </div>
          ))}
          {myDiags.length === 0 && <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 13 }}>{t.noAssessments}</p>}
        </GlowCard>
        <GlowCard>
          <h3 style={{ color: "#fff", fontSize: 14, fontWeight: 700, marginBottom: 14 }}>📅 {t.upcomingAppointments}</h3>
          {myApts.slice(0,3).map(a => (
            <div key={a._id||a.id} style={{ padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <div style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>{a.date} · {a.time}</div>
              <div style={{ color: "#4facfe", fontSize: 12 }}>{a.doctorName || "Doctor"}</div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 12 }}>{a.reason}</div>
            </div>
          ))}
          {myApts.length === 0 && <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 13 }}>{t.noAppointments}</p>}
        </GlowCard>
      </div>
      {latest && (
        <GlowCard style={{ marginTop: 16, border: "1px solid rgba(79,172,254,0.15)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div><h3 style={{ color: "#fff", fontSize: 14, fontWeight: 700, marginBottom: 6 }}>🤖 {t.latestAIInsight}</h3><p style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, lineHeight: 1.65, maxWidth: 600, margin: 0 }}>{latest.aiInsights}</p></div>
            <RiskBadge level={latest.riskLevel} score={latest.riskScore} />
          </div>
        </GlowCard>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// HEALTH HISTORY
// ─────────────────────────────────────────────
function HealthHistory({ user, lang, diagnoses = [] }) {
  const t = T[lang];
  const myDiags = diagnoses;
  const [selected, setSelected] = useState(null);
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <h2 style={{ color: "#fff", fontSize: 22, fontWeight: 800, marginBottom: 4 }}>📋 {t.healthHistory}</h2>
      {myDiags.length === 0 ? (
        <GlowCard style={{ textAlign: "center", padding: 48 }}><div style={{ fontSize: 48 }}>🔬</div><p style={{ color: "rgba(255,255,255,0.4)" }}>{t.noAssessments}</p></GlowCard>
      ) : (
        <div style={{ display: "grid", gap: 12 }}>
          {myDiags.map(d => {
            const did = d._id || d.id;
            const displayDate = d.createdAt ? new Date(d.createdAt).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}) : d.date;
            return (
            <GlowCard key={did} style={{ cursor: "pointer", border: selected===did?"1px solid rgba(79,172,254,0.4)":undefined }} onClick={() => setSelected(selected===did?null:did)}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                  <div style={{ width: 46, height: 46, borderRadius: 12, background: RISK_BG[d.riskLevel], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{d.riskLevel==="High"?"🔴":d.riskLevel==="Moderate"?"🟡":"🟢"}</div>
                  <div><div style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>{displayDate}</div><div style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>{(d.conditions||[]).slice(0,2).join(", ")||"General"}</div></div>
                </div>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <CircularProgress score={d.riskScore} size={48} strokeWidth={5} />
                  <RiskBadge level={d.riskLevel} />
                </div>
              </div>
              {selected===did && (
                <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.07)" }}>
                  <div style={{ background: "rgba(79,172,254,0.06)", borderRadius: 10, padding: 14, border: "1px solid rgba(79,172,254,0.12)" }}>
                    <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>🤖 AI INSIGHTS</p>
                    <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 13, lineHeight: 1.6, margin: 0 }}>{d.aiInsights}</p>
                  </div>
                  {d.doctorNote && (
                    <div style={{ background: "rgba(52,199,89,0.06)", borderRadius: 10, padding: 14, border: "1px solid rgba(52,199,89,0.12)", marginTop: 10 }}>
                      <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>🩺 DOCTOR'S NOTE</p>
                      <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 13, lineHeight: 1.6, margin: 0 }}>{d.doctorNote}</p>
                    </div>
                  )}
                </div>
              )}
            </GlowCard>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// AI INSIGHTS CHAT
// ─────────────────────────────────────────────
function AIInsightsPanel({ user, lang, diagnoses = [] }) {
  const t = T[lang];
  const [messages, setMessages] = useState([{ role: "assistant", content: `${t.welcomeBack} ${user.name.split(" ")[0]}! 👋 ${t.aiAssistant}` }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const endRef = useRef(null);
  const myDiags = diagnoses;
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);
  const send = async () => {
    if (!input.trim() || loading) return;
    const msg = input.trim(); setInput("");
    setMessages(m => [...m, { role: "user", content: msg }]);
    setLoading(true);
    const ctx = myDiags.length ? `Patient history: ${myDiags[0]?.riskLevel} risk (${myDiags[0]?.riskScore}%), conditions: ${myDiags[0]?.conditions.join(", ")}.` : "";
    try {
      const langName = LANGUAGES[lang].name;
      const response = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, system: `You are a compassionate health AI. Patient: ${user.name}, age ${user.age}, gender ${user.gender}. ${ctx} IMPORTANT: Respond entirely in ${langName}. Answer clearly in 2–4 sentences. Recommend doctor for serious concerns.`, messages: [...messages.slice(1).map(m=>({role:m.role,content:m.content})),{role:"user",content:msg}] }) });
      const data = await response.json();
      setMessages(m => [...m, { role: "assistant", content: data.content?.map(i=>i.text||"").join("")||"—" }]);
    } catch { setMessages(m => [...m, { role: "assistant", content: "Connection issue. Please try again." }]); }
    setLoading(false);
  };
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", height: "calc(100vh - 110px)", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
        <div><h2 style={{ color: "#fff", fontSize: 22, fontWeight: 800, marginBottom: 4 }}>💡 {t.aiAssistant}</h2><p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, margin: 0 }}>{t.aiSubtitle}</p></div>
        <button onClick={speaking?()=>{window.speechSynthesis?.cancel();setSpeaking(false);}:()=>{const last=[...messages].reverse().find(m=>m.role==="assistant");if(last){setSpeaking(true);speakText(last.content,lang,()=>setSpeaking(false));}}} style={{padding:"8px 14px",borderRadius:10,border:`1px solid ${speaking?"rgba(255,59,92,0.3)":"rgba(79,172,254,0.3)"}`,background:speaking?"rgba(255,59,92,0.1)":"rgba(79,172,254,0.1)",color:speaking?"#ff3b5c":"#4facfe",fontSize:13,fontWeight:600,cursor:"pointer"}}>
          {speaking?`⏹ ${t.stop}`:`🔊 ${t.readLast}`}
        </button>
      </div>
      <GlowCard style={{ flex:1,display:"flex",flexDirection:"column",padding:0,overflow:"hidden" }}>
        <div style={{ flex:1,overflowY:"auto",padding:20 }}>
          {messages.map((m,i)=>(
            <div key={i} style={{ display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start",marginBottom:12 }}>
              <div style={{ maxWidth:"75%",padding:"12px 16px",borderRadius:m.role==="user"?"16px 16px 4px 16px":"16px 16px 16px 4px",background:m.role==="user"?"linear-gradient(135deg,#4facfe,#00c6fb)":"rgba(255,255,255,0.06)",color:"#fff",fontSize:14,lineHeight:1.65 }}>{m.content}</div>
            </div>
          ))}
          {loading && <div style={{display:"flex",gap:6,padding:"12px 16px",background:"rgba(255,255,255,0.06)",borderRadius:"16px 16px 16px 4px",width:"fit-content"}}>{[0,1,2].map(i=><div key={i} style={{width:8,height:8,borderRadius:"50%",background:"#4facfe",animation:`pulse 1s ease-in-out ${i*0.2}s infinite`}} />)}</div>}
          <div ref={endRef} />
        </div>
        <div style={{padding:"10px 18px",borderTop:"1px solid rgba(255,255,255,0.06)",display:"flex",gap:8,overflowX:"auto"}}>
          {t.quickQuestions.map(q=><button key={q} onClick={()=>setInput(q)} style={{whiteSpace:"nowrap",padding:"6px 12px",borderRadius:20,border:"1px solid rgba(79,172,254,0.2)",background:"rgba(79,172,254,0.06)",color:"rgba(255,255,255,0.55)",fontSize:12,cursor:"pointer",flexShrink:0}}>{q}</button>)}
        </div>
        <div style={{padding:"10px 18px",borderTop:"1px solid rgba(255,255,255,0.06)",display:"flex",gap:10}}>
          <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder={t.askHealth} style={{flex:1,padding:"11px 14px",borderRadius:10,border:"1px solid rgba(255,255,255,0.1)",background:"rgba(255,255,255,0.05)",color:"#fff",fontSize:14,outline:"none"}} />
          <button onClick={send} disabled={loading} style={{padding:"11px 20px",borderRadius:10,border:"none",background:loading?"rgba(79,172,254,0.3)":"linear-gradient(135deg,#4facfe,#00c6fb)",color:"#fff",fontWeight:700,cursor:loading?"not-allowed":"pointer",fontSize:14}}>{t.send}</button>
        </div>
      </GlowCard>
    </div>
  );
}

// ─────────────────────────────────────────────
// VITALS TRACKER
// ─────────────────────────────────────────────
function VitalsTracker({ user, lang, diagnoses = [] }) {
  const t = T[lang];
  const myDiags = diagnoses;
  const vitalData = myDiags.filter(d => d.vitals?.hr).map(d=>({date: d.createdAt ? new Date(d.createdAt).toLocaleDateString() : d.date, ...d.vitals})).reverse();
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <h2 style={{ color: "#fff", fontSize: 22, fontWeight: 800, marginBottom: 4 }}>❤️ {t.vitalsTracker2}</h2>
      <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, marginBottom: 20 }}>{t.vitalsSubtitle}</p>
      {vitalData.length === 0 ? (
        <GlowCard style={{ textAlign: "center", padding: 48 }}><div style={{ fontSize: 48 }}>📊</div><p style={{ color: "rgba(255,255,255,0.4)" }}>{t.noVitals}</p></GlowCard>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16 }}>
          {[{key:"hr",label:t.heartRate,unit:"bpm",icon:"❤️",normal:[60,100],color:"#ff3b5c"},{key:"spo2",label:t.oxygen,unit:"%",icon:"💨",normal:[95,100],color:"#4facfe"},{key:"bmi",label:t.bmi,unit:"",icon:"⚖️",normal:[18.5,25],color:"#ff9500"}].map(v=>{
            const latest = vitalData[vitalData.length-1]?.[v.key];
            const val = parseFloat(latest);
            const isNormal = val>=v.normal[0]&&val<=v.normal[1];
            return (
              <GlowCard key={v.key}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                  <div style={{display:"flex",alignItems:"center",gap:8}}><span style={{fontSize:20}}>{v.icon}</span><span style={{color:"#fff",fontWeight:700,fontSize:14}}>{v.label}</span></div>
                  <span style={{color:isNormal?"#34c759":"#ff3b5c",fontSize:12,fontWeight:700,background:isNormal?"rgba(52,199,89,0.1)":"rgba(255,59,92,0.1)",padding:"3px 10px",borderRadius:20}}>{isNormal?t.normal:t.abnormal}</span>
                </div>
                <div style={{fontSize:30,fontWeight:800,color:v.color,marginBottom:6}}>{val||"—"}<span style={{fontSize:13,color:"rgba(255,255,255,0.4)",fontWeight:400}}> {v.unit}</span></div>
                <div style={{color:"rgba(255,255,255,0.3)",fontSize:12}}>{t.normalRange}: {v.normal[0]}–{v.normal[1]} {v.unit}</div>
                <div style={{marginTop:12,display:"flex",gap:6}}>
                  {vitalData.map((d,i)=>{const v2=parseFloat(d[v.key]);const h=v2?Math.max(8,Math.min(40,(v2/v.normal[1])*30)):8;return <div key={i} style={{flex:1,height:h,borderRadius:4,background:v2>=v.normal[0]&&v2<=v.normal[1]?"#34c759":"#ff3b5c",opacity:0.7}} />;  })}
                </div>
              </GlowCard>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// MEDICATIONS — MongoDB version
// ─────────────────────────────────────────────
function Medications({ user, lang }) {
  const t = T[lang];
  const [meds, setMeds] = useState([]);
  const [loadingMeds, setLoadingMeds] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [saving, setSaving] = useState(false);
  const [newMed, setNewMed] = useState({ name: "", frequency: "Once daily", notes: "" });

  useEffect(() => {
    api.getMedications(user.id)
      .then(d => setMeds(d.medications || []))
      .catch(e => console.error("Medications fetch error:", e))
      .finally(() => setLoadingMeds(false));
  }, []);

  const addMed = async () => {
    if (!newMed.name.trim()) return;
    setSaving(true);
    try {
      const d = await api.addMedication(user.id, newMed);
      setMeds(m => [d.medication, ...m]);
      setNewMed({ name: "", frequency: "Once daily", notes: "" });
      setShowAdd(false);
    } catch (e) { alert("Failed to save: " + e.message); }
    finally { setSaving(false); }
  };

  const toggleDay = async (medId, dayIndex, currentVal) => {
    // Optimistic update
    setMeds(m => m.map(med => {
      const id = med._id || med.id;
      if (id !== medId) return med;
      const updated = [...(med.weeklyAdherence || Array(7).fill(false))];
      updated[dayIndex] = !currentVal;
      return { ...med, weeklyAdherence: updated };
    }));
    try {
      await api.toggleAdherence(medId, dayIndex, !currentVal);
    } catch (e) {
      // Revert on failure
      setMeds(m => m.map(med => {
        const id = med._id || med.id;
        if (id !== medId) return med;
        const updated = [...(med.weeklyAdherence || Array(7).fill(false))];
        updated[dayIndex] = currentVal;
        return { ...med, weeklyAdherence: updated };
      }));
    }
  };

  const removeMed = async (medId) => {
    setMeds(m => m.filter(med => (med._id || med.id) !== medId));
    try { await api.deleteMedication(medId); }
    catch (e) { console.error(e); }
  };

  if (loadingMeds) return (
    <div style={{ textAlign: "center", padding: 60, color: "rgba(255,255,255,0.4)" }}>
      <div style={{ fontSize: 36, marginBottom: 12 }}>💊</div>
      <p>Loading medications from Firebase...</p>
    </div>
  );

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
        <div>
          <h2 style={{ color: "#fff", fontSize: 22, fontWeight: 800, marginBottom: 4 }}>💊 {t.medicationTracker}</h2>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, margin: 0 }}>{t.medSubtitle} · Saved to Firebase</p>
        </div>
        <button onClick={() => setShowAdd(true)} style={{ padding: "10px 18px", borderRadius: 10, border: "none", background: "linear-gradient(135deg,#4facfe,#00c6fb)", color: "#fff", fontWeight: 700, cursor: "pointer", fontSize: 14 }}>{t.addMedication}</button>
      </div>
      {showAdd && (
        <GlowCard style={{ marginBottom: 16, border: "1px solid rgba(79,172,254,0.2)" }}>
          <h3 style={{ color: "#fff", marginBottom: 14, fontSize: 15 }}>New Medication</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 14 }}>
            {[["name","medName"],["notes","notes"]].map(([k,lk]) => (
              <div key={k}><label style={{ color: "rgba(255,255,255,0.45)", fontSize: 12, fontWeight: 600, display: "block", marginBottom: 5, textTransform: "uppercase" }}>{t[lk]}</label><input value={newMed[k]} onChange={e => setNewMed(m => ({ ...m, [k]: e.target.value }))} style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.05)", color: "#fff", fontSize: 14, boxSizing: "border-box", outline: "none" }} /></div>
            ))}
            <div><label style={{ color: "rgba(255,255,255,0.45)", fontSize: 12, fontWeight: 600, display: "block", marginBottom: 5, textTransform: "uppercase" }}>{t.frequency}</label><select value={newMed.frequency} onChange={e => setNewMed(m => ({ ...m, frequency: e.target.value }))} style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.1)", background: "#0d1528", color: "#fff", fontSize: 14, boxSizing: "border-box", outline: "none" }}>{["Once daily","Twice daily","Three times daily","As needed"].map(o => <option key={o}>{o}</option>)}</select></div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={addMed} disabled={saving} style={{ padding: "9px 20px", borderRadius: 8, border: "none", background: saving ? "rgba(52,199,89,0.3)" : "linear-gradient(135deg,#34c759,#00b341)", color: "#fff", fontWeight: 700, cursor: saving ? "not-allowed" : "pointer", fontSize: 13 }}>{saving ? "Saving..." : `💾 ${t.save}`}</button>
            <button onClick={() => setShowAdd(false)} style={{ padding: "9px 16px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.12)", background: "transparent", color: "rgba(255,255,255,0.5)", fontWeight: 600, cursor: "pointer", fontSize: 13 }}>{t.cancel}</button>
          </div>
        </GlowCard>
      )}
      {meds.length === 0 && !showAdd && (
        <GlowCard style={{ textAlign: "center", padding: 48 }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>💊</div>
          <p style={{ color: "rgba(255,255,255,0.4)" }}>No medications tracked yet. Add your first one above.</p>
        </GlowCard>
      )}
      <div style={{ display: "grid", gap: 14 }}>
        {meds.map(med => {
          const medId = med._id || med.id;
          const adherence = med.weeklyAdherence || Array(7).fill(false);
          const adh = Math.round((adherence.filter(Boolean).length / 7) * 100);
          return (
            <GlowCard key={medId}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                <div>
                  <div style={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>{med.name}</div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>{med.frequency}{med.notes ? ` · ${med.notes}` : ""}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ color: adh >= 80 ? "#34c759" : "#ff9500", fontWeight: 800, fontSize: 18 }}>{adh}%</div>
                    <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 11 }}>{t.adherence}</div>
                  </div>
                  <button onClick={() => removeMed(medId)} style={{ padding: "5px 9px", borderRadius: 6, border: "1px solid rgba(255,59,92,0.3)", background: "rgba(255,59,92,0.08)", color: "#ff3b5c", fontSize: 12, cursor: "pointer" }}>✕</button>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {t.days.map((d, i) => (
                  <button key={d} onClick={() => toggleDay(medId, i, adherence[i])} style={{ flex: 1, padding: "7px 0", borderRadius: 8, border: `1px solid ${adherence[i] ? "rgba(52,199,89,0.4)" : "rgba(255,255,255,0.08)"}`, background: adherence[i] ? "rgba(52,199,89,0.15)" : "rgba(255,255,255,0.03)", color: adherence[i] ? "#34c759" : "rgba(255,255,255,0.3)", fontSize: 10, fontWeight: 700, cursor: "pointer", textAlign: "center" }}>
                    <div>{d}</div><div style={{ fontSize: 13 }}>{adherence[i] ? "✓" : "○"}</div>
                  </button>
                ))}
              </div>
            </GlowCard>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// APPOINTMENTS
// ─────────────────────────────────────────────
function AppointmentsPage({ user, lang }) {
  const t = T[lang];
  const [myApts] = useState([]);
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <h2 style={{ color: "#fff", fontSize: 22, fontWeight: 800, marginBottom: 20 }}>📅 {t.appointments}</h2>
      <div style={{ display: "grid", gap: 12 }}>
        {myApts.map(a => (
          <GlowCard key={a._id||a.id}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div><div style={{color:"#fff",fontWeight:700,fontSize:15}}>{a.date} · {a.time}</div><div style={{color:"#4facfe",fontSize:13,marginTop:2}}>{a.doctorName||"Doctor"}</div><div style={{color:"rgba(255,255,255,0.4)",fontSize:13,marginTop:2}}>{a.reason}</div></div>
              <span style={{background:a.status==="Completed"?"rgba(52,199,89,0.1)":"rgba(255,149,0,0.1)",color:a.status==="Completed"?"#34c759":"#ff9500",border:`1px solid ${a.status==="Completed"?"rgba(52,199,89,0.3)":"rgba(255,149,0,0.3)"}`,borderRadius:20,padding:"5px 14px",fontSize:12,fontWeight:700}}>{a.status}</span>
            </div>
          </GlowCard>
        ))}
        {myApts.length===0 && <GlowCard style={{textAlign:"center",padding:48}}><div style={{fontSize:40,marginBottom:10}}>📅</div><p style={{color:"rgba(255,255,255,0.4)"}}>{t.noApptFound}</p></GlowCard>}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// DOCTOR APPOINTMENTS
// ─────────────────────────────────────────────
function DoctorAppointmentsPage({ doctor, lang, diagnoses = [] }) {
  const t = T[lang];
  const [apts, setApts] = useState([]);
  const [loadingApts, setLoadingApts] = useState(true);
  const [selected, setSelected] = useState(null);
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    // Appointments API not yet wired — show empty state gracefully
    setLoadingApts(false);
  }, []);

  const upcomingApts = apts.filter(a => a.status === "Upcoming");

  const complete = async (id) => {
    setSaving(true);
    // Mark complete locally
    setApts(prev => prev.map(a => (a._id||a.id) === id ? { ...a, status: "Completed", consultNote: note } : a));
    setSaving(false); setNote(""); setSelected(null);
  };

  if (loadingApts) return <div style={{ color: "rgba(255,255,255,0.4)", padding: 60, textAlign: "center" }}>⏳ Loading schedule...</div>;

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <h2 style={{ color: "#fff", fontSize: 22, fontWeight: 800, marginBottom: 20 }}>📅 {t.mySchedule}</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12, marginBottom: 22 }}>
        {[{l:"Upcoming",v:upcomingApts.length,c:"#ff9500"},{l:"Completed",v:apts.filter(a=>a.status==="Completed").length,c:"#34c759"}].map(s=>(
          <GlowCard key={s.l} style={{textAlign:"center",padding:"16px"}}>
            <div style={{color:s.c,fontSize:28,fontWeight:900}}>{s.v}</div>
            <div style={{color:"rgba(255,255,255,0.45)",fontSize:13}}>{s.l}</div>
          </GlowCard>
        ))}
      </div>
      {apts.length === 0 && (
        <GlowCard style={{ textAlign: "center", padding: 48 }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>📅</div>
          <p style={{ color: "rgba(255,255,255,0.4)" }}>No appointments yet. Appointments integration coming soon.</p>
        </GlowCard>
      )}
      <div style={{ display: "grid", gap: 12 }}>
        {apts.map(a => {
          const apt_id = a._id || a.id;
          const isSelected = selected === apt_id;
          const patientDiag = diagnoses.find(d => d.patientId === a.patientId);
          return (
            <div key={apt_id}>
              <GlowCard style={{cursor:"pointer",border:isSelected?"1px solid rgba(79,172,254,0.3)":undefined}} onClick={()=>{setSelected(isSelected?null:apt_id);setNote("");}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div style={{display:"flex",gap:12,alignItems:"center"}}>
                    <div style={{width:46,height:46,borderRadius:"50%",background:"rgba(255,255,255,0.06)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>👤</div>
                    <div><div style={{color:"#fff",fontWeight:800,fontSize:15}}>{a.patientName||"Patient"}</div><div style={{color:"rgba(255,255,255,0.4)",fontSize:13}}>{a.date} · {a.time}</div><div style={{color:"rgba(255,255,255,0.4)",fontSize:12}}>{a.reason}</div></div>
                  </div>
                  <div style={{display:"flex",flexDirection:"column",gap:8,alignItems:"flex-end"}}>
                    <span style={{background:a.status==="Completed"?"rgba(52,199,89,0.1)":"rgba(255,149,0,0.1)",color:a.status==="Completed"?"#34c759":"#ff9500",border:`1px solid ${a.status==="Completed"?"rgba(52,199,89,0.25)":"rgba(255,149,0,0.25)"}`,borderRadius:20,padding:"4px 14px",fontSize:12,fontWeight:700}}>{a.status}</span>
                    {patientDiag && <RiskBadge level={patientDiag.riskLevel} score={patientDiag.riskScore} />}
                  </div>
                </div>
              </GlowCard>
              {isSelected && (
                <div style={{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.07)",borderTop:"none",borderRadius:"0 0 14px 14px",padding:"18px"}}>
                  {patientDiag && <div style={{background:"rgba(79,172,254,0.05)",borderRadius:10,padding:"12px 14px",border:"1px solid rgba(79,172,254,0.12)",marginBottom:14}}><div style={{color:"#4facfe",fontSize:11,fontWeight:700,marginBottom:5}}>🤖 AI SUMMARY</div><p style={{color:"rgba(255,255,255,0.7)",fontSize:13,lineHeight:1.6,margin:0}}>{patientDiag.aiInsights}</p></div>}
                  {a.status==="Upcoming" && (
                    <div>
                      <textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="Consultation notes..." rows={3} style={{width:"100%",padding:"12px 14px",borderRadius:10,border:"1px solid rgba(255,255,255,0.1)",background:"rgba(255,255,255,0.04)",color:"#fff",fontSize:14,boxSizing:"border-box",resize:"vertical",outline:"none",fontFamily:"inherit"}} />
                      <button onClick={()=>complete(apt_id)} disabled={saving} style={{marginTop:10,width:"100%",padding:"12px",borderRadius:10,border:"none",background:saving?"rgba(52,199,89,0.3)":"linear-gradient(135deg,#34c759,#00b341)",color:"#fff",fontWeight:700,fontSize:14,cursor:"pointer"}}>
                        {saving?"⏳ Saving...":"💾 Complete Consultation"}
                      </button>
                    </div>
                  )}
                  {a.status==="Completed"&&a.consultNote&&<div style={{background:"rgba(52,199,89,0.06)",borderRadius:10,padding:"12px 14px",border:"1px solid rgba(52,199,89,0.15)"}}><div style={{color:"#34c759",fontSize:11,fontWeight:700,marginBottom:6}}>🩺 NOTES</div><p style={{color:"rgba(255,255,255,0.75)",fontSize:14,lineHeight:1.6,margin:0}}>{a.consultNote}</p></div>}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// PROFILE
// ─────────────────────────────────────────────
function ProfilePage({ user, lang }) {
  const t = T[lang];
  const isDoctor = user.role === "doctor";
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", maxWidth: 600 }}>
      <h2 style={{ color: "#fff", fontSize: 22, fontWeight: 800, marginBottom: 22 }}>⚙️ {t.profileTitle}</h2>
      <GlowCard>
        <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 22, paddingBottom: 22, borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <div style={{ width: 60, height: 60, borderRadius: "50%", background: `linear-gradient(135deg,${isDoctor?"#34c759":"#4facfe"},${isDoctor?"#00b341":"#00c6fb"})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>{isDoctor?"🩺":"👤"}</div>
          <div><div style={{ color: "#fff", fontWeight: 800, fontSize: 20 }}>{user.name}</div><div style={{ color: isDoctor?"#34c759":"#4facfe", fontWeight: 600, fontSize: 14 }}>{isDoctor?`${user.specialty} · ${user.hospital}`:t.patient}</div></div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {(isDoctor?[["Email",user.email],["License",user.license],["Specialty",user.specialty],["Hospital",user.hospital]]:[["Email",user.email],["Age",user.age],["Gender",user.gender],["Blood Group",user.bloodGroup],["Phone",user.phone]]).map(([k,v])=>(
            <div key={k} style={{ background: "rgba(255,255,255,0.04)", borderRadius: 8, padding: "12px 14px" }}>
              <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, textTransform: "uppercase", marginBottom: 4 }}>{k}</div>
              <div style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>{v||"—"}</div>
            </div>
          ))}
        </div>
      </GlowCard>
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────
export default function App() {
  const [user, setUser]           = useState(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [lang, setLang]           = useState("en");
  const [notifOpen, setNotifOpen] = useState(false);

  // ── MongoDB data state ──
  const [diagnoses,      setDiagnoses]      = useState([]);
  const [notifications,  setNotifications]  = useState([]);
  const [dataLoading,    setDataLoading]     = useState(false);

  const t      = T[lang];
  const isRTL  = LANGUAGES[lang].dir === "rtl";
  const isDoctor = user?.role === "doctor";
  const unreadCount = notifications.filter(n => !n.read).length;

  // ── Load fonts ──
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700;9..40,800&display=swap";
    document.head.appendChild(link);
    const style = document.createElement("style");
    style.textContent = `@keyframes pulse{0%,100%{opacity:0.3;transform:scale(0.8)}50%{opacity:1;transform:scale(1)}}*{scrollbar-width:thin;scrollbar-color:rgba(255,255,255,0.1) transparent;}`;
    document.head.appendChild(style);
  }, []);

  // ── Auto-login from Firebase Auth state ──
  useEffect(() => {
    let unsub;
    getFirebase().then(({ auth }) => {
      unsub = auth._helpers.onAuthStateChanged(auth, async (fbUser) => {
        if (fbUser) {
          try {
            const profile = await api.getProfile(fbUser.uid);
            if (profile) setUser(profile);
            else setUser(null);
          } catch { setUser(null); }
        } else {
          setUser(null);
        }
      });
    });
    return () => unsub && unsub();
  }, []);

  // ── Fetch data from Firebase when user logs in ──
  useEffect(() => {
    if (!user) return;
    setDataLoading(true);
    const tasks = [
      api.getDiagnoses(user.id, user.role)
        .then(d => setDiagnoses(d.diagnoses || []))
        .catch(console.error),
      api.getNotifications(user.id)
        .then(d => setNotifications(d.notifications || []))
        .catch(console.error),
    ];
    Promise.all(tasks).finally(() => setDataLoading(false));
  }, [user?.id]);

  // ── Save a new diagnosis (called by DiseasePredictionPanel after run) ──
  const handleSaveDiagnosis = async (diagData) => {
    try {
      const d = await api.saveDiagnosis(user.id, user.name, diagData);
      setDiagnoses(prev => [d.diagnosis, ...prev]);
      return d.diagnosis;
    } catch (e) {
      console.error("Save diagnosis failed:", e.message);
    }
  };

  const handleLogin = (u) => {
    setUser(u);
    setActiveTab("dashboard");
  };

  const handleLogout = () => {
    api.logout().catch(console.error);
    setUser(null);
    setDiagnoses([]);
    setNotifications([]);
    setActiveTab("dashboard");
  };

  const markNotifRead = (id) => {
    setNotifications(prev => prev.map(n => (n._id||n.id) === id ? { ...n, read: true } : n));
    api.markRead(id).catch(console.error);
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    api.markAllRead(user.id).catch(console.error);
  };

  if (!user) return <LoginPage onLogin={handleLogin} lang={lang} setLang={setLang} />;

  const renderContent = () => {
    if (isDoctor) return <DoctorAppointmentsPage doctor={user} lang={lang} diagnoses={diagnoses} />;
    switch (activeTab) {
      case "dashboard":    return <PatientDashboard user={user} setActiveTab={setActiveTab} lang={lang} diagnoses={diagnoses} appointments={[]} />;
      case "predict":      return <DiseasePredictionPanel user={user} lang={lang} diagnoses={diagnoses} onSaveDiagnosis={handleSaveDiagnosis} />;
      case "history":      return <HealthHistory user={user} lang={lang} diagnoses={diagnoses} />;
      case "appointments": return <AppointmentsPage user={user} lang={lang} />;
      case "insights":     return <AIInsightsPanel user={user} lang={lang} diagnoses={diagnoses} />;
      case "vitals":       return <VitalsTracker user={user} lang={lang} diagnoses={diagnoses} />;
      case "medications":  return <Medications user={user} lang={lang} />;
      case "profile":      return <ProfilePage user={user} lang={lang} />;
      default:             return <PatientDashboard user={user} setActiveTab={setActiveTab} lang={lang} diagnoses={diagnoses} appointments={[]} />;
    }
  };

  return (
    <div dir={isRTL?"rtl":"ltr"} style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0a0e1a 0%, #0d1528 100%)", fontFamily: "'DM Sans', sans-serif" }}>
      <Sidebar user={user} activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} lang={lang} setLang={setLang} />

      {/* ── Top bar ── */}
      <div style={{ position: "fixed", top: 0, left: isRTL?"0":232, right: isRTL?232:"0", height: 60, background: "rgba(8,12,24,0.92)", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 24px", zIndex: 99, backdropFilter: "blur(20px)", gap: 12 }}>

        {/* Firebase status */}
        <div style={{ display: "flex", alignItems: "center", gap: 5, background: "rgba(255,160,0,0.08)", border: "1px solid rgba(255,160,0,0.25)", borderRadius: 20, padding: "3px 10px" }}>
          <span style={{ fontSize: 11 }}>🔥</span>
          <span style={{ color: "#FFA000", fontSize: 10, fontWeight: 700 }}>Firebase</span>
        </div>

        {/* Notifications bell */}
        <div style={{ position: "relative" }}>
          <button onClick={() => setNotifOpen(!notifOpen)} style={{ width: 36, height: 36, borderRadius: 10, border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.04)", color: "#fff", fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>🔔</button>
          {unreadCount > 0 && <span style={{ position: "absolute", top: -4, right: -4, width: 16, height: 16, borderRadius: "50%", background: "#ff3b5c", color: "#fff", fontSize: 9, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{unreadCount}</span>}
          {notifOpen && (
            <div style={{ position: "absolute", top: 44, right: 0, width: 300, background: "#0d1528", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, boxShadow: "0 8px 32px rgba(0,0,0,0.4)", zIndex: 200, overflow: "hidden" }}>
              <div style={{ padding: "12px 16px", borderBottom: "1px solid rgba(255,255,255,0.07)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>🔔 Notifications</span>
                {unreadCount > 0 && <button onClick={markAllRead} style={{ fontSize: 11, color: "#4facfe", background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}>Mark all read</button>}
              </div>
              {notifications.length === 0 && <div style={{ padding: 24, color: "rgba(255,255,255,0.3)", textAlign: "center", fontSize: 13 }}>No notifications</div>}
              {notifications.map(n => {
                const nid = n._id || n.id;
                return (
                  <div key={nid} onClick={() => markNotifRead(nid)} style={{ padding: "11px 16px", borderBottom: "1px solid rgba(255,255,255,0.05)", background: n.read ? "transparent" : "rgba(79,172,254,0.05)", cursor: "pointer" }}>
                    <div style={{ color: "#fff", fontSize: 13 }}>{n.message}</div>
                    <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, marginTop: 3 }}>{n.createdAt ? new Date(n.createdAt).toLocaleDateString() : ""}</div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* User badge */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 30, height: 30, borderRadius: "50%", background: `linear-gradient(135deg,${isDoctor?"#34c759":"#4facfe"},${isDoctor?"#00b341":"#00c6fb"})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>{isDoctor?"🩺":"👤"}</div>
          <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, fontWeight: 600 }}>{user.name.split(" ")[0]}</span>
        </div>
      </div>

      {/* ── Main content ── */}
      <div style={{ marginLeft: isRTL?0:232, marginRight: isRTL?232:0, paddingTop: 80, minHeight: "100vh" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 28px" }}>
          {dataLoading && (
            <div style={{ background: "rgba(79,172,254,0.06)", border: "1px solid rgba(79,172,254,0.15)", borderRadius: 10, padding: "10px 16px", marginBottom: 16, color: "#4facfe", fontSize: 13, display: "flex", alignItems: "center", gap: 8 }}>
              ⏳ Loading your data from Firebase...
            </div>
          )}
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

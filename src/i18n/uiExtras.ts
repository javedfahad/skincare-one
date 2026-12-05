import { LanguageCode } from '../types';

export interface UiExtraLabels {
  namePlaceholder: string;
  defaultFitnessGoal: string;
  sessionsPerWeekHint: string;
  dayWkShort: string;
  daysWkShort: string;
  copyLinkBtn: string;
  copyPublicLinkBtn: string;
  shareWhatsappBtn: string;
  downloadHtmlBtn: string;
  languageChangedPrefix: string;
  chartSuffix: string;
  profileMaleBars: [string, string, string, string];
  profileOtherBars: [string, string, string, string];
  profileFemaleBars: [string, string, string, string];
  litersPerDay: string;
  acnePoreConcernsLabel: string;
  generalClarityCare: string;
  stepsWord: string;
  productsWord: string;
  sessionsWkWord: string;
  logsWord: string;
  readyOnCapture: string;
  noneWord: string;
  yrsWord: string;
  removeWord: string;
  // Fitness Dashboard gender chart & metrics
  maleChartBadge: string;
  otherChartBadge: string;
  femaleChartBadge: string;
  maleDermNote: string;
  otherDermNote: string;
  femaleDermNote: string;
  malePillars: [string, string, string, string];
  otherPillars: [string, string, string, string];
  femalePillars: [string, string, string, string];
  restingBmrLabel: string;
  recoveryProteinLabel: string;
  calorieHydrationCurveTitle: string;
  calorieBurnLegend: string;
  waterLegend: string;
  targetLabel: string;
  kcalPerDayUnit: string;
  gPerDayUnit: string;
  lPerDayUnit: string;
  minShortUnit: string;
  // Camera Coach localized messages & offline analysis
  cameraPermissionError: string;
  offlineSkinSubjectPrefix: string;
  offlineSkinSafety: string;
  offlineSkinSteps: [string, string, string];
  offlineSkinWarnings: [string, string, string];
  offlineSkinHydrationTpl: string;
  offlineSkinPersonalizationTpl: string;
  offlineSkinSynergy: string;
  offlineExSubjectPrefix: string;
  offlineExSafety: string;
  offlineExSteps: [string, string, string];
  offlineExWarnings: [string, string, string];
  offlineExBreathing: string;
  offlineExPersonalizationTpl: string;
  offlineExSynergy: string;
}

export const UI_EXTRA_LABELS: Record<LanguageCode, UiExtraLabels> = {
  en: {
    namePlaceholder: 'Enter your name',
    defaultFitnessGoal: 'Tone body, boost endurance & keep sensitive skin calm',
    sessionsPerWeekHint: 'Select how many days per week you work out (choose 0 for No Exercise)',
    dayWkShort: 'day/wk',
    daysWkShort: 'days/wk',
    copyLinkBtn: 'Copy Link',
    copyPublicLinkBtn: 'Copy Public Link',
    shareWhatsappBtn: 'Share Link on WhatsApp',
    downloadHtmlBtn: 'Download BellaCare_prototipo.html (WhatsApp File)',
    languageChangedPrefix: 'Language changed to',
    chartSuffix: 'Chart',
    profileMaleBars: ['Metabolic Burn', 'Hydration Need', 'Pore Sebum Load', 'Muscle Recovery'],
    profileOtherBars: ['Metabolic Burn', 'Hydration Need', 'Pore Equilibrium', 'Holistic Recovery'],
    profileFemaleBars: ['Metabolic Burn', 'Barrier Hydration', 'Pore & Acne Calm', 'Core & Recovery'],
    litersPerDay: 'Liters / day',
    acnePoreConcernsLabel: 'Acne & Pore Concerns',
    generalClarityCare: 'General clarity & pore care',
    stepsWord: 'steps',
    productsWord: 'products',
    sessionsWkWord: 'sessions/wk',
    logsWord: 'logs',
    readyOnCapture: 'Ready on capture',
    noneWord: 'None',
    yrsWord: 'yrs',
    removeWord: 'Remove',
    maleChartBadge: 'Metabolic & Sebum-Control Chart',
    otherChartBadge: 'Custom Holistic Physiology Chart',
    femaleChartBadge: 'Hormonal-Sync & Barrier Chart',
    maleDermNote:
      'Calibrated for Male physiology: accounts for ~20% denser epidermal thickness, higher androgen-driven pore sebum output, and elevated sweat-electrolyte turnover during resistance training.',
    otherDermNote:
      'Calibrated for Custom Holistic physiology: balances adaptive metabolic expenditure with pH-neutral microbiome protection and non-comedogenic pore care.',
    femaleDermNote:
      'Calibrated for Female physiology: supports lipid-barrier hydration retention, cycle-reactive pore clarity, and lower-impact joint alignment across strength and Pilates sessions.',
    malePillars: [
      'Lean Muscle & Strength Output',
      'Sweat & Electrolyte Turnover',
      'T-Zone Pore & Sebum Control',
      'Post-Shave & Barrier Recovery',
    ],
    otherPillars: [
      'Holistic Strength & Mobility',
      'Hydration & Electrolyte Balance',
      'Microbiome & Pore Equilibrium',
      'Epidermal Barrier Resilience',
    ],
    femalePillars: [
      'Core & Postural Endurance',
      'Barrier Hydration Retention',
      'Acne & Pore Clarity Index',
      'Aerobic & Mobility Recovery',
    ],
    restingBmrLabel: 'Resting BMR',
    recoveryProteinLabel: 'Recovery Protein Target',
    calorieHydrationCurveTitle: 'Calorie & Hydration Curve (Last 4 Sessions)',
    calorieBurnLegend: 'Calorie Burn',
    waterLegend: 'Water (L)',
    targetLabel: 'Target',
    kcalPerDayUnit: 'kcal/day',
    gPerDayUnit: 'g/day',
    lPerDayUnit: 'L / day',
    minShortUnit: 'min',
    cameraPermissionError:
      'Live webcam access was not granted or no camera was detected. Use Upload Picture below or click any instant test snapshot.',
    offlineSkinSubjectPrefix: 'Facial Barrier & Pore Scan',
    offlineSkinSafety: 'Dermatological assessment complete · 100% allergy-safe & non-comedogenic protocol',
    offlineSkinSteps: [
      'Cleanse T-zone and cheeks with soothing Micellar Water (0% alcohol, 0% perfume) within 10 minutes after sweating.',
      'Press 3 drops of Hypoallergenic B5 + 4% Niacinamide Serum onto damp skin to refine pores and calm acne redness.',
      'Seal barrier hydration with oil-free Ceramide Gel-Cream and finish with non-comedogenic SPF 50+.',
    ],
    offlineSkinWarnings: [
      'Avoid touching or squeezing pores and blemishes with unwashed hands.',
      'Avoid products containing synthetic fragrances, parabens, denatured alcohol, or heavy pore-clogging oils.',
      'Strictly excluded your selected allergens:',
    ],
    offlineSkinHydrationTpl:
      'Drink {liters} Liters of water daily distributed across morning waking, workout recovery, and afternoon hydration.',
    offlineSkinPersonalizationTpl: 'Calibrated for {name} ({gender}, {age} yrs, {weight} {unit}).',
    offlineSkinSynergy:
      'Mist cool thermal spring water immediately post-workout to lower skin surface heat and prevent sebum oxidation inside pores.',
    offlineExSubjectPrefix: 'Biomechanical Form Guide',
    offlineExSafety: 'Joint alignment verified · Calibrated for your age, weight, and gender',
    offlineExSteps: [
      'Setup for {exercise}: plant feet shoulder-width apart, brace your deep core, and maintain a neutral spine.',
      'Eccentric phase: lower with a controlled 3-second tempo while tracking knees in line with your second toes.',
      'Concentric drive: press smoothly through mid-foot and heels while exhaling; avoid lower-back hyperextension.',
    ],
    offlineExWarnings: [
      'Prevent knees from caving inward (valgus collapse) under load.',
      'Do not round your upper back or hold your breath at the bottom of the movement.',
      'Place a clean microfiber towel on equipment surfaces to protect facial pores from sweat bacteria.',
    ],
    offlineExBreathing:
      'Inhale for 3 seconds on the descent, exhale forcefully for 2 seconds on the effort; sip 150 ml of water between sets.',
    offlineExPersonalizationTpl:
      'Load and tempo scaled for {name} ({gender}, {age} yrs, {weight} {unit}): 3–4 sets of 10–12 controlled reps.',
    offlineExSynergy:
      'Pat sweat gently with a clean towel without rubbing and perform your micellar pore reset within 10 minutes of finishing.',
  },
  hi: {
    namePlaceholder: 'अपना नाम दर्ज करें',
    defaultFitnessGoal: 'शरीर को फिट रखें, सहनशक्ति बढ़ाएं और संवेदनशील त्वचा को शांत रखें',
    sessionsPerWeekHint: 'सप्ताह में आप कितने दिन व्यायाम करते हैं चुनें (व्यायाम नहीं के लिए 0 चुनें)',
    dayWkShort: 'दिन/सप्ताह',
    daysWkShort: 'दिन/सप्ताह',
    copyLinkBtn: 'लिंक कॉपी करें',
    copyPublicLinkBtn: 'पब्लिक लिंक कॉपी करें',
    shareWhatsappBtn: 'WhatsApp पर लिंक साझा करें',
    downloadHtmlBtn: 'BellaCare_prototipo.html डाउनलोड करें (WhatsApp फ़ाइल)',
    languageChangedPrefix: 'भाषा बदल दी गई:',
    chartSuffix: 'चार्ट',
    profileMaleBars: ['मेटाबोलिक बर्न', 'पानी की आवश्यकता', 'पोर सीबम नियंत्रण', 'मांसपेशी रिकवरी'],
    profileOtherBars: ['मेटाबोलिक बर्न', 'पानी की आवश्यकता', 'पोर संतुलन', 'संपूर्ण रिकवरी'],
    profileFemaleBars: ['मेटाबोलिक बर्न', 'बैरियर हाइड्रेशन', 'पोर और मुंहासे नियंत्रण', 'कोर और रिकवरी'],
    litersPerDay: 'लीटर / दिन',
    acnePoreConcernsLabel: 'मुंहासे और पोर्स की चिंता',
    generalClarityCare: 'सामान्य चमक और पोर्स देखभाल',
    stepsWord: 'चरण',
    productsWord: 'उत्पाद',
    sessionsWkWord: 'सत्र/सप्ताह',
    logsWord: 'लॉग',
    readyOnCapture: 'कैप्चर के लिए तैयार',
    noneWord: 'कोई नहीं',
    yrsWord: 'वर्ष',
    removeWord: 'हटाएं',
    maleChartBadge: 'मेटाबोलिक और सीबम-नियंत्रण चार्ट',
    otherChartBadge: 'कस्टम संपूर्ण फिजियोलॉजी चार्ट',
    femaleChartBadge: 'हार्मोनल-सिंक और बैरियर चार्ट',
    maleDermNote:
      'पुरुष फिजियोलॉजी के लिए कैलिब्रेटेड: ~20% घनी एपिडर्मल परत, अधिक सीबम उत्पादन और स्ट्रेंथ ट्रेनिंग के दौरान पसीने-इलेक्ट्रोलाइट की भरपाई के अनुसार तैयार।',
    otherDermNote:
      'कस्टम समग्र फिजियोलॉजी के लिए कैलिब्रेटेड: pH-न्यूट्रल माइक्रोबायोम सुरक्षा और नॉन-कॉमेडोजेनिक पोर्स देखभाल के साथ मेटाबोलिक ऊर्जा का संतुलन।',
    femaleDermNote:
      'महिला फिजियोलॉजी के लिए कैलिब्रेटेड: लिपिड-बैरियर नमी, पोर्स की स्वच्छता और स्ट्रेंथ व पिलेट्स सत्रों के दौरान जोड़ों के सुरक्षित संरेखण का समर्थन करता है।',
    malePillars: [
      'लीन मसल और स्ट्रेंथ आउटपुट',
      'पसीना और इलेक्ट्रोलाइट संतुलन',
      'टी-ज़ोन पोर्स और सीबम नियंत्रण',
      'पोस्ट-शेव और बैरियर रिकवरी',
    ],
    otherPillars: [
      'समग्र शक्ति और लचीलापन',
      'हाइड्रेशन और इलेक्ट्रोलाइट संतुलन',
      'माइक्रोबायोम और पोर्स संतुलन',
      'त्वचा बैरियर मजबूती',
    ],
    femalePillars: [
      'कोर और पोस्चर सहनशक्ति',
      'बैरियर हाइड्रेशन संरक्षण',
      'मुंहासे और पोर्स स्वच्छता सूचकांक',
      'एरोबिक और मोबिलिटी रिकवरी',
    ],
    restingBmrLabel: 'रेस्टिंग BMR',
    recoveryProteinLabel: 'रिकवरी प्रोटीन लक्ष्य',
    calorieHydrationCurveTitle: 'कैलोरी और पानी ग्राफ (पिछले 4 सत्र)',
    calorieBurnLegend: 'कैलोरी बर्न',
    waterLegend: 'पानी (ली.)',
    targetLabel: 'लक्ष्य',
    kcalPerDayUnit: 'kcal/दिन',
    gPerDayUnit: 'ग्राम/दिन',
    lPerDayUnit: 'ली. / दिन',
    minShortUnit: 'मिनट',
    cameraPermissionError:
      'लाइव कैमरा की अनुमति नहीं मिली या कैमरा नहीं मिला। नीचे फ़ोटो अपलोड करें या कोई भी त्वरित स्नैपशॉट चुनें।',
    offlineSkinSubjectPrefix: 'चेहरे का बैरियर और पोर्स स्कैन',
    offlineSkinSafety: 'त्वचा मूल्यांकन पूर्ण · 100% एलर्जी-सुरक्षित और नॉन-कॉमेडोजेनिक प्रोटोकॉल',
    offlineSkinSteps: [
      'पसीना आने के 10 मिनट के भीतर जेंटल मिसेलर वॉटर (0% अल्कोहल, 0% परफ्यूम) से टी-ज़ोन और गाल साफ करें।',
      'पोर्स साफ रखने और लालिमा कम करने के लिए गीली त्वचा पर विटामिन B5 + 4% नियासिनमाइड सीरम की 3 बूंदें लगाएं।',
      'ऑयल-फ्री सेरामाइड जेल-क्रीम से नमी लॉक करें और नॉन-कॉमेडोजेनिक SPF 50+ सनस्क्रीन लगाएं।',
    ],
    offlineSkinWarnings: [
      'बिना धुले हाथों से चेहरे के पोर्स या दानों को छूने या दबाने से बचें।',
      'कृत्रिम सुगंध, पैराबेन्स, अल्कोहल या भारी तेल वाले उत्पादों से बचें।',
      'आपके चुने गए एलर्जी तत्व हटाए गए:',
    ],
    offlineSkinHydrationTpl:
      'प्रतिदिन {liters} लीटर पानी पिएं — सुबह उठने पर, व्यायाम के बाद और दोपहर में नियमित अंतराल पर।',
    offlineSkinPersonalizationTpl: '{name} ({gender}, {age} वर्ष, {weight} {unit}) के लिए अनुकूलित।',
    offlineSkinSynergy:
      'वर्कआउट के तुरंत बाद ठंडे थर्मल वॉटर का स्प्रे करें ताकि त्वचा का तापमान कम हो और पोर्स बंद न हों।',
    offlineExSubjectPrefix: 'बायोमेकेनिकल फॉर्म गाइड',
    offlineExSafety: 'जोड़ों का संरेखण सत्यापित · आपकी उम्र, वजन और लिंग के अनुसार अनुकूलित',
    offlineExSteps: [
      '{exercise} की शुरुआत: पैरों को कंधे की चौड़ाई पर रखें, कोर को मजबूत करें और रीढ़ सीधी रखें।',
      'नीचे जाने का चरण: 3 सेकंड में नियंत्रित गति से नीचे जाएं और घुटनों को पंजों की सीध में रखें।',
      'ऊपर आने का चरण: सांस छोड़ते हुए एड़ियों से ऊपर उठें और कमर को अत्यधिक न मोड़ें।',
    ],
    offlineExWarnings: [
      'वजन उठाते समय घुटनों को अंदर की ओर झुकने से रोकें।',
      'पीठ को गोल न करें और व्यायाम के दौरान सांस न रोकें।',
      'पसीने के बैक्टीरिया से चेहरे को बचाने के लिए साफ माइक्रोफाइबर तौलिये का उपयोग करें।',
    ],
    offlineExBreathing:
      'नीचे जाते समय 3 सेकंड सांस लें, ऊपर आते समय 2 सेकंड में सांस छोड़ें; हर सेट के बीच 150 ml पानी पिएं।',
    offlineExPersonalizationTpl:
      '{name} ({gender}, {age} वर्ष, {weight} {unit}) के लिए वजन और गति निर्धारित: 3–4 सेट, 10–12 नियंत्रित रेप्स।',
    offlineExSynergy:
      'पसीने को साफ तौलिये से हल्के से थपथपाकर पोंछें और 10 मिनट के भीतर मिसेलर वॉटर से चेहरा साफ करें।',
  },
  es: {
    namePlaceholder: 'Ingresa tu nombre',
    defaultFitnessGoal: 'Tonificar el cuerpo, mejorar resistencia y mantener la piel sensible calmada',
    sessionsPerWeekHint: 'Selecciona cuántos días a la semana entrenas (elige 0 para Sin Ejercicio)',
    dayWkShort: 'día/sem',
    daysWkShort: 'días/sem',
    copyLinkBtn: 'Copiar Enlace',
    copyPublicLinkBtn: 'Copiar Enlace Público',
    shareWhatsappBtn: 'Compartir por WhatsApp',
    downloadHtmlBtn: 'Descargar BellaCare_prototipo.html (WhatsApp)',
    languageChangedPrefix: 'Idioma cambiado a',
    chartSuffix: 'Gráfico',
    profileMaleBars: ['Quema Metabólica', 'Meta de Hidratación', 'Control de Sebo', 'Recuperación Muscular'],
    profileOtherBars: ['Quema Metabólica', 'Meta de Hidratación', 'Equilibrio de Poros', 'Recuperación Integral'],
    profileFemaleBars: ['Quema Metabólica', 'Hidratación Barrera', 'Calma de Poros y Acné', 'Core y Recuperación'],
    litersPerDay: 'Litros / día',
    acnePoreConcernsLabel: 'Acné y Poros',
    generalClarityCare: 'Claridad general y cuidado de poros',
    stepsWord: 'pasos',
    productsWord: 'productos',
    sessionsWkWord: 'sesiones/sem',
    logsWord: 'registros',
    readyOnCapture: 'Listo al capturar',
    noneWord: 'Ninguno',
    yrsWord: 'años',
    removeWord: 'Quitar',
    maleChartBadge: 'Gráfico Metabólico y Control de Sebo',
    otherChartBadge: 'Gráfico Fisiológico Integral Personalizado',
    femaleChartBadge: 'Gráfico de Sincronía Hormonal y Barrera',
    maleDermNote:
      'Calibrado para fisiología masculina: considera ~20% mayor densidad epidérmica, mayor secreción sebácea y reposición de electrolitos tras entrenamiento de fuerza.',
    otherDermNote:
      'Calibrado para fisiología holística personalizada: equilibra el gasto metabólico adaptativo con protección del microbioma y poros no comedogénicos.',
    femaleDermNote:
      'Calibrado para fisiología femenina: favorece la retención lipídica de hidratación, claridad de poros y alineación articular en fuerza y Pilates.',
    malePillars: [
      'Fuerza y Masa Muscular Magra',
      'Reposición de Sudor y Electrolitos',
      'Control de Poros y Sebo Zona-T',
      'Recuperación Post-Afeitado y Barrera',
    ],
    otherPillars: [
      'Fuerza Holística y Movilidad',
      'Equilibrio de Hidratación y Electrolitos',
      'Equilibrio de Microbioma y Poros',
      'Resiliencia de la Barrera Cutánea',
    ],
    femalePillars: [
      'Resistencia de Core y Postura',
      'Retención de Hidratación Barrera',
      'Índice de Claridad de Acné y Poros',
      'Recuperación Aeróbica y Movilidad',
    ],
    restingBmrLabel: 'TMB en Reposo',
    recoveryProteinLabel: 'Meta de Proteína',
    calorieHydrationCurveTitle: 'Curva de Calorías e Hidratación (Últimas 4 Sesiones)',
    calorieBurnLegend: 'Calorías',
    waterLegend: 'Agua (L)',
    targetLabel: 'Meta',
    kcalPerDayUnit: 'kcal/día',
    gPerDayUnit: 'g/día',
    lPerDayUnit: 'L / día',
    minShortUnit: 'min',
    cameraPermissionError:
      'No se detectó cámara o faltan permisos. Usa Subir Foto abajo o haz clic en cualquier ejemplo instantáneo.',
    offlineSkinSubjectPrefix: 'Análisis Facial y Poros',
    offlineSkinSafety: 'Evaluación dermatológica completada · Protocolo 100% libre de alérgenos y no comedogénico',
    offlineSkinSteps: [
      'Limpia la zona T y mejillas con Agua Micelar Suave (0% alcohol, 0% perfume) en los primeros 10 minutos tras sudar.',
      'Aplica 3 gotas de Sérum Hipoalergénico B5 + Niacinamida 4% sobre piel húmeda para desinflamar poros y calmar rojeces.',
      'Sella la hidratación con gel-crema de ceramidas sin aceites pesados y aplica protector solar SPF 50+.',
    ],
    offlineSkinWarnings: [
      'Evita tocar o presionar poros y granitos con las manos sin lavar.',
      'Evita productos con fragancias artificiales, parabenos, alcohol desnaturalizado o aceites comedogénicos.',
      'Excluidos tus alérgenos seleccionados:',
    ],
    offlineSkinHydrationTpl:
      'Bebe {liters} Litros de agua al día distribuidos entre la mañana, el entrenamiento y la tarde.',
    offlineSkinPersonalizationTpl: 'Personalizado para {name} ({gender}, {age} años, {weight} {unit}).',
    offlineSkinSynergy:
      'Rocía agua termal fría justo al terminar tu ejercicio para bajar la temperatura facial y proteger los poros.',
    offlineExSubjectPrefix: 'Guía Biomecánica',
    offlineExSafety: 'Alineación articular verificada · Adaptado a tu edad, peso y género',
    offlineExSteps: [
      'Posición inicial para {exercise}: coloca los pies al ancho de los hombros, activa el abdomen y mantén la columna neutral.',
      'Fase excéntrica (bajada): desciende de forma controlada durante 3 segundos alineando rodillas con la punta de los pies.',
      'Fase concéntrica (subida): impulsa desde los talones exhalando el aire sin arquear la zona lumbar.',
    ],
    offlineExWarnings: [
      'Evita que las rodillas colapsen hacia adentro durante el esfuerzo.',
      'No contengas la respiración ni encorves la espalda superior.',
      'Usa una toalla limpia de microfibra en el equipo para proteger tus poros del sudor.',
    ],
    offlineExBreathing:
      'Inhala profundo en 3 segundos al bajar, exhala firme en 2 segundos al subir; toma 150 ml de agua entre series.',
    offlineExPersonalizationTpl:
      'Carga y volumen ajustados para {name} ({gender}, {age} años, {weight} {unit}): 3–4 series de 10–12 repeticiones controladas.',
    offlineExSynergy:
      'Seca el sudor a toques suaves sin frotar y realiza tu limpieza micelar dentro de los 10 minutos posteriores.',
  },
  fr: {
    namePlaceholder: 'Entrez votre nom',
    defaultFitnessGoal: 'Tonifier le corps, renforcer l’endurance et apaiser la peau sensible',
    sessionsPerWeekHint: 'Choisissez le nombre de jours d’entraînement par semaine (0 pour Sans Exercice)',
    dayWkShort: 'j/sem',
    daysWkShort: 'j/sem',
    copyLinkBtn: 'Copier le lien',
    copyPublicLinkBtn: 'Copier le lien public',
    shareWhatsappBtn: 'Partager sur WhatsApp',
    downloadHtmlBtn: 'Télécharger BellaCare_prototipo.html (WhatsApp)',
    languageChangedPrefix: 'Langue modifiée en',
    chartSuffix: 'Graphique',
    profileMaleBars: ['Dépense Métabolique', 'Besoin Hydratation', 'Charge Sébum Pores', 'Récupération Musculaire'],
    profileOtherBars: ['Dépense Métabolique', 'Besoin Hydratation', 'Équilibre des Pores', 'Récupération Holistique'],
    profileFemaleBars: ['Dépense Métabolique', 'Hydratation Barrière', 'Calme Pores & Acné', 'Core & Récupération'],
    litersPerDay: 'Litres / jour',
    acnePoreConcernsLabel: 'Acné et Pores',
    generalClarityCare: 'Éclat général et soin des pores',
    stepsWord: 'étapes',
    productsWord: 'produits',
    sessionsWkWord: 'séances/sem',
    logsWord: 'entrées',
    readyOnCapture: 'Prêt à la capture',
    noneWord: 'Aucun',
    yrsWord: 'ans',
    removeWord: 'Retirer',
    maleChartBadge: 'Graphique Métabolique & Sébo-Régulation',
    otherChartBadge: 'Graphique Physiologique Holistique',
    femaleChartBadge: 'Graphique Hormonal & Barrière Cutanée',
    maleDermNote:
      'Calibré pour la physiologie masculine : tient compte d’un épiderme plus dense (~20 %), d’une production sébacée accrue et de la perte d’électrolytes à l’effort.',
    otherDermNote:
      'Calibré pour une physiologie holistique : équilibre la dépense métabolique, la protection du microbiome au pH neutre et le soin non comédogène des pores.',
    femaleDermNote:
      'Calibré pour la physiologie féminine : soutient l’hydratation de la barrière lipidique, la netteté des pores et l’alignement articulaire en renforcement et Pilates.',
    malePillars: [
      'Force & Masse Musculaire',
      'Renouvellement Sueur & Électrolytes',
      'Contrôle Sébum Zone T',
      'Récupération Barrière Post-Rasage',
    ],
    otherPillars: [
      'Force Holistique & Mobilité',
      'Équilibre Hydratation & Électrolytes',
      'Équilibre Microbiome & Pores',
      'Résilience de la Barrière Cutanée',
    ],
    femalePillars: [
      'Endurance Core & Posture',
      'Rétention Hydratation Barrière',
      'Indice Netteté Acné & Pores',
      'Récupération Aérobie & Mobilité',
    ],
    restingBmrLabel: 'MB au Repos',
    recoveryProteinLabel: 'Objectif Protéines',
    calorieHydrationCurveTitle: 'Courbe Calories & Hydratation (4 Dernières Séances)',
    calorieBurnLegend: 'Calories',
    waterLegend: 'Eau (L)',
    targetLabel: 'Cible',
    kcalPerDayUnit: 'kcal/jour',
    gPerDayUnit: 'g/jour',
    lPerDayUnit: 'L / jour',
    minShortUnit: 'min',
    cameraPermissionError:
      'Accès caméra refusé ou introuvable. Importez une photo ci-dessous ou cliquez sur un aperçu instantané.',
    offlineSkinSubjectPrefix: 'Analyse Barrière & Pores',
    offlineSkinSafety: 'Évaluation dermatologique terminée · Protocole 100 % sans allergènes et non comédogène',
    offlineSkinSteps: [
      'Nettoyez la zone T et les joues à l’Eau Micellaire Douce (0 % alcool, 0 % parfum) dans les 10 minutes après la transpiration.',
      'Appliquez 3 gouttes de Sérum B5 + Niacinamide 4 % sur peau humide pour resserrer les pores et calmer les rougeurs.',
      'Scellez l’hydratation avec un gel-crème aux céramides sans huile lourde puis appliquez un SPF 50+ non comédogène.',
    ],
    offlineSkinWarnings: [
      'Évitez de toucher ou presser les pores et imperfections avec des mains non lavées.',
      'Évitez les parfums synthétiques, parabènes, alcools dénaturés et huiles occlusives.',
      'Allergènes strictement exclus :',
    ],
    offlineSkinHydrationTpl:
      'Buvez {liters} Litres d’eau par jour répartis entre le réveil, la séance de sport et l’après-midi.',
    offlineSkinPersonalizationTpl: 'Calibré pour {name} ({gender}, {age} ans, {weight} {unit}).',
    offlineSkinSynergy:
      'Vaporisez de l’eau thermale fraîche juste après le sport pour apaiser la chaleur cutanée et protéger les pores.',
    offlineExSubjectPrefix: 'Guide Biomécanique',
    offlineExSafety: 'Alignement articulaire vérifié · Adapté à votre âge, poids et genre',
    offlineExSteps: [
      'Position pour {exercise} : pieds largeur d’épaules, gainage abdominal actif et colonne neutre.',
      'Descente contrôlée : 3 secondes en gardant les genoux alignés avec les orteils.',
      'Montée dynamique : poussez dans les talons en expirant sans cambrer le bas du dos.',
    ],
    offlineExWarnings: [
      'Évitez que les genoux ne rentrent vers l’intérieur sous charge.',
      'Ne bloquez pas votre respiration et gardez le dos droit.',
      'Placez une serviette microfibre propre sur l’équipement pour protéger vos pores.',
    ],
    offlineExBreathing:
      'Inspirez 3 secondes à la descente, expirez fermement 2 secondes à l’effort ; buvez 150 ml d’eau entre les séries.',
    offlineExPersonalizationTpl:
      'Charge adaptée pour {name} ({gender}, {age} ans, {weight} {unit}) : 3–4 séries de 10–12 répétitions contrôlées.',
    offlineExSynergy:
      'Tamponnez la sueur sans frotter et réalisez le nettoyage micellaire dans les 10 minutes.',
  },
  de: {
    namePlaceholder: 'Namen eingeben',
    defaultFitnessGoal: 'Körper straffen, Ausdauer steigern & empfindliche Haut beruhigen',
    sessionsPerWeekHint: 'Wähle, wie viele Tage pro Woche du trainierst (0 für Kein Training)',
    dayWkShort: 'Tag/Wo.',
    daysWkShort: 'Tage/Wo.',
    copyLinkBtn: 'Link kopieren',
    copyPublicLinkBtn: 'Öffentlichen Link kopieren',
    shareWhatsappBtn: 'Per WhatsApp teilen',
    downloadHtmlBtn: 'BellaCare_prototipo.html herunterladen (WhatsApp)',
    languageChangedPrefix: 'Sprache geändert auf',
    chartSuffix: 'Diagramm',
    profileMaleBars: ['Stoffwechselumsatz', 'Flüssigkeitsbedarf', 'Poren-Talg-Last', 'Muskelregeneration'],
    profileOtherBars: ['Stoffwechselumsatz', 'Flüssigkeitsbedarf', 'Poren-Balance', 'Ganzheitliche Erholung'],
    profileFemaleBars: ['Stoffwechselumsatz', 'Barriere-Feuchtigkeit', 'Poren- & Akne-Ruhe', 'Core & Erholung'],
    litersPerDay: 'Liter / Tag',
    acnePoreConcernsLabel: 'Akne & Poren',
    generalClarityCare: 'Allgemeine Klarheit & Porenpflege',
    stepsWord: 'Schritte',
    productsWord: 'Produkte',
    sessionsWkWord: 'Einheiten/Wo.',
    logsWord: 'Einträge',
    readyOnCapture: 'Bereit bei Aufnahme',
    noneWord: 'Keine',
    yrsWord: 'Jahre',
    removeWord: 'Entfernen',
    maleChartBadge: 'Stoffwechsel- & Talg-Kontroll-Diagramm',
    otherChartBadge: 'Ganzheitliches Physiologie-Diagramm',
    femaleChartBadge: 'Hormon-Sync- & Hautbarriere-Diagramm',
    maleDermNote:
      'Kalibriert für männliche Physiologie: berücksichtigt ~20 % dichtere Epidermis, höhere Talgproduktion und erhöhten Elektrolytverlust beim Krafttraining.',
    otherDermNote:
      'Kalibriert für ganzheitliche Physiologie: balanciert Energieumsatz, pH-neutralen Mikrobiomschutz und nicht komedogene Porenpflege.',
    femaleDermNote:
      'Kalibriert für weibliche Physiologie: stärkt die Lipidbarriere-Feuchtigkeit, Porenklarheit und gelenkschonende Ausrichtung bei Kraft- und Pilates-Einheiten.',
    malePillars: [
      'Muskelkraft & Leistungsoutput',
      'Schweiß- & Elektrolyt-Ausgleich',
      'T-Zone Poren- & Talgkontrolle',
      'After-Shave & Barriereschutz',
    ],
    otherPillars: [
      'Ganzheitliche Kraft & Mobilität',
      'Hydratation & Elektrolyt-Balance',
      'Mikrobiom- & Porengleichgewicht',
      'Hautbarriere-Widerstandskraft',
    ],
    femalePillars: [
      'Core- & Haltungsausdauer',
      'Barriere-Feuchtigkeitsspeicherung',
      'Akne- & Porenklarheits-Index',
      'Ausdauer- & Mobilitäts-Erholung',
    ],
    restingBmrLabel: 'Grundumsatz (BMR)',
    recoveryProteinLabel: 'Proteinziel',
    calorieHydrationCurveTitle: 'Kalorien- & Wasserkurve (Letzte 4 Einheiten)',
    calorieBurnLegend: 'Kalorien',
    waterLegend: 'Wasser (L)',
    targetLabel: 'Ziel',
    kcalPerDayUnit: 'kcal/Tag',
    gPerDayUnit: 'g/Tag',
    lPerDayUnit: 'L / Tag',
    minShortUnit: 'Min.',
    cameraPermissionError:
      'Kamerazugriff nicht erteilt oder keine Kamera erkannt. Lade unten ein Foto hoch oder nutze eine Testaufnahme.',
    offlineSkinSubjectPrefix: 'Gesichtsbarriere- & Porenscan',
    offlineSkinSafety: 'Dermatologische Auswertung abgeschlossen · 100 % allergiefreies & nicht komedogenes Protokoll',
    offlineSkinSteps: [
      'Reinige T-Zone und Wangen innerhalb von 10 Minuten nach dem Schwitzen mit sanftem Mizellenwasser (0 % Alkohol, 0 % Parfüm).',
      'Drücke 3 Tropfen hypoallergenes B5 + 4 % Niacinamid-Serum auf leicht feuchte Haut, um Poren zu verfeinern.',
      'Versiegle die Feuchtigkeit mit ölfreier Ceramid-Gelcreme und schütze mit nicht komedogenem LSF 50+.',
    ],
    offlineSkinWarnings: [
      'Berühre oder drücke Poren und Unreinheiten nicht mit ungewaschenen Händen.',
      'Meide synthetische Duftstoffe, Parabene, Alkohol und schwere porenverstopfende Öle.',
      'Ausgeschlossene Allergene:',
    ],
    offlineSkinHydrationTpl:
      'Trinke täglich {liters} Liter Wasser verteilt auf den Morgen, das Training und den Nachmittag.',
    offlineSkinPersonalizationTpl: 'Abgestimmt auf {name} ({gender}, {age} Jahre, {weight} {unit}).',
    offlineSkinSynergy:
      'Sprühe direkt nach dem Sport kühles Thermalwasser auf, um die Hauttemperatur zu senken und Poren zu schützen.',
    offlineExSubjectPrefix: 'Biomechanik-Formguide',
    offlineExSafety: 'Gelenkausrichtung geprüft · Kalibriert auf Alter, Gewicht und Geschlecht',
    offlineExSteps: [
      'Ausgangsposition für {exercise}: Füße schulterbreit, Core aktiv anspannen, Wirbelsäule neutral halten.',
      'Abwärtsbewegung: kontrolliert über 3 Sekunden absenken, Knie in Richtung der Zehenspitzen führen.',
      'Aufwärtsbewegung: kraftvoll über die Fersen ausatmen und aufrichten, ohne ins Hohlkreuz zu fallen.',
    ],
    offlineExWarnings: [
      'Verhindere ein Einknicken der Knie nach innen unter Belastung.',
      'Halte den oberen Rücken gerade und atme gleichmäßig weiter.',
      'Lege ein sauberes Mikrofasertuch auf Geräte, um deine Gesichtsporen zu schützen.',
    ],
    offlineExBreathing:
      '3 Sekunden einatmen beim Absenken, 2 Sekunden kräftig ausatmen beim Drücken; 150 ml Wasser zwischen Sätzen trinken.',
    offlineExPersonalizationTpl:
      'Belastung abgestimmt für {name} ({gender}, {age} Jahre, {weight} {unit}): 3–4 Sätze à 10–12 kontrollierte Wdh.',
    offlineExSynergy:
      'Schweiß sanft abtupfen statt reiben und innerhalb von 10 Minuten mit Mizellenwasser reinigen.',
  },
  ja: {
    namePlaceholder: 'お名前を入力してください',
    defaultFitnessGoal: '体を引き締め、持久力を高めながら敏感肌を健やかに保つ',
    sessionsPerWeekHint: '1週間の運動日数を選択してください（運動しない場合は0）',
    dayWkShort: '日/週',
    daysWkShort: '日/週',
    copyLinkBtn: 'リンクをコピー',
    copyPublicLinkBtn: '公開リンクをコピー',
    shareWhatsappBtn: 'WhatsAppで共有',
    downloadHtmlBtn: 'BellaCare_prototipo.html を保存（WhatsApp用）',
    languageChangedPrefix: '言語を変更しました：',
    chartSuffix: 'チャート',
    profileMaleBars: ['代謝消費', '水分必要量', '毛穴皮脂ケア', '筋肉リカバリー'],
    profileOtherBars: ['代謝消費', '水分必要量', '毛穴バランス', '総合リカバリー'],
    profileFemaleBars: ['代謝消費', 'バリア保湿', '毛穴・ニキビ鎮静', '体幹＆回復'],
    litersPerDay: 'リットル / 日',
    acnePoreConcernsLabel: 'ニキビ・毛穴の悩み',
    generalClarityCare: '透明感と毛穴ケア',
    stepsWord: 'ステップ',
    productsWord: '製品',
    sessionsWkWord: '回/週',
    logsWord: '件の記録',
    readyOnCapture: '撮影後に反映',
    noneWord: 'なし',
    yrsWord: '歳',
    removeWord: '削除',
    maleChartBadge: '代謝＆皮脂コントロールチャート',
    otherChartBadge: 'カスタム総合フィジオロジーチャート',
    femaleChartBadge: 'ホルモン調和＆バリアチャート',
    maleDermNote:
      '男性の生理特性に合わせて調整：厚みのある角質層、活発な皮脂分泌、筋トレ時の発汗・電解質バランスを考慮しています。',
    otherDermNote:
      '総合フィジオロジーに合わせて調整：柔軟な代謝消費と弱酸性マイクロバイオーム保護、ノンコメド毛穴ケアを両立します。',
    femaleDermNote:
      '女性の生理特性に合わせて調整：脂質バリアの水分保持、周期的な毛穴ケア、筋力・ピラティスでの関節負担軽減をサポートします。',
    malePillars: [
      '筋力・引き締め出力',
      '発汗＆電解質バランス',
      'Tゾーン毛穴・皮脂ケア',
      'シェービング後バリア回復',
    ],
    otherPillars: [
      '総合筋力＆モビリティ',
      '水分＆電解質バランス',
      'マイクロバイオーム＆毛穴調和',
      '肌バリア回復力',
    ],
    femalePillars: [
      '体幹＆姿勢持久力',
      'バリア水分保持力',
      'ニキビ・毛穴クリア指数',
      '有酸素＆柔軟リカバリー',
    ],
    restingBmrLabel: '基礎代謝 (BMR)',
    recoveryProteinLabel: '推奨タンパク質',
    calorieHydrationCurveTitle: '消費カロリー＆水分推移（直近4回）',
    calorieBurnLegend: '消費カロリー',
    waterLegend: '水分 (L)',
    targetLabel: '目標',
    kcalPerDayUnit: 'kcal/日',
    gPerDayUnit: 'g/日',
    lPerDayUnit: 'L / 日',
    minShortUnit: '分',
    cameraPermissionError:
      'カメラ権限が許可されていないか、カメラが見つかりません。下の「写真をアップロード」またはサンプルスナップをご利用ください。',
    offlineSkinSubjectPrefix: 'フェイスバリア＆毛穴スキャン',
    offlineSkinSafety: '皮膚科学チェック完了 · 100%アレルギー配慮＆ノンコメドジェニック処方',
    offlineSkinSteps: [
      '発汗後10分以内に、無香料・アルコールフリーのミセラーウォーターでTゾーンと頬をやさしく拭き取ります。',
      '洗顔後の潤った肌に低刺激B5＋ナイアシンアミド4%セラムを3滴なじませ、毛穴と赤みを落ち着かせます。',
      'オイルフリーのセラミド保湿ジェルで潤いを閉じ込め、ノンコメドSPF50+で仕上げます。',
    ],
    offlineSkinWarnings: [
      '洗っていない手で顔や毛穴・ニキビに触れたり潰したりしないでください。',
      '合成香料・パラベン・変性アルコール・毛穴を詰まらせる重いオイル配合製品を避けてください。',
      '除外済みのアレルゲン：',
    ],
    offlineSkinHydrationTpl:
      '1日 {liters} リットルの水分を起床時・運動後・午後に分けてこまめに補給してください。',
    offlineSkinPersonalizationTpl: '{name}様（{gender}・{age}歳・{weight} {unit}）に合わせて調整済み。',
    offlineSkinSynergy:
      '運動直後に冷たい温泉水ミストを吹きかけて肌表面の温度を下げ、毛穴の皮脂酸化を防ぎましょう。',
    offlineExSubjectPrefix: 'フォーム＆動作ガイド',
    offlineExSafety: '関節アライメント確認済み · 年齢・体重・性別に合わせて最適化',
    offlineExSteps: [
      '{exercise} のセットアップ：足を肩幅に開き、体幹を引き締め背骨をまっすぐに保ちます。',
      '下ろす動作：3秒かけてゆっくりコントロールし、膝とつま先の向きを揃えます。',
      '上げる動作：息を吐きながらかかとで地面を押し、腰を反らせずに元の姿勢へ戻ります。',
    ],
    offlineExWarnings: [
      '負荷がかかった際に膝が内側へ倒れないよう意識してください。',
      '背中を丸めたり、動作中に呼吸を止めたりしないでください。',
      '汗の雑菌から毛穴を守るため、器具には清潔なマイクロファイバータオルを使用してください。',
    ],
    offlineExBreathing:
      '下ろす時に3秒かけて吸い、上げる時に2秒で力強く吐きます。セット間に150mlの水分補給を行いましょう。',
    offlineExPersonalizationTpl:
      '{name}様（{gender}・{age}歳・{weight} {unit}）向けの負荷設定：3〜4セット × 10〜12回。',
    offlineExSynergy:
      'こすらず清潔なタオルで汗を優しく押さえ、終了後10分以内にミセラー洗顔を行ってください。',
  },
  pt: {
    namePlaceholder: 'Digite seu nome',
    defaultFitnessGoal: 'Tonificar o corpo, aumentar a resistência e manter a pele sensível calma',
    sessionsPerWeekHint: 'Escolha quantos dias por semana você treina (0 para Sem Exercício)',
    dayWkShort: 'dia/sem',
    daysWkShort: 'dias/sem',
    copyLinkBtn: 'Copiar Link',
    copyPublicLinkBtn: 'Copiar Link Público',
    shareWhatsappBtn: 'Compartilhar no WhatsApp',
    downloadHtmlBtn: 'Baixar BellaCare_prototipo.html (WhatsApp)',
    languageChangedPrefix: 'Idioma alterado para',
    chartSuffix: 'Gráfico',
    profileMaleBars: ['Queima Metabólica', 'Meta de Hidratação', 'Controle de Oleosidade', 'Recuperação Muscular'],
    profileOtherBars: ['Queima Metabólica', 'Meta de Hidratação', 'Equilíbrio dos Poros', 'Recuperação Holística'],
    profileFemaleBars: ['Queima Metabólica', 'Hidratação Barreira', 'Calma de Poros e Acne', 'Core e Recuperação'],
    litersPerDay: 'Litros / dia',
    acnePoreConcernsLabel: 'Acne e Poros',
    generalClarityCare: 'Clareza geral e cuidado dos poros',
    stepsWord: 'passos',
    productsWord: 'produtos',
    sessionsWkWord: 'sessões/sem',
    logsWord: 'registros',
    readyOnCapture: 'Pronto na captura',
    noneWord: 'Nenhum',
    yrsWord: 'anos',
    removeWord: 'Remover',
    maleChartBadge: 'Gráfico Metabólico e Controle de Oleosidade',
    otherChartBadge: 'Gráfico Fisiológico Holístico',
    femaleChartBadge: 'Gráfico Hormonal e Barreira Cutânea',
    maleDermNote:
      'Calibrado para fisiologia masculina: considera epiderme ~20% mais densa, maior produção sebácea e reposição de eletrólitos em treinos de força.',
    otherDermNote:
      'Calibrado para fisiologia holística: equilibra gasto metabólico, proteção do microbioma em pH neutro e poros livres de obstrução.',
    femaleDermNote:
      'Calibrado para fisiologia feminina: apoia retenção de hidratação lipídica, clareza dos poros e alinhamento articular em força e Pilates.',
    malePillars: [
      'Força e Massa Muscular Magra',
      'Reposição de Suor e Eletrólitos',
      'Controle de Poros e Zona T',
      'Recuperação Pós-Barba e Barreira',
    ],
    otherPillars: [
      'Força Holística e Mobilidade',
      'Equilíbrio Hídrico e Eletrólitos',
      'Equilíbrio Microbioma e Poros',
      'Resiliência da Barreira Cutânea',
    ],
    femalePillars: [
      'Resistência do Core e Postura',
      'Retenção de Hidratação Barreira',
      'Índice de Clareza Acne e Poros',
      'Recuperação Aeróbica e Mobilidade',
    ],
    restingBmrLabel: 'TMB em Repouso',
    recoveryProteinLabel: 'Meta de Proteína',
    calorieHydrationCurveTitle: 'Curva de Calorias e Água (Últimas 4 Sessões)',
    calorieBurnLegend: 'Calorias',
    waterLegend: 'Água (L)',
    targetLabel: 'Meta',
    kcalPerDayUnit: 'kcal/dia',
    gPerDayUnit: 'g/dia',
    lPerDayUnit: 'L / dia',
    minShortUnit: 'min',
    cameraPermissionError:
      'Acesso à câmera não concedido ou câmera não detectada. Use Enviar Foto abaixo ou clique em uma captura de teste.',
    offlineSkinSubjectPrefix: 'Análise Facial e de Poros',
    offlineSkinSafety: 'Avaliação dermatológica concluída · Protocolo 100% hipoalergênico e não comedogênico',
    offlineSkinSteps: [
      'Limpe a zona T e bochechas com Água Micelar Suave (0% álcool, 0% perfume) em até 10 minutos após suar.',
      'Aplique 3 gotas de Sérum Hipoalergênico B5 + Niacinamida 4% na pele úmida para acalmar poros e vermelhidão.',
      'Sele a hidratação com gel-creme de ceramidas livre de óleo e finalize com FPS 50+ não comedogênico.',
    ],
    offlineSkinWarnings: [
      'Evite tocar ou espremer espinhas e poros com as mãos sem lavar.',
      'Evite fragrâncias sintéticas, parabenos, álcool desnaturado e óleos pesados.',
      'Alérgenos excluídos com rigor:',
    ],
    offlineSkinHydrationTpl:
      'Beba {liters} Litros de água por dia distribuídos entre o despertar, o treino e a tarde.',
    offlineSkinPersonalizationTpl: 'Calibrado para {name} ({gender}, {age} anos, {weight} {unit}).',
    offlineSkinSynergy:
      'Borrife água termal fria logo após o exercício para reduzir o calor facial e proteger os poros.',
    offlineExSubjectPrefix: 'Guia Biomecânico',
    offlineExSafety: 'Alinhamento articular verificado · Adaptado para sua idade, peso e gênero',
    offlineExSteps: [
      'Posição inicial para {exercise}: pés na largura dos ombros, abdômen firme e coluna neutra.',
      'Fase excêntrica: desça em 3 segundos controlados mantendo os joelhos alinhados aos pés.',
      'Fase concêntrica: empurre pelos calcanhares expirando sem arquear a lombar.',
    ],
    offlineExWarnings: [
      'Evite que os joelhos dobrem para dentro sob carga.',
      'Não prenda a respiração nem curve as costas durante o movimento.',
      'Use uma toalha limpa de microfibra nos aparelhos para proteger os poros.',
    ],
    offlineExBreathing:
      'Inspire por 3 segundos na descida, expire firme em 2 segundos na subida; beba 150 ml de água entre séries.',
    offlineExPersonalizationTpl:
      'Carga calibrada para {name} ({gender}, {age} anos, {weight} {unit}): 3–4 séries de 10–12 reps controladas.',
    offlineExSynergy:
      'Seque o suor com leves batidinhas sem esfregar e faça a limpeza micelar em até 10 minutos.',
  },
  ar: {
    namePlaceholder: 'أدخل اسمك الكامل',
    defaultFitnessGoal: 'شد الجسم، زيادة التحمل والحفاظ على هدوء البشرة الحساسة',
    sessionsPerWeekHint: 'اختر عدد أيام التمرين في الأسبوع (اختر 0 لبدون تمرين)',
    dayWkShort: 'يوم/أسبوع',
    daysWkShort: 'أيام/أسبوع',
    copyLinkBtn: 'نسخ الرابط',
    copyPublicLinkBtn: 'نسخ الرابط العام',
    shareWhatsappBtn: 'مشاركة عبر واتساب',
    downloadHtmlBtn: 'تحميل BellaCare_prototipo.html (ملف واتساب)',
    languageChangedPrefix: 'تم تغيير اللغة إلى',
    chartSuffix: 'مخطط',
    profileMaleBars: ['الحرق الأيضي', 'احتياج الماء', 'توازن دهون المسام', 'تعافي العضلات'],
    profileOtherBars: ['الحرق الأيضي', 'احتياج الماء', 'توازن المسام', 'التعافي الشامل'],
    profileFemaleBars: ['الحرق الأيضي', 'ترطيب الحاجز', 'تهدئة المسام وحب الشباب', 'الجذع والتعافي'],
    litersPerDay: 'لتر / يوم',
    acnePoreConcernsLabel: 'مشاكل حب الشباب والمسام',
    generalClarityCare: 'صفاء البشرة والعناية بالمسام',
    stepsWord: 'خطوات',
    productsWord: 'منتجات',
    sessionsWkWord: 'جلسات/أسبوع',
    logsWord: 'سجلات',
    readyOnCapture: 'جاهز عند الالتقاط',
    noneWord: 'لا يوجد',
    yrsWord: 'سنة',
    removeWord: 'إزالة',
    maleChartBadge: 'مخطط الأيض والتحكم بالدهون',
    otherChartBadge: 'مخطط الفسيولوجيا الشامل المخصص',
    femaleChartBadge: 'مخطط التوازن الهرموني وحاجز البشرة',
    maleDermNote:
      'معاير للفسيولوجيا الذكورية: يراعي سماكة البشرة الأعلى بنسبة ~20%، إفراز الدهون وتجديد السوائل والأملاح أثناء تمارين المقاومة.',
    otherDermNote:
      'معاير للفسيولوجيا الشاملة: يوازن بين حرق السعرات وحماية الميكروبيوم المتعادل والعناية غير السادة للمسام.',
    femaleDermNote:
      'معاير للفسيولوجيا الأنثوية: يدعم احتفاظ حاجز البشرة بالترطيب ونقاء المسام وسلامة المفاصل أثناء القوة والبيلاتس.',
    malePillars: [
      'القوة والكتلة العضلية',
      'توازن العرق والأملاح',
      'التحكم بدهون ومسام المنطقة T',
      'تعافي الحاجز بعد الحلاقة',
    ],
    otherPillars: [
      'القوة الشاملة والمرونة',
      'توازن الترطيب والأملاح',
      'توازن الميكروبيوم والمسام',
      'متانة حاجز البشرة',
    ],
    femalePillars: [
      'تحمل الجذع والقوام',
      'حفظ ترطيب الحاجز الجلدي',
      'مؤشر صفاء حب الشباب والمسام',
      'التعافي الهوائي والمرونة',
    ],
    restingBmrLabel: 'الأيض الأساسي (BMR)',
    recoveryProteinLabel: 'هدف البروتين اليومي',
    calorieHydrationCurveTitle: 'منحنى السعرات والماء (آخر 4 جلسات)',
    calorieBurnLegend: 'حرق السعرات',
    waterLegend: 'الماء (لتر)',
    targetLabel: 'الهدف',
    kcalPerDayUnit: 'سعرة/يوم',
    gPerDayUnit: 'غ/يوم',
    lPerDayUnit: 'لتر / يوم',
    minShortUnit: 'دقيقة',
    cameraPermissionError:
      'لم يتم منح إذن الكاميرا أو لم يتم العثور عليها. استخدم رفع صورة أدناه أو اختر لقطة تجريبية.',
    offlineSkinSubjectPrefix: 'فحص حاجز الوجه والمسام',
    offlineSkinSafety: 'اكتمل التقييم الجلدي · بروتوكول خالٍ 100% من مسببات الحساسية ولا يسد المسام',
    offlineSkinSteps: [
      'نظف المنطقة T والخدين بماء ميسيلار لطيف (0% كحول، 0% عطور) خلال 10 دقائق بعد التعرق.',
      'ضع 3 قطرات من سيروم B5 + نياسيناميد 4% على بشرة رطبة لتنقية المسام وتهدئة الاحمرار.',
      'احفظ الترطيب بجل-كريم السيراميد الخالي من الزيوت وأنهِ بواقي شمس SPF 50+ لا يسد المسام.',
    ],
    offlineSkinWarnings: [
      'تجنب لمس أو عصر المسام والحبوب بيدين غير مغسولتين.',
      'تجنب العطور الصناعية والبارابين والكحول والزيوت الثقيلة السادة للمسام.',
      'تم استبعاد مسببات الحساسية المختارة:',
    ],
    offlineSkinHydrationTpl: 'اشرب {liters} لتر من الماء يومياً موزعة بين الصباح والتمرين وبعد الظهر.',
    offlineSkinPersonalizationTpl: 'معاير لـ {name} ({gender}، {age} سنة، {weight} {unit}).',
    offlineSkinSynergy: 'رش ماءً حرارياً بارداً بعد التمرين مباشرة لخفض حرارة البشرة وحماية المسام.',
    offlineExSubjectPrefix: 'دليل الأداء الحركي',
    offlineExSafety: 'تم التحقق من استقامة المفاصل · معاير لعمرك ووزنك وجنسك',
    offlineExSteps: [
      'وضعية البداية لـ {exercise}: باعد القدمين بعرض الكتفين، شد الجذع وحافظ على استقامة العمود الفقري.',
      'مرحلة النزول: انزل ببطء خلال 3 ثوانٍ مع محاذاة الركبتين باتجاه أصابع القدمين.',
      'مرحلة الصعود: ادفع بثبات عبر الكعبين مع الزفير دون تقوس أسفل الظهر.',
    ],
    offlineExWarnings: [
      'امنع ميلان الركبتين للداخل أثناء التمرين.',
      'لا تحبس أنفاسك ولا تقوّس أعلى الظهر.',
      'استخدم منشفة مايكروفايبر نظيفة على الأجهزة لحماية مسام الوجه.',
    ],
    offlineExBreathing: 'شهيق لمدة 3 ثوانٍ عند النزول، زفير قوي لمدة ثانيتين عند الصعود، واشرب 150 مل ماء بين المجموعات.',
    offlineExPersonalizationTpl:
      'الحمل والإيقاع مخصصان لـ {name} ({gender}، {age} سنة، {weight} {unit}): 3–4 مجموعات × 10–12 تكراراً.',
    offlineExSynergy: 'جفف العرق بالتربيت اللطيف دون فرك ونظف المسام بماء الميسيلار خلال 10 دقائق.',
  },
  ur: {
    namePlaceholder: 'اپنا نام درج کریں',
    defaultFitnessGoal: 'جسم کو فٹ رکھیں، طاقت بڑھائیں اور حساس جلد کو پرسکون رکھیں',
    sessionsPerWeekHint: 'منتخب کریں کہ آپ ہفتے میں کتنے دن ورزش کرتے ہیں (کوئی ورزش نہیں کے لیے 0)',
    dayWkShort: 'دن/ہفتہ',
    daysWkShort: 'دن/ہفتہ',
    copyLinkBtn: 'لنک کاپی کریں',
    copyPublicLinkBtn: 'پبلک لنک کاپی کریں',
    shareWhatsappBtn: 'واٹس ایپ پر شیئر کریں',
    downloadHtmlBtn: 'BellaCare_prototipo.html ڈاؤن لوڈ کریں (واٹس ایپ)',
    languageChangedPrefix: 'زبان تبدیل ہو گئی:',
    chartSuffix: 'چارٹ',
    profileMaleBars: ['میٹابولک برن', 'پانی کی ضرورت', 'مسام سیبم کنٹرول', 'مسلز ریکوری'],
    profileOtherBars: ['میٹابولک برن', 'پانی کی ضرورت', 'مسام کا توازن', 'مکمل ریکوری'],
    profileFemaleBars: ['میٹابولک برن', 'بیریئر ہائیڈریشن', 'مسام اور ایکنی سکون', 'کور اور ریکوری'],
    litersPerDay: 'لیٹر / دن',
    acnePoreConcernsLabel: 'ایکنی اور مسام کے مسائل',
    generalClarityCare: 'جلد کی صفائی اور مسام کی دیکھ بھال',
    stepsWord: 'مراحل',
    productsWord: 'مصنوعات',
    sessionsWkWord: 'سیشن/ہفتہ',
    logsWord: 'اندراجات',
    readyOnCapture: 'تصویر کے بعد تیار',
    noneWord: 'کوئی نہیں',
    yrsWord: 'سال',
    removeWord: 'ہٹائیں',
    maleChartBadge: 'میٹابولک اور سیبم کنٹرول چارٹ',
    otherChartBadge: 'مکمل ہولسٹک فزیالوجی چارٹ',
    femaleChartBadge: 'ہارمونل سنک اور بیریئر چارٹ',
    maleDermNote:
      'مردانہ فزیالوجی کے مطابق: ~20% گھنی جلد کی تہہ، زیادہ سیبم اور ویٹ ٹریننگ کے دوران پسینے و الیکٹرولائٹس کی بحالی کے لیے مرتب۔',
    otherDermNote:
      'مکمل فزیالوجی کے مطابق: متوازن کیلوریز، pH نیوٹرل مائیکروبایوم تحفظ اور مسام بند نہ کرنے والی دیکھ بھال۔',
    femaleDermNote:
      'خواتین کی فزیالوجی کے مطابق: جلد کی نمی، مسام کی صفائی اور اسٹرینتھ و پیلاٹس میں جوڑوں کے تحفظ کے لیے مرتب۔',
    malePillars: [
      'لین مسل اور طاقت',
      'پسینہ اور الیکٹرولائٹ توازن',
      'ٹی زون مسام اور سیبم کنٹرول',
      'شیو کے بعد بیریئر ریکوری',
    ],
    otherPillars: [
      'مکمل طاقت اور لچک',
      'پانی اور الیکٹرولائٹ توازن',
      'مائیکروبایوم اور مسام توازن',
      'جلد کے بیریئر کی مضبوطی',
    ],
    femalePillars: [
      'کور اور پوسچر کی طاقت',
      'بیریئر ہائیڈریشن کا تحفظ',
      'ایکنی اور مسام صفائی انڈیکس',
      'ایروبک اور موبلٹی ریکوری',
    ],
    restingBmrLabel: 'ریسٹنگ BMR',
    recoveryProteinLabel: 'پروٹین ہدف',
    calorieHydrationCurveTitle: 'کیلوریز اور پانی کا گراف (آخری 4 سیشن)',
    calorieBurnLegend: 'کیلوریز',
    waterLegend: 'پانی (لیٹر)',
    targetLabel: 'ہدف',
    kcalPerDayUnit: 'kcal/دن',
    gPerDayUnit: 'گرام/دن',
    lPerDayUnit: 'لیٹر / دن',
    minShortUnit: 'منٹ',
    cameraPermissionError:
      'کیمرہ کی اجازت نہیں ملی یا کیمرہ دستیاب نہیں۔ نیچے تصویر اپ لوڈ کریں یا فوری نمونہ منتخب کریں۔',
    offlineSkinSubjectPrefix: 'چہرے کے بیریئر اور مسام کا اسکین',
    offlineSkinSafety: 'جلد کا معائنہ مکمل · 100% الرجی سے محفوظ اور مسام بند نہ کرنے والا پروٹوکول',
    offlineSkinSteps: [
      'پسینہ آنے کے 10 منٹ کے اندر نرم مائسیلر واٹر (0% الکحل، 0% پرفیوم) سے ٹی زون اور گال صاف کریں۔',
      'مسام صاف رکھنے اور سرخی کم کرنے کے لیے گیلی جلد پر وٹامن B5 + 4% نیاسینامائڈ سیرم کے 3 قطرے لگائیں۔',
      'آئل فری سیرامائڈ جیل کریم سے نمی محفوظ کریں اور SPF 50+ سن اسکرین لگائیں۔',
    ],
    offlineSkinWarnings: [
      'بغیر دھوئے ہاتھوں سے چہرے یا دانوں کو چھونے اور دبانے سے بچیں۔',
      'مصنوعی خوشبو، پیرابینز، الکحل اور بھاری آئلز سے پرہیز کریں۔',
      'آپ کے منتخب الرجی اجزاء خارج کر دیے گئے:',
    ],
    offlineSkinHydrationTpl: 'روزانہ {liters} لیٹر پانی صبح، ورزش کے بعد اور دوپہر میں وقفے وقفے سے پئیں۔',
    offlineSkinPersonalizationTpl: '{name} ({gender}، {age} سال، {weight} {unit}) کے لیے مرتب۔',
    offlineSkinSynergy: 'ورزش کے فوری بعد ٹھنڈے تھرمل واٹر کا اسپرے کریں تاکہ جلد ٹھنڈی رہے اور مسام بند نہ ہوں۔',
    offlineExSubjectPrefix: 'بایومیکینیکل فارم گائیڈ',
    offlineExSafety: 'جوڑوں کی درستگی کی تصدیق · آپ کی عمر، وزن اور جنس کے مطابق',
    offlineExSteps: [
      '{exercise} کی شروعات: پاؤں کندھوں کے برابر کھولیں، پیٹ مضبوط رکھیں اور کمر سیدھی رکھیں۔',
      'نیچے جانے کا مرحلہ: 3 سیکنڈ میں آہستگی سے نیچے جائیں اور گھٹنے پنجوں کی سیدھ میں رکھیں۔',
      'اوپر آنے کا مرحلہ: سانس چھوڑتے ہوئے ایڑیوں سے اوپر اٹھیں اور کمر کو زیادہ نہ جھکائیں۔',
    ],
    offlineExWarnings: [
      'ورزش کے دوران گھٹنوں کو اندر کی طرف جھکنے سے روکیں۔',
      'سانس نہ روکیں اور کمر کو گول نہ ہونے دیں۔',
      'چہرے کے مسام محفوظ رکھنے کے لیے صاف مائیکروفائبر تولیہ استعمال کریں۔',
    ],
    offlineExBreathing: 'نیچے جاتے وقت 3 سیکنڈ سانس لیں، اوپر آتے وقت 2 سیکنڈ میں چھوڑیں؛ سیٹس کے درمیان 150 ml پانی پئیں۔',
    offlineExPersonalizationTpl:
      '{name} ({gender}، {age} سال، {weight} {unit}) کے لیے مقدار: 3–4 سیٹ، 10–12 کنٹرولڈ ریپس۔',
    offlineExSynergy: 'پسینہ رگڑنے کے بجائے نرمی سے تھپتھپا کر خشک کریں اور 10 منٹ میں مائسیلر کلینزنگ کریں۔',
  },
};

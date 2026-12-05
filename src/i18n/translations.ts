import { AIRecommendationPlan, LanguageCode, UserProfile } from '../types';

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  dir: 'ltr' | 'rtl';
  defaultCountryCode: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', nativeName: 'English', englishName: 'English', dir: 'ltr', defaultCountryCode: 'US' },
  { code: 'es', nativeName: 'Español', englishName: 'Spanish', dir: 'ltr', defaultCountryCode: 'ES' },
  { code: 'fr', nativeName: 'Français', englishName: 'French', dir: 'ltr', defaultCountryCode: 'FR' },
  { code: 'de', nativeName: 'Deutsch', englishName: 'German', dir: 'ltr', defaultCountryCode: 'DE' },
  { code: 'ur', nativeName: 'اردو', englishName: 'Urdu', dir: 'rtl', defaultCountryCode: 'PK' },
  { code: 'ar', nativeName: 'العربية', englishName: 'Arabic', dir: 'rtl', defaultCountryCode: 'AE' },
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi', dir: 'ltr', defaultCountryCode: 'IN' },
  { code: 'pt', nativeName: 'Português', englishName: 'Portuguese', dir: 'ltr', defaultCountryCode: 'BR' },
  { code: 'ja', nativeName: '日本語', englishName: 'Japanese', dir: 'ltr', defaultCountryCode: 'JP' },
];

export interface UITranslations {
  navProfile: string;
  navScanner: string;
  navRecommendations: string;
  navFitness: string;
  navMembership: string;
  downloadPdfBtn: string;
  heroGeoPrefix: string;
  heroTitle: string;
  heroSubtitle: string;
  heroQuote: string;
  heroPersonaliseBtn: string;
  heroCameraBtn: string;
  pillar1: string;
  pillar2: string;
  pillar3: string;
  tab1: string;
  tab2: string;
  tab3: string;
  tab4: string;
  tab5: string;
  settingsBtn: string;
  regimenBagBtn: string;
  profileCardTitle: string;
  profileCardDesc: string;
  geoApiTitle: string;
  detectGpsBtn: string;
  switchCountryLabel: string;
  formHeaderTitle: string;
  formHeaderSubtitle: string;
  formStepBadge: string;
  fullNameLabel: string;
  ageLabel: string;
  weightLabel: string;
  heightLabel: string;
  feetLabel: string;
  inchesLabel: string;
  kgLabel: string;
  poundsLabel: string;
  skinTypeLabel: string;
  allergyQuestion: string;
  customAllergyPlaceholder: string;
  workoutSectionTitle: string;
  sessionsPerWeekLabel: string;
  daysPerWeekSuffix: string;
  goalLabel: string;
  generatePlanBtn: string;
  generatingPlanBtn: string;
  recTitle: string;
  recRegionalSubtitle: string;
  recRegionalTitle: string;
  refreshAiBtn: string;
  whereToBuy: string;
  keyActives: string;
  addToRegimen: string;
  addedToRegimen: string;
  routineSectionKicker: string;
  routineSectionTitle: string;
  allergyVerification: string;
  fitnessKpiCalorie: string;
  fitnessKpiLogged: string;
  fitnessKpiWeight: string;
  fitnessKpiCalibratedAge: string;
  fitnessKpiHydration: string;
  fitnessKpiAvg7d: string;
  fitnessKpiHeartRate: string;
  fitnessKpiCompletedWorkouts: string;
  postWorkoutProtocolTitle: string;
  weeklyRegimenTitle: string;
  weeklyRegimenSubtitle: string;
  markCompleteBtn: string;
  completedBadge: string;
  cameraInstructionsBtn: string;
  logFormTitle: string;
  logFormSubtitle: string;
  workoutSessionLabel: string;
  waterIntakeLabel: string;
  durationMinutesLabel: string;
  caloriesBurnedLabel: string;
  skincareDoneCheckbox: string;
  addProgressEntryBtn: string;
  progressTableTitle: string;
  entriesRecorded: string;
  colDate: string;
  colSession: string;
  colWeight: string;
  colBurn: string;
  colWater: string;
  colSkincare: string;
  statusDone: string;
  statusPending: string;
  scannerModeExercise: string;
  scannerModeSkin: string;
  scannerExerciseTitle: string;
  scannerSkinTitle: string;
  scannerExerciseDesc: string;
  scannerSkinDesc: string;
  targetExerciseLabel: string;
  scannerBullet1Ex: string;
  scannerBullet1Skin: string;
  scannerBullet2Ex: string;
  scannerBullet2Skin: string;
  scannerBullet3Ex: string;
  scannerBullet3Skin: string;
  openCameraBtn: string;
  snapPhotoBtn: string;
  uploadPhotoBtn: string;
  instantSnapshotsLabel: string;
  presetSquat: string;
  presetRdl: string;
  presetFace: string;
  coachTipTitle: string;
  coachTipExDesc: string;
  coachTipSkinDesc: string;
  stepByStepHeader: string;
  postureCuesHeader: string;
  avoidTriggersHeader: string;
  breathingCadenceLabel: string;
  skincareSynergyLabel: string;
  pdfSectionKicker: string;
  pdfSectionTitle: string;
  pdfSectionDesc: string;
  pdfProfileHolder: string;
  pdfRegionalLocation: string;
  pdfExcludedAllergens: string;
  pdfIncludedProducts: string;
  pdfWorkoutSplit: string;
  pdfCameraAttached: string;
  membershipTitle: string;
  membershipSubtitle: string;
  membershipBenefit1: string;
  membershipBenefit2: string;
  membershipBenefit3: string;
  membershipWelcome: string;
  membershipNamePlaceholder: string;
  membershipEmailPlaceholder: string;
  membershipPassPlaceholder: string;
  membershipTermsLabel: string;
  membershipSubmitBtn: string;
  settingsModalTitle: string;
  settingsModalSubtitle: string;
  autoLanguageToggleLabel: string;
  selectLanguageLabel: string;
  closeBtn: string;
  bagModalTitle: string;
  bagEmptyText: string;
  skinTypesMap: Record<UserProfile['skinType'], string>;
  allergyMap: Record<string, string>;
  workoutMap: Record<string, string>;
  skinConcernsMap: Record<string, string>;
  nextToCameraBtn: string;
  skinConcernsQuestion: string;
  customSkinConcernPlaceholder: string;
  uploadPictureBoxTitle: string;
  uploadPictureBoxSubtitle: string;
  uploadGentleReminderTitle: string;
  uploadGentleReminderText: string;
  continueToPlanBtn: string;
  waterAndAvoidSectionTitle: string;
  howMuchWaterTitle: string;
  whatToAvoidTitle: string;
  genderLabel: string;
  genderMap: Record<UserProfile['gender'], string>;
  genderChartTitle: string;
  genderChartSubtitle: string;
}

const EN_UI: UITranslations = {
  navProfile: 'My Profile',
  navScanner: 'Camera Coach',
  navRecommendations: 'Skincare & Regional',
  navFitness: 'Fitness Dashboard',
  navMembership: 'PDF Report & Club',
  downloadPdfBtn: 'Download PDF Plan',
  heroGeoPrefix: 'Regional Geolocation Active',
  heroTitle: 'Safe beauty & active wellness, personalised for you',
  heroSubtitle:
    'Know your skin, avoid irritations, and discover regional skincare products matched to your country’s climate—paired with an AI fitness dashboard and camera form coach calibrated to your age, weight, and workouts.',
  heroQuote: 'Your skin and health, our priority',
  heroPersonaliseBtn: 'Personalise My Plan',
  heroCameraBtn: 'Open Camera Coach',
  pillar1: 'Allergy-safe & geolocation-matched skincare',
  pillar2: 'Age & weight-calibrated workout dashboard',
  pillar3: 'Camera exercise form coach & PDF reports',
  tab1: '1. My Profile & Intake',
  tab2: '2. Skincare & Regional Products',
  tab3: '3. Fitness Dashboard',
  tab4: '4. Camera Form & Skin Coach',
  tab5: '5. PDF Report & Membership',
  settingsBtn: 'Language & Settings',
  regimenBagBtn: 'Regimen Bag',
  profileCardTitle: 'Know Your Skin & Body',
  profileCardDesc:
    'Enter your name, age, skin type, weight, allergies, and workout preferences. Our backend checks your country and climate to suggest safe regional products and a calibrated fitness plan.',
  geoApiTitle: 'Regional Geolocation API',
  detectGpsBtn: 'Detect My Location',
  switchCountryLabel: 'Switch Country & Regional Catalog',
  formHeaderTitle: 'Personal Profile, Skin Sensitivity & Fitness Intake',
  formHeaderSubtitle: 'All fields power your Gemini AI skincare routine, regional catalog, and fitness dashboard',
  formStepBadge: 'Active Intake',
  fullNameLabel: 'Full Name',
  ageLabel: 'Age (Years)',
  weightLabel: 'Weight',
  heightLabel: 'Height',
  feetLabel: 'Feet (ft)',
  inchesLabel: 'Inches (in)',
  kgLabel: 'kg',
  poundsLabel: 'lbs (Pounds)',
  skinTypeLabel: 'Your Skin Type',
  allergyQuestion: 'Which ingredients or products cause you irritation or allergy?',
  customAllergyPlaceholder: 'Specify other sensitivities if desired...',
  workoutSectionTitle: 'Types of Workouts & Weekly Training Frequency',
  sessionsPerWeekLabel: 'Sessions / week:',
  daysPerWeekSuffix: 'days / week',
  goalLabel: 'Primary Skincare & Fitness Goal',
  generatePlanBtn: 'Generate AI Personalised Plan',
  generatingPlanBtn: 'Generating AI Skincare & Fitness Plan...',
  recTitle: 'Your Personalised Recommendations (Skincare & Regional Catalog)',
  recRegionalSubtitle: 'Geolocation Product Match',
  recRegionalTitle: 'Regional Dermatology Products Available in',
  refreshAiBtn: 'Regenerate AI Plan',
  whereToBuy: 'Available in',
  keyActives: 'Key Actives:',
  addToRegimen: 'Add to Regimen',
  addedToRegimen: 'Added to Regimen',
  routineSectionKicker: 'Chronological Dermatological Protocol',
  routineSectionTitle: 'Personalised Morning, Post-Workout & Evening Skincare Steps',
  allergyVerification: 'Allergy Verification:',
  fitnessKpiCalorie: 'Daily Active Calorie Goal',
  fitnessKpiLogged: 'Cumulative logged:',
  fitnessKpiWeight: 'Weight & Body Metric',
  fitnessKpiCalibratedAge: 'Calibrated for Age',
  fitnessKpiHydration: 'Skin & Body Hydration',
  fitnessKpiAvg7d: '7-day average:',
  fitnessKpiHeartRate: 'Target Heart Rate Zone',
  fitnessKpiCompletedWorkouts: 'Completed workouts:',
  postWorkoutProtocolTitle: 'Post-Workout Skin & Sweat Barrier Protocol',
  weeklyRegimenTitle: 'Your AI-Calibrated Weekly Workout Regimen',
  weeklyRegimenSubtitle: 'Click any exercise to open the Camera Coach for step-by-step instructions',
  markCompleteBtn: 'Mark Complete',
  completedBadge: 'Completed',
  cameraInstructionsBtn: 'Camera Instructions',
  logFormTitle: 'Log Workout & Weight Progress',
  logFormSubtitle: 'Record your completed session, current body weight, hydration, and post-workout skincare check.',
  workoutSessionLabel: 'Workout Session',
  waterIntakeLabel: 'Water Intake (Liters)',
  durationMinutesLabel: 'Duration (Minutes)',
  caloriesBurnedLabel: 'Calories Burned (kcal)',
  skincareDoneCheckbox: 'Completed post-workout micellar & barrier skincare routine',
  addProgressEntryBtn: 'Add Progress Entry',
  progressTableTitle: 'Integrated Fitness & Skincare Progress Log',
  entriesRecorded: 'entries recorded',
  colDate: 'Date',
  colSession: 'Session',
  colWeight: 'Weight',
  colBurn: 'Burn',
  colWater: 'Water',
  colSkincare: 'Skincare',
  statusDone: 'Done',
  statusPending: 'Pending',
  scannerModeExercise: 'Exercise Form Coach',
  scannerModeSkin: 'Facial Skin Scanner',
  scannerExerciseTitle: 'Scan Your Exercise Form',
  scannerSkinTitle: 'Scan Your Face',
  scannerExerciseDesc:
    'Unsure how to perform an exercise safely? Take a photo of your stance, equipment, or posture and receive step-by-step instructions tailored to your age and weight.',
  scannerSkinDesc:
    'Take a photo of your face to analyze post-workout redness, hydration levels, and verify which regional products best suit your skin barrier.',
  targetExerciseLabel: 'Target Exercise for Camera Instruction',
  scannerBullet1Ex: 'Step-by-step biomechanical execution cues',
  scannerBullet1Skin: 'Detects potential irritations & barrier dryness',
  scannerBullet2Ex: 'Calibrated for your age & weight',
  scannerBullet2Skin: 'Analyzes your skin type & avoided allergens',
  scannerBullet3Ex: 'Breathing cadence & joint-protection corrections',
  scannerBullet3Skin: 'Provides immediate post-sweat calming protocol',
  openCameraBtn: 'Open Camera',
  snapPhotoBtn: 'Snap & Get Instructions',
  uploadPhotoBtn: 'Upload Photo',
  instantSnapshotsLabel: 'Instant test snapshots:',
  presetSquat: 'Goblet Squat Form',
  presetRdl: 'RDL Hinge Check',
  presetFace: 'Facial Skin Scan',
  coachTipTitle: 'Coach Tip',
  coachTipExDesc:
    'Frame your full body or the exercise equipment in good lighting. Our AI checks joint angles and scales sets, tempo, and load to your age and weight.',
  coachTipSkinDesc:
    'Ensure even front lighting without harsh shadows and look directly at the camera so the AI can assess redness and hydration accurately.',
  stepByStepHeader: 'Step-by-Step Instructions',
  postureCuesHeader: 'Key Posture Cues & Mistakes to Avoid',
  avoidTriggersHeader: 'Ingredients & Triggers to Avoid',
  breathingCadenceLabel: 'Breathing & Hydration Cadence:',
  skincareSynergyLabel: 'Skincare Synergy Tip:',
  pdfSectionKicker: 'Exportable Clinical & Fitness Dossier',
  pdfSectionTitle: 'Your Personalised PDF Wellness Report',
  pdfSectionDesc:
    'Download a comprehensive PDF report containing your biometric profile, geolocation climate analysis, your 6-step allergy-safe skincare routine, local product recommendations, your weekly workout schedule, and Camera Coach instructions.',
  pdfProfileHolder: 'Profile Holder:',
  pdfRegionalLocation: 'Regional Product Location:',
  pdfExcludedAllergens: 'Excluded Allergens:',
  pdfIncludedProducts: 'Included Skincare & Regional Products:',
  pdfWorkoutSplit: 'Weekly Workout Split & Progress Entries:',
  pdfCameraAttached: 'Camera Coach Analysis Attached:',
  membershipTitle: 'Join Our BellaCare Membership',
  membershipSubtitle: 'Enjoy exclusive benefits, advanced AI camera analysis, and monthly PDF tracking.',
  membershipBenefit1: 'Access to advanced AI skin and exercise form analysis',
  membershipBenefit2: 'Live climate and UV index alerts for your city',
  membershipBenefit3: 'Unlimited skincare and fitness PDF reports',
  membershipWelcome: 'Welcome to BellaCare Club',
  membershipNamePlaceholder: 'Full Name',
  membershipEmailPlaceholder: 'Email Address',
  membershipPassPlaceholder: 'Password to save your history',
  membershipTermsLabel: 'I accept the dermatological & wellness terms and conditions',
  membershipSubmitBtn: 'Create BellaCare Account',
  settingsModalTitle: 'Language & Regional Settings',
  settingsModalSubtitle: 'Choose your preferred language or let BellaCare automatically match your country.',
  autoLanguageToggleLabel: 'Automatically set language when country changes',
  selectLanguageLabel: 'Website & AI Generation Language',
  closeBtn: 'Done',
  bagModalTitle: 'Your Personalised Regimen Bag',
  bagEmptyText: 'No products in your regimen bag yet. Add regional products from the Skincare tab.',
  skinTypesMap: {
    Sensitive: 'Sensitive',
    Dry: 'Dry',
    Combination: 'Combination',
    Oily: 'Oily',
    Normal: 'Normal',
  },
  allergyMap: {
    Perfumes: 'Perfumes',
    Alcohol: 'Alcohol',
    Parabens: 'Parabens',
    Fragrances: 'Fragrances',
    'Sulfates (SLS)': 'Sulfates (SLS)',
    'Essential Oils': 'Essential Oils',
  },
  workoutMap: {
    'No Exercise': 'No Exercise (Do Not Exercise)',
    'Strength Training': 'Strength Training',
    'Pilates & Core': 'Pilates & Core',
    'Outdoor Running': 'Outdoor Running',
    'HIIT / Cardio': 'HIIT / Cardio',
    'Yoga & Mobility': 'Yoga & Mobility',
    'Cycling / Spin': 'Cycling / Spin',
  },
  skinConcernsMap: {
    'Acne & Breakouts': 'Acne & Breakouts',
    'Enlarged / Clogged Pores': 'Enlarged / Clogged Pores',
    'Blackheads & Excess Oil': 'Blackheads & Excess Oil',
    'Dark Spots & Pigmentation': 'Dark Spots & Pigmentation',
    'Redness & Irritation': 'Redness & Irritation',
    'Fine Lines & Dryness': 'Fine Lines & Dryness',
  },
  nextToCameraBtn: 'Next: Go to Camera Coach',
  skinConcernsQuestion: 'What skin concerns do you want to target? (Acne, Pores, etc. — Optional)',
  customSkinConcernPlaceholder: 'Specify other skin concerns (e.g. T-zone pores, hormonal acne)...',
  uploadPictureBoxTitle: 'Upload Picture from Your Device',
  uploadPictureBoxSubtitle: 'Click here to select or upload a picture of your exercise form or facial skin',
  uploadGentleReminderTitle: 'Gentle Reminder: Live Camera Capture is Best for Daily Fitness',
  uploadGentleReminderText:
    'Your uploaded picture is ready for analysis! As a gentle reminder, using Live Camera Capture is recommended for your daily fitness routine because it checks your real-time posture, joint alignment, and daily consistency.',
  continueToPlanBtn: 'Next: View Skincare, Water Intake & PDF Report',
  waterAndAvoidSectionTitle: 'Daily Water Intake (Liters) & What to Avoid for Healthy Skin & Body',
  howMuchWaterTitle: 'How Many Liters of Water You Need to Drink Daily',
  whatToAvoidTitle: 'What to Avoid to Stay Healthy & Keep Pores Clear',
  genderLabel: 'Gender',
  genderMap: {
    Male: 'Male',
    Female: 'Female',
    Other: 'Other',
  },
  genderChartTitle: 'Gender-Calibrated Fitness & Metabolic Chart',
  genderChartSubtitle: 'Customised calorie burn, hydration benchmark, and skin-sebum curve based on your selected gender',
};

const ES_UI: UITranslations = {
  ...EN_UI,
  navProfile: 'Mi Perfil',
  navScanner: 'Escáner y Cámara',
  navRecommendations: 'Recomendaciones',
  navFitness: 'Panel Fitness',
  navMembership: 'Reporte PDF y Club',
  downloadPdfBtn: 'Descargar Plan PDF',
  heroGeoPrefix: 'Geolocalización Regional Activa',
  heroTitle: 'Belleza segura y bienestar activo, para ti',
  heroSubtitle:
    'Conoce tu piel, evita irritaciones y descubre productos regionales ideales para el clima de tu país, junto con un panel de fitness con IA y entrenador por cámara adaptado a tu edad, peso y entrenamientos.',
  heroQuote: 'Tu piel y tu salud, nuestra prioridad',
  heroPersonaliseBtn: 'Comienza ahora / Personalizar',
  heroCameraBtn: 'Abrir Escáner de Cámara',
  pillar1: 'Análisis personalizado y libre de alérgenos',
  pillar2: 'Panel de ejercicios calibrado por edad y peso',
  pillar3: 'Entrenador por cámara y reportes en PDF',
  tab1: '1. Mi Perfil y Datos',
  tab2: '2. Rutina y Productos Regionales',
  tab3: '3. Panel de Fitness',
  tab4: '4. Escáner de Postura y Piel',
  tab5: '5. Reporte PDF y Membresía',
  settingsBtn: 'Idioma y Ajustes',
  regimenBagBtn: 'Mi Bolsa',
  profileCardTitle: 'Conoce tu piel y tu cuerpo',
  profileCardDesc:
    'Completa tu perfil con nombre, edad, tipo de piel, peso, alergias y entrenamientos. Nuestro servidor detecta tu país y clima para sugerir productos locales y un plan fitness.',
  geoApiTitle: 'API de Geolocalización Regional',
  detectGpsBtn: 'Detectar mi ubicación',
  switchCountryLabel: 'Cambiar País y Catálogo Regional',
  formHeaderTitle: 'Perfil Personal, Sensibilidad de Piel y Fitness',
  formHeaderSubtitle: 'Todos los datos alimentan tu rutina con IA Gemini, catálogo regional y panel fitness',
  formStepBadge: 'Paso 1 de 1',
  fullNameLabel: 'Nombre completo',
  ageLabel: 'Edad (Años)',
  weightLabel: 'Peso',
  heightLabel: 'Altura',
  feetLabel: 'Pies (ft)',
  inchesLabel: 'Pulgadas (in)',
  kgLabel: 'kg',
  poundsLabel: 'Libras (lbs)',
  skinTypeLabel: 'Tu tipo de piel',
  allergyQuestion: '¿Qué productos te pueden causar alguna irritación o alergia?',
  customAllergyPlaceholder: 'Especifica si deseas...',
  workoutSectionTitle: 'Tipos de Entrenamiento y Frecuencia Semanal',
  sessionsPerWeekLabel: 'Sesiones / semana:',
  daysPerWeekSuffix: 'días / semana',
  goalLabel: 'Objetivo Principal de Piel y Fitness',
  generatePlanBtn: 'Generar Plan Personalizado con IA',
  generatingPlanBtn: 'Generando Plan de Piel y Fitness con IA...',
  recTitle: 'Tus recomendaciones personalizadas (Skincare y Catálogo Regional)',
  recRegionalSubtitle: 'Productos según tu geolocalización',
  recRegionalTitle: 'Productos Dermatológicos Disponibles en',
  refreshAiBtn: 'Actualizar Plan IA',
  whereToBuy: 'Disponible en',
  keyActives: 'Ingredientes activos:',
  addToRegimen: 'Agregar',
  addedToRegimen: 'Agregado a tu rutina',
  routineSectionKicker: 'Protocolo Dermatológico Cronológico',
  routineSectionTitle: 'Rutina Personalizada de Mañana, Post-Entreno y Noche',
  allergyVerification: 'Seguridad de Alérgenos:',
  fitnessKpiCalorie: 'Meta Diaria de Calorías Activas',
  fitnessKpiLogged: 'Total registrado:',
  fitnessKpiWeight: 'Peso y Métrica Corporal',
  fitnessKpiCalibratedAge: 'Calibrado para edad',
  fitnessKpiHydration: 'Hidratación Diaria',
  fitnessKpiAvg7d: 'Promedio 7 días:',
  fitnessKpiHeartRate: 'Zona de Frecuencia Cardíaca',
  fitnessKpiCompletedWorkouts: 'Entrenamientos completados:',
  postWorkoutProtocolTitle: 'Protocolo para la Piel Post-Entrenamiento',
  weeklyRegimenTitle: 'Tu Plan Semanal de Entrenamiento Calibrado por IA',
  weeklyRegimenSubtitle: 'Haz clic en cualquier ejercicio para abrir las instrucciones por cámara',
  markCompleteBtn: 'Marcar Completado',
  completedBadge: 'Completado',
  cameraInstructionsBtn: 'Instrucciones con Cámara',
  logFormTitle: 'Registrar Progreso de Ejercicio y Peso',
  logFormSubtitle: 'Guarda tu sesión completada, peso actual, hidratación y cuidado de la piel.',
  workoutSessionLabel: 'Sesión de Entrenamiento',
  waterIntakeLabel: 'Consumo de Agua (Litros)',
  durationMinutesLabel: 'Duración (Minutos)',
  caloriesBurnedLabel: 'Calorías Quemadas (kcal)',
  skincareDoneCheckbox: 'Completé mi limpieza micelar y rutina post-entreno',
  addProgressEntryBtn: 'Guardar Progreso',
  progressTableTitle: 'Historial Integrado de Progreso Fitness y Piel',
  entriesRecorded: 'registros guardados',
  colDate: 'Fecha',
  colSession: 'Sesión',
  colWeight: 'Peso',
  colBurn: 'Calorías',
  colWater: 'Agua',
  colSkincare: 'Skincare',
  statusDone: 'Listo',
  statusPending: 'Pendiente',
  scannerModeExercise: 'Entrenador de Ejercicios',
  scannerModeSkin: 'Escáner Facial',
  scannerExerciseTitle: 'Escanea tu postura de ejercicio',
  scannerSkinTitle: 'Escanea tu rostro',
  scannerExerciseDesc:
    '¿No estás seguro de cómo realizar un ejercicio? Toma una foto con tu cámara y recibe instrucciones paso a paso adaptadas a tu edad y peso.',
  scannerSkinDesc:
    'Toma una foto de tu rostro para analizar qué productos son más adecuados para ti y detectar posibles irritaciones.',
  targetExerciseLabel: 'Ejercicio para analizar con la cámara',
  scannerBullet1Ex: 'Instrucciones biomecánicas paso a paso',
  scannerBullet1Skin: 'Detecta posibles irritaciones y sequedad',
  scannerBullet2Ex: 'Calibrado para tu edad y peso',
  scannerBullet2Skin: 'Analiza tu tipo de piel y alergias',
  scannerBullet3Ex: 'Guía de respiración y protección articular',
  scannerBullet3Skin: 'Obtén recomendaciones personalizadas',
  openCameraBtn: 'Tomar foto / Cámara',
  snapPhotoBtn: 'Capturar y Analizar',
  uploadPhotoBtn: 'Subir foto',
  instantSnapshotsLabel: 'Pruebas instantáneas:',
  presetSquat: 'Postura Sentadilla Goblet',
  presetRdl: 'Peso Muerto Rumano',
  presetFace: 'Escaneo Facial',
  coachTipTitle: 'Consejo',
  coachTipExDesc:
    'Encuadra tu postura o equipo con buena iluminación. Nuestra IA revisa tus ángulos articulares y adapta el ejercicio a tu edad y peso.',
  coachTipSkinDesc:
    'Asegúrate de tener buena iluminación y mira de frente a la cámara para evaluar hidratación y rojeces.',
  stepByStepHeader: 'Instrucciones Paso a Paso',
  postureCuesHeader: 'Correcciones de Postura y Errores a Evitar',
  avoidTriggersHeader: 'Ingredientes e Irritantes a Evitar',
  breathingCadenceLabel: 'Cadencia de Respiración e Hidratación:',
  skincareSynergyLabel: 'Consejo de Cuidado de la Piel:',
  pdfSectionKicker: 'Informe Clínico y Fitness Exportable',
  pdfSectionTitle: 'Tu Reporte Personalizado en PDF',
  pdfSectionDesc:
    'Descarga tu informe completo en PDF con tus datos biométricos, análisis climático de tu país, rutina de cuidado facial, productos regionales y plan de entrenamiento.',
  pdfProfileHolder: 'Titular del Perfil:',
  pdfRegionalLocation: 'Ubicación Regional:',
  pdfExcludedAllergens: 'Alérgenos Excluidos:',
  pdfIncludedProducts: 'Pasos y Productos Regionales:',
  pdfWorkoutSplit: 'Plan Semanal y Registros:',
  pdfCameraAttached: 'Análisis de Cámara Incluido:',
  membershipTitle: 'Únete a nuestra membresía',
  membershipSubtitle: 'Disfruta de beneficios exclusivos y cuida tu piel y salud aún mejor.',
  membershipBenefit1: 'Acceso a análisis avanzados de piel y postura con IA',
  membershipBenefit2: 'Alertas climáticas y de índice UV en tu ciudad',
  membershipBenefit3: 'Recomendaciones premium y reportes PDF ilimitados',
  membershipWelcome: '¡Bienvenida al Club BellaCare',
  membershipNamePlaceholder: 'Nombre completo',
  membershipEmailPlaceholder: 'Correo electrónico',
  membershipPassPlaceholder: 'Contraseña',
  membershipTermsLabel: 'Acepto los términos y condiciones',
  membershipSubmitBtn: 'Crear cuenta',
  settingsModalTitle: 'Idioma y Configuración Regional',
  settingsModalSubtitle: 'Elige el idioma de todo el sitio web o sincronízalo automáticamente con tu país.',
  autoLanguageToggleLabel: 'Cambiar idioma automáticamente según el país detectado',
  selectLanguageLabel: 'Idioma del Sitio Web y de la IA',
  closeBtn: 'Listo',
  bagModalTitle: 'Tu Bolsa de Rutina Personalizada',
  bagEmptyText: 'Aún no hay productos en tu bolsa. Agrega productos regionales desde la pestaña de Recomendaciones.',
  skinTypesMap: {
    Sensitive: 'Sensible',
    Dry: 'Seca',
    Combination: 'Mixta',
    Oily: 'Grasa',
    Normal: 'Normal',
  },
  allergyMap: {
    Perfumes: 'Perfumes',
    Alcohol: 'Alcohol',
    Parabens: 'Parabenos',
    Fragrances: 'Fragancias',
    'Sulfates (SLS)': 'Sulfatos (SLS)',
    'Essential Oils': 'Aceites Esenciales',
  },
  workoutMap: {
    'No Exercise': 'Sin Ejercicio (No realizo ejercicio)',
    'Strength Training': 'Entrenamiento de Fuerza',
    'Pilates & Core': 'Pilates y Core',
    'Outdoor Running': 'Running al Aire Libre',
    'HIIT / Cardio': 'HIIT / Cardio',
    'Yoga & Mobility': 'Yoga y Movilidad',
    'Cycling / Spin': 'Ciclismo / Spinning',
  },
  skinConcernsMap: {
    'Acne & Breakouts': 'Acné y Brotes (Espinillas)',
    'Enlarged / Clogged Pores': 'Poros Dilatados / Obstruidos',
    'Blackheads & Excess Oil': 'Puntos Negros y Exceso de Grasa',
    'Dark Spots & Pigmentation': 'Manchas Oscuras y Pigmentación',
    'Redness & Irritation': 'Rojeces e Irritación',
    'Fine Lines & Dryness': 'Líneas de Expresión y Sequedad',
  },
  nextToCameraBtn: 'Siguiente: Ir al Entrenador de Cámara',
  skinConcernsQuestion: '¿Qué preocupaciones de la piel deseas tratar? (Acné, Poros, etc. — Opcional)',
  customSkinConcernPlaceholder: 'Especifica otras preocupaciones (ej. poros en zona T, acné)...',
  uploadPictureBoxTitle: 'Subir Foto desde tu Dispositivo',
  uploadPictureBoxSubtitle: 'Haz clic aquí para elegir o subir una foto de tu postura o de tu piel',
  uploadGentleReminderTitle: 'Recordatorio amable: La Cámara en Vivo es ideal para tu fitness diario',
  uploadGentleReminderText:
    '¡Tu foto subida está lista para analizarse! Como recordatorio amable, te recomendamos usar la captura de Cámara en Vivo en tu rutina diaria de fitness, ya que permite evaluar tu postura en tiempo real y mantener tu constancia.',
  continueToPlanBtn: 'Siguiente: Ver Recomendaciones, Agua y Reporte PDF',
  waterAndAvoidSectionTitle: 'Litros de Agua Diarios y Qué Evitar para tu Salud y Piel',
  howMuchWaterTitle: 'Cuántos litros de agua debes beber al día',
  whatToAvoidTitle: 'Qué debes evitar para estar saludable y cuidar tus poros',
  genderLabel: 'Género',
  genderMap: {
    Male: 'Masculino (Hombre)',
    Female: 'Femenino (Mujer)',
    Other: 'Otro',
  },
  genderChartTitle: 'Gráfico Metabólico y Fitness Personalizado por Género',
  genderChartSubtitle: 'Quema calórica, meta de hidratación y equilibrio de poros adaptados a tu género seleccionado',
};

const FR_UI: UITranslations = {
  ...EN_UI,
  navProfile: 'Mon Profil',
  navScanner: 'Coach Caméra',
  navRecommendations: 'Soins & Produits',
  navFitness: 'Tableau Fitness',
  navMembership: 'Rapport PDF & Club',
  downloadPdfBtn: 'Télécharger PDF',
  heroGeoPrefix: 'Géolocalisation Régionale Active',
  heroTitle: 'Beauté sûre et bien-être actif, pour vous',
  heroSubtitle:
    'Connaissez votre peau, évitez les irritations et découvrez les produits adaptés au climat de votre pays—avec un tableau de bord fitness IA et un coach caméra calibré selon votre âge et votre poids.',
  heroQuote: 'Votre peau et votre santé, notre priorité',
  heroPersonaliseBtn: 'Personnaliser Mon Plan',
  heroCameraBtn: 'Ouvrir le Coach Caméra',
  tab1: '1. Mon Profil',
  tab2: '2. Soins & Produits Régionaux',
  tab3: '3. Tableau de Bord Fitness',
  tab4: '4. Coach Caméra & Scanner',
  tab5: '5. Rapport PDF & Adhésion',
  settingsBtn: 'Langue & Paramètres',
  regimenBagBtn: 'Mon Panier Soin',
  profileCardTitle: 'Connaissez votre peau et votre corps',
  detectGpsBtn: 'Détecter ma position',
  switchCountryLabel: 'Changer de Pays & Catalogue Régional',
  formHeaderTitle: 'Profil Personnel, Sensibilité Cutanée & Fitness',
  fullNameLabel: 'Nom complet',
  ageLabel: 'Âge (Ans)',
  weightLabel: 'Poids',
  skinTypeLabel: 'Votre type de peau',
  allergyQuestion: 'Quels produits ou ingrédients vous causent des irritations ou allergies ?',
  workoutSectionTitle: 'Types d’Entraînement et Fréquence Hebdomadaire',
  generatePlanBtn: 'Générer Mon Plan Personnalisé IA',
  generatingPlanBtn: 'Génération du plan IA en cours...',
  recTitle: 'Vos recommandations personnalisées (Soins & Catalogue Régional)',
  addToRegimen: 'Ajouter à ma routine',
  addedToRegimen: 'Ajouté à ma routine',
  markCompleteBtn: 'Marquer Terminé',
  completedBadge: 'Terminé',
  cameraInstructionsBtn: 'Instructions Caméra',
  openCameraBtn: 'Ouvrir la Caméra',
  snapPhotoBtn: 'Prendre Photo & Analyser',
  uploadPhotoBtn: 'Importer une Photo',
  membershipTitle: 'Rejoignez notre adhésion BellaCare',
  membershipSubmitBtn: 'Créer un compte',
  settingsModalTitle: 'Langue et Paramètres Régionaux',
  closeBtn: 'Terminé',
};

const DE_UI: UITranslations = {
  ...EN_UI,
  navProfile: 'Mein Profil',
  navScanner: 'Kamera-Coach',
  navRecommendations: 'Hautpflege & Regional',
  navFitness: 'Fitness-Dashboard',
  navMembership: 'PDF-Bericht & Club',
  downloadPdfBtn: 'PDF-Plan herunterladen',
  heroGeoPrefix: 'Regionale Geolokalisierung Aktiv',
  heroTitle: 'Sichere Schönheit & aktives Wohlbefinden für dich',
  heroSubtitle:
    'Verstehe deine Haut, vermeide Irritationen und entdecke regionale Hautpflegeprodukte passend zu deinem Klima – kombiniert mit einem KI-Fitness-Dashboard und Kamera-Übungscoach.',
  heroQuote: 'Deine Haut und Gesundheit, unsere Priorität',
  heroPersonaliseBtn: 'Meinen Plan personalisieren',
  heroCameraBtn: 'Kamera-Coach öffnen',
  tab1: '1. Mein Profil & Daten',
  tab2: '2. Hautpflege & Regionale Produkte',
  tab3: '3. Fitness-Dashboard',
  tab4: '4. Kamera-Form & Hautscanner',
  tab5: '5. PDF-Bericht & Mitgliedschaft',
  settingsBtn: 'Sprache & Einstellungen',
  regimenBagBtn: 'Pflege-Tasche',
  profileCardTitle: 'Lerne deine Haut und deinen Körper kennen',
  detectGpsBtn: 'Standort erkennen',
  switchCountryLabel: 'Land & Regionalen Katalog wechseln',
  formHeaderTitle: 'Persönliches Profil, Hautempfindlichkeit & Fitness',
  fullNameLabel: 'Vollständiger Name',
  ageLabel: 'Alter (Jahre)',
  weightLabel: 'Gewicht',
  skinTypeLabel: 'Dein Hauttyp',
  allergyQuestion: 'Welche Inhaltsstoffe verursachen bei dir Hautreizungen oder Allergien?',
  workoutSectionTitle: 'Trainingsarten & Wöchentliche Häufigkeit',
  generatePlanBtn: 'KI-Personalisierten Plan erstellen',
  generatingPlanBtn: 'KI-Plan wird erstellt...',
  recTitle: 'Deine personalisierten Empfehlungen (Hautpflege & Regionaler Katalog)',
  addToRegimen: 'Zur Routine hinzufügen',
  addedToRegimen: 'Hinzugefügt',
  markCompleteBtn: 'Als erledigt markieren',
  completedBadge: 'Erledigt',
  cameraInstructionsBtn: 'Kamera-Anleitung',
  openCameraBtn: 'Kamera öffnen',
  snapPhotoBtn: 'Foto aufnehmen & prüfen',
  uploadPhotoBtn: 'Foto hochladen',
  membershipTitle: 'Werde Teil unserer BellaCare-Mitgliedschaft',
  membershipSubmitBtn: 'Konto erstellen',
  settingsModalTitle: 'Sprache & Regionale Einstellungen',
  closeBtn: 'Fertig',
};

const UR_UI: UITranslations = {
  ...EN_UI,
  navProfile: 'میرا پروفائل',
  navScanner: 'کیمرہ کوچ',
  navRecommendations: 'اسکن کیئر اور مصنوعات',
  navFitness: 'فٹنس ڈیش بورڈ',
  navMembership: 'پی ڈی ایف رپورٹ اور کلب',
  downloadPdfBtn: 'پی ڈی ایف پلان ڈاؤن لوڈ کریں',
  heroGeoPrefix: 'علاقائی محل وقوع فعال ہے',
  heroTitle: 'محفوظ خوبصورتی اور بہترین صحت، خاص آپ کے لیے',
  heroSubtitle:
    'اپنی جلد کو پہچانیں، الرجی سے بچیں، اور اپنے ملک کے موسم کے مطابق بہترین اسکن کیئر مصنوعات حاصل کریں — ساتھ ہی اپنی عمر اور وزن کے مطابق اے آئی فٹنس ڈیش بورڈ اور کیمرہ ایکسرسائز کوچ استعمال کریں۔',
  heroQuote: 'آپ کی جلد اور صحت، ہماری اولین ترجیح',
  heroPersonaliseBtn: 'میرا پلان تیار کریں',
  heroCameraBtn: 'کیمرہ کوچ کھولیں',
  pillar1: 'الرجی سے محفوظ اور علاقائی اسکن کیئر',
  pillar2: 'عمر اور وزن کے مطابق فٹنس ڈیش بورڈ',
  pillar3: 'کیمرہ ورزش کوچ اور پی ڈی ایف رپورٹ',
  tab1: '1. میرا پروفائل اور معلومات',
  tab2: '2. اسکن کیئر اور علاقائی مصنوعات',
  tab3: '3. فٹنس ڈیش بورڈ',
  tab4: '4. کیمرہ ورزش اور اسکن اسکینر',
  tab5: '5. پی ڈی ایف رپورٹ اور ممبرشپ',
  settingsBtn: 'زبان اور ترتیبات',
  regimenBagBtn: 'روٹین بیگ',
  profileCardTitle: 'اپنی جلد اور جسم کو جانیں',
  profileCardDesc:
    'اپنا نام، عمر، جلد کی قسم، وزن، الرجی اور ورزش کی تفصیلات درج کریں۔ ہمارا سسٹم آپ کے ملک اور موسم کے مطابق مصنوعات اور فٹنس پلان تجویز کرے گا۔',
  geoApiTitle: 'علاقائی جیو لوکیشن سسٹم',
  detectGpsBtn: 'میرا مقام معلوم کریں',
  switchCountryLabel: 'ملک اور علاقائی کیٹلاگ تبدیل کریں',
  formHeaderTitle: 'ذاتی پروفائل، جلد کی حساسیت اور فٹنس تفصیلات',
  formHeaderSubtitle: 'یہ تمام معلومات آپ کا اے آئی اسکن کیئر روٹین اور فٹنس پلان تیار کرتی ہیں',
  formStepBadge: 'پروفائل فارم',
  fullNameLabel: 'پورا نام',
  ageLabel: 'عمر (سال)',
  weightLabel: 'وزن',
  heightLabel: 'قد (Height)',
  feetLabel: 'فٹ (ft)',
  inchesLabel: 'انچ (in)',
  kgLabel: 'کلوگرام (kg)',
  poundsLabel: 'پاؤنڈ (lbs)',
  skinTypeLabel: 'آپ کی جلد کی قسم',
  allergyQuestion: 'کون سی مصنوعات یا اجزاء آپ کو الرجی یا جلن کا باعث بنتے ہیں؟',
  customAllergyPlaceholder: 'اگر کوئی اور الرجی ہو تو یہاں لکھیں...',
  workoutSectionTitle: 'ورزش کی اقسام اور ہفتہ وار معمول',
  sessionsPerWeekLabel: 'ہفتہ وار سیشن:',
  daysPerWeekSuffix: 'دن / ہفتہ',
  goalLabel: 'اسکن کیئر اور فٹنس کا بنیادی مقصد',
  generatePlanBtn: 'اے آئی ذاتی پلان تیار کریں',
  generatingPlanBtn: 'آپ کا ذاتی پلان تیار کیا جا رہا ہے...',
  recTitle: 'آپ کے لیے ذاتی سفارشات (اسکن کیئر اور علاقائی مصنوعات)',
  recRegionalSubtitle: 'آپ کے ملک کے مطابق مصنوعات',
  recRegionalTitle: 'علاقائی اسکن کیئر مصنوعات دستیاب ہیں:',
  refreshAiBtn: 'اے آئی پلان دوبارہ بنائیں',
  whereToBuy: 'دستیاب مقام:',
  keyActives: 'اہم اجزاء:',
  addToRegimen: 'روٹین میں شامل کریں',
  addedToRegimen: 'روٹین میں شامل ہے',
  routineSectionKicker: 'مرحلہ وار اسکن کیئر پروٹوکول',
  routineSectionTitle: 'صبح، ورزش کے بعد اور رات کا ذاتی اسکن کیئر روٹین',
  allergyVerification: 'الرجی تحفظ:',
  fitnessKpiCalorie: 'روزانہ کیلوریز کا ہدف',
  fitnessKpiLogged: 'کل ریکارڈ شدہ:',
  fitnessKpiWeight: 'موجودہ وزن',
  fitnessKpiCalibratedAge: 'عمر کے مطابق:',
  fitnessKpiHydration: 'روزانہ پانی کا ہدف',
  fitnessKpiAvg7d: '7 دن کی اوسط:',
  fitnessKpiHeartRate: 'دل کی دھڑکن کا زون',
  fitnessKpiCompletedWorkouts: 'مکمل شدہ ورزشیں:',
  postWorkoutProtocolTitle: 'ورزش اور پسینے کے بعد جلد کی حفاظت',
  weeklyRegimenTitle: 'آپ کا اے آئی ہفتہ وار ورزش پلان',
  weeklyRegimenSubtitle: 'کسی بھی ورزش پر کلک کر کے کیمرہ کوچ سے طریقہ سیکھیں',
  markCompleteBtn: 'مکمل نشان زد کریں',
  completedBadge: 'مکمل شدہ',
  cameraInstructionsBtn: 'کیمرہ ہدایات',
  logFormTitle: 'ورزش اور وزن کی پیشرفت درج کریں',
  logFormSubtitle: 'اپنی مکمل شدہ ورزش، موجودہ وزن اور پانی کی مقدار ریکارڈ کریں۔',
  workoutSessionLabel: 'ورزش کا سیشن',
  waterIntakeLabel: 'پانی کی مقدار (لیٹر)',
  durationMinutesLabel: 'وقت (منٹ)',
  caloriesBurnedLabel: 'کیلوریز (kcal)',
  skincareDoneCheckbox: 'ورزش کے بعد اسکن کیئر روٹین مکمل کیا',
  addProgressEntryBtn: 'پیشرفت محفوظ کریں',
  progressTableTitle: 'فٹنس اور اسکن کیئر پیشرفت کا ریکارڈ',
  entriesRecorded: 'اندراجات',
  colDate: 'تاریخ',
  colSession: 'سیشن',
  colWeight: 'وزن',
  colBurn: 'کیلوریز',
  colWater: 'پانی',
  colSkincare: 'اسکن کیئر',
  statusDone: 'مکمل',
  statusPending: 'باقی',
  scannerModeExercise: 'ورزش کا طریقہ کوچ',
  scannerModeSkin: 'چہرے کی جلد کا اسکینر',
  scannerExerciseTitle: 'اپنی ورزش کا انداز اسکین کریں',
  scannerSkinTitle: 'اپنا چہرہ اسکین کریں',
  scannerExerciseDesc:
    'اگر آپ کو کسی ورزش کا درست طریقہ معلوم نہیں تو اپنے کیمرے سے تصویر لیں اور اپنی عمر اور وزن کے مطابق مرحلہ وار ہدایات حاصل کریں۔',
  scannerSkinDesc:
    'اپنے چہرے کی تصویر لیں تاکہ جلد کی نمی، سرخی اور بہترین مصنوعات کا تجزیہ کیا جا سکے۔',
  targetExerciseLabel: 'کیمرہ ہدایات کے لیے ورزش منتخب کریں',
  openCameraBtn: 'کیمرہ کھولیں',
  snapPhotoBtn: 'تصویر لیں اور ہدایات حاصل کریں',
  uploadPhotoBtn: 'تصویر اپ لوڈ کریں',
  coachTipTitle: 'کوچ کا مشورہ',
  stepByStepHeader: 'مرحلہ وار ہدایات',
  postureCuesHeader: 'درست انداز اور غلطیوں سے بچاؤ',
  avoidTriggersHeader: 'ان اجزاء سے پرہیز کریں',
  pdfSectionTitle: 'آپ کی ذاتی پی ڈی ایف رپورٹ',
  membershipTitle: 'بیلا کیئر ممبرشپ میں شامل ہوں',
  membershipSubmitBtn: 'اکاؤنٹ بنائیں',
  settingsModalTitle: 'زبان اور علاقائی ترتیبات',
  settingsModalSubtitle: 'اپنی پسندیدہ زبان منتخب کریں، پوری ویب سائٹ اسی زبان میں نظر آئے گی۔',
  autoLanguageToggleLabel: 'ملک تبدیل ہونے پر زبان خودکار طور پر تبدیل کریں',
  selectLanguageLabel: 'ویب سائٹ اور اے آئی کی زبان',
  closeBtn: 'محفوظ کریں',
  bagModalTitle: 'آپ کا منتخب اسکن کیئر بیگ',
  skinTypesMap: {
    Sensitive: 'حساس (Sensitive)',
    Dry: 'خشک (Dry)',
    Combination: 'ملی جلی (Combination)',
    Oily: 'چکنی (Oily)',
    Normal: 'نارمل (Normal)',
  },
  allergyMap: {
    Perfumes: 'پرفیوم (Perfumes)',
    Alcohol: 'الکحل (Alcohol)',
    Parabens: 'پیرابینز (Parabens)',
    Fragrances: 'مصنوعی خوشبو (Fragrances)',
    'Sulfates (SLS)': 'سلفیٹ (Sulfates)',
    'Essential Oils': 'ایسینشل آئلز (Essential Oils)',
  },
  workoutMap: {
    'No Exercise': 'کوئی ورزش نہیں (No Exercise)',
    'Strength Training': 'اسٹرینتھ ٹریننگ (وزن اٹھانا)',
    'Pilates & Core': 'پلاٹیز اور کور ورزش',
    'Outdoor Running': 'دوڑنا (Running)',
    'HIIT / Cardio': 'کارڈیو / HIIT',
    'Yoga & Mobility': 'یوگا اور لچک',
    'Cycling / Spin': 'سائیکلنگ',
  },
};

const AR_UI: UITranslations = {
  ...EN_UI,
  navProfile: 'ملفي الشخصي',
  navScanner: 'مدرب الكاميرا',
  navRecommendations: 'العناية بالبشرة',
  navFitness: 'لوحة اللياقة',
  navMembership: 'تقرير PDF والنادي',
  downloadPdfBtn: 'تحميل خطة PDF',
  heroGeoPrefix: 'الموقع الجغرافي الإقليمي نشط',
  heroTitle: 'جمال آمن وعافية نشطة، مخصصة لك',
  heroSubtitle:
    'تعرفي على بشرتك، وتجنبي التهيج، واكتشفي منتجات العناية المناسبة لمناخ بلدك — مع لوحة لياقة بالذكاء الاصطناعي ومدرب كاميرا مصمم لعمرك ووزنك.',
  heroQuote: 'بشرتك وصحتك، أولويتنا',
  heroPersonaliseBtn: 'تخصيص خطتي الآن',
  heroCameraBtn: 'فتح مدرب الكاميرا',
  tab1: '1. ملفي الشخصي والبيانات',
  tab2: '2. روتين البشرة والمنتجات الإقليمية',
  tab3: '3. لوحة اللياقة البدنية',
  tab4: '4. مدرب الكاميرا وفاحص البشرة',
  tab5: '5. تقرير PDF والعضوية',
  settingsBtn: 'اللغة والإعدادات',
  regimenBagBtn: 'حقيبة العناية',
  profileCardTitle: 'تعرف على بشرتك وجسمك',
  detectGpsBtn: 'تحديد موقعي',
  switchCountryLabel: 'تغيير الدولة والكتالوج الإقليمي',
  formHeaderTitle: 'الملف الشخصي، حساسية البشرة واللياقة البدنية',
  fullNameLabel: 'الاسم الكامل',
  ageLabel: 'العمر (سنوات)',
  weightLabel: 'الوزن',
  skinTypeLabel: 'نوع بشرتك',
  allergyQuestion: 'ما هي المنتجات أو المكونات التي تسبب لك تهيجاً أو حساسية؟',
  workoutSectionTitle: 'أنواع التمارين والتكرار الأسبوعي',
  generatePlanBtn: 'إنشاء خطتي المخصصة بالذكاء الاصطناعي',
  generatingPlanBtn: 'جاري إنشاء الخطة بالذكاء الاصطناعي...',
  recTitle: 'توصياتك المخصصة (العناية بالبشرة والمنتجات الإقليمية)',
  addToRegimen: 'إضافة إلى الروتين',
  addedToRegimen: 'تمت الإضافة',
  markCompleteBtn: 'تحديد كمكتمل',
  completedBadge: 'مكتمل',
  cameraInstructionsBtn: 'تعليمات الكاميرا',
  openCameraBtn: 'فتح الكاميرا',
  snapPhotoBtn: 'التقاط صورة وتحليل',
  uploadPhotoBtn: 'رفع صورة',
  membershipTitle: 'انضم إلى عضوية BellaCare',
  membershipSubmitBtn: 'إنشاء حساب',
  settingsModalTitle: 'اللغة والإعدادات الإقليمية',
  closeBtn: 'تم',
};

const HI_UI: UITranslations = {
  ...EN_UI,
  navProfile: 'मेरी प्रोफ़ाइल',
  navScanner: 'कैमरा कोच',
  navRecommendations: 'स्किनकेयर और उत्पाद',
  navFitness: 'फिटनेस डैशबोर्ड',
  navMembership: 'PDF रिपोर्ट और क्लब',
  downloadPdfBtn: 'PDF प्लान डाउनलोड करें',
  heroGeoPrefix: 'क्षेत्रीय जियोलोकेशन सक्रिय',
  heroTitle: 'सुरक्षित सौंदर्य और सक्रिय स्वास्थ्य, आपके लिए',
  heroSubtitle:
    'अपनी त्वचा को जानें, एलर्जी से बचें और अपने देश के मौसम के अनुसार सही स्किनकेयर उत्पाद पाएं — साथ ही अपनी उम्र और वजन के अनुसार AI फिटनेस डैशबोर्ड और कैमरा कोच का उपयोग करें।',
  heroQuote: 'आपकी त्वचा और स्वास्थ्य, हमारी प्राथमिकता',
  heroPersonaliseBtn: 'मेरा प्लान तैयार करें',
  heroCameraBtn: 'कैमरा कोच खोलें',
  tab1: '1. मेरी प्रोफ़ाइल और विवरण',
  tab2: '2. स्किनकेयर और क्षेत्रीय उत्पाद',
  tab3: '3. फिटनेस डैशबोर्ड',
  tab4: '4. कैमरा एक्सरसाइज और स्किन कोच',
  tab5: '5. PDF रिपोर्ट और सदस्यता',
  settingsBtn: 'भाषा और सेटिंग्स',
  regimenBagBtn: 'रूटीन बैग',
  profileCardTitle: 'अपनी त्वचा और शरीर को जानें',
  detectGpsBtn: 'मेरा स्थान खोजें',
  switchCountryLabel: 'देश और क्षेत्रीय कैटलॉग बदलें',
  formHeaderTitle: 'व्यक्तिगत प्रोफ़ाइल, त्वचा संवेदनशीलता और फिटनेस',
  fullNameLabel: 'पूरा नाम',
  ageLabel: 'उम्र (वर्ष)',
  weightLabel: 'वजन',
  skinTypeLabel: 'आपकी त्वचा का प्रकार',
  allergyQuestion: 'कौन से उत्पाद या तत्व आपको एलर्जी या जलन पैदा करते हैं?',
  workoutSectionTitle: 'वर्कआउट के प्रकार और साप्ताहिक आवृत्ति',
  generatePlanBtn: 'AI व्यक्तिगत प्लान बनाएं',
  generatingPlanBtn: 'AI प्लान तैयार हो रहा है...',
  recTitle: 'आपकी व्यक्तिगत सिफारिशें (स्किनकेयर और क्षेत्रीय उत्पाद)',
  addToRegimen: 'रूटीन में जोड़ें',
  addedToRegimen: 'रूटीन में जुड़ा हुआ',
  markCompleteBtn: 'पूर्ण चिह्नित करें',
  completedBadge: 'पूर्ण',
  cameraInstructionsBtn: 'कैमरा निर्देश',
  openCameraBtn: 'कैमरा खोलें',
  snapPhotoBtn: 'फोटो लें और निर्देश पाएं',
  uploadPhotoBtn: 'फोटो अपलोड करें',
  membershipTitle: 'BellaCare सदस्यता से जुड़ें',
  membershipSubmitBtn: 'अकाउंट बनाएं',
  settingsModalTitle: 'भाषा और क्षेत्रीय सेटिंग्स',
  closeBtn: 'सहेजें',
};

const PT_UI: UITranslations = {
  ...EN_UI,
  navProfile: 'Meu Perfil',
  navScanner: 'Treinador Câmera',
  navRecommendations: 'Skincare & Produtos',
  navFitness: 'Painel Fitness',
  navMembership: 'Relatório PDF & Clube',
  downloadPdfBtn: 'Baixar Plano PDF',
  heroGeoPrefix: 'Geolocalização Regional Ativa',
  heroTitle: 'Beleza segura e bem-estar ativo, para você',
  heroSubtitle:
    'Conheça sua pele, evite irritações e descubra produtos regionais ideais para o clima do seu país—com um painel fitness de IA e treinador por câmera calibrado para sua idade e peso.',
  heroQuote: 'Sua pele e saúde, nossa prioridade',
  heroPersonaliseBtn: 'Personalizar Meu Plano',
  heroCameraBtn: 'Abrir Câmera Coach',
  tab1: '1. Meu Perfil e Dados',
  tab2: '2. Skincare e Produtos Regionais',
  tab3: '3. Painel Fitness',
  tab4: '4. Câmera Coach e Scanner',
  tab5: '5. Relatório PDF e Clube',
  settingsBtn: 'Idioma e Ajustes',
  regimenBagBtn: 'Minha Sacola',
  generatePlanBtn: 'Gerar Plano Personalizado com IA',
  generatingPlanBtn: 'Gerando Plano com IA...',
  addToRegimen: 'Adicionar à Rotina',
  addedToRegimen: 'Adicionado',
  settingsModalTitle: 'Idioma e Configurações Regionais',
  closeBtn: 'Concluído',
};

const JA_UI: UITranslations = {
  ...EN_UI,
  navProfile: 'マイプロフィール',
  navScanner: 'カメラコーチ',
  navRecommendations: 'スキンケア＆地域製品',
  navFitness: 'フィットネス管理',
  navMembership: 'PDFレポート＆会員',
  downloadPdfBtn: 'PDFプランを保存',
  heroGeoPrefix: '地域ジオロケーション有効',
  heroTitle: 'あなたのための安全な美しさとアクティブウェルネス',
  heroSubtitle:
    '肌質やアレルギーに合わせて地域の気候に最適なスキンケア製品を提案。年齢・体重・ワークアウトに合わせたAIフィットネスダッシュボードとカメラフォームコーチを統合。',
  heroQuote: 'あなたの肌と健康が最優先',
  heroPersonaliseBtn: 'プランをパーソナライズ',
  heroCameraBtn: 'カメラコーチを開く',
  tab1: '1. プロフィール入力',
  tab2: '2. スキンケア＆地域製品',
  tab3: '3. フィットネスダッシュボード',
  tab4: '4. カメラフォーム＆肌スキャナー',
  tab5: '5. PDFレポート＆メンバーシップ',
  settingsBtn: '言語と設定',
  regimenBagBtn: 'マイバッグ',
  generatePlanBtn: 'AIパーソナライズプランを作成',
  generatingPlanBtn: 'AIプランを生成中...',
  addToRegimen: 'ルーティンに追加',
  addedToRegimen: '追加済み',
  settingsModalTitle: '言語と地域設定',
  closeBtn: '完了',
};

export const UI_TRANSLATIONS: Record<LanguageCode, UITranslations> = {
  en: EN_UI,
  es: ES_UI,
  fr: FR_UI,
  de: DE_UI,
  ur: UR_UI,
  ar: AR_UI,
  hi: HI_UI,
  pt: PT_UI,
  ja: JA_UI,
};

export function getLocalizedPlanPreset(
  lang: LanguageCode,
  basePlan: AIRecommendationPlan,
  profile: UserProfile,
  country: string,
  city: string,
  currency: string
): AIRecommendationPlan {
  const genderCalorieTarget =
    profile.gender === 'Male' ? 540 : profile.gender === 'Other' ? 470 : 420;
  const genderWaterLiters =
    profile.gender === 'Male' ? 3.3 : profile.gender === 'Other' ? 2.9 : 2.6;

  const calibratedBasePlan: AIRecommendationPlan = {
    ...basePlan,
    fitnessPlan: {
      ...basePlan.fitnessPlan,
      dailyCalorieBurnTarget: genderCalorieTarget,
      dailyHydrationLiters: genderWaterLiters,
    },
  };

  if (lang === 'es') {
    return {
      ...calibratedBasePlan,
      locationContext: `${city}, ${country} · Moneda: ${currency} · Protección UV y Barrera Cutánea`,
      holisticSummary: `Diseñado para ${profile.name} (${ES_UI.genderMap[profile.gender]}, ${profile.age} años, ${profile.weight} ${profile.weightUnit}) con piel ${ES_UI.skinTypesMap[profile.skinType]} en ${city}, ${country}. Combinamos hidratantes 100% libres de fragancias, alcohol y parabenos con limpieza micelar post-entreno y una rutina de ejercicios de ${profile.workoutFrequency} días/semana calibrada para tu género, edad y peso.`,
      skincareRoutine: [
        {
          timeOfDay: 'Mañana (AM)',
          stepNumber: 1,
          title: 'Limpieza Suave Preservadora de Lípidos',
          productType: 'Gel-Crema Syndet sin Sulfatos',
          keyIngredients: 'Glicerina 5%, Agua Termal, Niacinamida 2%',
          allergySafeNote: '0% Perfume · 0% Alcohol · 0% Parabenos',
          instructions: 'Masajea sobre la piel húmeda durante 30 segundos con agua tibia para limpiar sin resecar la barrera.',
        },
        {
          timeOfDay: 'Mañana (AM)',
          stepNumber: 2,
          title: 'Sérum Hipoalergénico Reparador B5',
          productType: 'Sérum Calmante Concentrado',
          keyIngredients: 'Pantenol (Vitamina B5), Madecassoside, Ácido Hialurónico',
          allergySafeNote: 'Hipoalergénico · Sin Aceites Esenciales · Sin Fragancia',
          instructions: 'Aplica 3 gotas sobre rostro húmedo para sellar la hidratación frente al clima de tu ciudad.',
        },
        {
          timeOfDay: 'Mañana (AM)',
          stepNumber: 3,
          title: 'Fotoprotección Resistente al Sudor SPF 50+',
          productType: 'Fluido Mineral-Híbrido SPF 50+ PA++++',
          keyIngredients: 'Tinosorb S, Ectoína, Óxido de Zinc, Vitamina E',
          allergySafeNote: 'No pica en los ojos al sudar durante el ejercicio',
          instructions: 'Aplica dos dedos de producto 15 minutos antes de entrenar al aire libre o salir al sol.',
        },
        {
          timeOfDay: 'Post-Entreno',
          stepNumber: 4,
          title: 'Reset Micelar Inmediato Anti-Sudor',
          productType: 'Agua Micelar Dermatológica Suave',
          keyIngredients: 'Extracto de Pepino, Alantoína, Micelas pH Fisiológico',
          allergySafeNote: 'Sin Alcohol · Sin Parabenos · Testado en piel sensible',
          instructions: 'Dentro de los 10 minutos posteriores al entrenamiento, limpia el sudor y aclara con agua fresca.',
        },
        {
          timeOfDay: 'Noche (PM)',
          stepNumber: 5,
          title: 'Emulsión Recuperadora del Microbioma',
          productType: 'Crema Hidratante Sin Fragancia',
          keyIngredients: 'Ceramida NP, Escualano 8%, Complejo Prebiótico',
          allergySafeNote: '0% Parabenos · 0% Fragancias',
          instructions: 'Aplica una capa uniforme en rostro y cuello tras la limpieza nocturna para calmar rojeces.',
        },
        {
          timeOfDay: 'Noche (PM)',
          stepNumber: 6,
          title: 'Sello Nocturno Reparador con Centella',
          productType: 'Bálsamo Calmante Cica',
          keyIngredients: 'Centella Asiática, Manteca de Karité, Gluconato de Zinc',
          allergySafeNote: 'Validado dermatológicamente para piel reactiva',
          instructions: 'Aplica en las zonas más secas o expuestas al viento tras días de running.',
        },
      ],
      fitnessPlan: {
        ...calibratedBasePlan.fitnessPlan,
        hydrationScheduleNote: `Bebe ${genderWaterLiters} Litros de agua al día (calibrado para género ${ES_UI.genderMap[profile.gender]}): 500 ml al despertar, 700 ml durante tu actividad física, el resto durante la tarde y 500 ml en la cena para mantener la piel limpia, hidratada y los poros libres de toxinas.`,
        whatToAvoidForHealth: [
          'Evita tocarte el rostro con las manos sucias o con toallas de gimnasio (causa principal de acné y poros obstruidos).',
          'Evita ingredientes comedogénicos que tapan los poros (aceite de coco pesado, alcohol desnaturalizado, fragancias y parabenos).',
          'Evita azúcares refinados, bebidas energéticas azucaradas y exceso de frituras que aumentan la grasa y los brotes de acné.',
          'Evita dejar el sudor secándose en tus poros por más de 15 minutos después de ejercitarte.',
          'Evita lavar tu rostro con agua muy caliente o dormir sin limpiar el protector solar.',
        ],
        targetHeartRateZoneBpm: '134 – 162 LPM (Zona 2–3 Aeróbica y Fuerza)',
        postWorkoutSkinProtocol:
          'Seca el sudor a toques suaves con una toalla limpia de microfibra (sin frotar), rocía agua termal y limpia con Agua Micelar Suave en menos de 10 minutos.',
        weeklyWorkouts: [
          {
            id: 'w-1',
            day: 'Lunes',
            title: 'Escultura de Tren Inferior y Estabilidad Core',
            workoutType: 'Entrenamiento de Fuerza',
            durationMinutes: 45,
            estimatedCalories: profile.gender === 'Male' ? 410 : profile.gender === 'Other' ? 375 : 340,
            intensity: 'Moderada',
            exercises: [
              {
                name: 'Sentadilla Goblet con Mancuerna',
                sets: '4 series',
                reps: '10–12 reps',
                targetMuscles: 'Cuádriceps, Glúteos, Core',
                formCue: 'Sujeta la pesa junto al esternón, codos hacia adentro, pecho erguido y baja de forma controlada.',
              },
              {
                name: 'Peso Muerto Rumano (RDL)',
                sets: '3 series',
                reps: '12 reps',
                targetMuscles: 'Isquiotibiales, Glúteo Mayor',
                formCue: 'Lleva la cadera hacia atrás con rodillas semiflexionadas y espalda recta.',
              },
            ],
          },
          {
            id: 'w-2',
            day: 'Miércoles',
            title: 'Pilates Postural y Alineación Profunda del Core',
            workoutType: 'Pilates y Core',
            durationMinutes: 40,
            estimatedCalories: profile.gender === 'Male' ? 295 : profile.gender === 'Other' ? 265 : 240,
            intensity: 'Suave',
            exercises: [
              {
                name: 'Plancha Frontal con Activación Escapular',
                sets: '3 series',
                reps: '45 segundos',
                targetMuscles: 'Transverso Abdominal, Glúteos',
                formCue: 'Alinea los codos bajo los hombros, contrae glúteos y mantén el cuello neutro.',
              },
              {
                name: 'Puente de Glúteo Articulado',
                sets: '3 series',
                reps: '15 reps lentas',
                targetMuscles: 'Cadena Posterior, Isquiotibiales',
                formCue: 'Eleva la pelvis vértebra por vértebra sin arquear las costillas.',
              },
            ],
          },
        ],
      },
    };
  }

  if (lang === 'ur') {
    return {
      ...calibratedBasePlan,
      locationContext: `${city}, ${country} · مقامی کرنسی: ${currency} · موسم اور جلد کی حفاظت`,
      holisticSummary: `${profile.name} (${profile.age} سال، وزن ${profile.weight} ${profile.weightUnit}) کے لیے خاص طور پر تیار کردہ پلان۔ آپ کی ${profile.skinType} جلد اور ${city}, ${country} کے موسم کو مدنظر رکھتے ہوئے خوشبو، الکحل اور پیرابینز سے پاک مصنوعات اور ہفتے میں ${profile.workoutFrequency} دن کی متوازن ورزش شامل کی گئی ہے۔`,
      skincareRoutine: [
        {
          timeOfDay: 'صبح (AM)',
          stepNumber: 1,
          title: 'نرم کلینزنگ جیل (جلد کی نمی برقرار رکھنے کے لیے)',
          productType: 'سلفیٹ سے پاک کلینزر',
          keyIngredients: 'گلیسرین 5%، تھرمل واٹر، نیاسینامائڈ 2%',
          allergySafeNote: '0% پرفیوم · 0% الکحل · 0% پیرابینز',
          instructions: 'چہرے کو نیم گرم پانی سے گیلا کر کے 30 سیکنڈ تک نرمی سے مساج کریں اور دھو لیں۔',
        },
        {
          timeOfDay: 'صبح (AM)',
          stepNumber: 2,
          title: 'ہائپو الرجنک وٹامن B5 سیرم',
          productType: 'بیریئر ریپیئر سیرم',
          keyIngredients: 'پینتھینول (وٹامن B5)، ہائیلورونک ایسڈ',
          allergySafeNote: 'خوشبو اور ایسینشل آئلز سے مکمل پاک',
          instructions: 'چہرے پر 3 قطرے لگائیں تاکہ دن بھر جلد کی نمی برقرار رہے۔',
        },
        {
          timeOfDay: 'صبح (AM)',
          stepNumber: 3,
          title: 'پسینے سے محفوظ سن اسکرین SPF 50+',
          productType: 'منرل ہائبرڈ سن بلاک SPF 50+',
          keyIngredients: 'زنک آکسائیڈ، وٹامن ای، ایکٹوائن',
          allergySafeNote: 'ورزش کے دوران آنکھوں میں جلن نہیں کرتا',
          instructions: 'دھوپ میں نکلنے یا ورزش سے 15 منٹ پہلے چہرے اور گردن پر لگائیں۔',
        },
        {
          timeOfDay: 'ورزش کے بعد',
          stepNumber: 4,
          title: 'ورزش کے فوری بعد مائسیلر واٹر کلینزنگ',
          productType: 'سوتھنگ مائسیلر واٹر',
          keyIngredients: 'کھیرے کا عرق، ایلانٹوائن',
          allergySafeNote: 'الکحل اور صابن سے پاک',
          instructions: 'ورزش ختم کرنے کے 10 منٹ کے اندر پسینہ صاف کریں تاکہ دانے یا سرخی نہ ہو۔',
        },
        {
          timeOfDay: 'رات (PM)',
          stepNumber: 5,
          title: 'سیرامائڈ موئسچرائزنگ کریم',
          productType: 'خوشبو کے بغیر ہائیڈریٹنگ کریم',
          keyIngredients: 'سیرامائڈز، اسکوالین 8%',
          allergySafeNote: 'حساس جلد کے لیے محفوظ',
          instructions: 'رات کو چہرہ دھونے کے بعد پورے چہرے اور گردن پر لگائیں۔',
        },
      ],
      fitnessPlan: {
        ...calibratedBasePlan.fitnessPlan,
        postWorkoutSkinProtocol:
          'ورزش کے دوران پسینہ صاف تولیے سے نرمی سے تھپتھپا کر خشک کریں (رگڑیں نہیں) اور 10 منٹ کے اندر مائسیلر واٹر سے چہرہ صاف کریں۔',
      },
    };
  }

  return calibratedBasePlan;
}

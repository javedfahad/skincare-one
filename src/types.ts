export type LanguageCode = 'en' | 'es' | 'fr' | 'de' | 'ur' | 'ar' | 'hi' | 'pt' | 'ja';

export interface GeolocationData {
  country: string;
  countryCode: string;
  city: string;
  region: string;
  currency: string;
  temperatureC: number;
  humidityPercent: number;
  uvIndex: number;
  climateSummary: string;
  source: string;
  detectedLanguage: LanguageCode;
  detectedLanguageName: string;
}

export interface UserProfile {
  name: string;
  gender: 'Male' | 'Female' | 'Other';
  age: number;
  weight: number;
  weightUnit: 'kg' | 'lbs';
  heightUnit: 'ft-in' | 'cm';
  heightFeet: number;
  heightInches: number;
  heightCm: number;
  skinType: 'Sensitive' | 'Dry' | 'Oily' | 'Combination' | 'Normal';
  allergies: string[];
  customAllergy: string;
  skinConcerns: string[];
  customSkinConcern?: string;
  workoutTypes: string[];
  workoutFrequency: number;
  fitnessGoal: string;
  country: string;
  countryCode: string;
  city: string;
}

export interface SkincareStep {
  timeOfDay: string;
  stepNumber: number;
  title: string;
  productType: string;
  keyIngredients: string;
  allergySafeNote: string;
  instructions: string;
}

export interface RegionalProduct {
  id: string;
  name: string;
  brand: string;
  category: string;
  localPrice: string;
  retailerInRegion: string;
  suitabilityLabel: string;
  keyIngredients: string;
  freeFrom: string;
  whyForYou: string;
  bottleStyle: 'serum' | 'cream' | 'micellar' | 'spf' | 'cleanser' | 'mist';
}

export interface ExerciseItem {
  name: string;
  sets: string;
  reps: string;
  targetMuscles: string;
  formCue: string;
}

export interface WorkoutSession {
  id: string;
  day: string;
  title: string;
  workoutType: string;
  durationMinutes: number;
  estimatedCalories: number;
  intensity: string;
  exercises: ExerciseItem[];
}

export interface AIRecommendationPlan {
  generatedAt: string;
  locationContext: string;
  holisticSummary: string;
  skincareRoutine: SkincareStep[];
  regionalProducts: RegionalProduct[];
  fitnessPlan: {
    dailyCalorieBurnTarget: number;
    dailyHydrationLiters: number;
    hydrationScheduleNote?: string;
    whatToAvoidForHealth?: string[];
    targetHeartRateZoneBpm: string;
    postWorkoutSkinProtocol: string;
    weeklyWorkouts: WorkoutSession[];
  };
}

export interface CameraAnalysisResult {
  mode: 'exercise' | 'skin';
  detectedSubject: string;
  confidenceOrSafetyNote: string;
  stepByStepInstructions: string[];
  keyCorrectionsOrWarnings: string[];
  breathingOrHydrationCadence: string;
  ageWeightPersonalization: string;
  skincareSynergyTip: string;
  analyzedAt: string;
}

export interface ProgressLogEntry {
  id: string;
  date: string;
  weight: number;
  workoutTitle: string;
  durationMinutes: number;
  caloriesBurned: number;
  waterLiters: number;
  skincareCompleted: boolean;
}

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Camera,
  Check,
  CheckCircle2,
  Copy,
  Crown,
  Download,
  Droplets,
  Dumbbell,
  FileText,
  Globe,
  Heart,
  RefreshCw,
  Settings,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Star,
  Trash2,
  User,
  X,
} from 'lucide-react';
import {
  AIRecommendationPlan,
  CameraAnalysisResult,
  GeolocationData,
  LanguageCode,
  ProgressLogEntry,
  RegionalProduct,
  UserProfile,
} from './types';
import {
  INITIAL_GEOLOCATION,
  INITIAL_PROFILE,
  INITIAL_PROGRESS_LOGS,
  INITIAL_RECOMMENDATION_PLAN,
} from './data/defaultPlan';
import {
  SUPPORTED_LANGUAGES,
  UI_TRANSLATIONS,
  getLocalizedPlanPreset,
} from './i18n/translations';
import { UI_EXTRA_LABELS } from './i18n/uiExtras';
import { ProductBottleArt } from './components/ProductBottleArt';
import { CameraCoachPanel } from './components/CameraCoachPanel';
import { FitnessDashboardPanel } from './components/FitnessDashboardPanel';
import { downloadPersonalisedPlanPdf } from './utils/pdfGenerator';

type ActiveTab = 'profile' | 'recommendations' | 'fitness' | 'scanner' | 'membership';

const ALLERGY_OPTIONS = [
  'Perfumes',
  'Alcohol',
  'Parabens',
  'Fragrances',
  'Sulfates (SLS)',
  'Essential Oils',
];

const SKIN_CONCERN_OPTIONS = [
  'Acne & Breakouts',
  'Enlarged / Clogged Pores',
  'Blackheads & Excess Oil',
  'Dark Spots & Pigmentation',
  'Redness & Irritation',
  'Fine Lines & Dryness',
];

const WORKOUT_TYPE_OPTIONS = [
  'No Exercise',
  'Strength Training',
  'Pilates & Core',
  'Outdoor Running',
  'HIIT / Cardio',
  'Yoga & Mobility',
  'Cycling / Spin',
];

const SKIN_TYPES: UserProfile['skinType'][] = [
  'Sensitive',
  'Dry',
  'Combination',
  'Oily',
  'Normal',
];

const SUPPORTED_COUNTRIES = [
  { code: 'US', label: 'United States (Los Angeles · USD $ · English)' },
  { code: 'ES', label: 'Spain (Madrid · EUR € · Español)' },
  { code: 'MX', label: 'Mexico (Mexico City · MXN $ · Español)' },
  { code: 'GB', label: 'United Kingdom (London · GBP £ · English)' },
  { code: 'FR', label: 'France (Paris · EUR € · Français)' },
  { code: 'DE', label: 'Germany (Berlin · EUR € · Deutsch)' },
  { code: 'PK', label: 'Pakistan (Lahore · PKR ₨ · اردو)' },
  { code: 'AE', label: 'United Arab Emirates (Dubai · AED · العربية)' },
  { code: 'IN', label: 'India (Mumbai · INR ₹ · हिन्दी)' },
  { code: 'BR', label: 'Brazil (São Paulo · BRL R$ · Português)' },
  { code: 'JP', label: 'Japan (Tokyo · JPY ¥ · 日本語)' },
  { code: 'AU', label: 'Australia (Sydney · AUD A$ · English)' },
  { code: 'CA', label: 'Canada (Toronto · CAD C$ · English)' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('profile');
  const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [geolocation, setGeolocation] = useState<GeolocationData>(INITIAL_GEOLOCATION);

  // Raw string input states so users can freely backspace all digits (e.g. 23 -> 2 -> "") or start from 0/empty
  const [ageInput, setAgeInput] = useState<string>('');
  const [weightInput, setWeightInput] = useState<string>('');
  const [heightFeetInput, setHeightFeetInput] = useState<string>('');
  const [heightInchesInput, setHeightInchesInput] = useState<string>('');
  const [heightCmInput, setHeightCmInput] = useState<string>('');

  // Language & Settings State
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [autoSyncLanguageWithCountry, setAutoSyncLanguageWithCountry] = useState<boolean>(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isBagOpen, setIsBagOpen] = useState<boolean>(false);
  const [highlightProfileForm, setHighlightProfileForm] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [basePlan, setBasePlan] = useState<AIRecommendationPlan>(INITIAL_RECOMMENDATION_PLAN);
  const [hasCustomAiPlan, setHasCustomAiPlan] = useState<boolean>(false);
  const [customAiPlanLang, setCustomAiPlanLang] = useState<LanguageCode | null>(null);
  const [hasEditedFitnessGoal, setHasEditedFitnessGoal] = useState<boolean>(false);
  const [isGeneratingPlan, setIsGeneratingPlan] = useState<boolean>(false);
  const [planError, setPlanError] = useState<string | null>(null);

  const [selectedRegimenProducts, setSelectedRegimenProducts] = useState<RegionalProduct[]>([
    INITIAL_RECOMMENDATION_PLAN.regionalProducts[0],
    INITIAL_RECOMMENDATION_PLAN.regionalProducts[1],
  ]);

  const [progressLogs, setProgressLogs] = useState<ProgressLogEntry[]>(INITIAL_PROGRESS_LOGS);
  const [completedWorkoutIds, setCompletedWorkoutIds] = useState<string[]>(['w-1']);

  const [selectedExerciseForCamera, setSelectedExerciseForCamera] = useState<string>(
    'Dumbbell Goblet Squat'
  );
  const [cameraResult, setCameraResult] = useState<CameraAnalysisResult | null>(null);
  const [cameraResultLang, setCameraResultLang] = useState<LanguageCode | null>(null);

  // Membership Registration State
  const [memberName, setMemberName] = useState<string>(INITIAL_PROFILE.name);
  const [memberEmail, setMemberEmail] = useState<string>('elena.navarro@bellacare.studio');
  const [memberPassword, setMemberPassword] = useState<string>('');
  const [memberTerms, setMemberTerms] = useState<boolean>(true);
  const [membershipJoined, setMembershipJoined] = useState<boolean>(false);

  const workspaceRef = useRef<HTMLDivElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const userManuallySelectedLanguageRef = useRef<boolean>(false);

  const t = UI_TRANSLATIONS[language] || UI_TRANSLATIONS.en;
  const extra = UI_EXTRA_LABELS[language] || UI_EXTRA_LABELS.en;
  const currentLangOption =
    SUPPORTED_LANGUAGES.find((l) => l.code === language) || SUPPORTED_LANGUAGES[0];

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 4000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const plan: AIRecommendationPlan = useMemo(() => {
    if (hasCustomAiPlan && customAiPlanLang === language) {
      return basePlan;
    }
    return getLocalizedPlanPreset(
      language,
      INITIAL_RECOMMENDATION_PLAN,
      profile,
      geolocation.country,
      geolocation.city,
      geolocation.currency
    );
  }, [hasCustomAiPlan, customAiPlanLang, language, basePlan, profile, geolocation]);

  // Keep selected exercise synced to the active language's localized exercises
  useEffect(() => {
    const firstEx = plan.fitnessPlan.weeklyWorkouts[0]?.exercises[0]?.name;
    if (firstEx) {
      setSelectedExerciseForCamera(firstEx);
    }
  }, [language, plan.fitnessPlan.weeklyWorkouts]);

  const scrollToWorkspace = (targetTab?: ActiveTab) => {
    if (targetTab) {
      setActiveTab(targetTab);
    }
    setTimeout(() => {
      workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  // Silent background check of user country & language on mount (never overwrites user-chosen language)
  useEffect(() => {
    const fetchInitialGeolocation = async () => {
      try {
        const res = await fetch('/api/geolocation');
        if (res.ok) {
          const data: GeolocationData = await res.json();
          setGeolocation(data);
          setProfile((prev) => ({
            ...prev,
            country: data.country,
            countryCode: data.countryCode,
            city: data.city,
          }));
          if (data.detectedLanguage && !userManuallySelectedLanguageRef.current) {
            setLanguage(data.detectedLanguage);
          }
        }
      } catch {
        // Silent fallback
      }
    };
    void fetchInitialGeolocation();
  }, []);

  const handleLanguageChange = (newLang: LanguageCode) => {
    userManuallySelectedLanguageRef.current = true;
    setLanguage(newLang);
    setHasCustomAiPlan(false);
    setCustomAiPlanLang(null);
    if (!hasEditedFitnessGoal) {
      setProfile((prev) => ({
        ...prev,
        fitnessGoal: UI_EXTRA_LABELS[newLang]?.defaultFitnessGoal || prev.fitnessGoal,
      }));
    }
    const langObj = SUPPORTED_LANGUAGES.find((l) => l.code === newLang);
    const nextExtra = UI_EXTRA_LABELS[newLang] || UI_EXTRA_LABELS.en;
    showToast(`${nextExtra.languageChangedPrefix} ${langObj?.nativeName || newLang}`);
  };

  const handleCountryOverride = async (countryCode: string) => {
    try {
      const res = await fetch(`/api/geolocation?countryCode=${encodeURIComponent(countryCode)}`);
      if (res.ok) {
        const data: GeolocationData = await res.json();
        setGeolocation(data);
        setProfile((prev) => ({
          ...prev,
          country: data.country,
          countryCode: data.countryCode,
          city: data.city,
        }));
        if (autoSyncLanguageWithCountry && data.detectedLanguage) {
          userManuallySelectedLanguageRef.current = true;
          setLanguage(data.detectedLanguage);
          setHasCustomAiPlan(false);
          setCustomAiPlanLang(null);
          showToast(`${data.country} · ${data.detectedLanguageName}`);
        } else {
          showToast(`${data.city}, ${data.country}`);
        }
        return;
      }
    } catch {
      // Fallback below for offline BellaCare_prototipo.html
    }

    // Offline client-side preset fallback so BellaCare_prototipo.html works on any laptop
    const offlinePresets: Record<string, { country: string; city: string; currency: string; lang: LanguageCode; langName: string }> = {
      US: { country: 'United States', city: 'Los Angeles', currency: 'USD ($)', lang: 'en', langName: 'English' },
      ES: { country: 'Spain', city: 'Madrid', currency: 'EUR (€)', lang: 'es', langName: 'Español' },
      MX: { country: 'Mexico', city: 'Mexico City', currency: 'MXN ($)', lang: 'es', langName: 'Español' },
      GB: { country: 'United Kingdom', city: 'London', currency: 'GBP (£)', lang: 'en', langName: 'English' },
      FR: { country: 'France', city: 'Paris', currency: 'EUR (€)', lang: 'fr', langName: 'Français' },
      DE: { country: 'Germany', city: 'Berlin', currency: 'EUR (€)', lang: 'de', langName: 'Deutsch' },
      PK: { country: 'Pakistan', city: 'Lahore', currency: 'PKR (₨)', lang: 'ur', langName: 'اردو' },
      AE: { country: 'United Arab Emirates', city: 'Dubai', currency: 'AED', lang: 'ar', langName: 'العربية' },
      IN: { country: 'India', city: 'Mumbai', currency: 'INR (₹)', lang: 'hi', langName: 'हिन्दी' },
      BR: { country: 'Brazil', city: 'São Paulo', currency: 'BRL (R$)', lang: 'pt', langName: 'Português' },
      JP: { country: 'Japan', city: 'Tokyo', currency: 'JPY (¥)', lang: 'ja', langName: '日本語' },
      AU: { country: 'Australia', city: 'Sydney', currency: 'AUD (A$)', lang: 'en', langName: 'English' },
      CA: { country: 'Canada', city: 'Toronto', currency: 'CAD (C$)', lang: 'en', langName: 'English' },
    };
    const p = offlinePresets[countryCode] || offlinePresets.ES;
    setGeolocation((prev) => ({
      ...prev,
      country: p.country,
      countryCode,
      city: p.city,
      currency: p.currency,
      detectedLanguage: p.lang,
      detectedLanguageName: p.langName,
    }));
    setProfile((prev) => ({
      ...prev,
      country: p.country,
      countryCode,
      city: p.city,
    }));
    if (autoSyncLanguageWithCountry) {
      userManuallySelectedLanguageRef.current = true;
      setLanguage(p.lang);
      setHasCustomAiPlan(false);
      setCustomAiPlanLang(null);
    }
    showToast(`${p.city}, ${p.country} · ${p.langName}`);
  };

  // Clean input handlers that allow complete backspacing to empty string ("")
  const handleAgeInputChange = (raw: string) => {
    const cleaned = raw.replace(/[^0-9]/g, '');
    setAgeInput(cleaned);
    setProfile((prev) => ({
      ...prev,
      age: cleaned === '' ? 0 : parseInt(cleaned, 10),
    }));
  };

  const handleWeightInputChange = (raw: string) => {
    if (raw === '' || /^\d*\.?\d*$/.test(raw)) {
      setWeightInput(raw);
      setProfile((prev) => ({
        ...prev,
        weight: raw === '' || raw === '.' ? 0 : parseFloat(raw),
      }));
    }
  };

  const handleHeightFeetChange = (raw: string) => {
    const cleaned = raw.replace(/[^0-9]/g, '');
    setHeightFeetInput(cleaned);
    const ft = cleaned === '' ? 0 : parseInt(cleaned, 10);
    const inch = heightInchesInput === '' ? 0 : parseInt(heightInchesInput, 10);
    const totalCm = Math.round((ft * 12 + inch) * 2.54);
    setProfile((prev) => ({
      ...prev,
      heightFeet: ft,
      heightCm: totalCm > 0 ? totalCm : prev.heightCm,
    }));
  };

  const handleHeightInchesChange = (raw: string) => {
    const cleaned = raw.replace(/[^0-9]/g, '');
    setHeightInchesInput(cleaned);
    const inch = cleaned === '' ? 0 : parseInt(cleaned, 10);
    const ft = heightFeetInput === '' ? 0 : parseInt(heightFeetInput, 10);
    const totalCm = Math.round((ft * 12 + inch) * 2.54);
    setProfile((prev) => ({
      ...prev,
      heightInches: inch,
      heightCm: totalCm > 0 ? totalCm : prev.heightCm,
    }));
  };

  const handleHeightCmChange = (raw: string) => {
    const cleaned = raw.replace(/[^0-9]/g, '');
    setHeightCmInput(cleaned);
    const cm = cleaned === '' ? 0 : parseInt(cleaned, 10);
    const totalInches = Math.round(cm / 2.54);
    const ft = Math.floor(totalInches / 12);
    const inch = totalInches % 12;
    setProfile((prev) => ({
      ...prev,
      heightCm: cm,
      heightFeet: cm > 0 ? ft : prev.heightFeet,
      heightInches: cm > 0 ? inch : prev.heightInches,
    }));
  };

  const toggleAllergy = (item: string) => {
    setProfile((prev) => ({
      ...prev,
      allergies: prev.allergies.includes(item)
        ? prev.allergies.filter((a) => a !== item)
        : [...prev.allergies, item],
    }));
  };

  const toggleSkinConcern = (item: string) => {
    setProfile((prev) => ({
      ...prev,
      skinConcerns: prev.skinConcerns.includes(item)
        ? prev.skinConcerns.filter((c) => c !== item)
        : [...prev.skinConcerns, item],
    }));
  };

  // Never auto-select workouts if user unchecks them; support 'No Exercise' explicitly
  const toggleWorkoutType = (item: string) => {
    setProfile((prev) => {
      const exists = prev.workoutTypes.includes(item);
      if (exists) {
        return {
          ...prev,
          workoutTypes: prev.workoutTypes.filter((w) => w !== item),
        };
      }
      if (item === 'No Exercise') {
        return {
          ...prev,
          workoutTypes: ['No Exercise'],
          workoutFrequency: 0,
        };
      }
      const withoutNoExercise = prev.workoutTypes.filter((w) => w !== 'No Exercise');
      return {
        ...prev,
        workoutTypes: [...withoutNoExercise, item],
        workoutFrequency: prev.workoutFrequency === 0 ? 3 : prev.workoutFrequency,
      };
    });
  };

  const handleHeroPersonaliseClick = () => {
    setActiveTab('profile');
    setHighlightProfileForm(true);
    setTimeout(() => {
      workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      nameInputRef.current?.focus();
    }, 60);
    setTimeout(() => {
      setHighlightProfileForm(false);
    }, 2200);
    showToast(`${t.profileCardTitle} — ${t.nextToCameraBtn}`);
  };

  const handleGeneratePersonalisedPlan = async (options?: {
    e?: React.FormEvent;
    targetTab?: ActiveTab;
  }) => {
    if (options?.e) options.e.preventDefault();
    const destinationTab: ActiveTab = options?.targetTab || 'recommendations';

    // If going to Camera Coach ('scanner'), switch tab immediately so the user lands right on Camera Coach
    if (destinationTab === 'scanner') {
      setActiveTab('scanner');
      setTimeout(() => {
        workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
      showToast(`${t.tab4} — ${profile.name}`);
    }

    setIsGeneratingPlan(true);
    setPlanError(null);

    const effectiveProfile: UserProfile = {
      ...profile,
      age: profile.age > 0 ? profile.age : 25,
      weight: profile.weight > 0 ? profile.weight : 60,
      heightFeet: profile.heightFeet > 0 ? profile.heightFeet : 5,
      heightInches: profile.heightInches >= 0 ? profile.heightInches : 6,
      heightCm: profile.heightCm > 0 ? profile.heightCm : 168,
    };

    const requestedLang = language;
    try {
      const response = await fetch('/api/recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile: effectiveProfile, geolocation, language: requestedLang }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Could not generate AI recommendations.');
      }
      setBasePlan(data);
      setHasCustomAiPlan(true);
      setCustomAiPlanLang(requestedLang);
      if (Array.isArray(data.regionalProducts) && data.regionalProducts.length > 0) {
        setSelectedRegimenProducts(data.regionalProducts.slice(0, 2));
      }
      const firstEx = data.fitnessPlan?.weeklyWorkouts?.[0]?.exercises?.[0]?.name;
      if (firstEx) {
        setSelectedExerciseForCamera(firstEx);
      }
      if (destinationTab !== 'scanner') {
        setActiveTab(destinationTab);
        setTimeout(() => {
          workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
      showToast(`${t.recTitle} — ${effectiveProfile.name}`);
    } catch {
      const fallbackLocalized = getLocalizedPlanPreset(
        requestedLang,
        INITIAL_RECOMMENDATION_PLAN,
        effectiveProfile,
        geolocation.country,
        geolocation.city,
        geolocation.currency
      );
      setBasePlan(fallbackLocalized);
      setHasCustomAiPlan(false);
      setCustomAiPlanLang(null);
      if (destinationTab !== 'scanner') {
        setActiveTab(destinationTab);
        setTimeout(() => {
          workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
      showToast(`${t.recTitle} (${geolocation.country})`);
    } finally {
      setIsGeneratingPlan(false);
    }
  };

  const toggleProductInBag = (product: RegionalProduct) => {
    setSelectedRegimenProducts((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        showToast(`Removed ${product.name}`);
        return prev.filter((p) => p.id !== product.id);
      }
      showToast(`${t.addedToRegimen}: ${product.name}`);
      return [...prev, product];
    });
  };

  const handleToggleWorkoutComplete = (
    workoutId: string,
    workoutTitle: string,
    duration: number,
    calories: number
  ) => {
    const alreadyDone = completedWorkoutIds.includes(workoutId);
    if (alreadyDone) {
      setCompletedWorkoutIds((prev) => prev.filter((id) => id !== workoutId));
    } else {
      setCompletedWorkoutIds((prev) => [...prev, workoutId]);
      setProgressLogs((prev) => [
        ...prev,
        {
          id: `log-${Date.now()}`,
          date: new Date().toISOString().slice(0, 10),
          weight: profile.weight > 0 ? profile.weight : 60,
          workoutTitle,
          durationMinutes: duration,
          caloriesBurned: calories,
          waterLiters: plan.fitnessPlan.dailyHydrationLiters,
          skincareCompleted: true,
        },
      ]);
      showToast(`${t.completedBadge}: ${workoutTitle}`);
    }
  };

  const handleAddProgressLog = (entry: Omit<ProgressLogEntry, 'id'>) => {
    setProgressLogs((prev) => [
      ...prev,
      {
        ...entry,
        id: `log-${Date.now()}`,
      },
    ]);
    setProfile((prev) => ({
      ...prev,
      weight: entry.weight,
    }));
    setWeightInput(String(entry.weight));
    showToast(`${t.addProgressEntryBtn}: ${entry.workoutTitle}`);
  };

  const handleAskCameraCoach = (exerciseName: string) => {
    setSelectedExerciseForCamera(exerciseName);
    scrollToWorkspace('scanner');
    showToast(`${t.scannerModeExercise}: ${exerciseName}`);
  };

  const allExercisesList = useMemo(() => {
    const list: string[] = [];
    plan.fitnessPlan.weeklyWorkouts.forEach((w) => {
      w.exercises.forEach((ex) => {
        if (!list.includes(ex.name)) {
          list.push(ex.name);
        }
      });
    });
    if (list.length === 0) {
      return ['Dumbbell Goblet Squat', 'Romanian Deadlift (RDL)', 'Forearm Plank', 'Pilates Hundred'];
    }
    return list;
  }, [plan]);

  const handleExportPdf = () => {
    const exportPlan =
      hasCustomAiPlan && customAiPlanLang === language
        ? plan
        : getLocalizedPlanPreset(
            language,
            INITIAL_RECOMMENDATION_PLAN,
            profile,
            geolocation.country,
            geolocation.city,
            geolocation.currency
          );

    downloadPersonalisedPlanPdf({
      profile,
      geolocation,
      plan: exportPlan,
      cameraResult: cameraResult && cameraResultLang === language ? cameraResult : null,
      progressLogs,
      language,
    });
    showToast(`${t.downloadPdfBtn} — ${profile.name} (${currentLangOption.nativeName})`);
  };

  // Public shareable URL (automatically converts private ais-dev- URL to public ais-pre- Shared App URL)
  const publicShareUrl =
    typeof window !== 'undefined'
      ? window.location.origin.replace('ais-dev-', 'ais-pre-')
      : 'https://ais-pre-n5hua2rkyfryirxazkzzuh-157037147611.asia-southeast1.run.app';

  const whatsappShareText = `Check out BellaCare — Personalised Skincare Routine, Water & Health Guide, AI Fitness Dashboard & Camera Coach: ${publicShareUrl}`;
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(whatsappShareText)}`;

  const handleCopyPublicLink = async () => {
    try {
      await navigator.clipboard.writeText(publicShareUrl);
      showToast(`Copied public WhatsApp link: ${publicShareUrl}`);
    } catch {
      showToast(`Public link: ${publicShareUrl}`);
    }
  };

  // Download standalone BellaCare_prototipo.html file to send directly on WhatsApp and run on any laptop
  const handleDownloadHtmlPrototype = async () => {
    try {
      if (window.location.protocol !== 'file:') {
        const res = await fetch('/api/download-prototype');
        if (res.ok) {
          const htmlText = await res.text();
          if (htmlText && !htmlText.includes('/@vite/client')) {
            const blob = new Blob([htmlText], { type: 'text/html;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = 'BellaCare_prototipo.html';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            showToast('Downloaded working BellaCare_prototipo.html — open it directly in Chrome or send on WhatsApp!');
            return;
          }
        }
      }
    } catch {
      // Fallback to serializing current standalone document
    }

    const fullHtml = `<!doctype html>\n${document.documentElement.outerHTML}`;
    const blob = new Blob([fullHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'BellaCare_prototipo.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Downloaded BellaCare_prototipo.html — ready to send on WhatsApp!');
  };

  const formattedHeightSummary =
    profile.heightUnit === 'cm'
      ? `${heightCmInput || profile.heightCm || 0} cm`
      : `${heightFeetInput || profile.heightFeet || 0} ft ${heightInchesInput || profile.heightInches || 0} in`;

  return (
    <div
      dir={currentLangOption.dir}
      className="min-h-screen flex flex-col bg-[#FDF6F8] text-[#2A1820]"
    >
      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#2A1820] text-white px-4 py-3 rounded-2xl shadow-lg border border-[#C94A76] flex items-center gap-3 text-xs font-medium">
          <CheckCircle2 className="w-4 h-4 text-[#F59EBD] shrink-0" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="ml-auto text-[#F2BACD] hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#F0D4DF]">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('profile');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-2xl font-bold tracking-tight text-[#2A1820] font-serif-display whitespace-nowrap shrink-0"
          >
            BellaCare
          </a>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#63424E]">
            <button
              type="button"
              onClick={() => scrollToWorkspace('profile')}
              className={`hover:text-[#C94A76] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'profile' ? 'text-[#C94A76] font-semibold underline underline-offset-8' : ''
              }`}
            >
              {t.navProfile}
            </button>
            <button
              type="button"
              onClick={() => scrollToWorkspace('scanner')}
              className={`hover:text-[#C94A76] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'scanner' ? 'text-[#C94A76] font-semibold underline underline-offset-8' : ''
              }`}
            >
              {t.navScanner}
            </button>
            <button
              type="button"
              onClick={() => scrollToWorkspace('recommendations')}
              className={`hover:text-[#C94A76] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'recommendations' ? 'text-[#C94A76] font-semibold underline underline-offset-8' : ''
              }`}
            >
              {t.navRecommendations}
            </button>
            <button
              type="button"
              onClick={() => scrollToWorkspace('fitness')}
              className={`hover:text-[#C94A76] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'fitness' ? 'text-[#C94A76] font-semibold underline underline-offset-8' : ''
              }`}
            >
              {t.navFitness}
            </button>
            <button
              type="button"
              onClick={() => scrollToWorkspace('membership')}
              className={`hover:text-[#C94A76] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'membership' ? 'text-[#C94A76] font-semibold underline underline-offset-8' : ''
              }`}
            >
              {t.navMembership}
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleExportPdf}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#C94A76] hover:bg-[#B23B65] rounded-full shadow-2xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.downloadPdfBtn}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-10">
        {/* Hero Banner (Geolocation API badge hidden) */}
        <section className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#FCE8F0] via-[#F9D6E5] to-[#F3C2D6] border border-[#EFC3D4] shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h1
                  className="text-4xl sm:text-5xl font-bold text-[#2A1820] tracking-tight leading-[1.12]"
                  style={{ textWrap: 'balance' }}
                >
                  {t.heroTitle}
                </h1>

                <p className="text-base text-[#54323F] max-w-xl leading-relaxed">
                  {t.heroSubtitle}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleHeroPersonaliseClick}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C94A76] hover:bg-[#B23B65] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>{t.heroPersonaliseBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToWorkspace('scanner')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/90 hover:bg-white text-[#5C3443] border border-[#E5B8C9] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Camera className="w-4 h-4 text-[#C94A76]" />
                    <span>{t.heroCameraBtn}</span>
                  </button>
                </div>
              </div>

              {/* 3 BellaCare Trust Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#E5B5C7]/70 text-xs text-[#4A2C37]">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-[#C94A76] shrink-0" />
                  <span>{t.pillar1}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Dumbbell className="w-5 h-5 text-[#C94A76] shrink-0" />
                  <span>{t.pillar2}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Heart className="w-5 h-5 text-[#C94A76] shrink-0" />
                  <span>{t.pillar3}</span>
                </div>
              </div>
            </div>

            {/* Hero Right Visual Frame */}
            <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#F5C6D8] flex items-center justify-center p-6 overflow-hidden">
              <div className="relative w-full h-full max-h-80 rounded-2xl overflow-hidden border-2 border-white/80 shadow-md bg-[#FCEEF3]">
                <img
                  src="/assets/aistudio/image_34e45d00.png"
                  alt="BellaCare holistic skincare and camera coach showcase"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2A1820]/85 via-[#2A1820]/45 to-transparent p-4 text-white">
                  <p className="font-serif-display italic text-base">
                    &ldquo;{t.heroQuote}&rdquo;
                  </p>
                  <p className="text-xs text-[#F7D7E3] mt-0.5">
                    {profile.name} · {t.skinTypesMap[profile.skinType] || profile.skinType}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BellaCare 5-Tab Workspace Selector Bar + Language/Settings & Regimen Bag Controls */}
        <div
          ref={workspaceRef}
          className="flex flex-wrap items-center justify-between gap-4 bg-white rounded-2xl border border-[#F0D4DF] p-2.5 shadow-2xs scroll-mt-24"
        >
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'profile'
                  ? 'bg-[#C94A76] text-white shadow-2xs'
                  : 'text-[#5C3A47] hover:bg-[#FDF0F5]'
              }`}
            >
              <User className="w-4 h-4" />
              <span>{t.tab1}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('recommendations')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'recommendations'
                  ? 'bg-[#C94A76] text-white shadow-2xs'
                  : 'text-[#5C3A47] hover:bg-[#FDF0F5]'
              }`}
            >
              <Star className="w-4 h-4" />
              <span>{t.tab2}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('fitness')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'fitness'
                  ? 'bg-[#C94A76] text-white shadow-2xs'
                  : 'text-[#5C3A47] hover:bg-[#FDF0F5]'
              }`}
            >
              <Dumbbell className="w-4 h-4" />
              <span>{t.tab3}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('scanner')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'scanner'
                  ? 'bg-[#C94A76] text-white shadow-2xs'
                  : 'text-[#5C3A47] hover:bg-[#FDF0F5]'
              }`}
            >
              <Camera className="w-4 h-4" />
              <span>{t.tab4}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('membership')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'membership'
                  ? 'bg-[#C94A76] text-white shadow-2xs'
                  : 'text-[#5C3A47] hover:bg-[#FDF0F5]'
              }`}
            >
              <Crown className="w-4 h-4" />
              <span>{t.tab5}</span>
            </button>
          </div>

          {/* Language Selector, Settings Modal Button & Regimen Bag Button */}
          <div className="flex flex-wrap items-center gap-2 px-1">
            <div className="inline-flex items-center gap-1.5 rounded-xl bg-[#FDF2F6] border border-[#EBC7D5] px-2.5 py-1.5">
              <Globe className="w-3.5 h-3.5 text-[#C94A76]" />
              <select
                aria-label={t.selectLanguageLabel}
                value={language}
                onChange={(e) => handleLanguageChange(e.target.value as LanguageCode)}
                className="bg-transparent text-xs font-semibold text-[#2A1820] focus:outline-none cursor-pointer"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.nativeName} ({lang.englishName})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleDownloadHtmlPrototype}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#25D366] hover:bg-[#1EBE5B] text-white text-xs font-bold shadow-2xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
              title="Download standalone BellaCare_prototipo.html file to send on WhatsApp"
            >
              <Download className="w-3.5 h-3.5" />
              <span>BellaCare_prototipo.html</span>
            </button>

            <button
              type="button"
              onClick={handleCopyPublicLink}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#EBC7D5] bg-white hover:bg-[#FDF2F6] text-xs font-semibold text-[#5C3A47] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              title={extra.copyPublicLinkBtn}
            >
              <Copy className="w-3.5 h-3.5 text-[#C94A76]" />
              <span>{extra.copyLinkBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsSettingsOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#EBC7D5] bg-white hover:bg-[#FDF2F6] text-xs font-semibold text-[#5C3A47] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Settings className="w-3.5 h-3.5 text-[#C94A76]" />
              <span>{t.settingsBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FDF2F6] hover:bg-[#F7DCE6] border border-[#EBC7D5] text-xs font-semibold text-[#2A1820] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#C94A76]" />
              <span>{t.regimenBagBtn}:</span>
              <strong className="font-mono-tabular text-[#C94A76]">{selectedRegimenProducts.length}</strong>
            </button>
          </div>
        </div>

        {/* TAB 1: MI PERFIL — Personal Details, Height (ft/in), Weight (kg/lbs), Acne/Pores Concerns, Skin Allergies & Optional Workouts */}
        {activeTab === 'profile' && (
          <section
            className={`bg-white rounded-3xl border shadow-2xs p-6 lg:p-10 transition-all ${
              highlightProfileForm
                ? 'border-[#C94A76] ring-4 ring-[#C94A76]/20'
                : 'border-[#F0D4DF]'
            }`}
          >
            <form
              onSubmit={(e) => handleGeneratePersonalisedPlan({ e, targetTab: 'scanner' })}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              {/* Left Column: BellaCare Illustration Card + Gender-Customized Chart Preview (Regional Geolocation API hidden) */}
              <div className="lg:col-span-4 space-y-6">
                <div className="rounded-3xl bg-[#FDF2F6] border border-[#F2D2DF] p-6 text-center space-y-4">
                  <div className="w-28 h-28 mx-auto rounded-full bg-[#F9DCE7] border-2 border-[#E7B2C6] flex items-center justify-center">
                    <svg className="w-16 h-16 text-[#C94A76]" viewBox="0 0 80 80" fill="none">
                      <ellipse cx="40" cy="42" rx="20" ry="25" stroke="currentColor" strokeWidth="2.5" />
                      <path d="M26 26 C30 16 50 16 54 26" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                      <path d="M31 39 Q34 36 37 39" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                      <path d="M43 39 Q46 36 49 39" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                      <path d="M35 52 Q40 56 45 52" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-[#2A1820]">{t.profileCardTitle}</h2>
                    <p className="text-xs text-[#63424E] mt-1.5 leading-relaxed">
                      {t.profileCardDesc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#EED2DD] text-left space-y-2 text-xs text-[#5C3A47]">
                    <div className="flex justify-between">
                      <span>{t.fullNameLabel}:</span>
                      <span className="font-semibold text-[#2A1820]">{profile.name || '—'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{t.genderLabel}:</span>
                      <span className="font-semibold text-[#C94A76]">
                        {t.genderMap[profile.gender] || profile.gender}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>{t.ageLabel}:</span>
                      <span className="font-mono-tabular font-semibold text-[#2A1820]">
                        {ageInput !== '' ? ageInput : '0'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>{t.heightLabel}:</span>
                      <span className="font-mono-tabular font-semibold text-[#2A1820]">
                        {formattedHeightSummary}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>{t.weightLabel}:</span>
                      <span className="font-mono-tabular font-semibold text-[#2A1820]">
                        {weightInput !== '' ? weightInput : '0'} {profile.weightUnit}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>{t.skinTypeLabel}:</span>
                      <span className="font-semibold text-[#C94A76]">
                        {t.skinTypesMap[profile.skinType] || profile.skinType}
                      </span>
                    </div>
                    {profile.skinConcerns.length > 0 && (
                      <div className="pt-1 border-t border-[#F4DFEA]">
                        <span className="block text-[11px] font-semibold text-[#2A1820]">
                          {profile.skinConcerns.map((c) => t.skinConcernsMap[c] || c).join(', ')}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Live Gender-Customised Biometric & Skin Chart inside My Profile */}
                  {(() => {
                    const gChart =
                      profile.gender === 'Male'
                        ? {
                            title: `${t.genderMap.Male} · ${extra.chartSuffix}`,
                            color: '#2B6CB0',
                            burn: '540 kcal',
                            water: '3.3 L',
                            bars: [
                              { label: extra.profileMaleBars[0], pct: 89 },
                              { label: extra.profileMaleBars[1], pct: 86 },
                              { label: extra.profileMaleBars[2], pct: 84 },
                              { label: extra.profileMaleBars[3], pct: 88 },
                            ],
                          }
                        : profile.gender === 'Other'
                        ? {
                            title: `${t.genderMap.Other} · ${extra.chartSuffix}`,
                            color: '#7C4D8B',
                            burn: '470 kcal',
                            water: '2.9 L',
                            bars: [
                              { label: extra.profileOtherBars[0], pct: 85 },
                              { label: extra.profileOtherBars[1], pct: 84 },
                              { label: extra.profileOtherBars[2], pct: 86 },
                              { label: extra.profileOtherBars[3], pct: 85 },
                            ],
                          }
                        : {
                            title: `${t.genderMap.Female} · ${extra.chartSuffix}`,
                            color: '#C94A76',
                            burn: '420 kcal',
                            water: '2.6 L',
                            bars: [
                              { label: extra.profileFemaleBars[0], pct: 82 },
                              { label: extra.profileFemaleBars[1], pct: 90 },
                              { label: extra.profileFemaleBars[2], pct: 87 },
                              { label: extra.profileFemaleBars[3], pct: 89 },
                            ],
                          };
                    return (
                      <div className="pt-4 border-t border-[#EED2DD] text-left space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#2A1820]">
                            {gChart.title}
                          </span>
                          <span
                            className="text-[11px] font-mono-tabular font-bold px-2 py-0.5 rounded-full text-white"
                            style={{ backgroundColor: gChart.color }}
                          >
                            {gChart.burn} · {gChart.water}
                          </span>
                        </div>

                        <div className="space-y-2 pt-1">
                          {gChart.bars.map((b, idx) => (
                            <div key={idx} className="space-y-1">
                              <div className="flex justify-between text-[11px] font-medium text-[#4A2C37]">
                                <span>{b.label}</span>
                                <span className="font-mono-tabular font-bold">{b.pct}%</span>
                              </div>
                              <div className="w-full h-2 rounded-full bg-white border border-[#EED2DD] overflow-hidden">
                                <div
                                  className="h-full rounded-full transition-all duration-300"
                                  style={{ width: `${b.pct}%`, backgroundColor: gChart.color }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>

              {/* Right Column: Personal Biometrics, Gender, Height (ft/in), Weight (kg/lbs), Skin Type, Acne & Pores, Allergies & Workouts */}
              <div className="lg:col-span-8 space-y-6">
                <div className="flex items-center justify-between border-b border-[#F2DCE4] pb-3">
                  <div>
                    <h3 className="text-xl font-bold text-[#2A1820]">{t.formHeaderTitle}</h3>
                    <p className="text-xs text-[#6E4453]">{t.formHeaderSubtitle}</p>
                  </div>
                  <span className="text-xs font-semibold text-[#C94A76] font-mono-tabular">
                    {t.formStepBadge}
                  </span>
                </div>

                {/* Row 1: Full Name, Gender (Male / Female / Other) & Age */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5C3A47] mb-1.5">
                      {t.fullNameLabel}
                    </label>
                    <input
                      ref={nameInputRef}
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      placeholder={extra.namePlaceholder}
                      className="w-full rounded-xl border border-[#E6C2D0] bg-[#FDF8FA] px-3.5 py-2.5 text-sm text-[#2A1820] focus:outline-none focus:ring-2 focus:ring-[#C94A76]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5C3A47] mb-1.5">
                      {t.genderLabel}
                    </label>
                    <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#FDF8FA] p-1 border border-[#E6C2D0]">
                      {(['Male', 'Female', 'Other'] as const).map((gOption) => {
                        const isSelected = profile.gender === gOption;
                        return (
                          <button
                            key={gOption}
                            type="button"
                            onClick={() => setProfile({ ...profile, gender: gOption })}
                            className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-colors cursor-pointer truncate ${
                              isSelected
                                ? 'bg-[#C94A76] text-white shadow-2xs'
                                : 'text-[#5C3A47] hover:bg-[#F7E4EC]'
                            }`}
                          >
                            {t.genderMap[gOption] || gOption}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5C3A47] mb-1.5">
                      {t.ageLabel}
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={ageInput}
                      onChange={(e) => handleAgeInputChange(e.target.value)}
                      placeholder="0"
                      className="w-full rounded-xl border border-[#E6C2D0] bg-[#FDF8FA] px-3.5 py-2.5 text-sm text-[#2A1820] font-mono-tabular focus:outline-none focus:ring-2 focus:ring-[#C94A76]"
                    />
                  </div>
                </div>

                {/* Row 2: Weight (kg / lbs Pounds) & Height (Feet & Inches / cm) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Weight with explicit kg and lbs (Pounds) choice */}
                  <div className="p-4 rounded-2xl bg-[#FDF8FA] border border-[#EAD0DA] space-y-2.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-[#2A1820]">
                        {t.weightLabel}
                      </label>
                      <div className="inline-flex rounded-lg bg-[#F5DCE6] p-0.5 border border-[#E5B8C9]">
                        <button
                          type="button"
                          onClick={() => setProfile((prev) => ({ ...prev, weightUnit: 'kg' }))}
                          className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                            profile.weightUnit === 'kg'
                              ? 'bg-[#C94A76] text-white'
                              : 'text-[#5C3A47] hover:text-[#2A1820]'
                          }`}
                        >
                          {t.kgLabel}
                        </button>
                        <button
                          type="button"
                          onClick={() => setProfile((prev) => ({ ...prev, weightUnit: 'lbs' }))}
                          className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                            profile.weightUnit === 'lbs'
                              ? 'bg-[#C94A76] text-white'
                              : 'text-[#5C3A47] hover:text-[#2A1820]'
                          }`}
                        >
                          {t.poundsLabel}
                        </button>
                      </div>
                    </div>

                    <div className="relative flex items-center">
                      <input
                        type="text"
                        inputMode="decimal"
                        value={weightInput}
                        onChange={(e) => handleWeightInputChange(e.target.value)}
                        placeholder="0"
                        className="w-full rounded-xl border border-[#E6C2D0] bg-white px-3.5 py-2.5 pr-14 text-sm text-[#2A1820] font-mono-tabular focus:outline-none focus:ring-2 focus:ring-[#C94A76]"
                      />
                      <span className="absolute right-3.5 text-xs font-bold text-[#C94A76]">
                        {profile.weightUnit}
                      </span>
                    </div>
                  </div>

                  {/* Height with Feet & Inches (ft / in) default + cm option */}
                  <div className="p-4 rounded-2xl bg-[#FDF8FA] border border-[#EAD0DA] space-y-2.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-[#2A1820]">
                        {t.heightLabel}
                      </label>
                      <div className="inline-flex rounded-lg bg-[#F5DCE6] p-0.5 border border-[#E5B8C9]">
                        <button
                          type="button"
                          onClick={() => setProfile((prev) => ({ ...prev, heightUnit: 'ft-in' }))}
                          className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                            profile.heightUnit === 'ft-in'
                              ? 'bg-[#C94A76] text-white'
                              : 'text-[#5C3A47] hover:text-[#2A1820]'
                          }`}
                        >
                          ft &amp; in
                        </button>
                        <button
                          type="button"
                          onClick={() => setProfile((prev) => ({ ...prev, heightUnit: 'cm' }))}
                          className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                            profile.heightUnit === 'cm'
                              ? 'bg-[#C94A76] text-white'
                              : 'text-[#5C3A47] hover:text-[#2A1820]'
                          }`}
                        >
                          cm
                        </button>
                      </div>
                    </div>

                    {profile.heightUnit === 'ft-in' ? (
                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="relative flex items-center">
                          <input
                            type="text"
                            inputMode="numeric"
                            value={heightFeetInput}
                            onChange={(e) => handleHeightFeetChange(e.target.value)}
                            placeholder="0"
                            aria-label={t.feetLabel}
                            className="w-full rounded-xl border border-[#E6C2D0] bg-white px-3 py-2.5 pr-9 text-sm text-[#2A1820] font-mono-tabular focus:outline-none focus:ring-2 focus:ring-[#C94A76]"
                          />
                          <span className="absolute right-3 text-xs font-bold text-[#C94A76]">
                            ft
                          </span>
                        </div>
                        <div className="relative flex items-center">
                          <input
                            type="text"
                            inputMode="numeric"
                            value={heightInchesInput}
                            onChange={(e) => handleHeightInchesChange(e.target.value)}
                            placeholder="0"
                            aria-label={t.inchesLabel}
                            className="w-full rounded-xl border border-[#E6C2D0] bg-white px-3 py-2.5 pr-9 text-sm text-[#2A1820] font-mono-tabular focus:outline-none focus:ring-2 focus:ring-[#C94A76]"
                          />
                          <span className="absolute right-3 text-xs font-bold text-[#C94A76]">
                            in
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="relative flex items-center">
                        <input
                          type="text"
                          inputMode="numeric"
                          value={heightCmInput}
                          onChange={(e) => handleHeightCmChange(e.target.value)}
                          placeholder="0"
                          className="w-full rounded-xl border border-[#E6C2D0] bg-white px-3.5 py-2.5 pr-12 text-sm text-[#2A1820] font-mono-tabular focus:outline-none focus:ring-2 focus:ring-[#C94A76]"
                        />
                        <span className="absolute right-3.5 text-xs font-bold text-[#C94A76]">
                          cm
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Row 3: Skin Type Selector */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#5C3A47]">
                    {t.skinTypeLabel}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SKIN_TYPES.map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setProfile({ ...profile, skinType: st })}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          profile.skinType === st
                            ? 'bg-[#C94A76] text-white border-[#C94A76] shadow-2xs'
                            : 'bg-[#FDF8FA] text-[#5C3A47] border-[#E6C2D0] hover:bg-[#F9E8EF]'
                        }`}
                      >
                        {t.skinTypesMap[st] || st}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Row 3.5: Skin Concerns (Acne & Breakouts, Enlarged / Clogged Pores, etc.) */}
                <div className="space-y-2.5">
                  <label className="block text-sm font-bold text-[#2A1820]">
                    {t.skinConcernsQuestion}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {SKIN_CONCERN_OPTIONS.map((concern) => {
                      const checked = profile.skinConcerns.includes(concern);
                      return (
                        <label
                          key={concern}
                          className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                            checked
                              ? 'bg-[#FDF0F5] border-[#C94A76] text-[#C94A76]'
                              : 'bg-white border-[#E8CED8] text-[#5C3A47] hover:bg-[#FDF8FA]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleSkinConcern(concern)}
                            className="w-4 h-4 rounded accent-[#C94A76]"
                          />
                          <span>{t.skinConcernsMap[concern] || concern}</span>
                        </label>
                      );
                    })}
                  </div>
                  <input
                    type="text"
                    value={profile.customSkinConcern || ''}
                    onChange={(e) => setProfile({ ...profile, customSkinConcern: e.target.value })}
                    placeholder={t.customSkinConcernPlaceholder}
                    className="w-full rounded-xl border border-[#E6C2D0] bg-[#FDF8FA] px-3.5 py-2 text-xs text-[#2A1820] focus:outline-none focus:ring-2 focus:ring-[#C94A76]"
                  />
                </div>

                {/* Row 4: Allergy & Irritant Checklist */}
                <div className="space-y-2.5">
                  <label className="block text-sm font-bold text-[#2A1820]">
                    {t.allergyQuestion}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {ALLERGY_OPTIONS.map((item) => {
                      const checked = profile.allergies.includes(item);
                      return (
                        <label
                          key={item}
                          className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-xs font-medium cursor-pointer transition-colors ${
                            checked
                              ? 'bg-[#FDF0F5] border-[#C94A76] text-[#2A1820]'
                              : 'bg-white border-[#E8CED8] text-[#5C3A47] hover:bg-[#FDF8FA]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAllergy(item)}
                            className="w-4 h-4 rounded accent-[#C94A76]"
                          />
                          <span>{t.allergyMap[item] || item}</span>
                        </label>
                      );
                    })}
                  </div>
                  <input
                    type="text"
                    value={profile.customAllergy}
                    onChange={(e) => setProfile({ ...profile, customAllergy: e.target.value })}
                    placeholder={t.customAllergyPlaceholder}
                    className="w-full rounded-xl border border-[#E6C2D0] bg-[#FDF8FA] px-3.5 py-2 text-xs text-[#2A1820] focus:outline-none focus:ring-2 focus:ring-[#C94A76]"
                  />
                </div>

                {/* Row 5: Types of Workouts & Prominent Weekly Sessions Selector */}
                <div className="space-y-4 pt-4 border-t border-[#F4E1E8]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-[#FDF0F5] border border-[#E8BDD0] flex items-center justify-center text-[#C94A76]">
                      <Dumbbell className="w-4 h-4" />
                    </div>
                    <label className="block text-base font-bold text-[#2A1820]">
                      {t.workoutSectionTitle}
                    </label>
                  </div>

                  {/* Prominent, Large Sessions / Week Card so users never overlook it */}
                  <div className="rounded-2xl bg-[#FDF2F6] border-2 border-[#E5AFC4] p-4 sm:p-5 space-y-3 shadow-2xs">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <span className="text-sm sm:text-base font-bold text-[#2A1820] block">
                          {t.sessionsPerWeekLabel}
                        </span>
                        <span className="text-xs text-[#6E4453]">
                          {extra.sessionsPerWeekHint}
                        </span>
                      </div>

                      <select
                        value={profile.workoutFrequency}
                        onChange={(e) =>
                          setProfile({ ...profile, workoutFrequency: parseInt(e.target.value, 10) })
                        }
                        className="rounded-xl border-2 border-[#C94A76] bg-white px-4 py-2 text-sm font-bold text-[#C94A76] font-mono-tabular shadow-2xs cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C94A76]"
                      >
                        {[0, 1, 2, 3, 4, 5, 6, 7].map((n) => (
                          <option key={n} value={n}>
                            {n} {t.daysPerWeekSuffix}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Large Quick-Tap Day Pill Buttons (0 to 7 Sessions / Week) */}
                    <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 pt-1">
                      {[0, 1, 2, 3, 4, 5, 6, 7].map((n) => {
                        const isSelectedFreq = profile.workoutFrequency === n;
                        return (
                          <button
                            key={n}
                            type="button"
                            onClick={() =>
                              setProfile((prev) => ({
                                ...prev,
                                workoutFrequency: n,
                                workoutTypes:
                                  n === 0
                                    ? ['No Exercise']
                                    : prev.workoutTypes.filter((w) => w !== 'No Exercise'),
                              }))
                            }
                            className={`py-2.5 px-2 rounded-xl border text-center transition-all cursor-pointer ${
                              isSelectedFreq
                                ? 'bg-[#C94A76] border-[#C94A76] text-white shadow-xs scale-[1.02]'
                                : 'bg-white border-[#E6C2D0] text-[#4A2C37] hover:bg-[#FCEBF1]'
                            }`}
                          >
                            <span className="block text-base font-bold font-mono-tabular leading-tight">
                              {n}
                            </span>
                            <span
                              className={`block text-[10px] font-semibold ${
                                isSelectedFreq ? 'text-white/90' : 'text-[#7A4B5B]'
                              }`}
                            >
                              {n === 1 ? extra.dayWkShort : extra.daysWkShort}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Larger Types of Workouts Selection Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {WORKOUT_TYPE_OPTIONS.map((wType) => {
                      const active = profile.workoutTypes.includes(wType);
                      return (
                        <button
                          key={wType}
                          type="button"
                          onClick={() => toggleWorkoutType(wType)}
                          className={`flex items-center justify-between px-4 py-3.5 rounded-2xl border-2 text-sm font-bold transition-all cursor-pointer ${
                            active
                              ? 'bg-[#FDF0F5] border-[#C94A76] text-[#C94A76] shadow-2xs'
                              : 'bg-white border-[#E8CED8] text-[#4A2C37] hover:bg-[#FDF8FA] hover:border-[#D9AFC0]'
                          }`}
                        >
                          <span className="text-left">{t.workoutMap[wType] || wType}</span>
                          <span
                            className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ml-2 ${
                              active
                                ? 'bg-[#C94A76] text-white'
                                : 'border border-[#D9AFC0] bg-[#FDF8FA]'
                            }`}
                          >
                            {active && <Check className="w-3.5 h-3.5" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5C3A47] mb-1.5">
                      {t.goalLabel}
                    </label>
                    <input
                      type="text"
                      value={profile.fitnessGoal}
                      onChange={(e) => {
                        setHasEditedFitnessGoal(true);
                        setProfile({ ...profile, fitnessGoal: e.target.value });
                      }}
                      className="w-full rounded-xl border border-[#E6C2D0] bg-[#FDF8FA] px-3.5 py-2.5 text-sm text-[#2A1820]"
                    />
                  </div>
                </div>

                {planError && (
                  <div className="rounded-2xl bg-[#FFF5F7] border border-[#E598B4] px-4 py-3 text-xs text-[#7A2846]">
                    {planError}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#C94A76] hover:bg-[#B23B65] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Camera className="w-4 h-4" />
                    <span>{t.nextToCameraBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </form>
          </section>
        )}

        {/* TAB 2: RECOMENDACIONES — Personalised Skincare Routine, Water & What to Avoid, & Regional Product Catalog */}
        {activeTab === 'recommendations' && (
          <div className="space-y-10">
            <div className="bg-white rounded-3xl border border-[#F0D4DF] p-6 lg:p-8 shadow-2xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#7A4B5B]">
                <span>{plan.locationContext}</span>
                <span>
                  {profile.name} · {t.skinTypesMap[profile.skinType] || profile.skinType}
                </span>
              </div>
              <h2 className="text-2xl font-bold text-[#2A1820]">{t.recTitle}</h2>
              <p className="text-sm text-[#4A2C37] leading-relaxed">{plan.holisticSummary}</p>
            </div>

            {/* Daily Water Intake (Liters) & What to Avoid for Healthy Skin & Body */}
            <section className="bg-white rounded-3xl border border-[#F0D4DF] p-6 lg:p-8 shadow-2xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F2DCE4] pb-3">
                <h3 className="text-xl font-bold text-[#2A1820]">
                  {t.waterAndAvoidSectionTitle}
                </h3>
                <button
                  type="button"
                  onClick={handleExportPdf}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FDF2F6] hover:bg-[#F7DCE6] border border-[#E5B8C9] text-xs font-semibold text-[#C94A76] cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{t.downloadPdfBtn}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* How many liters of water to drink daily */}
                <div className="lg:col-span-5 rounded-2xl bg-[#FDF2F6] border border-[#E8BDD0] p-5 space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-[#C94A76] text-white flex items-center justify-center shrink-0">
                      <Droplets className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#9E355B]">
                        {t.howMuchWaterTitle}
                      </p>
                      <p className="text-2xl font-bold font-mono-tabular text-[#2A1820]">
                        {plan.fitnessPlan.dailyHydrationLiters} {extra.litersPerDay}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-[#4A2C37] leading-relaxed">
                    {plan.fitnessPlan.hydrationScheduleNote ||
                      `Drink ${plan.fitnessPlan.dailyHydrationLiters} Liters of water daily: 500 ml on waking, 750 ml around exercise, and steady sips through the afternoon to flush pores and support skin clarity.`}
                  </p>
                </div>

                {/* What to avoid to stay healthy and clear-skinned */}
                <div className="lg:col-span-7 rounded-2xl bg-[#FFF9FB] border border-[#E8BDD0] p-5 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#2A1820]">
                    <AlertTriangle className="w-4 h-4 text-[#C94A76] shrink-0" />
                    <span>{t.whatToAvoidTitle}</span>
                  </div>
                  <ul className="space-y-2 text-xs text-[#4A2C37]">
                    {(plan.fitnessPlan.whatToAvoidForHealth &&
                    plan.fitnessPlan.whatToAvoidForHealth.length > 0
                      ? plan.fitnessPlan.whatToAvoidForHealth
                      : [
                          'Avoid pore-clogging heavy oils, synthetic fragrances, and sleeping with sweat or makeup on your skin.',
                          'Avoid high-glycemic sugary drinks and ultra-processed fried foods that trigger acne and inflammation.',
                          'Avoid touching or squeezing acne and pores with unwashed hands.',
                        ]
                    ).map((avoidItem, idx) => (
                      <li key={idx} className="flex items-start gap-2 leading-relaxed">
                        <span className="font-bold text-[#C94A76] font-mono-tabular">
                          0{idx + 1}.
                        </span>
                        <span>{avoidItem}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-3xl border border-[#F0D4DF] p-6 lg:p-10 shadow-2xs space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-[#2A1820]">
                    {t.recRegionalTitle} {geolocation.country}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => handleGeneratePersonalisedPlan({ targetTab: 'recommendations' })}
                  disabled={isGeneratingPlan}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D99BB2] text-xs font-semibold text-[#C94A76] hover:bg-[#FDF2F6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingPlan ? 'animate-spin' : ''}`} />
                  <span>{t.refreshAiBtn}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {plan.regionalProducts.map((product) => {
                  const inBag = selectedRegimenProducts.some((p) => p.id === product.id);
                  return (
                    <div
                      key={product.id}
                      className="rounded-3xl border border-[#F0D4DF] bg-[#FFFBFD] p-5 flex flex-col justify-between hover:-translate-y-0.5 hover:shadow-md transition-all"
                    >
                      <div className="space-y-4">
                        <ProductBottleArt style={product.bottleStyle || 'serum'} brand={product.brand} />

                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs text-[#7A4B5B]">
                            <span className="uppercase tracking-wider text-[11px] font-semibold">
                              {product.category}
                            </span>
                            <span className="font-mono-tabular font-bold text-sm text-[#2A1820]">
                              {product.localPrice}
                            </span>
                          </div>

                          <h4 className="text-base font-bold text-[#2A1820]">{product.name}</h4>

                          <p className="text-xs text-[#2E7D5B] font-semibold flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                            <span>{product.suitabilityLabel}</span>
                          </p>
                        </div>

                        <div className="space-y-1.5 text-xs text-[#54323F] pt-2 border-t border-[#F4E1E8]">
                          <p>
                            <strong className="text-[#2A1820]">
                              {t.whereToBuy} {geolocation.country}:
                            </strong>{' '}
                            {product.retailerInRegion}
                          </p>
                          <p>
                            <strong className="text-[#2A1820]">{t.keyActives}</strong> {product.keyIngredients}
                          </p>
                          <p className="text-[#7A4B5B]">{product.freeFrom}</p>
                          <p className="italic text-[#63424E] pt-1">{product.whyForYou}</p>
                        </div>
                      </div>

                      <div className="pt-5">
                        <button
                          type="button"
                          onClick={() => toggleProductInBag(product)}
                          className={`w-full py-2.5 px-4 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center justify-center gap-2 ${
                            inBag
                              ? 'bg-[#2A1820] text-white'
                              : 'bg-[#C94A76] hover:bg-[#B23B65] text-white'
                          }`}
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>{inBag ? t.addedToRegimen : t.addToRegimen}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Step-by-Step AM / Post-Workout / PM Routine */}
            <section className="bg-white rounded-3xl border border-[#F0D4DF] p-6 lg:p-10 shadow-2xs space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#C94A76]">{t.routineSectionKicker}</p>
                <h3 className="text-2xl font-bold text-[#2A1820] mt-1">{t.routineSectionTitle}</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {plan.skincareRoutine.map((step) => (
                  <div
                    key={step.stepNumber}
                    className="rounded-2xl bg-[#FDF7F9] border border-[#F0D4DF] p-5 space-y-2.5"
                  >
                    <div className="flex items-center justify-between text-xs text-[#7A4B5B]">
                      <span className="font-bold text-[#C94A76]">
                        0{step.stepNumber}. {step.timeOfDay}
                      </span>
                      <span>{step.productType}</span>
                    </div>
                    <h4 className="text-base font-bold text-[#2A1820]">{step.title}</h4>
                    <p className="text-xs text-[#4A2C37] leading-relaxed">{step.instructions}</p>
                    <div className="pt-2 border-t border-[#F2DCE4] text-[11px] text-[#6E4453] space-y-1">
                      <div>
                        <strong className="text-[#2A1820]">{t.keyActives}</strong> {step.keyIngredients}
                      </div>
                      <div>
                        <strong className="text-[#2E7D5B]">{t.allergyVerification}</strong> {step.allergySafeNote}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* TAB 3: INTEGRATED FITNESS DASHBOARD */}
        {activeTab === 'fitness' && (
          <FitnessDashboardPanel
            profile={profile}
            language={language}
            t={t}
            plan={plan}
            progressLogs={progressLogs}
            completedWorkoutIds={completedWorkoutIds}
            onToggleWorkoutComplete={handleToggleWorkoutComplete}
            onAddProgressLog={handleAddProgressLog}
            onAskCameraCoach={handleAskCameraCoach}
          />
        )}

        {/* TAB 4: CAMERA EXERCISE & SKIN SCANNER COACH */}
        {activeTab === 'scanner' && (
          <CameraCoachPanel
            profile={profile}
            language={language}
            t={t}
            selectedExercise={selectedExerciseForCamera}
            onSelectExercise={setSelectedExerciseForCamera}
            availableExercises={allExercisesList}
            analysisResult={cameraResultLang === language ? cameraResult : null}
            onAnalysisComplete={(res) => {
              setCameraResult(res);
              setCameraResultLang(language);
            }}
            onNotify={showToast}
            onContinueToPlan={() => scrollToWorkspace('recommendations')}
          />
        )}

        {/* TAB 5: PDF REPORT DOWNLOAD & BELLACARE MEMBRESÍA */}
        {activeTab === 'membership' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-white rounded-3xl border border-[#F0D4DF] p-6 lg:p-8 shadow-2xs space-y-6">
              <div className="flex items-start justify-between gap-4 border-b border-[#F2DCE4] pb-4">
                <div>
                  <p className="text-xs font-semibold text-[#C94A76]">{t.pdfSectionKicker}</p>
                  <h2 className="text-2xl font-bold text-[#2A1820] mt-1">{t.pdfSectionTitle}</h2>
                </div>
                <FileText className="w-7 h-7 text-[#C94A76] shrink-0" />
              </div>

              <p className="text-sm text-[#54323F] leading-relaxed">{t.pdfSectionDesc}</p>

              <div className="rounded-2xl bg-[#FDF6F8] border border-[#F0D4DF] p-5 space-y-3 text-xs text-[#4A2C37]">
                <div className="flex justify-between py-1 border-b border-[#F3E1E8]">
                  <span className="font-semibold">{t.pdfProfileHolder}</span>
                  <span>
                    {profile.name} ({profile.age || 0} {extra.yrsWord} · {formattedHeightSummary} · {profile.weight || 0} {profile.weightUnit} · {t.skinTypesMap[profile.skinType] || profile.skinType})
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#F3E1E8]">
                  <span className="font-semibold">{extra.acnePoreConcernsLabel}</span>
                  <span>
                    {profile.skinConcerns.map((c) => t.skinConcernsMap[c] || c).join(', ') ||
                      extra.generalClarityCare}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#F3E1E8]">
                  <span className="font-semibold">{t.howMuchWaterTitle}</span>
                  <span className="font-mono-tabular font-bold text-[#C94A76]">
                    {plan.fitnessPlan.dailyHydrationLiters} {extra.litersPerDay}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#F3E1E8]">
                  <span className="font-semibold">{t.pdfRegionalLocation}</span>
                  <span>
                    {geolocation.city}, {geolocation.country} ({geolocation.currency})
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#F3E1E8]">
                  <span className="font-semibold">{t.pdfExcludedAllergens}</span>
                  <span>{profile.allergies.map((a) => t.allergyMap[a] || a).join(', ') || extra.noneWord}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#F3E1E8]">
                  <span className="font-semibold">{t.pdfIncludedProducts}</span>
                  <span className="font-mono-tabular">
                    {plan.skincareRoutine.length} {extra.stepsWord} · {plan.regionalProducts.length} {extra.productsWord}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#F3E1E8]">
                  <span className="font-semibold">{t.pdfWorkoutSplit}</span>
                  <span className="font-mono-tabular">
                    {plan.fitnessPlan.weeklyWorkouts.length} {extra.sessionsWkWord} · {progressLogs.length} {extra.logsWord}
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="font-semibold">{t.pdfCameraAttached}</span>
                  <span>
                    {cameraResult && cameraResultLang === language
                      ? cameraResult.detectedSubject
                      : extra.readyOnCapture}
                  </span>
                </div>
              </div>

              {/* Preview of Water Intake (Liters) & What to Avoid included in the PDF */}
              <div className="rounded-2xl bg-[#FDF2F6] border border-[#E8BDD0] p-4 space-y-2.5 text-xs text-[#4A2C37]">
                <div className="flex items-center justify-between font-bold text-[#2A1820]">
                  <span className="flex items-center gap-1.5">
                    <Droplets className="w-4 h-4 text-[#C94A76]" />
                    <span>{t.howMuchWaterTitle}: {plan.fitnessPlan.dailyHydrationLiters} {extra.lPerDayUnit}</span>
                  </span>
                </div>
                <p className="text-[11px] text-[#5C3A47]">
                  {plan.fitnessPlan.hydrationScheduleNote}
                </p>
                <div className="pt-2 border-t border-[#EBC7D5] space-y-1">
                  <p className="font-bold text-[#2A1820] flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-[#C94A76]" />
                    <span>{t.whatToAvoidTitle}:</span>
                  </p>
                  <ul className="list-disc list-inside space-y-0.5 text-[11px] text-[#4A2C37]">
                    {(plan.fitnessPlan.whatToAvoidForHealth || []).map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleExportPdf}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#C94A76] hover:bg-[#B23B65] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>{t.downloadPdfBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadHtmlPrototype}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5B] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>{extra.downloadHtmlBtn}</span>
                </button>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-full border border-[#25D366] bg-white hover:bg-[#F0FDF4] text-xs font-bold text-[#15803D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Share2 className="w-4 h-4" />
                  <span>{extra.shareWhatsappBtn}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyPublicLink}
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-full border border-[#E6C2D0] bg-white hover:bg-[#FDF2F6] text-xs font-semibold text-[#5C3A47] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Copy className="w-4 h-4 text-[#C94A76]" />
                  <span>{extra.copyPublicLinkBtn}</span>
                </button>
              </div>
            </div>

            {/* BellaCare Membership Card */}
            <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-[#F0D4DF] bg-white shadow-2xs">
              <div className="bg-gradient-to-br from-[#FADCE8] via-[#F7C6DA] to-[#F2B1CB] p-6 text-center space-y-2">
                <Crown className="w-8 h-8 text-[#8A3553] mx-auto" />
                <h3 className="text-2xl font-bold text-[#2A1820]">{t.membershipTitle}</h3>
                <p className="text-xs text-[#54323F]">{t.membershipSubtitle}</p>
              </div>

              <div className="p-6 space-y-4">
                <ul className="space-y-2 text-xs text-[#4A2C37]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#C94A76] shrink-0" />
                    <span>{t.membershipBenefit1}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#C94A76] shrink-0" />
                    <span>{t.membershipBenefit2} ({geolocation.city})</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#C94A76] shrink-0" />
                    <span>{t.membershipBenefit3}</span>
                  </li>
                </ul>

                {membershipJoined ? (
                  <div className="rounded-2xl bg-[#FDF2F6] border border-[#E5B0C4] p-4 text-center space-y-2">
                    <CheckCircle2 className="w-7 h-7 text-[#C94A76] mx-auto" />
                    <p className="text-sm font-bold text-[#2A1820]">
                      {t.membershipWelcome}, {memberName}!
                    </p>
                    <p className="text-xs text-[#63424E]">{memberEmail}</p>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setMembershipJoined(true);
                      showToast(`${t.membershipWelcome}, ${memberName}!`);
                    }}
                    className="space-y-3 pt-2"
                  >
                    <input
                      type="text"
                      value={memberName}
                      onChange={(e) => setMemberName(e.target.value)}
                      placeholder={t.membershipNamePlaceholder}
                      className="w-full rounded-full border border-[#E6C2D0] bg-[#FDF8FA] px-4 py-2.5 text-xs text-[#2A1820]"
                      required
                    />
                    <input
                      type="email"
                      value={memberEmail}
                      onChange={(e) => setMemberEmail(e.target.value)}
                      placeholder={t.membershipEmailPlaceholder}
                      className="w-full rounded-full border border-[#E6C2D0] bg-[#FDF8FA] px-4 py-2.5 text-xs text-[#2A1820]"
                      required
                    />
                    <input
                      type="password"
                      value={memberPassword}
                      onChange={(e) => setMemberPassword(e.target.value)}
                      placeholder={t.membershipPassPlaceholder}
                      className="w-full rounded-full border border-[#E6C2D0] bg-[#FDF8FA] px-4 py-2.5 text-xs text-[#2A1820]"
                      required
                    />
                    <label className="flex items-center gap-2 text-xs text-[#5C3A47] px-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={memberTerms}
                        onChange={(e) => setMemberTerms(e.target.checked)}
                        className="w-3.5 h-3.5 rounded accent-[#C94A76]"
                        required
                      />
                      <span>{t.membershipTermsLabel}</span>
                    </label>
                    <button
                      type="submit"
                      className="w-full py-2.5 px-5 rounded-full bg-[#C94A76] hover:bg-[#B23B65] text-white text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
                    >
                      {t.membershipSubmitBtn}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Language & Regional Settings Modal */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-50 bg-[#2A1820]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#F0D4DF] max-w-lg w-full p-6 lg:p-8 shadow-xl space-y-6">
            <div className="flex items-start justify-between gap-4 border-b border-[#F2DCE4] pb-4">
              <div>
                <h3 className="text-xl font-bold text-[#2A1820]">{t.settingsModalTitle}</h3>
                <p className="text-xs text-[#6E4453] mt-1">{t.settingsModalSubtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setIsSettingsOpen(false)}
                className="p-1.5 rounded-full hover:bg-[#FDF2F6] text-[#6E4453] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#2A1820] mb-2">
                  {t.selectLanguageLabel}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {SUPPORTED_LANGUAGES.map((lang) => {
                    const isSelected = language === lang.code;
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => handleLanguageChange(lang.code)}
                        className={`px-3.5 py-2.5 rounded-xl border text-left text-xs font-semibold transition-colors cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? 'bg-[#C94A76] text-white border-[#C94A76]'
                            : 'bg-[#FDF8FA] text-[#2A1820] border-[#E6C2D0] hover:bg-[#F9E6EE]'
                        }`}
                      >
                        <div>
                          <div className="font-bold">{lang.nativeName}</div>
                          <div className={`text-[10px] ${isSelected ? 'text-white/80' : 'text-[#7A4B5B]'}`}>
                            {lang.englishName}
                          </div>
                        </div>
                        {isSelected && <Check className="w-4 h-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 border-t border-[#F2DCE4]">
                <label className="block text-xs font-bold text-[#2A1820] mb-1.5">
                  {t.switchCountryLabel}
                </label>
                <select
                  value={geolocation.countryCode}
                  onChange={(e) => handleCountryOverride(e.target.value)}
                  className="w-full rounded-xl border border-[#E6C2D0] bg-[#FDF8FA] px-3.5 py-2.5 text-xs text-[#2A1820]"
                >
                  {SUPPORTED_COUNTRIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex items-center gap-2.5 text-xs font-medium text-[#4A2C37] cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoSyncLanguageWithCountry}
                  onChange={(e) => setAutoSyncLanguageWithCountry(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#C94A76]"
                />
                <span>{t.autoLanguageToggleLabel}</span>
              </label>
            </div>

            <div className="flex justify-end gap-3 pt-2 border-t border-[#F2DCE4]">
              <button
                type="button"
                onClick={() => {
                  setIsSettingsOpen(false);
                  void handleGeneratePersonalisedPlan();
                }}
                className="px-4 py-2 rounded-full border border-[#D99BB2] text-xs font-semibold text-[#C94A76] hover:bg-[#FDF2F6] cursor-pointer"
              >
                {t.refreshAiBtn} ({currentLangOption.nativeName})
              </button>
              <button
                type="button"
                onClick={() => setIsSettingsOpen(false)}
                className="px-6 py-2 rounded-full bg-[#C94A76] hover:bg-[#B23B65] text-white text-xs font-semibold cursor-pointer"
              >
                {t.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Regimen Bag Modal */}
      {isBagOpen && (
        <div className="fixed inset-0 z-50 bg-[#2A1820]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#F0D4DF] max-w-lg w-full p-6 lg:p-8 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-[#F2DCE4] pb-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#C94A76]" />
                <h3 className="text-xl font-bold text-[#2A1820]">{t.bagModalTitle}</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsBagOpen(false)}
                className="p-1.5 rounded-full hover:bg-[#FDF2F6] text-[#6E4453] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedRegimenProducts.length === 0 ? (
              <p className="text-xs text-[#6E4453] py-6 text-center">{t.bagEmptyText}</p>
            ) : (
              <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                {selectedRegimenProducts.map((rawItem) => {
                  const item =
                    plan.regionalProducts.find((p) => p.id === rawItem.id) || rawItem;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FDF6F8] border border-[#F0D4DF]"
                    >
                      <div>
                        <p className="text-sm font-bold text-[#2A1820]">{item.name}</p>
                        <p className="text-xs text-[#6E4453]">
                          {item.brand} · <span className="font-mono-tabular font-semibold">{item.localPrice}</span> · {item.retailerInRegion}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleProductInBag(item)}
                        className="p-2 rounded-xl hover:bg-[#F7DCE6] text-[#C94A76] cursor-pointer"
                        title={extra.removeWord}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-[#F2DCE4]">
              <button
                type="button"
                onClick={() => {
                  setIsBagOpen(false);
                  handleExportPdf();
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C94A76] hover:bg-[#B23B65] text-white text-xs font-semibold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t.downloadPdfBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => setIsBagOpen(false)}
                className="px-5 py-2 rounded-full border border-[#E6C2D0] text-xs font-semibold text-[#5C3A47] hover:bg-[#FDF2F6] cursor-pointer"
              >
                {t.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quiet Editorial Footer (Location hidden) */}
      <footer className="border-t border-[#F0D4DF] bg-white/80 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6E4453]">
          <p className="font-serif-display font-bold text-sm text-[#2A1820]">
            BellaCare — {t.heroQuote}
          </p>
        </div>
      </footer>
    </div>
  );
}

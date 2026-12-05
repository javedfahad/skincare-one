import dotenv from 'dotenv';
import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

type LanguageCode = 'en' | 'es' | 'fr' | 'de' | 'ur' | 'ar' | 'hi' | 'pt' | 'ja';

const LANGUAGE_NAMES: Record<LanguageCode, string> = {
  en: 'English',
  es: 'Español (Spanish)',
  fr: 'Français (French)',
  de: 'Deutsch (German)',
  ur: 'اردو (Urdu)',
  ar: 'العربية (Arabic)',
  hi: 'हिन्दी (Hindi)',
  pt: 'Português (Portuguese)',
  ja: '日本語 (Japanese)',
};

function mapCountryToLanguage(countryCode: string): { code: LanguageCode; name: string } {
  const upper = (countryCode || '').toUpperCase();
  if (['ES', 'MX', 'AR', 'CO', 'CL', 'PE', 'VE', 'EC', 'GT', 'CU', 'BO', 'DO', 'HN', 'PY', 'SV', 'NI', 'CR', 'PA', 'UY'].includes(upper)) {
    return { code: 'es', name: LANGUAGE_NAMES.es };
  }
  if (['FR', 'MC', 'SN', 'CI', 'ML', 'BF', 'NE', 'TG', 'BJ'].includes(upper)) {
    return { code: 'fr', name: LANGUAGE_NAMES.fr };
  }
  if (['DE', 'AT', 'LI'].includes(upper)) {
    return { code: 'de', name: LANGUAGE_NAMES.de };
  }
  if (['PK'].includes(upper)) {
    return { code: 'ur', name: LANGUAGE_NAMES.ur };
  }
  if (['SA', 'AE', 'EG', 'QA', 'KW', 'OM', 'BH', 'JO', 'LB', 'MA', 'DZ', 'TN', 'IQ'].includes(upper)) {
    return { code: 'ar', name: LANGUAGE_NAMES.ar };
  }
  if (['IN'].includes(upper)) {
    return { code: 'hi', name: LANGUAGE_NAMES.hi };
  }
  if (['BR', 'PT', 'AO', 'MZ'].includes(upper)) {
    return { code: 'pt', name: LANGUAGE_NAMES.pt };
  }
  if (['JP'].includes(upper)) {
    return { code: 'ja', name: LANGUAGE_NAMES.ja };
  }
  return { code: 'en', name: LANGUAGE_NAMES.en };
}

interface RegionCatalogPreset {
  country: string;
  countryCode: string;
  city: string;
  region: string;
  currency: string;
  temperatureC: number;
  humidityPercent: number;
  uvIndex: number;
  climateSummary: string;
  detectedLanguage: LanguageCode;
  detectedLanguageName: string;
}

const REGION_PRESETS: Record<string, RegionCatalogPreset> = {
  US: {
    country: 'United States',
    countryCode: 'US',
    city: 'Los Angeles',
    region: 'California',
    currency: 'USD ($)',
    temperatureC: 23,
    humidityPercent: 52,
    uvIndex: 8,
    climateSummary: 'Sunny coastal climate with elevated UV exposure and moderate humidity',
    detectedLanguage: 'en',
    detectedLanguageName: LANGUAGE_NAMES.en,
  },
  ES: {
    country: 'Spain',
    countryCode: 'ES',
    city: 'Madrid',
    region: 'Community of Madrid',
    currency: 'EUR (€)',
    temperatureC: 24,
    humidityPercent: 38,
    uvIndex: 7,
    climateSummary: 'Warm Mediterranean sun with high UV index and dry afternoon air',
    detectedLanguage: 'es',
    detectedLanguageName: LANGUAGE_NAMES.es,
  },
  MX: {
    country: 'Mexico',
    countryCode: 'MX',
    city: 'Mexico City',
    region: 'CDMX',
    currency: 'MXN ($)',
    temperatureC: 22,
    humidityPercent: 45,
    uvIndex: 9,
    climateSummary: 'High-altitude solar intensity requiring broad-spectrum UV & antioxidant barrier care',
    detectedLanguage: 'es',
    detectedLanguageName: LANGUAGE_NAMES.es,
  },
  GB: {
    country: 'United Kingdom',
    countryCode: 'GB',
    city: 'London',
    region: 'England',
    currency: 'GBP (£)',
    temperatureC: 15,
    humidityPercent: 72,
    uvIndex: 3,
    climateSummary: 'Temperate humid climate with urban environmental stressors and cool winds',
    detectedLanguage: 'en',
    detectedLanguageName: LANGUAGE_NAMES.en,
  },
  FR: {
    country: 'France',
    countryCode: 'FR',
    city: 'Paris',
    region: 'Île-de-France',
    currency: 'EUR (€)',
    temperatureC: 18,
    humidityPercent: 62,
    uvIndex: 5,
    climateSummary: 'Mild continental climate ideal for dermo-cosmetic thermal water and barrier emulsions',
    detectedLanguage: 'fr',
    detectedLanguageName: LANGUAGE_NAMES.fr,
  },
  DE: {
    country: 'Germany',
    countryCode: 'DE',
    city: 'Berlin',
    region: 'Berlin',
    currency: 'EUR (€)',
    temperatureC: 16,
    humidityPercent: 60,
    uvIndex: 4,
    climateSummary: 'Crisp central European climate requiring ceramide and panthenol barrier protection',
    detectedLanguage: 'de',
    detectedLanguageName: LANGUAGE_NAMES.de,
  },
  PK: {
    country: 'Pakistan',
    countryCode: 'PK',
    city: 'Lahore',
    region: 'Punjab',
    currency: 'PKR (₨)',
    temperatureC: 30,
    humidityPercent: 48,
    uvIndex: 9,
    climateSummary: 'Warm sunny climate with high UV index requiring lightweight non-comedogenic SPF 50+ & sweat control',
    detectedLanguage: 'ur',
    detectedLanguageName: LANGUAGE_NAMES.ur,
  },
  AE: {
    country: 'United Arab Emirates',
    countryCode: 'AE',
    city: 'Dubai',
    region: 'Dubai',
    currency: 'AED (د.إ)',
    temperatureC: 33,
    humidityPercent: 42,
    uvIndex: 10,
    climateSummary: 'High solar intensity and AC-dry indoor air requiring deep hyaluronic hydration and SPF 50+',
    detectedLanguage: 'ar',
    detectedLanguageName: LANGUAGE_NAMES.ar,
  },
  IN: {
    country: 'India',
    countryCode: 'IN',
    city: 'Mumbai',
    region: 'Maharashtra',
    currency: 'INR (₹)',
    temperatureC: 29,
    humidityPercent: 74,
    uvIndex: 9,
    climateSummary: 'Warm humid coastal air and strong UV requiring gel-based hydrators and sweat-resistant sunscreen',
    detectedLanguage: 'hi',
    detectedLanguageName: LANGUAGE_NAMES.hi,
  },
  BR: {
    country: 'Brazil',
    countryCode: 'BR',
    city: 'São Paulo',
    region: 'SP',
    currency: 'BRL (R$)',
    temperatureC: 25,
    humidityPercent: 66,
    uvIndex: 9,
    climateSummary: 'Subtropical warmth and high UV index calling for oil-free antioxidant protection',
    detectedLanguage: 'pt',
    detectedLanguageName: LANGUAGE_NAMES.pt,
  },
  JP: {
    country: 'Japan',
    countryCode: 'JP',
    city: 'Tokyo',
    region: 'Kanto',
    currency: 'JPY (¥)',
    temperatureC: 20,
    humidityPercent: 64,
    uvIndex: 6,
    climateSummary: 'Balanced seasonal humidity ideal for lightweight essence layering and UV milk protection',
    detectedLanguage: 'ja',
    detectedLanguageName: LANGUAGE_NAMES.ja,
  },
  AU: {
    country: 'Australia',
    countryCode: 'AU',
    city: 'Sydney',
    region: 'New South Wales',
    currency: 'AUD (A$)',
    temperatureC: 25,
    humidityPercent: 58,
    uvIndex: 10,
    climateSummary: 'High UV index coastal environment demanding TGA-grade SPF 50+ and sweat-resistant hydration',
    detectedLanguage: 'en',
    detectedLanguageName: LANGUAGE_NAMES.en,
  },
  CA: {
    country: 'Canada',
    countryCode: 'CA',
    city: 'Toronto',
    region: 'Ontario',
    currency: 'CAD (C$)',
    temperatureC: 14,
    humidityPercent: 55,
    uvIndex: 4,
    climateSummary: 'Variable continental climate requiring ceramide-rich moisture barrier reinforcement',
    detectedLanguage: 'en',
    detectedLanguageName: LANGUAGE_NAMES.en,
  },
};

function isPublicIp(ip: string): boolean {
  if (!ip) return false;
  const cleaned = ip.trim();
  if (
    cleaned === '127.0.0.1' ||
    cleaned === '::1' ||
    cleaned === 'localhost' ||
    cleaned.startsWith('10.') ||
    cleaned.startsWith('192.168.') ||
    cleaned.startsWith('169.254.') ||
    /^172\.(1[6-9]|2[0-9]|3[0-1])\./.test(cleaned)
  ) {
    return false;
  }
  return /^[0-9a-fA-F.:]+$/.test(cleaned);
}

async function fetchWeatherForCoords(lat: number, lon: number): Promise<{ temp: number; humidity: number; uv: number } | null> {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat.toFixed(4))}&longitude=${encodeURIComponent(lon.toFixed(4))}&current=temperature_2m,relative_humidity_2m,uv_index`;
    const res = await fetch(url, { signal: AbortSignal.timeout(3500) });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      current?: {
        temperature_2m?: number;
        relative_humidity_2m?: number;
        uv_index?: number;
      };
    };
    if (data.current) {
      return {
        temp: Math.round(data.current.temperature_2m ?? 21),
        humidity: Math.round(data.current.relative_humidity_2m ?? 50),
        uv: Math.round(data.current.uv_index ?? 5),
      };
    }
    return null;
  } catch {
    return null;
  }
}

function buildClimateSummary(temp: number, humidity: number, uv: number): string {
  const tempDesc = temp >= 26 ? 'Warm' : temp <= 13 ? 'Cool' : 'Mild';
  const humDesc = humidity >= 65 ? 'humid air' : humidity <= 40 ? 'dry air' : 'balanced humidity';
  const uvDesc = uv >= 7 ? 'high UV exposure (SPF 50+ essential)' : uv >= 4 ? 'moderate UV index' : 'low UV index';
  return `${tempDesc} climate (${temp}°C) with ${humDesc} (${humidity}%) and ${uvDesc}`;
}

function stripJsonFences(raw: string): string {
  return raw
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '12mb' }));

  // 1. Reliable Geolocation + Regional Climate + Country Language Detection API
  app.get('/api/geolocation', async (req: Request, res: Response) => {
    try {
      const requestedCode = typeof req.query.countryCode === 'string' ? req.query.countryCode.toUpperCase() : '';
      if (requestedCode && REGION_PRESETS[requestedCode]) {
        res.json({
          ...REGION_PRESETS[requestedCode],
          source: 'Regional Catalog Selection',
        });
        return;
      }

      const latParam = typeof req.query.lat === 'string' ? parseFloat(req.query.lat) : NaN;
      const lonParam = typeof req.query.lon === 'string' ? parseFloat(req.query.lon) : NaN;

      if (!Number.isNaN(latParam) && !Number.isNaN(lonParam) && latParam >= -90 && latParam <= 90 && lonParam >= -180 && lonParam <= 180) {
        try {
          const geoUrl = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(latParam)}&longitude=${encodeURIComponent(lonParam)}&localityLanguage=en`;
          const [geoRes, weather] = await Promise.all([
            fetch(geoUrl, { signal: AbortSignal.timeout(4000) }),
            fetchWeatherForCoords(latParam, lonParam),
          ]);
          if (geoRes.ok) {
            const geoJson = (await geoRes.json()) as {
              countryName?: string;
              countryCode?: string;
              city?: string;
              locality?: string;
              principalSubdivision?: string;
            };
            const code = (geoJson.countryCode || 'US').toUpperCase();
            const preset = REGION_PRESETS[code] || REGION_PRESETS.US;
            const langInfo = mapCountryToLanguage(code);
            const temp = weather?.temp ?? preset.temperatureC;
            const humidity = weather?.humidity ?? preset.humidityPercent;
            const uv = weather?.uv ?? preset.uvIndex;

            res.json({
              country: geoJson.countryName || preset.country,
              countryCode: code,
              city: geoJson.city || geoJson.locality || preset.city,
              region: geoJson.principalSubdivision || preset.region,
              currency: preset.currency,
              temperatureC: temp,
              humidityPercent: humidity,
              uvIndex: uv,
              climateSummary: buildClimateSummary(temp, humidity, uv),
              detectedLanguage: langInfo.code,
              detectedLanguageName: langInfo.name,
              source: 'Browser GPS + BigDataCloud & Open-Meteo Geolocation API',
            });
            return;
          }
        } catch {
          // Fall through to IP geolocation
        }
      }

      // Extract client IP if forwarded
      const forwardedFor = req.headers['x-forwarded-for'];
      const rawIp = Array.isArray(forwardedFor)
        ? forwardedFor[0]
        : typeof forwardedFor === 'string'
        ? forwardedFor.split(',')[0].trim()
        : '';

      const ipQuery = isPublicIp(rawIp) ? encodeURIComponent(rawIp) : '';
      const ipWhoUrl = ipQuery ? `https://ipwho.is/${ipQuery}` : 'https://ipwho.is/';

      const ipRes = await fetch(ipWhoUrl, { signal: AbortSignal.timeout(4000) });
      if (ipRes.ok) {
        const ipData = (await ipRes.json()) as {
          success?: boolean;
          country?: string;
          country_code?: string;
          city?: string;
          region?: string;
          latitude?: number;
          longitude?: number;
          currency?: { code?: string; symbol?: string };
        };
        if (ipData && ipData.success !== false && ipData.country) {
          const code = (ipData.country_code || 'US').toUpperCase();
          const preset = REGION_PRESETS[code] || REGION_PRESETS.US;
          const langInfo = mapCountryToLanguage(code);
          const weather =
            typeof ipData.latitude === 'number' && typeof ipData.longitude === 'number'
              ? await fetchWeatherForCoords(ipData.latitude, ipData.longitude)
              : null;

          const temp = weather?.temp ?? preset.temperatureC;
          const humidity = weather?.humidity ?? preset.humidityPercent;
          const uv = weather?.uv ?? preset.uvIndex;
          const currencyStr =
            ipData.currency?.code && ipData.currency?.symbol
              ? `${ipData.currency.code} (${ipData.currency.symbol})`
              : preset.currency;

          res.json({
            country: ipData.country,
            countryCode: code,
            city: ipData.city || preset.city,
            region: ipData.region || preset.region,
            currency: currencyStr,
            temperatureC: temp,
            humidityPercent: humidity,
            uvIndex: uv,
            climateSummary: buildClimateSummary(temp, humidity, uv),
            detectedLanguage: langInfo.code,
            detectedLanguageName: langInfo.name,
            source: 'IP Geolocation API (ipwho.is + Open-Meteo)',
          });
          return;
        }
      }

      // Inspect Accept-Language header if external IP geolocation is blocked in sandbox
      const acceptLang = String(req.headers['accept-language'] || '').toLowerCase();
      let fallbackCode = 'US';
      if (acceptLang.startsWith('es')) fallbackCode = 'ES';
      else if (acceptLang.startsWith('fr')) fallbackCode = 'FR';
      else if (acceptLang.startsWith('de')) fallbackCode = 'DE';
      else if (acceptLang.startsWith('ur')) fallbackCode = 'PK';
      else if (acceptLang.startsWith('ar')) fallbackCode = 'AE';
      else if (acceptLang.startsWith('hi')) fallbackCode = 'IN';
      else if (acceptLang.startsWith('pt')) fallbackCode = 'BR';
      else if (acceptLang.startsWith('ja')) fallbackCode = 'JP';

      res.json({
        ...(REGION_PRESETS[fallbackCode] || REGION_PRESETS.US),
        source: 'Regional Geolocation Default',
      });
    } catch {
      res.json({
        ...REGION_PRESETS.US,
        source: 'Regional Geolocation Default',
      });
    }
  });

  // 2. AI Personalised Skincare, Regional Products & Fitness Recommendations (Multi-Language)
  app.post('/api/recommendations', async (req: Request, res: Response) => {
    try {
      const { profile, geolocation, language } = req.body || {};
      if (!profile || typeof profile.name !== 'string') {
        res.status(400).json({ error: 'Valid user profile details are required.' });
        return;
      }

      const langCode: LanguageCode = (language && LANGUAGE_NAMES[language as LanguageCode]) ? (language as LanguageCode) : 'en';
      const targetLanguageName = LANGUAGE_NAMES[langCode];

      const safeName = String(profile.name || 'Guest').slice(0, 80);
      const safeAge = Math.min(110, Math.max(10, Number(profile.age) || 25));
      const safeWeight = Math.min(400, Math.max(20, Number(profile.weight) || 60));
      const safeWeightUnit = profile.weightUnit === 'lbs' ? 'lbs' : 'kg';
      const safeHeightStr =
        profile.heightUnit === 'cm'
          ? `${Math.min(250, Math.max(100, Number(profile.heightCm) || 168))} cm`
          : `${Math.min(8, Math.max(3, Number(profile.heightFeet) || 5))} ft ${Math.min(11, Math.max(0, Number(profile.heightInches) || 6))} in`;
      const safeSkinType = String(profile.skinType || 'Sensitive').slice(0, 40);
      const safeAllergies =
        Array.isArray(profile.allergies) && profile.allergies.length > 0
          ? profile.allergies.map(String).join(', ')
          : 'None';
      const safeCustomAllergy = String(profile.customAllergy || '').slice(0, 120);
      const safeCustomSkinConcern = String(profile.customSkinConcern || '').slice(0, 120);
      const safeSkinConcernsList =
        Array.isArray(profile.skinConcerns) && profile.skinConcerns.length > 0
          ? profile.skinConcerns.map(String).join(', ')
          : 'Acne prevention, Pore clarity, Hydration, Barrier protection';
      const safeSkinConcerns = `${safeSkinConcernsList}${safeCustomSkinConcern ? `, ${safeCustomSkinConcern}` : ''}`;
      const rawWorkouts = Array.isArray(profile.workoutTypes) ? profile.workoutTypes.map(String) : [];
      const isNoExercise = rawWorkouts.length === 0 || rawWorkouts.includes('No Exercise');
      const safeWorkouts = isNoExercise ? 'No formal exercise (sedentary / daily lifestyle)' : rawWorkouts.join(', ');
      const safeFrequency = isNoExercise ? 0 : Math.min(7, Math.max(0, Number(profile.workoutFrequency) || 3));
      const safeGoal = String(profile.fitnessGoal || 'Healthy glowing skin & daily wellness').slice(0, 120);

      const country = String(geolocation?.country || profile.country || 'United States').slice(0, 60);
      const city = String(geolocation?.city || profile.city || 'Los Angeles').slice(0, 60);
      const currency = String(geolocation?.currency || 'USD ($)').slice(0, 25);
      const climate = String(geolocation?.climateSummary || 'Temperate sunny climate').slice(0, 200);

      const prompt = `IMPORTANT LANGUAGE REQUIREMENT: Write ALL human-readable text fields in ${targetLanguageName} (language code: "${langCode}").

Create a hyper-personalised skincare routine, regional product catalog, and integrated wellness/workout plan for:
- Name: ${safeName}
- Age: ${safeAge} years old
- Weight: ${safeWeight} ${safeWeightUnit}
- Height: ${safeHeightStr}
- Skin Type: ${safeSkinType}
- Known Allergies / Irritants to strictly avoid: ${safeAllergies}${safeCustomAllergy ? `, ${safeCustomAllergy}` : ''}
- Skin Concerns (e.g. Acne, Pores, etc.): ${safeSkinConcerns}
- Location & Country: ${city}, ${country} (Local Currency: ${currency})
- Local Climate & Environment: ${climate}
- Preferred Workout Types: ${safeWorkouts} (${safeFrequency} days/week)
- Fitness & Wellness Goal: ${safeGoal}

Requirements (ALL text must be written in ${targetLanguageName}):
1. Skincare Routine: Provide 6 sequential steps across Morning (AM), Mid-Day / Post-Activity, and Evening (PM) tailored to ${safeSkinType} skin, targeting ${safeSkinConcerns}, ${safeAge} age, and strictly free from ${safeAllergies || 'common irritants'}.
2. Regional Products: Suggest 6 real, well-known dermatological or clean skincare products easily purchasable in ${country} (${city}), priced in ${currency}, listing the local pharmacy/retailer in ${country}, key active ingredients, and confirming which allergens they are free from. Keep bottleStyle strictly one of: 'serum', 'cream', 'micellar', 'spf', 'cleanser', 'mist'.
3. Integrated Fitness, Water Intake & What to Avoid Plan:
   - Calculate exact daily water intake in liters (dailyHydrationLiters) and provide a detailed hydrationScheduleNote (how many liters/glasses of water to drink across morning, workout, afternoon, and evening).
   - Provide whatToAvoidForHealth: 5 specific dietary, skincare, and daily lifestyle items to strictly avoid so the user stays healthy and avoids triggering ${safeSkinConcerns} or ${safeAllergies}.
   - ${
        isNoExercise
          ? 'Since the user selected No Exercise, provide 4 gentle daily posture, stretching, or light walking wellness habits rather than intense gym workouts.'
          : `Include 4 structured workout sessions for ${safeWorkouts} (${safeFrequency}x/week) with specific exercises, sets, reps, target muscles, and clear biomechanical form cues.`
      } All text written in ${targetLanguageName}.`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            `You are a board-certified cosmetic dermatologist and certified strength & conditioning specialist for BellaCare. Always write all output values in ${targetLanguageName} while keeping JSON keys in English.`,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              locationContext: { type: Type.STRING },
              holisticSummary: { type: Type.STRING },
              skincareRoutine: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    timeOfDay: { type: Type.STRING },
                    stepNumber: { type: Type.INTEGER },
                    title: { type: Type.STRING },
                    productType: { type: Type.STRING },
                    keyIngredients: { type: Type.STRING },
                    allergySafeNote: { type: Type.STRING },
                    instructions: { type: Type.STRING },
                  },
                  required: [
                    'timeOfDay',
                    'stepNumber',
                    'title',
                    'productType',
                    'keyIngredients',
                    'allergySafeNote',
                    'instructions',
                  ],
                },
              },
              regionalProducts: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    name: { type: Type.STRING },
                    brand: { type: Type.STRING },
                    category: { type: Type.STRING },
                    localPrice: { type: Type.STRING },
                    retailerInRegion: { type: Type.STRING },
                    suitabilityLabel: { type: Type.STRING },
                    keyIngredients: { type: Type.STRING },
                    freeFrom: { type: Type.STRING },
                    whyForYou: { type: Type.STRING },
                    bottleStyle: { type: Type.STRING },
                  },
                  required: [
                    'id',
                    'name',
                    'brand',
                    'category',
                    'localPrice',
                    'retailerInRegion',
                    'suitabilityLabel',
                    'keyIngredients',
                    'freeFrom',
                    'whyForYou',
                    'bottleStyle',
                  ],
                },
              },
              fitnessPlan: {
                type: Type.OBJECT,
                properties: {
                  dailyCalorieBurnTarget: { type: Type.INTEGER },
                  dailyHydrationLiters: { type: Type.NUMBER },
                  hydrationScheduleNote: { type: Type.STRING },
                  whatToAvoidForHealth: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  targetHeartRateZoneBpm: { type: Type.STRING },
                  postWorkoutSkinProtocol: { type: Type.STRING },
                  weeklyWorkouts: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        day: { type: Type.STRING },
                        title: { type: Type.STRING },
                        workoutType: { type: Type.STRING },
                        durationMinutes: { type: Type.INTEGER },
                        estimatedCalories: { type: Type.INTEGER },
                        intensity: { type: Type.STRING },
                        exercises: {
                          type: Type.ARRAY,
                          items: {
                            type: Type.OBJECT,
                            properties: {
                              name: { type: Type.STRING },
                              sets: { type: Type.STRING },
                              reps: { type: Type.STRING },
                              targetMuscles: { type: Type.STRING },
                              formCue: { type: Type.STRING },
                            },
                            required: ['name', 'sets', 'reps', 'targetMuscles', 'formCue'],
                          },
                        },
                      },
                      required: [
                        'id',
                        'day',
                        'title',
                        'workoutType',
                        'durationMinutes',
                        'estimatedCalories',
                        'intensity',
                        'exercises',
                      ],
                    },
                  },
                },
                required: [
                  'dailyCalorieBurnTarget',
                  'dailyHydrationLiters',
                  'hydrationScheduleNote',
                  'whatToAvoidForHealth',
                  'targetHeartRateZoneBpm',
                  'postWorkoutSkinProtocol',
                  'weeklyWorkouts',
                ],
              },
            },
            required: ['locationContext', 'holisticSummary', 'skincareRoutine', 'regionalProducts', 'fitnessPlan'],
          },
        },
      });

      const rawText = stripJsonFences(response.text ?? '{}');
      const parsed = JSON.parse(rawText);
      res.json({
        ...parsed,
        generatedAt: new Date().toISOString(),
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to generate AI recommendations.';
      res.status(500).json({ error: message });
    }
  });

  // 3. Camera Photo Analysis (Exercise Form & Instruction Coach + Facial Skin Scanner in selected language)
  app.post('/api/analyze-photo', async (req: Request, res: Response) => {
    try {
      const { imageBase64, mimeType, mode, exerciseName, profile, language } = req.body || {};

      if (!imageBase64 || typeof imageBase64 !== 'string') {
        res.status(400).json({ error: 'A captured camera photo is required for analysis.' });
        return;
      }

      const langCode: LanguageCode = (language && LANGUAGE_NAMES[language as LanguageCode]) ? (language as LanguageCode) : 'en';
      const targetLanguageName = LANGUAGE_NAMES[langCode];

      const allowedMimes = ['image/jpeg', 'image/png', 'image/webp'];
      const safeMime = allowedMimes.includes(mimeType) ? mimeType : 'image/jpeg';
      const cleanBase64 = imageBase64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '');

      const safeAge = Number(profile?.age) || 28;
      const safeWeight = Number(profile?.weight) || 64;
      const safeWeightUnit = profile?.weightUnit === 'lbs' ? 'lbs' : 'kg';
      const safeSkinType = String(profile?.skinType || 'Sensitive');
      const safeAllergies = Array.isArray(profile?.allergies) ? profile.allergies.join(', ') : 'None';
      const targetExercise = String(exerciseName || '').trim();

      const analysisPrompt =
        mode === 'skin'
          ? `IMPORTANT: Respond with all text values written in ${targetLanguageName} (${langCode}).
Analyze this facial/skin camera snapshot for a ${safeAge}-year-old user with ${safeSkinType} skin (known sensitivities: ${safeAllergies}).
Identify visible skin characteristics (hydration appearance, redness or irritation zones, T-zone shine, barrier texture) and provide in ${targetLanguageName}:
1. detectedSubject: Summary of observed skin state.
2. confidenceOrSafetyNote: Dermatological disclaimer & lighting/image clarity note.
3. stepByStepInstructions: 4 step-by-step gentle care instructions to calm and protect the skin right now.
4. keyCorrectionsOrWarnings: 3 ingredients or habits to avoid based on the photo and their ${safeAllergies} sensitivities.
5. breathingOrHydrationCadence: Daily water and barrier mist cadence.
6. ageWeightPersonalization: Specific guidance for age ${safeAge} and workout sweat recovery.
7. skincareSynergyTip: How to prep skin before their next workout.`
          : `IMPORTANT: Respond with all text values written in ${targetLanguageName} (${langCode}).
The user took this camera photo because they want clear instructions on how to perform an exercise safely${
              targetExercise ? ` (Target Exercise: "${targetExercise}")` : ''
            }.
User profile: Age ${safeAge}, Weight ${safeWeight} ${safeWeightUnit}, Skin Type ${safeSkinType}.
Examine the photo (which may show the user's exercise posture/stance, gym equipment, workout space, or reference movement) and provide comprehensive exercise coaching in ${targetLanguageName}:
1. detectedSubject: Name of the exercise, posture, or equipment identified in the photo${
              targetExercise ? ` (focusing on ${targetExercise})` : ''
            }.
2. confidenceOrSafetyNote: Joint alignment & safety readiness check.
3. stepByStepInstructions: 4-5 clear, numbered biomechanical steps to execute the exercise with proper form from start to finish.
4. keyCorrectionsOrWarnings: 3 common form mistakes to avoid (e.g. knee valgus, lumbar arch, shoulder shrugging).
5. breathingOrHydrationCadence: Exact inhale/exhale timing during eccentric and concentric phases.
6. ageWeightPersonalization: How to scale load, tempo, and joint impact specifically for a ${safeAge}-year-old at ${safeWeight} ${safeWeightUnit}.
7. skincareSynergyTip: Post-exercise hygiene & sweat-management tip to prevent friction or breakouts during this movement.`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: safeMime,
                data: cleanBase64,
              },
            },
            {
              text: analysisPrompt,
            },
          ],
        },
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              detectedSubject: { type: Type.STRING },
              confidenceOrSafetyNote: { type: Type.STRING },
              stepByStepInstructions: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              keyCorrectionsOrWarnings: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              breathingOrHydrationCadence: { type: Type.STRING },
              ageWeightPersonalization: { type: Type.STRING },
              skincareSynergyTip: { type: Type.STRING },
            },
            required: [
              'detectedSubject',
              'confidenceOrSafetyNote',
              'stepByStepInstructions',
              'keyCorrectionsOrWarnings',
              'breathingOrHydrationCadence',
              'ageWeightPersonalization',
              'skincareSynergyTip',
            ],
          },
        },
      });

      const parsed = JSON.parse(stripJsonFences(response.text ?? '{}'));
      res.json({
        mode: mode === 'skin' ? 'skin' : 'exercise',
        ...parsed,
        analyzedAt: new Date().toISOString(),
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to analyze camera photo.';
      res.status(500).json({ error: message });
    }
  });

  // Direct raw download of standalone BellaCare_prototipo.html (bypasses Vite HTML transform so no /@vite/client is ever injected)
  app.get('/api/download-prototype', (_req: Request, res: Response) => {
    const protoPath = path.join(__dirname, 'public', 'BellaCare_prototipo.html');
    res.download(protoPath, 'BellaCare_prototipo.html');
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`BellaCare full-stack server running on http://localhost:${PORT}`);
  });
}

startServer();

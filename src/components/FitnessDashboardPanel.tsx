import React, { useEffect, useState } from 'react';
import {
  Dumbbell,
  Flame,
  Droplets,
  HeartPulse,
  Camera,
  CheckCircle2,
  Plus,
  TrendingDown,
  Calendar,
} from 'lucide-react';
import { AIRecommendationPlan, LanguageCode, ProgressLogEntry, UserProfile } from '../types';
import { UITranslations } from '../i18n/translations';
import { UI_EXTRA_LABELS } from '../i18n/uiExtras';
import { translateProgressTitle } from '../i18n/pdfTranslations';

interface FitnessDashboardPanelProps {
  profile: UserProfile;
  language: LanguageCode;
  t: UITranslations;
  plan: AIRecommendationPlan;
  progressLogs: ProgressLogEntry[];
  completedWorkoutIds: string[];
  onToggleWorkoutComplete: (workoutId: string, workoutTitle: string, duration: number, calories: number) => void;
  onAddProgressLog: (entry: Omit<ProgressLogEntry, 'id'>) => void;
  onAskCameraCoach: (exerciseName: string) => void;
}

export const FitnessDashboardPanel: React.FC<FitnessDashboardPanelProps> = ({
  profile,
  language,
  t,
  plan,
  progressLogs,
  completedWorkoutIds,
  onToggleWorkoutComplete,
  onAddProgressLog,
  onAskCameraCoach,
}) => {
  const extra = UI_EXTRA_LABELS[language] || UI_EXTRA_LABELS.en;
  const [logWeight, setLogWeight] = useState<string>(String(profile.weight));
  const [logWorkoutTitle, setLogWorkoutTitle] = useState<string>(
    plan.fitnessPlan.weeklyWorkouts[0]?.title || 'Strength & Core Session'
  );
  const [logDuration, setLogDuration] = useState<string>('45');
  const [logCalories, setLogCalories] = useState<string>('340');
  const [logWater, setLogWater] = useState<string>(String(plan.fitnessPlan.dailyHydrationLiters));
  const [logSkincareDone, setLogSkincareDone] = useState<boolean>(true);

  useEffect(() => {
    const firstTitle = plan.fitnessPlan.weeklyWorkouts[0]?.title;
    if (firstTitle) {
      setLogWorkoutTitle(firstTitle);
    }
  }, [language, plan.fitnessPlan.weeklyWorkouts]);

  const totalSessionsCompleted = progressLogs.length;
  const totalCaloriesLogged = progressLogs.reduce((acc, item) => acc + item.caloriesBurned, 0);
  const avgWaterLiters =
    progressLogs.length > 0
      ? (progressLogs.reduce((acc, item) => acc + item.waterLiters, 0) / progressLogs.length).toFixed(1)
      : String(plan.fitnessPlan.dailyHydrationLiters);
  const latestWeight = progressLogs[progressLogs.length - 1]?.weight ?? profile.weight;

  const handleSubmitLog = (e: React.FormEvent) => {
    e.preventDefault();
    onAddProgressLog({
      date: new Date().toISOString().slice(0, 10),
      weight: parseFloat(logWeight) || profile.weight,
      workoutTitle: logWorkoutTitle || 'Custom Workout',
      durationMinutes: parseInt(logDuration, 10) || 35,
      caloriesBurned: parseInt(logCalories, 10) || 280,
      waterLiters: parseFloat(logWater) || 2.5,
      skincareCompleted: logSkincareDone,
    });
  };

  const effectiveAge = profile.age > 0 ? profile.age : 28;
  const effectiveWeight = profile.weight > 0 ? profile.weight : 62;
  const weightKg =
    profile.weightUnit === 'lbs' ? effectiveWeight * 0.453592 : effectiveWeight;
  const heightCm =
    profile.heightUnit === 'cm'
      ? profile.heightCm > 0
        ? profile.heightCm
        : 168
      : ((profile.heightFeet > 0 ? profile.heightFeet : 5) * 12 +
          (profile.heightInches >= 0 ? profile.heightInches : 6)) *
        2.54;

  // Gender-customized Mifflin-St Jeor BMR & physiological chart profile
  const genderOffset =
    profile.gender === 'Male' ? 5 : profile.gender === 'Other' ? -78 : -161;
  const estimatedBmr = Math.round(
    10 * weightKg + 6.25 * heightCm - 5 * effectiveAge + genderOffset
  );

  const genderChartConfig =
    profile.gender === 'Male'
      ? {
          badge: `${t.genderMap.Male} · ${extra.maleChartBadge}`,
          barColor: '#2B6CB0',
          barSecondaryColor: '#C94A76',
          bgSoft: '#F2F7FC',
          borderSoft: '#BFD6ED',
          calorieCeiling: 600,
          targetBurn: plan.fitnessPlan.dailyCalorieBurnTarget || 540,
          targetWater: plan.fitnessPlan.dailyHydrationLiters || 3.3,
          proteinGrams: Math.round(weightKg * 1.8),
          dermNote: extra.maleDermNote,
          pillars: [
            { label: extra.malePillars[0], pct: 89 },
            { label: extra.malePillars[1], pct: 85 },
            { label: extra.malePillars[2], pct: 84 },
            { label: extra.malePillars[3], pct: 81 },
          ],
        }
      : profile.gender === 'Other'
      ? {
          badge: `${t.genderMap.Other} · ${extra.otherChartBadge}`,
          barColor: '#7C4D8B',
          barSecondaryColor: '#C94A76',
          bgSoft: '#F8F3FA',
          borderSoft: '#D9C2E3',
          calorieCeiling: 530,
          targetBurn: plan.fitnessPlan.dailyCalorieBurnTarget || 470,
          targetWater: plan.fitnessPlan.dailyHydrationLiters || 2.9,
          proteinGrams: Math.round(weightKg * 1.65),
          dermNote: extra.otherDermNote,
          pillars: [
            { label: extra.otherPillars[0], pct: 87 },
            { label: extra.otherPillars[1], pct: 86 },
            { label: extra.otherPillars[2], pct: 86 },
            { label: extra.otherPillars[3], pct: 84 },
          ],
        }
      : {
          badge: `${t.genderMap.Female} · ${extra.femaleChartBadge}`,
          barColor: '#C94A76',
          barSecondaryColor: '#E57EA3',
          bgSoft: '#FDF2F6',
          borderSoft: '#EBC7D5',
          calorieCeiling: 480,
          targetBurn: plan.fitnessPlan.dailyCalorieBurnTarget || 420,
          targetWater: plan.fitnessPlan.dailyHydrationLiters || 2.6,
          proteinGrams: Math.round(weightKg * 1.5),
          dermNote: extra.femaleDermNote,
          pillars: [
            { label: extra.femalePillars[0], pct: 91 },
            { label: extra.femalePillars[1], pct: 88 },
            { label: extra.femalePillars[2], pct: 86 },
            { label: extra.femalePillars[3], pct: 89 },
          ],
        };

  return (
    <div className="space-y-8">
      {/* Top 4 KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-[#F0D4DF] p-5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#7A4B5B]">
            <span>{t.fitnessKpiCalorie}</span>
            <Flame className="w-4 h-4 text-[#C94A76]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#2A1820] font-mono-tabular">
            {genderChartConfig.targetBurn} kcal
          </p>
          <p className="mt-1 text-xs text-[#6E4453]">
            {t.fitnessKpiLogged}{' '}
            <span className="font-mono-tabular font-semibold">{totalCaloriesLogged} kcal</span>
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#F0D4DF] p-5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#7A4B5B]">
            <span>{t.fitnessKpiWeight}</span>
            <TrendingDown className="w-4 h-4 text-[#C94A76]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#2A1820] font-mono-tabular">
            {latestWeight} {profile.weightUnit}
          </p>
          <p className="mt-1 text-xs text-[#6E4453]">
            {t.genderLabel}:{' '}
            <span className="font-semibold text-[#C94A76]">
              {t.genderMap[profile.gender] || profile.gender}
            </span>{' '}
            · {t.fitnessKpiCalibratedAge}{' '}
            <span className="font-mono-tabular font-semibold">{effectiveAge}</span>
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#F0D4DF] p-5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#7A4B5B]">
            <span>{t.fitnessKpiHydration}</span>
            <Droplets className="w-4 h-4 text-[#C94A76]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#2A1820] font-mono-tabular">
            {genderChartConfig.targetWater} {extra.lPerDayUnit}
          </p>
          <p className="mt-1 text-xs text-[#6E4453]">
            {t.fitnessKpiAvg7d}{' '}
            <span className="font-mono-tabular font-semibold">{avgWaterLiters} L</span>
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#F0D4DF] p-5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#7A4B5B]">
            <span>{t.fitnessKpiHeartRate}</span>
            <HeartPulse className="w-4 h-4 text-[#C94A76]" />
          </div>
          <p className="mt-2 text-lg font-bold text-[#2A1820] font-mono-tabular truncate">
            {plan.fitnessPlan.targetHeartRateZoneBpm}
          </p>
          <p className="mt-1 text-xs text-[#6E4453]">
            {t.fitnessKpiCompletedWorkouts}{' '}
            <span className="font-mono-tabular font-semibold">{totalSessionsCompleted}</span>
          </p>
        </div>
      </div>

      {/* Gender-Customised Biometric & Metabolic Chart Section */}
      <div className="bg-white rounded-3xl border border-[#F0D4DF] p-6 lg:p-8 shadow-2xs space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#F2DCE4] pb-4">
          <div>
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-2"
              style={{
                backgroundColor: genderChartConfig.bgSoft,
                color: genderChartConfig.barColor,
                border: `1px solid ${genderChartConfig.borderSoft}`,
              }}
            >
              {genderChartConfig.badge}
            </span>
            <h3 className="text-xl font-bold text-[#2A1820]">{t.genderChartTitle}</h3>
            <p className="text-xs text-[#6E4453] mt-0.5">{t.genderChartSubtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="px-3.5 py-2 rounded-2xl bg-[#FDF6F8] border border-[#F0D4DF]">
              <span className="text-[#7A4B5B] block text-[11px]">{extra.restingBmrLabel} ({t.genderMap[profile.gender]})</span>
              <strong className="font-mono-tabular text-sm text-[#2A1820]">{estimatedBmr} {extra.kcalPerDayUnit}</strong>
            </div>
            <div className="px-3.5 py-2 rounded-2xl bg-[#FDF6F8] border border-[#F0D4DF]">
              <span className="text-[#7A4B5B] block text-[11px]">{extra.recoveryProteinLabel}</span>
              <strong className="font-mono-tabular text-sm text-[#2A1820]">{genderChartConfig.proteinGrams} {extra.gPerDayUnit}</strong>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left: Gender-Calibrated Weekly Session Burn vs Target Bar Chart */}
          <div className="lg:col-span-7 rounded-2xl bg-[#FDF8FA] border border-[#F0D4DF] p-5 space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#2A1820]">
                {t.genderMap[profile.gender]} · {extra.calorieHydrationCurveTitle}
              </span>
              <div className="flex items-center gap-3 text-[11px] font-semibold">
                <span className="inline-flex items-center gap-1">
                  <span
                    className="w-2.5 h-2.5 rounded-xs inline-block"
                    style={{ backgroundColor: genderChartConfig.barColor }}
                  />
                  <span>{extra.calorieBurnLegend}</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <span
                    className="w-2.5 h-2.5 rounded-xs inline-block"
                    style={{ backgroundColor: genderChartConfig.barSecondaryColor }}
                  />
                  <span>{extra.waterLegend}</span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-3 pt-2">
              {progressLogs.slice(-4).map((entry) => {
                const calPct = Math.min(
                  100,
                  Math.round((entry.caloriesBurned / genderChartConfig.calorieCeiling) * 100)
                );
                const waterPct = Math.min(
                  100,
                  Math.round((entry.waterLiters / (genderChartConfig.targetWater * 1.15)) * 100)
                );
                return (
                  <div
                    key={entry.id}
                    className="p-3 rounded-2xl bg-white border border-[#F0D4DF] flex flex-col justify-between space-y-2"
                  >
                    <div className="flex items-center justify-between text-[11px] text-[#7A4B5B] font-mono-tabular">
                      <span>{entry.date.slice(5)}</span>
                      <span>{entry.waterLiters}L</span>
                    </div>
                    <div className="h-24 bg-[#F7EBF0] rounded-xl p-1.5 flex items-end gap-1.5 relative">
                      {/* Gender Target Benchmark Dashed Line */}
                      <div
                        className="absolute inset-x-1 border-t border-dashed border-[#2A1820]/40 pointer-events-none"
                        style={{
                          bottom: `${Math.min(
                            92,
                            Math.round(
                              (genderChartConfig.targetBurn / genderChartConfig.calorieCeiling) * 100
                            )
                          )}%`,
                        }}
                      />
                      <div
                        className="w-1/2 rounded-md transition-all"
                        style={{
                          height: `${calPct}%`,
                          backgroundColor: genderChartConfig.barColor,
                        }}
                        title={`${entry.caloriesBurned} kcal`}
                      />
                      <div
                        className="w-1/2 rounded-md transition-all"
                        style={{
                          height: `${waterPct}%`,
                          backgroundColor: genderChartConfig.barSecondaryColor,
                        }}
                        title={`${entry.waterLiters} L`}
                      />
                    </div>
                    <div className="text-center">
                      <div className="text-xs font-bold text-[#2A1820] font-mono-tabular">
                        {entry.caloriesBurned} kcal
                      </div>
                      <div className="text-[10px] text-[#7A4B5B]">
                        {extra.targetLabel}: {genderChartConfig.targetBurn}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: 4 Gender-Calibrated Physiological & Dermatological Index Bars */}
          <div className="lg:col-span-5 space-y-3.5">
            {genderChartConfig.pillars.map((pillar, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-[#2A1820]">
                  <span>{pillar.label}</span>
                  <span className="font-mono-tabular" style={{ color: genderChartConfig.barColor }}>
                    {pillar.pct}%
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[#F5E1E9] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${pillar.pct}%`,
                      backgroundColor: genderChartConfig.barColor,
                    }}
                  />
                </div>
              </div>
            ))}

            <p className="text-xs text-[#54323F] leading-relaxed pt-2 border-t border-[#F2DCE4]">
              {genderChartConfig.dermNote}
            </p>
          </div>
        </div>
      </div>

      {/* Post-Workout Dermatological Synergy Callout */}
      <div className="bg-[#FDF1F5] rounded-2xl border border-[#EFCAD8] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-bold text-[#C94A76]">
            {t.postWorkoutProtocolTitle}
          </p>
          <p className="text-sm text-[#38212A] leading-relaxed">
            {plan.fitnessPlan.postWorkoutSkinProtocol}
          </p>
        </div>
      </div>

      {/* Weekly AI Workout Plan + Camera Form Coach Integration */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold text-[#2A1820]">
              {t.weeklyRegimenTitle}
            </h3>
            <p className="text-xs text-[#6E4453]">
              {profile.name} ({t.genderMap[profile.gender] || profile.gender} · {effectiveAge} · {effectiveWeight} {profile.weightUnit}) · {t.weeklyRegimenSubtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {plan.fitnessPlan.weeklyWorkouts.map((workout) => {
            const isDone = completedWorkoutIds.includes(workout.id);
            return (
              <div
                key={workout.id}
                className={`rounded-3xl border p-6 transition-colors flex flex-col justify-between ${
                  isDone
                    ? 'bg-[#FDF4F7] border-[#D98BA8]'
                    : 'bg-white border-[#F0D4DF]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#7A4B5B] font-medium">
                        <span>{workout.day}</span>
                        <span aria-hidden="true">·</span>
                        <span>{workout.workoutType}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">{workout.durationMinutes} {extra.minShortUnit}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">~{workout.estimatedCalories} kcal</span>
                      </div>
                      <h4 className="text-lg font-bold text-[#2A1820] mt-1">
                        {workout.title}
                      </h4>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onToggleWorkoutComplete(
                          workout.id,
                          workout.title,
                          workout.durationMinutes,
                          workout.estimatedCalories
                        )
                      }
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isDone
                          ? 'bg-[#2E7D5B] text-white'
                          : 'bg-[#FDF0F5] hover:bg-[#F7DCE6] text-[#C94A76] border border-[#E8BED0]'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{isDone ? t.completedBadge : t.markCompleteBtn}</span>
                    </button>
                  </div>

                  {/* Exercises list inside workout */}
                  <div className="space-y-2.5 pt-2 border-t border-[#F4E3EA]">
                    {workout.exercises.map((ex, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-2xl bg-[#FDF8FA] border border-[#F2E0E7] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-[#2A1820]">
                              {idx + 1}. {ex.name}
                            </span>
                            <span className="text-xs text-[#7A4B5B] font-mono-tabular">
                              ({ex.sets} × {ex.reps})
                            </span>
                          </div>
                          <p className="text-xs text-[#63424E] leading-relaxed">
                            <span className="font-semibold text-[#4A2C37]">{ex.targetMuscles}:</span> {ex.formCue}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onAskCameraCoach(ex.name)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-[#FDF0F5] border border-[#E5B8C9] text-xs font-semibold text-[#C94A76] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
                        >
                          <Camera className="w-3.5 h-3.5" />
                          <span>{t.cameraInstructionsBtn}</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Progress Tracker & Log Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmitLog}
          className="lg:col-span-5 bg-white rounded-3xl border border-[#F0D4DF] p-6 space-y-4"
        >
          <div className="flex items-center gap-2">
            <Dumbbell className="w-5 h-5 text-[#C94A76]" />
            <h3 className="text-lg font-bold text-[#2A1820]">{t.logFormTitle}</h3>
          </div>
          <p className="text-xs text-[#6E4453]">{t.logFormSubtitle}</p>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-[#5C3A47] mb-1">
                {t.workoutSessionLabel}
              </label>
              <input
                type="text"
                value={logWorkoutTitle}
                onChange={(e) => setLogWorkoutTitle(e.target.value)}
                className="w-full rounded-xl border border-[#E6C2D0] bg-[#FDF8FA] px-3.5 py-2 text-sm text-[#2A1820]"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#5C3A47] mb-1">
                  {t.weightLabel} ({profile.weightUnit})
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={logWeight}
                  onChange={(e) => setLogWeight(e.target.value)}
                  className="w-full rounded-xl border border-[#E6C2D0] bg-[#FDF8FA] px-3.5 py-2 text-sm text-[#2A1820] font-mono-tabular"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5C3A47] mb-1">
                  {t.waterIntakeLabel}
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={logWater}
                  onChange={(e) => setLogWater(e.target.value)}
                  className="w-full rounded-xl border border-[#E6C2D0] bg-[#FDF8FA] px-3.5 py-2 text-sm text-[#2A1820] font-mono-tabular"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#5C3A47] mb-1">
                  {t.durationMinutesLabel}
                </label>
                <input
                  type="number"
                  value={logDuration}
                  onChange={(e) => setLogDuration(e.target.value)}
                  className="w-full rounded-xl border border-[#E6C2D0] bg-[#FDF8FA] px-3.5 py-2 text-sm text-[#2A1820] font-mono-tabular"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5C3A47] mb-1">
                  {t.caloriesBurnedLabel}
                </label>
                <input
                  type="number"
                  value={logCalories}
                  onChange={(e) => setLogCalories(e.target.value)}
                  className="w-full rounded-xl border border-[#E6C2D0] bg-[#FDF8FA] px-3.5 py-2 text-sm text-[#2A1820] font-mono-tabular"
                  required
                />
              </div>
            </div>

            <label className="flex items-center gap-2.5 pt-1 text-xs font-medium text-[#4A2C37] cursor-pointer">
              <input
                type="checkbox"
                checked={logSkincareDone}
                onChange={(e) => setLogSkincareDone(e.target.checked)}
                className="w-4 h-4 rounded accent-[#C94A76]"
              />
              <span>{t.skincareDoneCheckbox}</span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#C94A76] hover:bg-[#B23B65] text-white text-sm font-semibold shadow-2xs transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{t.addProgressEntryBtn}</span>
          </button>
        </form>

        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#F0D4DF] p-6 space-y-4 overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#C94A76]" />
              <h3 className="text-lg font-bold text-[#2A1820]">{t.progressTableTitle}</h3>
            </div>
            <span className="text-xs text-[#7A4B5B] font-mono-tabular">
              {progressLogs.length} {t.entriesRecorded}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-3 pt-2 pb-3 border-b border-[#F4E3EA]">
            {progressLogs.slice(-4).map((entry) => {
              const barPct = Math.min(
                100,
                Math.round((entry.caloriesBurned / genderChartConfig.calorieCeiling) * 100)
              );
              return (
                <div key={entry.id} className="p-3 rounded-2xl bg-[#FDF6F8] border border-[#F2DCE4] flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[11px] text-[#7A4B5B] font-mono-tabular">
                    <span>{entry.date.slice(5)}</span>
                    <span>{entry.weight} {profile.weightUnit}</span>
                  </div>
                  <div className="my-2 h-14 bg-[#F5E1E9] rounded-xl overflow-hidden flex items-end p-1">
                    <div
                      className="w-full rounded-lg transition-transform"
                      style={{
                        height: `${barPct}%`,
                        backgroundColor: genderChartConfig.barColor,
                      }}
                    />
                  </div>
                  <div className="text-xs font-bold text-[#2A1820] font-mono-tabular">
                    {entry.caloriesBurned} kcal
                  </div>
                </div>
              );
            })}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#F2DCE4] text-xs font-semibold text-[#7A4B5B]">
                  <th className="py-2.5 pr-3">{t.colDate}</th>
                  <th className="py-2.5 px-3">{t.colSession}</th>
                  <th className="py-2.5 px-3">{t.colWeight}</th>
                  <th className="py-2.5 px-3">{t.colBurn}</th>
                  <th className="py-2.5 px-3">{t.colWater}</th>
                  <th className="py-2.5 pl-3">{t.colSkincare}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F6E8EE] text-xs text-[#38212A]">
                {progressLogs
                  .slice()
                  .reverse()
                  .map((entry) => (
                    <tr key={entry.id} className="hover:bg-[#FDF7F9]">
                      <td className="py-3 pr-3 font-mono-tabular whitespace-nowrap">{entry.date}</td>
                      <td className="py-3 px-3 font-medium">
                        {translateProgressTitle(entry.workoutTitle, language)}
                      </td>
                      <td className="py-3 px-3 font-mono-tabular whitespace-nowrap">
                        {entry.weight} {profile.weightUnit}
                      </td>
                      <td className="py-3 px-3 font-mono-tabular whitespace-nowrap">
                        {entry.caloriesBurned} kcal ({entry.durationMinutes} {extra.minShortUnit})
                      </td>
                      <td className="py-3 px-3 font-mono-tabular whitespace-nowrap">{entry.waterLiters} L</td>
                      <td className="py-3 pl-3 whitespace-nowrap font-semibold text-[#2E7D5B]">
                        {entry.skincareCompleted ? t.statusDone : t.statusPending}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

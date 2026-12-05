import { jsPDF } from 'jspdf';
import {
  AIRecommendationPlan,
  CameraAnalysisResult,
  GeolocationData,
  ProgressLogEntry,
  UserProfile,
} from '../types';

export function downloadPersonalisedPlanPdf(params: {
  profile: UserProfile;
  geolocation: GeolocationData;
  plan: AIRecommendationPlan;
  cameraResult: CameraAnalysisResult | null;
  progressLogs: ProgressLogEntry[];
}): void {
  const { profile, geolocation, plan, cameraResult, progressLogs } = params;
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 40;
  const contentWidth = pageWidth - margin * 2;
  let y = 40;

  const checkPageBreak = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - 45) {
      doc.addPage();
      y = 45;
    }
  };

  // Header Banner
  doc.setFillColor(201, 74, 118); // BellaCare Deep Rose #C94A76
  doc.roundedRect(margin, y, contentWidth, 72, 10, 10, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text('BellaCare — Personalised Skincare & Fitness Report', margin + 20, y + 30);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(
    `Prepared for ${profile.name} · Location: ${geolocation.city}, ${geolocation.country} · Generated ${new Date().toLocaleDateString()}`,
    margin + 20,
    y + 50
  );
  y += 92;

  // Section 1: Personal Biometrics & Regional Climate Profile
  doc.setFillColor(253, 242, 246);
  doc.roundedRect(margin, y, contentWidth, 102, 8, 8, 'F');
  doc.setTextColor(42, 24, 32);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('1. Personal Biometrics & Regional Environment', margin + 14, y + 20);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  const heightDisplay =
    profile.heightUnit === 'cm'
      ? `${profile.heightCm} cm`
      : `${profile.heightFeet} ft ${profile.heightInches} in`;
  doc.text(
    `Name: ${profile.name}   |   Gender: ${profile.gender}   |   Age: ${profile.age} yrs   |   Height: ${heightDisplay}   |   Weight: ${profile.weight} ${profile.weightUnit}   |   Skin: ${profile.skinType}`,
    margin + 14,
    y + 38
  );
  doc.text(
    `Skin Concerns (Acne / Pores): ${profile.skinConcerns.join(', ') || 'General clarity & hydration'}${
      profile.customSkinConcern ? ` (${profile.customSkinConcern})` : ''
    }`,
    margin + 14,
    y + 54
  );
  doc.text(
    `Avoided Allergens/Irritants: ${profile.allergies.join(', ') || 'None'}${
      profile.customAllergy ? ` (${profile.customAllergy})` : ''
    }`,
    margin + 14,
    y + 70
  );
  doc.text(
    `Region & Climate: ${geolocation.city}, ${geolocation.country} (${geolocation.temperatureC}°C, Humidity ${geolocation.humidityPercent}%, UV Index ${geolocation.uvIndex})`,
    margin + 14,
    y + 86
  );
  y += 118;

  // Holistic AI Summary
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(201, 74, 118);
  doc.text('Holistic Dermatological & Fitness Synthesis', margin, y);
  y += 16;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(60, 40, 48);
  const summaryLines = doc.splitTextToSize(plan.holisticSummary, contentWidth);
  doc.text(summaryLines, margin, y);
  y += summaryLines.length * 13 + 14;

  // Section 2: Daily Water Intake (Liters) & What to Avoid to Stay Healthy
  checkPageBreak(150);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(201, 74, 118);
  doc.text('2. Daily Water Intake (Liters) & What to Avoid to Stay Healthy', margin, y);
  y += 16;

  const waterScheduleText =
    plan.fitnessPlan.hydrationScheduleNote ||
    `Drink ${plan.fitnessPlan.dailyHydrationLiters} Liters of pure water daily: 500 ml on waking, 750 ml around exercise, and steady sips through the day.`;
  const avoidItems =
    plan.fitnessPlan.whatToAvoidForHealth && plan.fitnessPlan.whatToAvoidForHealth.length > 0
      ? plan.fitnessPlan.whatToAvoidForHealth
      : [
          'Avoid pore-clogging heavy oils, synthetic fragrances, and sleeping with sweat or makeup on your skin.',
          'Avoid high-glycemic sugary drinks and ultra-processed fried foods that trigger acne and inflammation.',
          'Avoid touching or squeezing acne and pores with unwashed hands.',
        ];
  const avoidText = avoidItems.map((item, idx) => `${idx + 1}. ${item}`).join('\n');
  const waterAndAvoidLines = doc.splitTextToSize(
    `HOW MANY LITERS OF WATER TO DRINK: ${plan.fitnessPlan.dailyHydrationLiters} Liters / Day\nHydration Schedule: ${waterScheduleText}\n\nWHAT TO AVOID SO YOU CAN BE HEALTHY & CLEAR-SKINNED:\n${avoidText}`,
    contentWidth - 24
  );
  const waterBoxHeight = 22 + waterAndAvoidLines.length * 12;
  checkPageBreak(waterBoxHeight + 12);

  doc.setFillColor(253, 244, 248);
  doc.setDrawColor(201, 74, 118);
  doc.roundedRect(margin, y, contentWidth, waterBoxHeight, 8, 8, 'FD');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.2);
  doc.setTextColor(42, 24, 32);
  doc.text(waterAndAvoidLines, margin + 12, y + 18);
  y += waterBoxHeight + 16;

  // Section 3: Personalised Skincare Routine (AM / Post-Workout / PM)
  checkPageBreak(120);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(201, 74, 118);
  doc.text('3. Personalised Skincare Routine (Acne, Pores & Allergy-Safe Protocol)', margin, y);
  y += 18;

  plan.skincareRoutine.forEach((step) => {
    const descLines = doc.splitTextToSize(
      `Active Ingredients: ${step.keyIngredients} | Safety: ${step.allergySafeNote}\nHow to apply: ${step.instructions}`,
      contentWidth - 20
    );
    const blockHeight = 26 + descLines.length * 12;
    checkPageBreak(blockHeight + 10);

    doc.setFillColor(251, 246, 248);
    doc.roundedRect(margin, y, contentWidth, blockHeight, 6, 6, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(42, 24, 32);
    doc.text(
      `Step ${step.stepNumber} [${step.timeOfDay}]: ${step.title} (${step.productType})`,
      margin + 10,
      y + 16
    );
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(80, 56, 66);
    doc.text(descLines, margin + 10, y + 30);
    y += blockHeight + 8;
  });

  // Section 4: Geolocation-Matched Regional Product Recommendations
  checkPageBreak(120);
  y += 8;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(201, 74, 118);
  doc.text(`4. Regional Skincare Products for ${geolocation.country} (${geolocation.currency})`, margin, y);
  y += 18;

  plan.regionalProducts.forEach((prod) => {
    const prodLines = doc.splitTextToSize(
      `Key Actives: ${prod.keyIngredients} · ${prod.freeFrom}\nWhy for you: ${prod.whyForYou}`,
      contentWidth - 20
    );
    const blockHeight = 26 + prodLines.length * 12;
    checkPageBreak(blockHeight + 10);

    doc.setDrawColor(235, 205, 217);
    doc.roundedRect(margin, y, contentWidth, blockHeight, 6, 6, 'S');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(42, 24, 32);
    doc.text(
      `${prod.name} — ${prod.brand} (${prod.localPrice} at ${prod.retailerInRegion})`,
      margin + 10,
      y + 16
    );
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(80, 56, 66);
    doc.text(prodLines, margin + 10, y + 30);
    y += blockHeight + 8;
  });

  // Section 5: Integrated Fitness & Workout Plan
  checkPageBreak(140);
  y += 10;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(201, 74, 118);
  doc.text(
    `5. Personalised Fitness Plan (${profile.age} yrs · ${profile.weight} ${profile.weightUnit} · ${profile.workoutFrequency} days/wk)`,
    margin,
    y
  );
  y += 16;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(42, 24, 32);
  doc.text(
    `Daily Active Burn Target: ${plan.fitnessPlan.dailyCalorieBurnTarget} kcal   |   Hydration Goal: ${plan.fitnessPlan.dailyHydrationLiters} L/day   |   Heart Rate: ${plan.fitnessPlan.targetHeartRateZoneBpm}`,
    margin,
    y
  );
  y += 16;

  plan.fitnessPlan.weeklyWorkouts.forEach((workout) => {
    const exercisesText = workout.exercises
      .map((ex, i) => `${i + 1}. ${ex.name} (${ex.sets} × ${ex.reps}) — Cue: ${ex.formCue}`)
      .join('\n');
    const exLines = doc.splitTextToSize(exercisesText, contentWidth - 20);
    const blockHeight = 26 + exLines.length * 12;
    checkPageBreak(blockHeight + 10);

    doc.setFillColor(253, 242, 246);
    doc.roundedRect(margin, y, contentWidth, blockHeight, 6, 6, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(42, 24, 32);
    doc.text(
      `${workout.day}: ${workout.title} [${workout.workoutType} · ${workout.durationMinutes} min · ~${workout.estimatedCalories} kcal]`,
      margin + 10,
      y + 16
    );
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(70, 48, 56);
    doc.text(exLines, margin + 10, y + 30);
    y += blockHeight + 8;
  });

  // Section 5: Camera Coach Exercise Instructions (if available) & Progress Summary
  if (cameraResult) {
    checkPageBreak(130);
    y += 10;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(201, 74, 118);
    doc.text(`5. AI Camera Coach Analysis: ${cameraResult.detectedSubject}`, margin, y);
    y += 16;

    const stepsText = cameraResult.stepByStepInstructions
      .map((inst, idx) => `${idx + 1}. ${inst}`)
      .join('\n');
    const camLines = doc.splitTextToSize(
      `${stepsText}\nBreathing / Hydration: ${cameraResult.breathingOrHydrationCadence}\nAge & Weight Adaptation: ${cameraResult.ageWeightPersonalization}`,
      contentWidth
    );
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(55, 36, 44);
    doc.text(camLines, margin, y);
    y += camLines.length * 12 + 12;
  }

  if (progressLogs.length > 0) {
    checkPageBreak(100);
    y += 6;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(201, 74, 118);
    doc.text('Recent Fitness & Skincare Progress Log', margin, y);
    y += 15;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(55, 36, 44);
    progressLogs.slice(-5).forEach((entry) => {
      checkPageBreak(18);
      doc.text(
        `• ${entry.date}: ${entry.workoutTitle} (${entry.durationMinutes} min, ${entry.caloriesBurned} kcal) | Weight: ${entry.weight} ${profile.weightUnit} | Water: ${entry.waterLiters}L | Skincare: ${
          entry.skincareCompleted ? 'Completed' : 'Pending'
        }`,
        margin,
        y
      );
      y += 14;
    });
  }

  const safeFileName = profile.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'user';
  doc.save(`bellacare-personal-plan-${safeFileName}.pdf`);
}

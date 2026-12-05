import { jsPDF } from 'jspdf';
import {
  AIRecommendationPlan,
  CameraAnalysisResult,
  GeolocationData,
  LanguageCode,
  ProgressLogEntry,
  UserProfile,
} from '../types';
import { PDF_LABELS, translateProgressTitle } from '../i18n/pdfTranslations';
import { getLocalizedPlanPreset } from '../i18n/translations';
import { UI_EXTRA_LABELS } from '../i18n/uiExtras';

const PAGE_W = 1240; // A4 @ 150 DPI
const PAGE_H = 1754;
const MARGIN = 74;
const CONTENT_W = PAGE_W - MARGIN * 2;
const FOOTER_SAFE_Y = PAGE_H - 96;

const FONT_STACK =
  '"Plus Jakarta Sans", "Hiragino Sans", "Yu Gothic", "Meiryo", "Noto Sans JP", "Noto Naskh Arabic", "Noto Sans Arabic", "Noto Sans Devanagari", "Segoe UI", system-ui, -apple-system, sans-serif';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fillStyle?: string,
  strokeStyle?: string,
  lineWidth = 2
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();

  if (fillStyle) {
    ctx.fillStyle = fillStyle;
    ctx.fill();
  }
  if (strokeStyle) {
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

/**
 * Wraps text for both space-delimited scripts (EN/ES/FR/DE/PT/AR/UR/HI)
 * and non-space-delimited CJK scripts (Japanese).
 */
function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const result: string[] = [];
  const paragraphs = String(text || '').split('\n');

  for (const para of paragraphs) {
    if (!para.trim()) {
      result.push('');
      continue;
    }

    const hasCjk = /[\u3000-\u9FFF\uF900-\uFAFF]/.test(para);

    if (hasCjk) {
      let current = '';
      for (const ch of Array.from(para)) {
        const test = current + ch;
        if (ctx.measureText(test).width > maxWidth && current.length > 0) {
          result.push(current);
          current = ch;
        } else {
          current = test;
        }
      }
      if (current) result.push(current);
    } else {
      const words = para.split(/\s+/);
      let current = '';
      for (const word of words) {
        const test = current ? `${current} ${word}` : word;
        if (ctx.measureText(test).width > maxWidth && current.length > 0) {
          result.push(current);
          if (ctx.measureText(word).width > maxWidth) {
            let chunk = '';
            for (const ch of Array.from(word)) {
              if (ctx.measureText(chunk + ch).width > maxWidth && chunk.length > 0) {
                result.push(chunk);
                chunk = ch;
              } else {
                chunk += ch;
              }
            }
            current = chunk;
          } else {
            current = word;
          }
        } else {
          current = test;
        }
      }
      if (current) result.push(current);
    }
  }

  return result;
}

class MultiPagePdfCanvas {
  private pages: HTMLCanvasElement[] = [];
  private canvas!: HTMLCanvasElement;
  private ctx!: CanvasRenderingContext2D;
  public y = MARGIN;
  private readonly isRtl: boolean;
  private readonly footerLeftText: string;
  private readonly pageWord: string;

  constructor(isRtl: boolean, footerLeftText: string, pageWord: string) {
    this.isRtl = isRtl;
    this.footerLeftText = footerLeftText;
    this.pageWord = pageWord;
    this.startNewPage();
  }

  private startNewPage(): void {
    const canvas = document.createElement('canvas');
    canvas.width = PAGE_W;
    canvas.height = PAGE_H;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not create 2D canvas context for PDF rendering.');
    }

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, PAGE_W, PAGE_H);
    ctx.textBaseline = 'top';
    ctx.direction = this.isRtl ? 'rtl' : 'ltr';
    ctx.textAlign = this.isRtl ? 'right' : 'left';

    this.canvas = canvas;
    this.ctx = ctx;
    this.pages.push(canvas);
    this.y = MARGIN;
  }

  public get context(): CanvasRenderingContext2D {
    return this.ctx;
  }

  public textX(inset = 0): number {
    return this.isRtl ? PAGE_W - MARGIN - inset : MARGIN + inset;
  }

  public ensureSpace(neededHeight: number): void {
    if (this.y + neededHeight > FOOTER_SAFE_Y) {
      this.startNewPage();
    }
  }

  public setFont(sizePx: number, weight: 'normal' | 'bold' = 'normal', color = '#2A1820'): void {
    this.ctx.font = `${weight} ${sizePx}px ${FONT_STACK}`;
    this.ctx.fillStyle = color;
  }

  public drawSectionTitle(title: string): void {
    this.setFont(27, 'bold', '#C94A76');
    const lines = wrapTextLines(this.ctx, title, CONTENT_W);
    const height = lines.length * 36 + 14;
    this.ensureSpace(height + 60);

    for (const line of lines) {
      this.ctx.fillText(line, this.textX(0), this.y);
      this.y += 36;
    }
    this.y += 10;
  }

  public drawCard(options: {
    heading?: string;
    headingColor?: string;
    bodyLines: string[];
    bodySize?: number;
    bodyLineHeight?: number;
    bodyColor?: string;
    fillStyle?: string;
    strokeStyle?: string;
    padding?: number;
    gapAfter?: number;
  }): void {
    const padding = options.padding ?? 24;
    const bodySize = options.bodySize ?? 20;
    const bodyLineHeight = options.bodyLineHeight ?? 30;
    const innerWidth = CONTENT_W - padding * 2;

    let headingWrapped: string[] = [];
    if (options.heading) {
      this.setFont(22, 'bold', options.headingColor || '#2A1820');
      headingWrapped = wrapTextLines(this.ctx, options.heading, innerWidth);
    }

    this.setFont(bodySize, 'normal', options.bodyColor || '#4A2C37');
    const wrappedBody: string[] = [];
    for (const line of options.bodyLines) {
      wrappedBody.push(...wrapTextLines(this.ctx, line, innerWidth));
    }

    const headingBlockH = headingWrapped.length > 0 ? headingWrapped.length * 32 + 10 : 0;
    const bodyBlockH = wrappedBody.length * bodyLineHeight;
    const cardHeight = padding * 2 + headingBlockH + bodyBlockH;

    this.ensureSpace(cardHeight + 16);

    drawRoundedRect(
      this.ctx,
      MARGIN,
      this.y,
      CONTENT_W,
      cardHeight,
      16,
      options.fillStyle,
      options.strokeStyle,
      2
    );

    let cursorY = this.y + padding;
    if (headingWrapped.length > 0) {
      this.setFont(22, 'bold', options.headingColor || '#2A1820');
      for (const hLine of headingWrapped) {
        this.ctx.fillText(hLine, this.textX(padding), cursorY);
        cursorY += 32;
      }
      cursorY += 10;
    }

    this.setFont(bodySize, 'normal', options.bodyColor || '#4A2C37');
    for (const bLine of wrappedBody) {
      if (bLine !== '') {
        this.ctx.fillText(bLine, this.textX(padding), cursorY);
      }
      cursorY += bodyLineHeight;
    }

    this.y += cardHeight + (options.gapAfter ?? 18);
  }

  public finalizeAndSave(filename: string): void {
    const total = this.pages.length;
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    this.pages.forEach((canvas, idx) => {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Draw crisp BellaCare footer with page numbers
        ctx.strokeStyle = '#F0D4DF';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(MARGIN, PAGE_H - 72);
        ctx.lineTo(PAGE_W - MARGIN, PAGE_H - 72);
        ctx.stroke();

        ctx.font = `normal 17px ${FONT_STACK}`;
        ctx.fillStyle = '#8C5B6C';
        ctx.textBaseline = 'top';

        ctx.direction = this.isRtl ? 'rtl' : 'ltr';
        ctx.textAlign = this.isRtl ? 'right' : 'left';
        ctx.fillText(this.footerLeftText, this.isRtl ? PAGE_W - MARGIN : MARGIN, PAGE_H - 56);

        ctx.textAlign = this.isRtl ? 'left' : 'right';
        ctx.fillText(
          `${this.pageWord} ${idx + 1} / ${total}`,
          this.isRtl ? MARGIN : PAGE_W - MARGIN,
          PAGE_H - 56
        );
      }

      if (idx > 0) {
        doc.addPage();
      }
      const imgData = canvas.toDataURL('image/jpeg', 0.92);
      doc.addImage(imgData, 'JPEG', 0, 0, 210, 297);
    });

    doc.save(filename);
  }
}

export function downloadPersonalisedPlanPdf(params: {
  profile: UserProfile;
  geolocation: GeolocationData;
  plan: AIRecommendationPlan;
  cameraResult: CameraAnalysisResult | null;
  progressLogs: ProgressLogEntry[];
  language?: LanguageCode;
}): void {
  const { profile, geolocation, cameraResult, progressLogs } = params;
  const language: LanguageCode = params.language || 'en';
  const labels = PDF_LABELS[language] || PDF_LABELS.en;
  const extra = UI_EXTRA_LABELS[language] || UI_EXTRA_LABELS.en;
  const isRtl = labels.dir === 'rtl';

  // Defensive safeguard: if a non-English language is selected, verify the plan isn't accidentally the default English text
  let plan = params.plan;
  if (language !== 'en') {
    const looksEnglishDefault =
      !plan.holisticSummary ||
      /^(Crafted for|Designed for|Tailored for)\b/i.test(plan.holisticSummary.trim()) ||
      plan.skincareRoutine.some((s) => /^Morning \(AM\)$/i.test(s.timeOfDay));
    if (looksEnglishDefault) {
      plan = getLocalizedPlanPreset(
        language,
        plan,
        profile,
        geolocation.country,
        geolocation.city,
        geolocation.currency
      );
    }
  }

  const formattedDate = new Date().toLocaleDateString(labels.locale);
  const pdf = new MultiPagePdfCanvas(
    isRtl,
    `BellaCare · ${labels.languageLabel}`,
    labels.pageFooterWord
  );

  const ctx = pdf.context;

  // Header Banner (#C94A76 BellaCare Deep Rose)
  const bannerHeight = 148;
  drawRoundedRect(ctx, MARGIN, pdf.y, CONTENT_W, bannerHeight, 22, '#C94A76');

  pdf.setFont(34, 'bold', '#FFFFFF');
  const titleLines = wrapTextLines(ctx, labels.reportTitle, CONTENT_W - 60);
  let headerY = pdf.y + 28;
  for (const tLine of titleLines.slice(0, 2)) {
    ctx.fillText(tLine, pdf.textX(30), headerY);
    headerY += 42;
  }

  pdf.setFont(20, 'normal', '#FCE8F0');
  const subtitleText = `${labels.preparedFor}: ${profile.name}  ·  ${labels.locationLabel}: ${geolocation.city}, ${geolocation.country}  ·  ${labels.generatedLabel}: ${formattedDate}`;
  const subLines = wrapTextLines(ctx, subtitleText, CONTENT_W - 60);
  for (const sLine of subLines.slice(0, 2)) {
    ctx.fillText(sLine, pdf.textX(30), headerY + 4);
    headerY += 28;
  }

  pdf.y += bannerHeight + 28;

  // Section 1: Personal Biometrics & Regional Environment
  const heightDisplay =
    profile.heightUnit === 'cm'
      ? `${profile.heightCm} cm`
      : `${profile.heightFeet} ft ${profile.heightInches} in`;

  const translatedGender = labels.genderMap[profile.gender] || profile.gender;
  const translatedSkinType = labels.skinTypesMap[profile.skinType] || profile.skinType;
  const translatedConcerns =
    profile.skinConcerns.length > 0
      ? profile.skinConcerns.map((c) => labels.skinConcernsMap[c] || c).join(', ')
      : labels.generalClarityFallback;
  const translatedAllergens =
    profile.allergies.length > 0
      ? profile.allergies.map((a) => labels.allergyMap[a] || a).join(', ')
      : labels.noneLabel;

  pdf.drawCard({
    heading: labels.sec1Title,
    headingColor: '#2A1820',
    fillStyle: '#FDF2F6',
    strokeStyle: '#EBC7D5',
    bodySize: 19,
    bodyLineHeight: 30,
    bodyLines: [
      `${labels.nameLabel}: ${profile.name}   |   ${labels.genderLabel}: ${translatedGender}   |   ${labels.ageLabel}: ${profile.age} ${labels.yearsUnit}   |   ${labels.heightLabel}: ${heightDisplay}   |   ${labels.weightLabel}: ${profile.weight} ${profile.weightUnit}   |   ${labels.skinTypeLabel}: ${translatedSkinType}`,
      `${labels.skinConcernsLabel}: ${translatedConcerns}${
        profile.customSkinConcern ? ` (${profile.customSkinConcern})` : ''
      }`,
      `${labels.allergensLabel}: ${translatedAllergens}${
        profile.customAllergy ? ` (${profile.customAllergy})` : ''
      }`,
      `${labels.climateLabel}: ${geolocation.city}, ${geolocation.country} (${geolocation.temperatureC}°C, ${labels.humidityLabel} ${geolocation.humidityPercent}%, ${labels.uvIndexLabel} ${geolocation.uvIndex})`,
    ],
    gapAfter: 24,
  });

  // Holistic Summary
  pdf.drawSectionTitle(labels.holisticTitle);
  pdf.drawCard({
    fillStyle: '#FFFFFF',
    strokeStyle: '#F0D4DF',
    bodySize: 20,
    bodyLineHeight: 31,
    bodyColor: '#3C2830',
    bodyLines: [plan.holisticSummary],
    gapAfter: 24,
  });

  // Section 2: Daily Water Intake (Liters) & What to Avoid to Stay Healthy
  pdf.drawSectionTitle(labels.sec2Title);

  const waterScheduleText =
    plan.fitnessPlan.hydrationScheduleNote ||
    `${plan.fitnessPlan.dailyHydrationLiters} ${labels.litersPerDay}`;
  const avoidItems =
    plan.fitnessPlan.whatToAvoidForHealth && plan.fitnessPlan.whatToAvoidForHealth.length > 0
      ? plan.fitnessPlan.whatToAvoidForHealth
      : [];

  pdf.drawCard({
    heading: `${labels.waterGoalHeading}: ${plan.fitnessPlan.dailyHydrationLiters} ${labels.litersPerDay}`,
    headingColor: '#C94A76',
    fillStyle: '#FDF4F8',
    strokeStyle: '#C94A76',
    bodySize: 19,
    bodyLineHeight: 30,
    bodyColor: '#2A1820',
    bodyLines: [
      `${labels.hydrationScheduleLabel}: ${waterScheduleText}`,
      '',
      `${labels.whatToAvoidHeading}:`,
      ...avoidItems.map((item, idx) => `${idx + 1}. ${item}`),
    ],
    gapAfter: 26,
  });

  // Section 3: Personalised Skincare Routine
  pdf.drawSectionTitle(labels.sec3Title);

  plan.skincareRoutine.forEach((step) => {
    pdf.drawCard({
      heading: `${labels.stepWord} ${step.stepNumber} [${step.timeOfDay}]: ${step.title} (${step.productType})`,
      headingColor: '#2A1820',
      fillStyle: '#FBF6F8',
      strokeStyle: '#F0D4DF',
      bodySize: 19,
      bodyLineHeight: 28,
      bodyColor: '#503842',
      padding: 20,
      gapAfter: 14,
      bodyLines: [
        `${labels.activeIngredientsLabel}: ${step.keyIngredients}   |   ${labels.safetyLabel}: ${step.allergySafeNote}`,
        `${labels.howToApplyLabel}: ${step.instructions}`,
      ],
    });
  });

  // Section 4: Regional Skincare Products
  pdf.y += 10;
  pdf.drawSectionTitle(`${labels.sec4Title} — ${geolocation.country} (${geolocation.currency})`);

  plan.regionalProducts.forEach((prod) => {
    pdf.drawCard({
      heading: `${prod.name} — ${prod.brand} (${prod.localPrice} ${labels.atRetailerWord} ${prod.retailerInRegion})`,
      headingColor: '#2A1820',
      fillStyle: '#FFFFFF',
      strokeStyle: '#EBC7D5',
      bodySize: 19,
      bodyLineHeight: 28,
      bodyColor: '#503842',
      padding: 20,
      gapAfter: 14,
      bodyLines: [
        `${labels.keyActivesLabel}: ${prod.keyIngredients} · ${prod.freeFrom}`,
        `${labels.whyForYouLabel}: ${prod.whyForYou}`,
      ],
    });
  });

  // Section 5: Integrated Fitness & Workout Plan
  pdf.y += 10;
  pdf.drawSectionTitle(
    `${labels.sec5Title} (${profile.age} ${labels.yearsUnit} · ${profile.weight} ${profile.weightUnit} · ${profile.workoutFrequency} ${labels.daysPerWeekUnit})`
  );

  pdf.drawCard({
    fillStyle: '#FDF2F6',
    strokeStyle: '#EBC7D5',
    bodySize: 19,
    bodyLineHeight: 29,
    bodyColor: '#2A1820',
    padding: 20,
    gapAfter: 16,
    bodyLines: [
      `${labels.dailyBurnLabel}: ${plan.fitnessPlan.dailyCalorieBurnTarget} kcal   |   ${labels.hydrationGoalLabel}: ${plan.fitnessPlan.dailyHydrationLiters} ${labels.litersPerDay}   |   ${labels.heartRateLabel}: ${plan.fitnessPlan.targetHeartRateZoneBpm}`,
    ],
  });

  plan.fitnessPlan.weeklyWorkouts.forEach((workout) => {
    const exerciseLines = workout.exercises.map(
      (ex, idx) =>
        `${idx + 1}. ${ex.name} (${ex.sets} × ${ex.reps}) — ${labels.cueLabel}: ${ex.formCue}`
    );

    pdf.drawCard({
      heading: `${workout.day}: ${workout.title} [${workout.workoutType} · ${workout.durationMinutes} ${extra.minShortUnit} · ~${workout.estimatedCalories} kcal]`,
      headingColor: '#2A1820',
      fillStyle: '#FDF2F6',
      strokeStyle: '#F0D4DF',
      bodySize: 18,
      bodyLineHeight: 28,
      bodyColor: '#463038',
      padding: 20,
      gapAfter: 14,
      bodyLines: exerciseLines,
    });
  });

  // Section 6: AI Camera Coach Analysis (if available)
  if (cameraResult) {
    pdf.y += 10;
    pdf.drawSectionTitle(`${labels.sec6CameraTitle}: ${cameraResult.detectedSubject}`);

    pdf.drawCard({
      fillStyle: '#FFFFFF',
      strokeStyle: '#EBC7D5',
      bodySize: 19,
      bodyLineHeight: 28,
      bodyColor: '#37242C',
      padding: 20,
      gapAfter: 18,
      bodyLines: [
        ...cameraResult.stepByStepInstructions.map((inst, idx) => `${idx + 1}. ${inst}`),
        `${labels.breathingHydrationLabel}: ${cameraResult.breathingOrHydrationCadence}`,
        `${labels.ageWeightAdaptLabel}: ${cameraResult.ageWeightPersonalization}`,
      ],
    });
  }

  // Recent Progress Log
  if (progressLogs.length > 0) {
    pdf.y += 10;
    pdf.drawSectionTitle(labels.progressLogTitle);

    const logLines = progressLogs.slice(-5).map(
      (entry) =>
        `• ${entry.date}: ${translateProgressTitle(entry.workoutTitle, language)} (${entry.durationMinutes} ${extra.minShortUnit}, ${entry.caloriesBurned} kcal) | ${labels.weightLabel}: ${entry.weight} ${profile.weightUnit} | ${labels.waterShortLabel}: ${entry.waterLiters}L | ${labels.skincareShortLabel}: ${
          entry.skincareCompleted ? labels.completedWord : labels.pendingWord
        }`
    );

    pdf.drawCard({
      fillStyle: '#FBF6F8',
      strokeStyle: '#F0D4DF',
      bodySize: 18,
      bodyLineHeight: 29,
      bodyColor: '#37242C',
      padding: 20,
      gapAfter: 16,
      bodyLines: logLines,
    });
  }

  const safeFileName =
    profile.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'user';
  pdf.finalizeAndSave(`${labels.filePrefix}-${safeFileName}.pdf`);
}

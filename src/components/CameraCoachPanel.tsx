import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Upload,
  Lightbulb,
  CheckCircle2,
  RefreshCw,
  Activity,
  ArrowRight,
  Info,
  Image as ImageIcon,
} from 'lucide-react';
import { CameraAnalysisResult, LanguageCode, UserProfile } from '../types';
import { UITranslations } from '../i18n/translations';
import { UI_EXTRA_LABELS } from '../i18n/uiExtras';

interface CameraCoachPanelProps {
  profile: UserProfile;
  language: LanguageCode;
  t: UITranslations;
  selectedExercise: string;
  onSelectExercise: (name: string) => void;
  availableExercises: string[];
  analysisResult: CameraAnalysisResult | null;
  onAnalysisComplete: (result: CameraAnalysisResult) => void;
  onContinueToPlan?: () => void;
  onNotify?: (msg: string) => void;
}

function generateSamplePoseBase64(label: string, mode: 'exercise' | 'skin'): string {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 480;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const grad = ctx.createLinearGradient(0, 0, 640, 480);
  grad.addColorStop(0, '#FDF2F6');
  grad.addColorStop(1, '#F3D5E1');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 640, 480);

  ctx.strokeStyle = '#C94A76';
  ctx.lineWidth = 3;
  ctx.strokeRect(40, 40, 560, 400);

  if (mode === 'exercise') {
    ctx.strokeStyle = '#2A1820';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';

    ctx.beginPath();
    ctx.arc(320, 130, 24, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(320, 154);
    ctx.lineTo(300, 265);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(314, 185);
    ctx.lineTo(355, 215);
    ctx.lineTo(340, 175);
    ctx.stroke();

    ctx.fillStyle = '#C94A76';
    ctx.beginPath();
    ctx.arc(342, 172, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(300, 265);
    ctx.lineTo(375, 285);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(375, 285);
    ctx.lineTo(365, 385);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(365, 385);
    ctx.lineTo(395, 385);
    ctx.stroke();
  } else {
    ctx.strokeStyle = '#C94A76';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(320, 230, 85, 110, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = 'rgba(201, 74, 118, 0.18)';
    ctx.beginPath();
    ctx.arc(275, 245, 24, 0, Math.PI * 2);
    ctx.arc(365, 245, 24, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = '#2A1820';
  ctx.font = 'bold 22px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, 320, 422);

  return canvas.toDataURL('image/png');
}

export const CameraCoachPanel: React.FC<CameraCoachPanelProps> = ({
  profile,
  language,
  t,
  selectedExercise,
  onSelectExercise,
  availableExercises,
  analysisResult,
  onAnalysisComplete,
  onContinueToPlan,
  onNotify,
}) => {
  const extra = UI_EXTRA_LABELS[language] || UI_EXTRA_LABELS.en;
  const [scanMode, setScanMode] = useState<'exercise' | 'skin'>('exercise');
  const [cameraActive, setCameraActive] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [showUploadGentleReminder, setShowUploadGentleReminder] = useState<boolean>(false);
  const [uploadedFileName, setUploadedFileName] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    setErrorMsg(null);
    setShowUploadGentleReminder(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: scanMode === 'skin' ? 'user' : 'environment', width: { ideal: 1280 }, height: { ideal: 960 } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      setCapturedImage(null);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      }, 80);
    } catch {
      setErrorMsg(extra.cameraPermissionError);
    }
  };

  const captureFromVideo = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
    setCapturedImage(dataUrl);
    setShowUploadGentleReminder(false);
    stopCamera();
    void analyzePhoto(dataUrl, 'image/jpeg', selectedExercise);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFileName(file.name);
    setShowUploadGentleReminder(true);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCapturedImage(reader.result);
        stopCamera();
        if (onNotify) {
          onNotify(t.uploadGentleReminderTitle);
        }
        void analyzePhoto(reader.result, file.type || 'image/jpeg', selectedExercise);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePresetCapture = (presetName: string, mode: 'exercise' | 'skin') => {
    setScanMode(mode);
    if (mode === 'exercise') {
      onSelectExercise(presetName);
    }
    const sampleDataUrl = generateSamplePoseBase64(presetName, mode);
    setCapturedImage(sampleDataUrl);
    stopCamera();
    void analyzePhoto(sampleDataUrl, 'image/png', presetName, mode);
  };

  const analyzePhoto = async (
    base64DataUrl: string,
    mimeType: string,
    exerciseNameOverride?: string,
    modeOverride?: 'exercise' | 'skin'
  ) => {
    setIsAnalyzing(true);
    setErrorMsg(null);
    const activeMode = modeOverride || scanMode;
    const targetExercise = exerciseNameOverride ?? selectedExercise;
    try {
      const response = await fetch('/api/analyze-photo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: base64DataUrl,
          mimeType,
          mode: activeMode,
          exerciseName: targetExercise,
          profile,
          language,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Unable to analyze photo right now.');
      }
      onAnalysisComplete(data);
    } catch {
      // Standalone / offline laptop fallback localized in all 9 languages
      const effectiveAge = profile.age > 0 ? profile.age : 25;
      const effectiveWeight = profile.weight > 0 ? profile.weight : 62;
      const liters = profile.gender === 'Male' ? '3.3' : profile.gender === 'Other' ? '2.9' : '2.6';
      const localizedGender = t.genderMap[profile.gender] || profile.gender;
      const localizedSkin = t.skinTypesMap[profile.skinType] || profile.skinType;
      const localizedAllergens =
        profile.allergies.map((a) => t.allergyMap[a] || a).join(', ') || extra.noneWord;

      const fillTpl = (tpl: string) =>
        tpl
          .replace('{liters}', liters)
          .replace('{name}', profile.name)
          .replace('{gender}', localizedGender)
          .replace('{age}', String(effectiveAge))
          .replace('{weight}', String(effectiveWeight))
          .replace('{unit}', profile.weightUnit)
          .replace('{exercise}', targetExercise);

      const fallbackResult: CameraAnalysisResult =
        activeMode === 'skin'
          ? {
              mode: 'skin',
              detectedSubject: `${extra.offlineSkinSubjectPrefix} (${localizedSkin})`,
              confidenceOrSafetyNote: extra.offlineSkinSafety,
              stepByStepInstructions: [...extra.offlineSkinSteps],
              keyCorrectionsOrWarnings: [
                extra.offlineSkinWarnings[0],
                extra.offlineSkinWarnings[1],
                `${extra.offlineSkinWarnings[2]} ${localizedAllergens}.`,
              ],
              breathingOrHydrationCadence: fillTpl(extra.offlineSkinHydrationTpl),
              ageWeightPersonalization: fillTpl(extra.offlineSkinPersonalizationTpl),
              skincareSynergyTip: extra.offlineSkinSynergy,
              analyzedAt: new Date().toISOString(),
            }
          : {
              mode: 'exercise',
              detectedSubject: `${extra.offlineExSubjectPrefix}: ${targetExercise}`,
              confidenceOrSafetyNote: extra.offlineExSafety,
              stepByStepInstructions: [
                fillTpl(extra.offlineExSteps[0]),
                extra.offlineExSteps[1],
                extra.offlineExSteps[2],
              ],
              keyCorrectionsOrWarnings: [...extra.offlineExWarnings],
              breathingOrHydrationCadence: extra.offlineExBreathing,
              ageWeightPersonalization: fillTpl(extra.offlineExPersonalizationTpl),
              skincareSynergyTip: extra.offlineExSynergy,
              analyzedAt: new Date().toISOString(),
            };
      onAnalysisComplete(fallbackResult);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Gentle Reminder Banner when User Uploads a Picture */}
      {showUploadGentleReminder && (
        <div className="rounded-3xl bg-[#FDF0F5] border-2 border-[#C94A76] p-5 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-[#C94A76] text-white flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-[#2A1820]">
                {t.uploadGentleReminderTitle}
                {uploadedFileName ? ` (${uploadedFileName})` : ''}
              </h3>
              <p className="text-xs text-[#54323F] leading-relaxed">
                {t.uploadGentleReminderText}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={startCamera}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C94A76] hover:bg-[#B23B65] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>{t.openCameraBtn}</span>
          </button>
        </div>
      )}

      <div className="bg-white/90 rounded-3xl border border-[#F0D4DF] shadow-sm p-6 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="inline-flex p-1 rounded-xl bg-[#F9E6EE] border border-[#EBC7D5]">
              <button
                type="button"
                onClick={() => setScanMode('exercise')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  scanMode === 'exercise'
                    ? 'bg-[#C94A76] text-white shadow-sm'
                    : 'text-[#6E4453] hover:text-[#2A1820]'
                }`}
              >
                {t.scannerModeExercise}
              </button>
              <button
                type="button"
                onClick={() => setScanMode('skin')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  scanMode === 'skin'
                    ? 'bg-[#C94A76] text-white shadow-sm'
                    : 'text-[#6E4453] hover:text-[#2A1820]'
                }`}
              >
                {t.scannerModeSkin}
              </button>
            </div>

            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-[#2A1820] tracking-tight">
                {scanMode === 'exercise' ? t.scannerExerciseTitle : t.scannerSkinTitle}
              </h2>
              <p className="mt-2 text-sm text-[#63424E] leading-relaxed">
                {scanMode === 'exercise' ? t.scannerExerciseDesc : t.scannerSkinDesc}
              </p>
            </div>

            {scanMode === 'exercise' && (
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#5C3A47]">
                  {t.targetExerciseLabel}
                </label>
                <select
                  value={selectedExercise}
                  onChange={(e) => onSelectExercise(e.target.value)}
                  className="w-full rounded-xl border border-[#E6C2D0] bg-[#FDF7F9] px-3.5 py-2.5 text-sm text-[#2A1820] focus:outline-none focus:ring-2 focus:ring-[#C94A76]"
                >
                  {availableExercises.map((ex) => (
                    <option key={ex} value={ex}>
                      {ex}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <ul className="space-y-2.5 text-sm text-[#4A2C37]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#C94A76] shrink-0 mt-0.5" />
                <span>{scanMode === 'exercise' ? t.scannerBullet1Ex : t.scannerBullet1Skin}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#C94A76] shrink-0 mt-0.5" />
                <span>
                  {scanMode === 'exercise'
                    ? `${t.scannerBullet2Ex} (${profile.age || 0} ${extra.yrsWord} · ${profile.weight || 0} ${profile.weightUnit})`
                    : `${t.scannerBullet2Skin} (${t.skinTypesMap[profile.skinType] || profile.skinType})`}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#C94A76] shrink-0 mt-0.5" />
                <span>{scanMode === 'exercise' ? t.scannerBullet3Ex : t.scannerBullet3Skin}</span>
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {!cameraActive ? (
                <button
                  type="button"
                  onClick={startCamera}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C94A76] hover:bg-[#B23B65] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Camera className="w-4 h-4" />
                  <span>{t.openCameraBtn}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={captureFromVideo}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C94A76] hover:bg-[#B23B65] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Camera className="w-4 h-4" />
                  <span>{t.snapPhotoBtn}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-[#C94A76] bg-[#FDF2F6] hover:bg-[#F7DCE6] text-[#2A1820] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Upload className="w-4 h-4 text-[#C94A76]" />
                <span>{t.uploadPhotoBtn}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>

            {/* Dedicated Upload Picture Box with Gentle Reminder Note */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full p-4 rounded-2xl border-2 border-dashed border-[#D99BB2] bg-[#FDF7F9] hover:bg-[#FCECF2] transition-colors text-left flex items-center gap-3.5 cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-white border border-[#EBC4D3] flex items-center justify-center text-[#C94A76] shrink-0">
                <ImageIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#2A1820]">{t.uploadPictureBoxTitle}</p>
                <p className="text-[11px] text-[#63424E] mt-0.5 leading-snug">
                  {t.uploadPictureBoxSubtitle}
                </p>
              </div>
            </button>
          </div>

          {/* Center Column: BellaCare Viewfinder */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-sm aspect-[4/5] rounded-3xl bg-[#2A1D22] border-4 border-[#F3DCE4] shadow-md overflow-hidden flex items-center justify-center">
              <div className="absolute top-4 left-4 w-7 h-7 border-t-2 border-l-2 border-white/90 rounded-tl-lg pointer-events-none z-10" />
              <div className="absolute top-4 right-4 w-7 h-7 border-t-2 border-r-2 border-white/90 rounded-tr-lg pointer-events-none z-10" />
              <div className="absolute bottom-4 left-4 w-7 h-7 border-b-2 border-l-2 border-white/90 rounded-bl-lg pointer-events-none z-10" />
              <div className="absolute bottom-4 right-4 w-7 h-7 border-b-2 border-r-2 border-white/90 rounded-br-lg pointer-events-none z-10" />

              {cameraActive ? (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
              ) : capturedImage ? (
                <img
                  src={capturedImage}
                  alt="Captured frame for AI analysis"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#3A242D] to-[#24151B] text-white">
                  <img
                    src="/assets/aistudio/image_34e45d00.png"
                    alt="BellaCare reference scanner preview"
                    referrerPolicy="no-referrer"
                    className="w-36 h-36 rounded-2xl object-cover object-right-top border-2 border-[#F2BACD]/50 mb-4 shadow"
                  />
                  <p className="text-sm font-semibold text-[#FCEBF1]">
                    {scanMode === 'exercise' ? selectedExercise : t.scannerSkinTitle}
                  </p>
                  <p className="text-xs text-[#E4B8C8] mt-1 max-w-xs">
                    {t.openCameraBtn} / {t.uploadPhotoBtn}
                  </p>
                </div>
              )}

              {isAnalyzing && (
                <div className="absolute inset-0 bg-[#2A1820]/75 backdrop-blur-xs flex flex-col items-center justify-center text-white p-6 z-20">
                  <RefreshCw className="w-8 h-8 text-[#F59EBD] animate-spin mb-3" />
                  <p className="text-sm font-semibold">{t.generatingPlanBtn}</p>
                </div>
              )}

              {/* Bottom Shutter Button */}
              <button
                type="button"
                onClick={() => {
                  if (cameraActive) {
                    captureFromVideo();
                  } else {
                    handlePresetCapture(
                      scanMode === 'exercise' ? selectedExercise : 'Facial Skin Barrier Scan',
                      scanMode
                    );
                  }
                }}
                title={t.snapPhotoBtn}
                className="absolute bottom-5 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-white/95 border-4 border-[#C94A76] shadow-lg hover:scale-105 transition-transform cursor-pointer z-10 flex items-center justify-center"
              >
                <span className="w-9 h-9 rounded-full bg-[#FDF0F5] border border-[#E6B8C9]" />
              </button>
            </div>

            {/* Instant Camera Simulation Presets */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs text-[#7D5363] font-medium">{t.instantSnapshotsLabel}</span>
              <button
                type="button"
                onClick={() => handlePresetCapture('Dumbbell Goblet Squat', 'exercise')}
                className="px-2.5 py-1 rounded-lg bg-[#FDF2F6] hover:bg-[#F7DCE6] border border-[#EBC7D5] text-xs font-medium text-[#5C3443] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {t.presetSquat}
              </button>
              <button
                type="button"
                onClick={() => handlePresetCapture('Romanian Deadlift (RDL)', 'exercise')}
                className="px-2.5 py-1 rounded-lg bg-[#FDF2F6] hover:bg-[#F7DCE6] border border-[#EBC7D5] text-xs font-medium text-[#5C3443] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {t.presetRdl}
              </button>
              <button
                type="button"
                onClick={() => handlePresetCapture('Post-Workout Facial Skin Check', 'skin')}
                className="px-2.5 py-1 rounded-lg bg-[#FDF2F6] hover:bg-[#F7DCE6] border border-[#EBC7D5] text-xs font-medium text-[#5C3443] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {t.presetFace}
              </button>
            </div>
          </div>

          {/* Right Column: Coach Tip Card */}
          <div className="lg:col-span-3 space-y-4">
            <div className="rounded-2xl bg-[#FDF1F5] border border-[#F0D0DD] p-6 text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-white border border-[#EBC4D3] flex items-center justify-center text-[#C94A76] shadow-2xs">
                <Lightbulb className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-[#2A1820]">{t.coachTipTitle}</h3>
              <p className="text-xs text-[#63424E] leading-relaxed">
                {scanMode === 'exercise' ? t.coachTipExDesc : t.coachTipSkinDesc}
              </p>
              <div className="pt-2 border-t border-[#EED2DD] text-left space-y-1.5 text-xs text-[#5C3A47]">
                <div className="flex justify-between">
                  <span>{t.ageLabel}:</span>
                  <span className="font-mono-tabular font-semibold">{profile.age || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.weightLabel}:</span>
                  <span className="font-mono-tabular font-semibold">
                    {profile.weight || 0} {profile.weightUnit}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>{t.skinTypeLabel}:</span>
                  <span className="font-semibold">
                    {t.skinTypesMap[profile.skinType] || profile.skinType}
                  </span>
                </div>
              </div>
            </div>

            {onContinueToPlan && (
              <button
                type="button"
                onClick={onContinueToPlan}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#C94A76] hover:bg-[#B23B65] text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer"
              >
                <span>{t.continueToPlanBtn}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            )}
          </div>
        </div>

        {errorMsg && (
          <div className="mt-6 rounded-2xl bg-[#FFF5F7] border border-[#E598B4] px-4 py-3 text-xs text-[#7A2846]">
            {errorMsg}
          </div>
        )}
      </div>

      {/* AI Camera Instructions Output */}
      {analysisResult && (
        <div className="bg-white rounded-3xl border border-[#F0D4DF] shadow-sm p-6 lg:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F3E1E8] pb-4">
            <div>
              <p className="text-xs font-semibold text-[#C94A76]">
                {analysisResult.mode === 'exercise' ? t.scannerModeExercise : t.scannerModeSkin}
              </p>
              <h3 className="text-xl font-bold text-[#2A1820] mt-0.5">
                {analysisResult.detectedSubject}
              </h3>
            </div>
            <span className="text-xs text-[#6E4453]">{analysisResult.confidenceOrSafetyNote}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-3">
              <h4 className="text-sm font-bold text-[#2A1820] flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#C94A76]" />
                <span>{t.stepByStepHeader}</span>
              </h4>
              <ol className="space-y-2.5">
                {analysisResult.stepByStepInstructions.map((step, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FDF6F8] border border-[#F2DCE4] text-sm text-[#38212A]"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#C94A76] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 font-mono-tabular">
                      {index + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="p-4 rounded-2xl bg-[#FDF2F6] border border-[#EFCAD8] space-y-2">
                <h4 className="text-sm font-bold text-[#2A1820]">
                  {analysisResult.mode === 'exercise' ? t.postureCuesHeader : t.avoidTriggersHeader}
                </h4>
                <ul className="space-y-1.5 text-xs text-[#54323F]">
                  {analysisResult.keyCorrectionsOrWarnings.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#C94A76] font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF5F7] border border-[#EAD4DC] space-y-2 text-xs text-[#4A2C37]">
                <div>
                  <span className="font-bold text-[#2A1820]">{t.breathingCadenceLabel} </span>
                  <span>{analysisResult.breathingOrHydrationCadence}</span>
                </div>
                <div>
                  <span className="font-bold text-[#2A1820]">
                    {profile.age || 0} {extra.yrsWord} / {profile.weight || 0} {profile.weightUnit}:{' '}
                  </span>
                  <span>{analysisResult.ageWeightPersonalization}</span>
                </div>
                <div>
                  <span className="font-bold text-[#C94A76]">{t.skincareSynergyLabel} </span>
                  <span>{analysisResult.skincareSynergyTip}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

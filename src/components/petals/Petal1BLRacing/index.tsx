"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Gauge,
  HeartPulse,
  IdCard,
  Radio,
  Volume2,
  VolumeX,
  Wind,
} from "lucide-react";
import { ENCRYPTED_RADIO_TRANSMISSIONS } from "@/data/pitBabeData";
import { useSanctuaryStore } from "@/store/useSanctuaryStore";
import RacerPassCard from "./RacerPassCard";

interface WindshieldRainDrop {
  xRatio: number;
  yRatio: number;
  radius: number;
  fallSpeed: number;
  alpha: number;
}

interface AudioEngineNodes {
  context: AudioContext;
  motorOsc: OscillatorNode;
  subOsc: OscillatorNode;
  motorFilter: BiquadFilterNode;
  motorGain: GainNode;
  rainGain: GainNode;
}

const MAX_SPEED_KMH = 280;
const PEAK_SLOWMO_THRESHOLD_KMH = 265;

function createInitialRainDrops(count: number): WindshieldRainDrop[] {
  return Array.from({ length: count }, (_, idx) => ({
    xRatio: ((idx * 37) % 100) / 100,
    yRatio: ((idx * 53) % 100) / 100,
    radius: 1.1 + (idx % 4) * 0.65,
    fallSpeed: 0.22 + (idx % 5) * 0.08,
    alpha: 0.35 + (idx % 4) * 0.16,
  }));
}

export default function Petal1BLRacing() {
  const isAudioMuted = useSanctuaryStore((s) => s.isAudioMuted);
  const toggleAudioMuted = useSanctuaryStore((s) => s.toggleAudioMuted);
  const unlockedRadioIds = useSanctuaryStore((s) => s.unlockedRadioIds);
  const unlockRadioChannel = useSanctuaryStore((s) => s.unlockRadioChannel);

  const [activeSubView, setActiveSubView] = useState<"cockpit" | "license">(
    "cockpit"
  );
  const [displaySpeedKmh, setDisplaySpeedKmh] = useState<number>(0);
  const [displayHeartBpm, setDisplayHeartBpm] = useState<number>(70);
  const [areWipersActive, setAreWipersActive] = useState<boolean>(true);
  const [isThrottleHeld, setIsThrottleHeld] = useState<boolean>(false);
  const [isSensoryCalmPeak, setIsSensoryCalmPeak] = useState<boolean>(false);
  const [selectedRadioId, setSelectedRadioId] =
    useState<string>("freq-101-charlie");

  const cockpitCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isThrottleHeldRef = useRef<boolean>(false);
  const areWipersActiveRef = useRef<boolean>(true);
  const isAudioMutedRef = useRef<boolean>(isAudioMuted);
  const currentSpeedRef = useRef<number>(0);
  const audioNodesRef = useRef<AudioEngineNodes | null>(null);

  useEffect(() => {
    areWipersActiveRef.current = areWipersActive;
  }, [areWipersActive]);

  useEffect(() => {
    isAudioMutedRef.current = isAudioMuted;
    if (audioNodesRef.current && isAudioMuted) {
      const { context, motorGain, rainGain } = audioNodesRef.current;
      motorGain.gain.setTargetAtTime(0.0001, context.currentTime, 0.08);
      rainGain.gain.setTargetAtTime(0.0001, context.currentTime, 0.08);
    }
  }, [isAudioMuted]);

  /**
   * İlk gaz pedalına dokunuşta prosedürel Web Audio motor + yağmur ses sentezini başlatır.
   */
  const ensureCockpitAudioInitialized = useCallback(() => {
    if (audioNodesRef.current || isAudioMutedRef.current) return;
    if (typeof window === "undefined") return;

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      const context = new AudioCtx();

      const motorOsc = context.createOscillator();
      const subOsc = context.createOscillator();
      motorOsc.type = "sawtooth";
      subOsc.type = "triangle";
      motorOsc.frequency.value = 54;
      subOsc.frequency.value = 27;

      const motorFilter = context.createBiquadFilter();
      motorFilter.type = "lowpass";
      motorFilter.frequency.value = 320;
      motorFilter.Q.value = 2.4;

      const motorGain = context.createGain();
      motorGain.gain.value = 0.02;

      motorOsc.connect(motorFilter);
      subOsc.connect(motorFilter);
      motorFilter.connect(motorGain);
      motorGain.connect(context.destination);

      // Hafif gece yağmuru ambiyansı (pembe/beyaz gürültü filtresi)
      const rainBufferLen = context.sampleRate * 2;
      const rainBuffer = context.createBuffer(
        1,
        rainBufferLen,
        context.sampleRate
      );
      const rainData = rainBuffer.getChannelData(0);
      for (let i = 0; i < rainBufferLen; i += 1) {
        rainData[i] = (Math.random() * 2 - 1) * 0.35;
      }

      const rainSource = context.createBufferSource();
      rainSource.buffer = rainBuffer;
      rainSource.loop = true;

      const rainFilter = context.createBiquadFilter();
      rainFilter.type = "bandpass";
      rainFilter.frequency.value = 1100;
      rainFilter.Q.value = 0.7;

      const rainGain = context.createGain();
      rainGain.gain.value = 0.035;

      rainSource.connect(rainFilter);
      rainFilter.connect(rainGain);
      rainGain.connect(context.destination);

      motorOsc.start();
      subOsc.start();
      rainSource.start();

      audioNodesRef.current = {
        context,
        motorOsc,
        subOsc,
        motorFilter,
        motorGain,
        rainGain,
      };
    } catch {
      // Tarayıcı ses politikası engellerse sessizce devam et
    }
  }, []);

  const engageThrottle = useCallback(() => {
    ensureCockpitAudioInitialized();
    if (audioNodesRef.current?.context.state === "suspended") {
      void audioNodesRef.current.context.resume();
    }
    isThrottleHeldRef.current = true;
    setIsThrottleHeld(true);
  }, [ensureCockpitAudioInitialized]);

  const releaseThrottle = useCallback(() => {
    isThrottleHeldRef.current = false;
    setIsThrottleHeld(false);
  }, []);

  // Bilgisayar için Space / Yukarı Ok tuşuyla gaz pedalı desteği
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (activeSubView !== "cockpit") return;
      const activeTag = document.activeElement?.tagName.toLowerCase();
      if (activeTag === "input" || activeTag === "select") return;

      if (event.code === "Space" || event.code === "ArrowUp") {
        event.preventDefault();
        engageThrottle();
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.code === "Space" || event.code === "ArrowUp") {
        releaseThrottle();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [activeSubView, engageThrottle, releaseThrottle]);

  // Kategori kapandığında ses düğümlerini eksiksiz temizle (KURAL #5)
  useEffect(() => {
    return () => {
      if (audioNodesRef.current) {
        void audioNodesRef.current.context.close();
        audioNodesRef.current = null;
      }
    };
  }, []);

  // 60fps Yağmurlu Gece Kokpiti + Silecekler + Telemetri Canvas Döngüsü
  useEffect(() => {
    if (activeSubView !== "cockpit") return;

    const canvas = cockpitCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let canvasWidth = 640;
    let canvasHeight = 320;
    let animationFrameId = 0;
    let highwayStripeOffset = 0;
    let wipersPhase = 0;
    let slowMoBlend = 1;
    let lastTimestamp = performance.now();
    let uiSyncAccumulator = 0;

    const rainDrops = createInitialRainDrops(64);

    const resizeCockpitCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvasWidth = Math.max(280, Math.floor(rect.width));
      canvasHeight = Math.max(210, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(canvasWidth * dpr);
      canvas.height = Math.floor(canvasHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCockpitCanvas();
    window.addEventListener("resize", resizeCockpitCanvas);

    const renderCockpitFrame = (timestamp: number) => {
      const deltaSec = Math.min(0.05, (timestamp - lastTimestamp) * 0.001);
      lastTimestamp = timestamp;
      const elapsedSec = timestamp * 0.001;

      // Hız fiziği (Gaz basılıyken 280 km/s'ye tırmanır, bırakılınca süzülerek düşer)
      const targetSpeed = isThrottleHeldRef.current ? MAX_SPEED_KMH : 0;
      const accelRate = isThrottleHeldRef.current ? 92 : 68;

      if (currentSpeedRef.current < targetSpeed) {
        currentSpeedRef.current = Math.min(
          MAX_SPEED_KMH,
          currentSpeedRef.current + accelRate * deltaSec
        );
      } else {
        currentSpeedRef.current = Math.max(
          0,
          currentSpeedRef.current - accelRate * deltaSec
        );
      }

      const speedKmh = currentSpeedRef.current;
      const speedNormalized = speedKmh / MAX_SPEED_KMH;
      const isPeakCalm = speedKmh >= PEAK_SLOWMO_THRESHOLD_KMH;

      // Zirve hızda (265+ km/s) sinematik ağır çekim (slow-motion) geçişi
      const targetSlowMo = isPeakCalm ? 0.22 : 1;
      slowMoBlend += (targetSlowMo - slowMoBlend) * 0.08;

      // Ses motoru frekans ve beş duyu dinginlik filtresi senkronizasyonu
      if (audioNodesRef.current && !isAudioMutedRef.current) {
        const { context, motorOsc, subOsc, motorFilter, motorGain, rainGain } =
          audioNodesRef.current;
        const now = context.currentTime;

        motorOsc.frequency.setTargetAtTime(52 + speedKmh * 0.78, now, 0.05);
        subOsc.frequency.setTargetAtTime(26 + speedKmh * 0.39, now, 0.05);

        // Zirve hızda motor uğultusu boğuklaşıp dinginleşir (Babe & Charlie anı)
        const targetCutoffHz = isPeakCalm ? 210 : 280 + speedKmh * 4.8;
        motorFilter.frequency.setTargetAtTime(targetCutoffHz, now, 0.12);

        const targetMotorVol = isPeakCalm
          ? 0.035
          : 0.02 + speedNormalized * 0.075;
        motorGain.gain.setTargetAtTime(targetMotorVol, now, 0.08);
        rainGain.gain.setTargetAtTime(isPeakCalm ? 0.015 : 0.038, now, 0.12);
      }

      // React arayüz telemetri ve şifreli telsiz kilit açma senkronizasyonu (~12Hz)
      uiSyncAccumulator += deltaSec;
      if (uiSyncAccumulator >= 0.08) {
        uiSyncAccumulator = 0;
        const roundedSpeed = Math.round(speedKmh);
        const computedBpm = isPeakCalm
          ? 84 // Fırtınanın ortasında ani dinginlik nabzı
          : Math.round(70 + speedNormalized * 106);

        setDisplaySpeedKmh(roundedSpeed);
        setDisplayHeartBpm(computedBpm);
        setIsSensoryCalmPeak(isPeakCalm);

        ENCRYPTED_RADIO_TRANSMISSIONS.forEach((channel) => {
          if (
            roundedSpeed >= channel.unlockSpeedKmh &&
            channel.unlockSpeedKmh > 0
          ) {
            unlockRadioChannel(channel.id);
          }
        });
      }

      // --- CANVAS ÇİZİMİ ---
      const horizonY = canvasHeight * 0.42;
      const roadSwayX =
        Math.sin(elapsedSec * 0.85) * (6 + speedNormalized * 14) * slowMoBlend;
      const vanishingX = canvasWidth * 0.5 + roadSwayX;

      // 1. Gece Fırtına Göğü
      const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
      skyGrad.addColorStop(0, "#020604");
      skyGrad.addColorStop(0.65, "#071810");
      skyGrad.addColorStop(1, isPeakCalm ? "#133E2B" : "#0B2418");
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, canvasWidth, horizonY + 2);

      // Ufukta Gece Pisti Işık Halesi
      const horizonGlow = ctx.createRadialGradient(
        vanishingX,
        horizonY,
        4,
        vanishingX,
        horizonY,
        canvasWidth * 0.48
      );
      horizonGlow.addColorStop(
        0,
        isPeakCalm ? "rgba(212, 175, 55, 0.34)" : "rgba(52, 211, 153, 0.24)"
      );
      horizonGlow.addColorStop(1, "rgba(3, 8, 5, 0)");
      ctx.fillStyle = horizonGlow;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      // 2. Islak Gece Asfaltı
      const asphaltGrad = ctx.createLinearGradient(0, horizonY, 0, canvasHeight);
      asphaltGrad.addColorStop(0, "#05110B");
      asphaltGrad.addColorStop(0.5, "#040B08");
      asphaltGrad.addColorStop(1, "#020503");
      ctx.fillStyle = asphaltGrad;
      ctx.fillRect(0, horizonY, canvasWidth, canvasHeight - horizonY);

      // Perspektif Pist Kenar Bordürleri (Zümrüt Neon)
      ctx.strokeStyle = isPeakCalm
        ? "rgba(212, 175, 55, 0.72)"
        : "rgba(52, 211, 153, 0.62)";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(vanishingX - 16, horizonY);
      ctx.lineTo(canvasWidth * 0.04, canvasHeight);
      ctx.moveTo(vanishingX + 16, horizonY);
      ctx.lineTo(canvasWidth * 0.96, canvasHeight);
      ctx.stroke();

      // Akan Perspektif Şerit Çizgileri ve Tünel Kemer Işıkları
      highwayStripeOffset =
        (highwayStripeOffset +
          deltaSec * (0.45 + speedNormalized * 3.8) * slowMoBlend) %
        1;

      for (let i = 0; i < 7; i += 1) {
        const depthT = ((i + highwayStripeOffset) / 7) ** 2.1;
        const stripeY = horizonY + depthT * (canvasHeight - horizonY);
        const nextDepthT =
          Math.min(1, (i + 0.45 + highwayStripeOffset) / 7) ** 2.1;
        const stripeEndY = horizonY + nextDepthT * (canvasHeight - horizonY);

        const centerInterpX =
          vanishingX + (canvasWidth * 0.5 - vanishingX) * depthT;
        ctx.strokeStyle = `rgba(226, 232, 240, ${0.15 + depthT * 0.65})`;
        ctx.lineWidth = 1 + depthT * 4.5;
        ctx.beginPath();
        ctx.moveTo(centerInterpX, stripeY);
        ctx.lineTo(centerInterpX, stripeEndY);
        ctx.stroke();
      }

      // 3. Ön Cam Yağmur Damlaları & Işık Kırılmaları
      let wiperAngleRad = -Math.PI * 0.85;
      if (areWipersActiveRef.current) {
        wipersPhase +=
          deltaSec * (2.1 + speedNormalized * 1.6) * Math.max(0.4, slowMoBlend);
        const sweepNormalized = (Math.sin(wipersPhase) + 1) * 0.5; // 0 -> 1
        wiperAngleRad = -Math.PI * 0.86 + sweepNormalized * (Math.PI * 0.54);
      }

      const pivotLeftX = canvasWidth * 0.28;
      const pivotRightX = canvasWidth * 0.72;
      const pivotY = canvasHeight + 10;
      const wiperLength = canvasHeight * 0.82;

      rainDrops.forEach((drop) => {
        drop.yRatio +=
          drop.fallSpeed *
          deltaSec *
          (0.6 + speedNormalized * 1.5) *
          slowMoBlend;
        if (drop.yRatio > 1.04) {
          drop.yRatio = -0.04;
          drop.xRatio = Math.random();
          drop.alpha = 0.42 + Math.random() * 0.42;
        }

        const dropX = drop.xRatio * canvasWidth;
        const dropY = drop.yRatio * canvasHeight;

        // Çalışan silecek bıçağı damlanın üzerinden geçerse camı gerçekten siler
        if (areWipersActiveRef.current) {
          const angleLeft = Math.atan2(dropY - pivotY, dropX - pivotLeftX);
          const distLeft = Math.hypot(dropX - pivotLeftX, dropY - pivotY);
          const angleRight = Math.atan2(dropY - pivotY, dropX - pivotRightX);
          const distRight = Math.hypot(dropX - pivotRightX, dropY - pivotY);

          if (
            (distLeft < wiperLength &&
              Math.abs(angleLeft - wiperAngleRad) < 0.09) ||
            (distRight < wiperLength &&
              Math.abs(angleRight - wiperAngleRad) < 0.09)
          ) {
            drop.alpha = 0.03;
          }
        }

        const streakLength = isPeakCalm
          ? drop.radius * 1.6
          : drop.radius * (2.2 + speedNormalized * 7.5);

        ctx.strokeStyle = isPeakCalm
          ? `rgba(212, 175, 55, ${drop.alpha * 0.85})`
          : `rgba(167, 243, 208, ${drop.alpha * 0.7})`;
        ctx.lineWidth = drop.radius;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(dropX, dropY);
        ctx.lineTo(
          dropX + (dropX - vanishingX) * 0.03 * speedNormalized,
          dropY + streakLength
        );
        ctx.stroke();
      });

      // 4. Ön Cam Silecek Kolları
      if (areWipersActiveRef.current) {
        ctx.strokeStyle = "rgba(12, 28, 20, 0.92)";
        ctx.lineWidth = 3.5;
        ctx.lineCap = "round";

        [pivotLeftX, pivotRightX].forEach((pivotX) => {
          ctx.beginPath();
          ctx.moveTo(pivotX, pivotY);
          ctx.lineTo(
            pivotX + Math.cos(wiperAngleRad) * wiperLength,
            pivotY + Math.sin(wiperAngleRad) * wiperLength
          );
          ctx.stroke();
        });
      }

      // 5. Kokpit Ön Göğüs Silüeti
      ctx.fillStyle = "#030906";
      ctx.beginPath();
      ctx.moveTo(0, canvasHeight);
      ctx.lineTo(0, canvasHeight - 16);
      ctx.quadraticCurveTo(
        canvasWidth * 0.5,
        canvasHeight - 34,
        canvasWidth,
        canvasHeight - 16
      );
      ctx.lineTo(canvasWidth, canvasHeight);
      ctx.closePath();
      ctx.fill();

      animationFrameId = window.requestAnimationFrame(renderCockpitFrame);
    };

    animationFrameId = window.requestAnimationFrame(renderCockpitFrame);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCockpitCanvas);
    };
  }, [activeSubView, unlockRadioChannel]);

  const activeRadioChannel =
    ENCRYPTED_RADIO_TRANSMISSIONS.find((ch) => ch.id === selectedRadioId) ??
    ENCRYPTED_RADIO_TRANSMISSIONS[0];

  return (
    <div className="sanctuary-glass relative w-full max-w-5xl max-h-[88dvh] overflow-y-auto rounded-3xl p-5 sm:p-7">
      {/* Üst Başlık & Görünüm Sekmeleri */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-bioluminescent/15 pb-4">
        <div>
          <p className="font-mono text-[10px] tracking-[0.26em] text-bioluminescent uppercase">
            1. Taç Yaprak · Gece Yarısı X-Hunter Paddock
          </p>
          <h2 className="mt-0.5 font-serif text-2xl italic text-lily-ivory sm:text-3xl">
            Yağmurlu Kokpit, Beş Duyu & Şifreli Telsiz
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveSubView("cockpit")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-xs transition-all cursor-pointer ${
              activeSubView === "cockpit"
                ? "border border-bioluminescent bg-bioluminescent/20 text-lily-ivory"
                : "border border-white/10 bg-obsidian/60 text-moonlight-silver/70 hover:text-lily-ivory"
            }`}
          >
            <Gauge className="h-3.5 w-3.5" />
            Yağmurlu Kokpit
          </button>

          <button
            type="button"
            onClick={() => setActiveSubView("license")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-xs transition-all cursor-pointer ${
              activeSubView === "license"
                ? "border border-champagne-gold bg-champagne-gold/20 text-champagne-gold"
                : "border border-white/10 bg-obsidian/60 text-moonlight-silver/70 hover:text-lily-ivory"
            }`}
          >
            <IdCard className="h-3.5 w-3.5" />
            VIP Lisans & Garaj
          </button>

          <button
            type="button"
            onClick={toggleAudioMuted}
            aria-label={isAudioMuted ? "Sesi Aç" : "Sesi Kapat"}
            className="rounded-full border border-white/15 bg-obsidian/70 p-2 text-moonlight-silver/80 hover:border-bioluminescent/40 hover:text-lily-ivory cursor-pointer"
          >
            {isAudioMuted ? (
              <VolumeX className="h-4 w-4 text-rose-300" />
            ) : (
              <Volume2 className="h-4 w-4 text-bioluminescent" />
            )}
          </button>
        </div>
      </div>

      {activeSubView === "cockpit" ? (
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Sol / Ana Bölge: Ön Cam Canvas + Gaz Pedalı & Telemetri */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded-2xl border border-bioluminescent/25 bg-obsidian">
              <canvas
                ref={cockpitCanvasRef}
                className="h-full w-full block"
              />

              {/* Cam Üstü Canlı HUD Telemetri */}
              <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between">
                <div className="rounded-xl border border-white/10 bg-obsidian/75 px-3 py-1.5 backdrop-blur-md">
                  <span className="font-mono text-[10px] text-moonlight-silver/65 uppercase block">
                    Hız Telemetrisi
                  </span>
                  <span className="font-mono text-xl font-semibold text-lily-ivory">
                    {displaySpeedKmh}{" "}
                    <small className="text-xs text-bioluminescent">km/s</small>
                  </span>
                </div>

                <div className="rounded-xl border border-white/10 bg-obsidian/75 px-3 py-1.5 backdrop-blur-md text-right">
                  <span className="font-mono text-[10px] text-moonlight-silver/65 uppercase flex items-center justify-end gap-1">
                    <HeartPulse className="h-3 w-3 text-emerald-400" />
                    Nabız (BPM)
                  </span>
                  <span
                    className={`font-mono text-xl font-semibold ${
                      isSensoryCalmPeak
                        ? "text-champagne-gold"
                        : "text-bioluminescent"
                    }`}
                  >
                    {displayHeartBpm}{" "}
                    <small className="text-[11px]">
                      {isSensoryCalmPeak ? "DİNGİN" : "BPM"}
                    </small>
                  </span>
                </div>
              </div>

              {/* Zirve Hız Ağır Çekim Dinginlik Bildirimi */}
              {isSensoryCalmPeak && (
                <div className="pointer-events-none absolute inset-x-4 bottom-4 rounded-xl border border-champagne-gold/45 bg-obsidian/80 px-4 py-2 text-center backdrop-blur-md">
                  <p className="font-mono text-[10px] tracking-[0.22em] text-champagne-gold uppercase">
                    ★ AĞIR ÇEKİM AKTİF · BEŞ DUYU FIRTINADAN DİNGİNLİĞE KAVUŞTU
                  </p>
                </div>
              )}
            </div>

            {/* Silecek Kontrolü + Basılı Tutulan Gaz Pedalı */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setAreWipersActive((prev) => !prev)}
                className={`inline-flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 font-mono text-xs transition-all cursor-pointer ${
                  areWipersActive
                    ? "border-bioluminescent/40 bg-emerald-950/50 text-jade-mist"
                    : "border-white/15 bg-obsidian/70 text-moonlight-silver/65"
                }`}
              >
                <Wind className="h-4 w-4" />
                Silecekler: {areWipersActive ? "AÇIK" : "KAPALI"}
              </button>

              <button
                type="button"
                onPointerDown={engageThrottle}
                onPointerUp={releaseThrottle}
                onPointerLeave={releaseThrottle}
                onPointerCancel={releaseThrottle}
                style={{ touchAction: "none" }}
                className={`flex-1 rounded-2xl border px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.2em] uppercase transition-all select-none cursor-pointer ${
                  isThrottleHeld
                    ? "scale-[0.99] border-champagne-gold bg-champagne-gold/25 text-lily-ivory shadow-[0_0_28px_rgba(212,175,55,0.35)]"
                    : "border-bioluminescent/50 bg-bioluminescent/15 text-bioluminescent hover:bg-bioluminescent/25"
                }`}
              >
                {isThrottleHeld
                  ? "GAZ BASILI · 265+ KM/S İLE DİNGİNLİĞE ULAŞ!"
                  : "GAZ PEDALINA BASILI TUT (DOKUN / SPACE)"}
              </button>
            </div>
          </div>

          {/* Sağ Bölge: Şifreli Pit-Wall Telsiz Frekansları */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-bioluminescent/20 bg-obsidian/70 p-4 sm:p-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.22em] text-champagne-gold uppercase flex items-center gap-1.5">
                  <Radio className="h-3.5 w-3.5" />
                  Şifreli Pit-Wall Telsizi
                </span>
                <span className="font-mono text-[10px] text-moonlight-silver/55">
                  {unlockedRadioIds.length}/
                  {ENCRYPTED_RADIO_TRANSMISSIONS.length} Açık
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                {ENCRYPTED_RADIO_TRANSMISSIONS.map((channel) => {
                  const isUnlocked = unlockedRadioIds.includes(channel.id);
                  const isSelected = selectedRadioId === channel.id;

                  return (
                    <button
                      key={channel.id}
                      type="button"
                      disabled={!isUnlocked}
                      onClick={() => setSelectedRadioId(channel.id)}
                      className={`rounded-xl border px-3 py-2 text-left font-mono text-[11px] transition-all ${
                        !isUnlocked
                          ? "border-white/5 bg-obsidian/40 text-moonlight-silver/35 cursor-not-allowed"
                          : isSelected
                            ? "border-champagne-gold/60 bg-champagne-gold/15 text-champagne-gold cursor-pointer"
                            : "border-bioluminescent/25 bg-forest-deep/60 text-jade-mist hover:border-bioluminescent/50 cursor-pointer"
                      }`}
                    >
                      <span className="block font-semibold">
                        {channel.frequencyMhz}
                      </span>
                      <span className="block text-[9px] opacity-75 truncate">
                        {isUnlocked
                          ? channel.speakerTag
                          : `${channel.unlockSpeedKmh} km/s Kilitli`}
                      </span>
                    </button>
                  );
                })}
              </div>

              {activeRadioChannel && (
                <div className="mt-4 rounded-2xl border border-white/10 bg-forest-deep/75 p-4">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-bioluminescent uppercase">
                    {activeRadioChannel.callSign}
                  </p>
                  <blockquote className="mt-2 font-serif text-lg italic leading-relaxed text-lily-ivory">
                    “{activeRadioChannel.transcript}”
                  </blockquote>
                  <p className="mt-2.5 font-mono text-[10px] text-champagne-gold/80">
                    {activeRadioChannel.sensoryNote}
                  </p>
                </div>
              )}
            </div>

            <p className="mt-3 font-sans text-[11px] text-moonlight-silver/55">
              İpucu: Gaz pedalına basılı tutarak hızı{" "}
              <strong className="text-jade-mist">265+ km/s</strong> seviyesine
              çıkardığında tüm şifreli telsiz kayıtları kalıcı olarak açılır.
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-5">
          <RacerPassCard />
        </div>
      )}
    </div>
  );
}
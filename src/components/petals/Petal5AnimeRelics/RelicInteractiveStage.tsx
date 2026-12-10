"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Sparkles } from "lucide-react";
import type {
  RelicSymbolId,
  UnnamedSacredRelic,
} from "@/data/animeRelicsData";
import RelicIllustrationCanvas from "./RelicIllustrations";

export interface RelicInteractiveStageProps {
  relic: UnnamedSacredRelic;
  isMuted: boolean;
  onBackToWaterShrine: () => void;
}

function playRelicSensorySound(
  effect: "paper" | "wave" | "snap" | "forehead" | "timeleap",
  isMuted: boolean
): void {
  if (isMuted || typeof window === "undefined") return;

  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    if (effect === "paper" || effect === "wave") {
      const duration = effect === "wave" ? 1.35 : 0.35;
      const len = Math.floor(ctx.sampleRate * duration);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i += 1) {
        data[i] = (Math.random() * 2 - 1) * 0.45;
      }

      const src = ctx.createBufferSource();
      src.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = effect === "wave" ? "lowpass" : "bandpass";
      filter.frequency.setValueAtTime(effect === "wave" ? 420 : 2400, now);
      if (effect === "wave") {
        filter.frequency.linearRampToValueAtTime(780, now + 0.55);
        filter.frequency.linearRampToValueAtTime(260, now + 1.3);
      }

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(
        effect === "wave" ? 0.16 : 0.14,
        now + (effect === "wave" ? 0.45 : 0.05)
      );
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);
      src.stop(now + duration);

      window.setTimeout(() => void ctx.close(), duration * 1000 + 150);
    } else if (effect === "snap") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(1350, now);
      osc.frequency.exponentialRampToValueAtTime(380, now + 0.055);

      gain.gain.setValueAtTime(0.26, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.065);
      window.setTimeout(() => void ctx.close(), 180);
    } else if (effect === "forehead") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(528, now);
      osc.frequency.exponentialRampToValueAtTime(792, now + 0.65);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.14, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.9);
      window.setTimeout(() => void ctx.close(), 1050);
    } else {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.45);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.95);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.18, now + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.98);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1);
      window.setTimeout(() => void ctx.close(), 1150);
    }
  } catch {
    // Ses izni kısıtlıysa sessiz devam et
  }
}

export default function RelicInteractiveStage({
  relic,
  isMuted,
  onBackToWaterShrine,
}: RelicInteractiveStageProps) {
  const [isPrimaryActivated, setIsPrimaryActivated] = useState<boolean>(false);
  const [isSecondaryActivated, setIsSecondaryActivated] =
    useState<boolean>(false);
  const [pulseWaveKey, setPulseWaveKey] = useState<number>(0);

  const handleTriggerPrimary = (relicId: RelicSymbolId) => {
    setIsPrimaryActivated((prev) =>
      relicId === "relic-twin-popsicle" ? !prev : true
    );
    setPulseWaveKey((prev) => prev + 1);

    if (relicId === "relic-dawn-letter") {
      playRelicSensorySound("paper", isMuted);
    } else if (relicId === "relic-horizon-shell") {
      playRelicSensorySound("wave", isMuted);
    } else if (relicId === "relic-twin-popsicle") {
      playRelicSensorySound("snap", isMuted);
    } else {
      playRelicSensorySound("timeleap", isMuted);
    }
  };

  const handleTriggerSecondaryLeaf = () => {
    setIsSecondaryActivated(true);
    setPulseWaveKey((prev) => prev + 1);
    playRelicSensorySound("forehead", isMuted);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBackToWaterShrine}
          className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-obsidian/75 px-3.5 py-1.5 font-mono text-xs text-moonlight-silver/85 hover:border-bioluminescent/45 hover:text-lily-ivory"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Su Tapınağına Dön
        </button>

        <span
          style={{ color: relic.accentHex }}
          className="font-mono text-[10px] tracking-[0.24em] uppercase"
        >
          Emanet {relic.romanNumeral} · İsimsiz Hatıra
        </span>
      </div>

      <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
        {/* Sol: Detaylı Emanet İllüstrasyon Tuvali */}
        <div className="relative overflow-hidden rounded-3xl border border-bioluminescent/25 bg-[#040B08] p-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.85)] lg:col-span-7">
          {pulseWaveKey > 0 && (
            <motion.div
              key={pulseWaveKey}
              initial={{ opacity: 0.85, scale: 0.25 }}
              animate={{ opacity: 0, scale: 2.3 }}
              transition={{ duration: 1.25, ease: "easeOut" }}
              style={{ borderColor: relic.accentHex }}
              className="pointer-events-none absolute top-1/2 left-1/2 z-20 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border-2"
            />
          )}

          <div className="overflow-hidden rounded-2xl border border-white/10">
            <RelicIllustrationCanvas
              relicId={relic.id}
              isPrimaryActivated={isPrimaryActivated}
              isSecondaryActivated={isSecondaryActivated}
              onTriggerSecondary={handleTriggerSecondaryLeaf}
            />
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => handleTriggerPrimary(relic.id)}
              className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-champagne-gold/55 bg-champagne-gold/20 px-4 py-2 font-mono text-xs text-champagne-gold transition-all hover:bg-champagne-gold/30"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {relic.id === "relic-twin-popsicle" && isPrimaryActivated
                ? "Buzlu Dondurmayı Birleştir / Tekrar Ayır"
                : relic.touchActionLabel}
            </button>

            {relic.secondaryActionLabel && (
              <button
                type="button"
                onClick={handleTriggerSecondaryLeaf}
                className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-bioluminescent/50 bg-bioluminescent/15 px-4 py-2 font-mono text-xs text-jade-mist transition-all hover:bg-bioluminescent/25"
              >
                {relic.secondaryActionLabel}
              </button>
            )}
          </div>
        </div>

        {/* Sağ: Şiirsel Yankı Kartı */}
        <div className="space-y-4 rounded-3xl border border-bioluminescent/20 bg-obsidian/80 p-5 lg:col-span-5">
          <h3 className="font-serif text-2xl italic text-lily-ivory">
            {relic.symbolicTitle}
          </h3>

          <blockquote className="rounded-2xl border border-white/10 bg-forest-deep/75 p-4 font-serif text-base italic leading-relaxed text-champagne-gold">
            “
            {isSecondaryActivated && relic.secondaryWhisperQuote
              ? relic.secondaryWhisperQuote
              : relic.whisperQuote}
            ”
          </blockquote>

          <p className="font-sans text-xs leading-relaxed text-moonlight-silver/80">
            {relic.poeticReflection}
          </p>
        </div>
      </div>
    </div>
  );
}
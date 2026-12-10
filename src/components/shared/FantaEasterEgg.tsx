"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Sparkles, X } from "lucide-react";
import {
  useSanctuaryStore,
  type FantaLocationId,
} from "@/store/useSanctuaryStore";

export interface FantaEasterEggProps {
  locationId: FantaLocationId;
  variant?: "paddock-cooler" | "lobby-button";
  onCelebrationTrigger?: () => void;
}

interface FizzyBubble {
  id: number;
  leftPercent: number;
  sizePx: number;
  delaySec: number;
  durationSec: number;
  colorHex: string;
}

const FIZZY_BUBBLE_PALETTE: readonly string[] = [
  "#FB923C", // Parlak Fanta turuncusu
  "#F97316", // Derin narenciye
  "#34D399", // Biyolüminesan zümrüt
  "#D4AF37", // Şampanya altını
  "#FDE68A", // Köpük ışıltısı
];

/**
 * Harici ses dosyası gerektirmeden Web Audio API ile gerçekçi
 * metal gazoz halkası 'klik-psssht!' ve asit köpürme sesi üretir.
 */
function playFantaCanOpenSound(isMuted: boolean): void {
  if (isMuted || typeof window === "undefined") return;

  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    // 1. Metal açma halkası 'klik' sesi
    const clickOsc = ctx.createOscillator();
    const clickGain = ctx.createGain();
    clickOsc.type = "triangle";
    clickOsc.frequency.setValueAtTime(1950, now);
    clickOsc.frequency.exponentialRampToValueAtTime(620, now + 0.045);

    clickGain.gain.setValueAtTime(0.28, now);
    clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    clickOsc.connect(clickGain);
    clickGain.connect(ctx.destination);
    clickOsc.start(now);
    clickOsc.stop(now + 0.055);

    // 2. Basınçlı gaz çıkışı 'pssshhht!' + asit köpürmesi
    const bufferLength = Math.floor(ctx.sampleRate * 0.65);
    const noiseBuffer = ctx.createBuffer(1, bufferLength, ctx.sampleRate);
    const channelData = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferLength; i += 1) {
      channelData[i] = (Math.random() * 2 - 1) * (i % 17 === 0 ? 1.35 : 0.65);
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.setValueAtTime(3600, now + 0.04);
    bandpass.frequency.exponentialRampToValueAtTime(1650, now + 0.58);
    bandpass.Q.value = 1.4;

    const fizzGain = ctx.createGain();
    fizzGain.gain.setValueAtTime(0.001, now);
    fizzGain.gain.linearRampToValueAtTime(0.32, now + 0.06);
    fizzGain.gain.exponentialRampToValueAtTime(0.07, now + 0.24);
    fizzGain.gain.exponentialRampToValueAtTime(0.001, now + 0.64);

    noiseSource.connect(bandpass);
    bandpass.connect(fizzGain);
    fizzGain.connect(ctx.destination);

    noiseSource.start(now + 0.035);
    noiseSource.stop(now + 0.65);

    window.setTimeout(() => {
      void ctx.close();
    }, 850);
  } catch {
    // Ses izni kısıtlıysa sessizce devam et
  }
}

export default function FantaEasterEgg({
  locationId,
  variant = "paddock-cooler",
  onCelebrationTrigger,
}: FantaEasterEggProps) {
  const isAudioMuted = useSanctuaryStore((s) => s.isAudioMuted);
  const fantaFoundLocations = useSanctuaryStore((s) => s.fantaFoundLocations);
  const markFantaFound = useSanctuaryStore((s) => s.markFantaFound);

  const [isToastOpen, setIsToastOpen] = useState<boolean>(false);
  const [bubbles, setBubbles] = useState<FizzyBubble[]>([]);
  const closeTimerRef = useRef<number | null>(null);

  const isAlreadyDiscovered = fantaFoundLocations.includes(locationId);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const triggerFantaSurprise = useCallback(() => {
    playFantaCanOpenSound(isAudioMuted);
    markFantaFound(locationId);
    onCelebrationTrigger?.();

    const generatedBubbles: FizzyBubble[] = Array.from(
      { length: 28 },
      (_, idx) => ({
        id: Date.now() + idx,
        leftPercent: 6 + ((idx * 3.3 + (idx % 5) * 4.1) % 88),
        sizePx: 8 + (idx % 5) * 4.5,
        delaySec: (idx % 7) * 0.06,
        durationSec: 1.35 + (idx % 4) * 0.32,
        colorHex:
          FIZZY_BUBBLE_PALETTE[idx % FIZZY_BUBBLE_PALETTE.length] ?? "#FB923C",
      })
    );

    setBubbles(generatedBubbles);
    setIsToastOpen(true);

    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setBubbles([]);
    }, 2600);
  }, [isAudioMuted, locationId, markFantaFound, onCelebrationTrigger]);

  return (
    <>
      {variant === "paddock-cooler" ? (
        <button
          type="button"
          onClick={triggerFantaSurprise}
          title="Garaj Soğutucusuna Bak"
          className="group relative flex items-center gap-3 rounded-2xl border border-emerald-400/20 bg-obsidian/75 px-3.5 py-2.5 text-left transition-all duration-300 hover:border-orange-400/55 hover:bg-emerald-950/50 cursor-pointer"
        >
          {/* Mini Buzlu Garaj Soğutucusu + Gizli Fanta Kutusu SVG */}
          <svg
            viewBox="0 0 44 44"
            className="h-10 w-10 shrink-0 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105"
            fill="none"
          >
            {/* Soğutucu Kasa */}
            <rect
              x="4"
              y="14"
              width="36"
              height="25"
              rx="5"
              fill="#091B13"
              stroke="#34D399"
              strokeOpacity="0.4"
              strokeWidth="1.2"
            />
            {/* Buz Kristalleri */}
            <circle cx="13" cy="22" r="3" fill="#A7F3D0" fillOpacity="0.35" />
            <circle cx="31" cy="23" r="2.6" fill="#E2E8F0" fillOpacity="0.35" />
            {/* Turuncu Fanta Kutusu */}
            <rect
              x="16"
              y="7"
              width="12"
              height="20"
              rx="3"
              fill="url(#fantaCanGrad)"
              stroke="#FDBA74"
              strokeWidth="0.9"
            />
            <ellipse cx="22" cy="7.5" rx="5.5" ry="1.6" fill="#E2E8F0" />
            <path
              d="M 18 16 C 20 14, 24 14, 26 16"
              stroke="#34D399"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="fantaCanGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FB923C" />
                <stop offset="55%" stopColor="#EA580C" />
                <stop offset="100%" stopColor="#9A3412" />
              </linearGradient>
            </defs>
          </svg>

          <div className="pr-1">
            <span className="block font-mono text-[10px] tracking-[0.2em] text-orange-300/85 uppercase">
              {isAlreadyDiscovered ? "★ Gizli Soğutucu" : "Paddock Soğutucu"}
            </span>
            <span className="block font-sans text-xs text-moonlight-silver/80 group-hover:text-lily-ivory">
              Buzlu Raf #01
            </span>
          </div>
        </button>
      ) : (
        <button
          type="button"
          onClick={triggerFantaSurprise}
          className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/15 px-4 py-2 font-mono text-xs tracking-wider text-orange-200 transition-all hover:border-orange-300 hover:bg-orange-500/25 cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5 text-orange-300" />
          Fanta Molası Patlat!
        </button>
      )}

      {/* Turuncu - Zümrüt Köpük Baloncukları Patlaması */}
      <AnimatePresence>
        {bubbles.length > 0 && (
          <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
            {bubbles.map((bubble) => (
              <motion.span
                key={bubble.id}
                initial={{
                  opacity: 0.95,
                  y: "92vh",
                  scale: 0.4,
                }}
                animate={{
                  opacity: [0.95, 0.9, 0],
                  y: "14vh",
                  scale: [0.5, 1.15, 1.45],
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: bubble.durationSec,
                  delay: bubble.delaySec,
                  ease: "easeOut",
                }}
                style={{
                  left: `${bubble.leftPercent}%`,
                  width: `${bubble.sizePx}px`,
                  height: `${bubble.sizePx}px`,
                  background: `radial-gradient(circle at 30% 30%, #FFFFFF, ${bubble.colorHex})`,
                  boxShadow: `0 0 14px ${bubble.colorHex}`,
                }}
                className="absolute rounded-full"
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Gizli İç Şaka Kartı */}
      <AnimatePresence>
        {isToastOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed right-6 bottom-6 z-50 max-w-sm rounded-2xl border border-orange-400/40 bg-obsidian/92 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] tracking-[0.24em] text-orange-300 uppercase">
                  ★ Gizli Sürpriz Bulundu · Psssht!
                </p>
                <h4 className="mt-1 font-serif text-xl italic text-lily-ivory">
                  Şampiyonların Resmi Yakıtı: Buz Gibi Fanta!
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setIsToastOpen(false)}
                aria-label="Kapat"
                className="rounded-lg p-1 text-moonlight-silver/60 hover:bg-white/10 hover:text-lily-ivory cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2.5 font-sans text-xs leading-relaxed text-moonlight-silver/85">
              {locationId === "bl-cooler"
                ? "280 km/s hızda bile Dilara'nın pite girme sebebi belli oldu... Buz gibi bir Fanta molası verilmeden hiçbir X-Hunter yarışı kazanılmış sayılmaz!"
                : "Oyun lobisine resmi Fanta molası ilan edildi! Turuncu-zümrüt köpükler eşliğinde sıradaki turun şans puanları sizinle."}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
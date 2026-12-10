"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MailOpen, Sparkles, Volume2, VolumeX } from "lucide-react";
import {
  UNNAMED_SACRED_RELICS,
  type UnnamedSacredRelic,
} from "@/data/animeRelicsData";
import { ANIME_FIFTH_SECRET_LETTER } from "@/data/dilaraPersonalData";
import { useSanctuaryStore } from "@/store/useSanctuaryStore";
import { RelicMiniEmblem } from "./RelicIllustrations";
import RelicInteractiveStage from "./RelicInteractiveStage";

export default function Petal5AnimeRelics() {
  const isAudioMuted = useSanctuaryStore((s) => s.isAudioMuted);
  const toggleAudioMuted = useSanctuaryStore((s) => s.toggleAudioMuted);
  const inspectedRelicIds = useSanctuaryStore((s) => s.inspectedRelicIds);
  const markRelicInspected = useSanctuaryStore((s) => s.markRelicInspected);

  const [focusedRelic, setFocusedRelic] = useState<UnnamedSacredRelic | null>(
    null
  );
  const [isFifthLetterOpen, setIsFifthLetterOpen] = useState<boolean>(false);

  const allFourInspected = UNNAMED_SACRED_RELICS.every((r) =>
    inspectedRelicIds.includes(r.id)
  );

  const handleOpenRelic = (relic: UnnamedSacredRelic) => {
    markRelicInspected(relic.id);
    setFocusedRelic(relic);
  };

  return (
    <div className="sanctuary-glass relative max-h-[88dvh] w-full max-w-5xl overflow-y-auto rounded-3xl p-5 sm:p-7">
      {/* Üst Başlık */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-bioluminescent/15 pb-4">
        <div>
          <p className="font-mono text-[10px] tracking-[0.26em] text-bioluminescent uppercase">
            5. Taç Yaprak · İsimsiz Hafıza Tapınağı
          </p>
          <h2 className="mt-0.5 font-serif text-2xl italic text-lily-ivory sm:text-3xl">
            Dört Ruhun Anıtı & Karanlık Su Yüzeyi
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded-full border border-bioluminescent/30 bg-obsidian/70 px-3.5 py-1 font-mono text-xs text-jade-mist">
            Uyanan Emanet: {inspectedRelicIds.length}/4
          </span>

          <button
            type="button"
            onClick={toggleAudioMuted}
            aria-label={isAudioMuted ? "Sesi Aç" : "Sesi Kapat"}
            className="cursor-pointer rounded-full border border-white/15 bg-obsidian/70 p-2 text-moonlight-silver/80 hover:text-lily-ivory"
          >
            {isAudioMuted ? (
              <VolumeX className="h-4 w-4 text-rose-300" />
            ) : (
              <Volume2 className="h-4 w-4 text-bioluminescent" />
            )}
          </button>
        </div>
      </div>

      <div className="mt-5">
        {focusedRelic ? (
          <RelicInteractiveStage
            relic={focusedRelic}
            isMuted={isAudioMuted}
            onBackToWaterShrine={() => setFocusedRelic(null)}
          />
        ) : (
          <div
            className="relative overflow-hidden rounded-3xl border border-bioluminescent/25 p-5 sm:p-6"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, #0A2218 0%, #05110C 52%, #020705 100%)",
            }}
          >
            {/* Üst İki Emanet Kartı */}
            <div className="relative z-10 grid grid-cols-1 gap-4 md:grid-cols-2">
              {UNNAMED_SACRED_RELICS.slice(0, 2).map((relic) => {
                const isInspected = inspectedRelicIds.includes(relic.id);
                return (
                  <button
                    key={relic.id}
                    type="button"
                    onClick={() => handleOpenRelic(relic)}
                    className={`cursor-pointer group flex items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300 ${
                      isInspected
                        ? "border-bioluminescent/55 bg-obsidian/88 shadow-[0_0_24px_rgba(52,211,153,0.14)]"
                        : "border-white/12 bg-obsidian/85 hover:border-bioluminescent/40"
                    }`}
                  >
                    <RelicMiniEmblem relicId={relic.id} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          style={{ color: relic.accentHex }}
                          className="font-mono text-[10px] tracking-[0.22em] uppercase"
                        >
                          Emanet {relic.romanNumeral}
                        </span>
                        <span className="font-mono text-[10px] text-bioluminescent">
                          {isInspected ? "✓ İncelendi" : "Dokun →"}
                        </span>
                      </div>
                      <h3 className="mt-1 truncate font-serif text-xl italic text-lily-ivory group-hover:text-champagne-gold transition-colors">
                        {relic.symbolicTitle}
                      </h3>
                      <p className="mt-0.5 truncate font-sans text-xs text-moonlight-silver/70">
                        {relic.floatingHint}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* ORTA SU HAVUZU KANALI: Metinlerin üstüne binmeyen 4 Zarif Işık Akıntısı ve Merkez Mührü */}
            <div className="relative my-4 flex min-h-[108px] items-center justify-center">
              <svg
                aria-hidden="true"
                viewBox="0 0 800 110"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
              >
                {/* Karanlık Su Halkaları */}
                <ellipse
                  cx="400"
                  cy="55"
                  rx="145"
                  ry="42"
                  stroke="#34D399"
                  strokeOpacity="0.2"
                />
                <ellipse
                  cx="400"
                  cy="55"
                  rx="92"
                  ry="26"
                  stroke="#D4AF37"
                  strokeOpacity="0.22"
                />

                {/* 4 Köşeden Açık Su Kanalı Boyunca Merkeze Akan Zümrüt İpler */}
                <path
                  d="M 185 2 C 235 42, 315 50, 382 55"
                  stroke={
                    inspectedRelicIds.includes("relic-dawn-letter")
                      ? "#34D399"
                      : "rgba(255,255,255,0.12)"
                  }
                  strokeWidth={
                    inspectedRelicIds.includes("relic-dawn-letter") ? "2.4" : "1.2"
                  }
                  strokeDasharray={
                    inspectedRelicIds.includes("relic-dawn-letter")
                      ? undefined
                      : "4 4"
                  }
                />
                <path
                  d="M 615 2 C 565 42, 485 50, 418 55"
                  stroke={
                    inspectedRelicIds.includes("relic-horizon-shell")
                      ? "#34D399"
                      : "rgba(255,255,255,0.12)"
                  }
                  strokeWidth={
                    inspectedRelicIds.includes("relic-horizon-shell")
                      ? "2.4"
                      : "1.2"
                  }
                  strokeDasharray={
                    inspectedRelicIds.includes("relic-horizon-shell")
                      ? undefined
                      : "4 4"
                  }
                />
                <path
                  d="M 185 108 C 235 68, 315 60, 382 55"
                  stroke={
                    inspectedRelicIds.includes("relic-twin-popsicle")
                      ? "#34D399"
                      : "rgba(255,255,255,0.12)"
                  }
                  strokeWidth={
                    inspectedRelicIds.includes("relic-twin-popsicle")
                      ? "2.4"
                      : "1.2"
                  }
                  strokeDasharray={
                    inspectedRelicIds.includes("relic-twin-popsicle")
                      ? undefined
                      : "4 4"
                  }
                />
                <path
                  d="M 615 108 C 565 68, 485 60, 418 55"
                  stroke={
                    inspectedRelicIds.includes("relic-june-talisman")
                      ? "#34D399"
                      : "rgba(255,255,255,0.12)"
                  }
                  strokeWidth={
                    inspectedRelicIds.includes("relic-june-talisman")
                      ? "2.4"
                      : "1.2"
                  }
                  strokeDasharray={
                    inspectedRelicIds.includes("relic-june-talisman")
                      ? undefined
                      : "4 4"
                  }
                />
              </svg>

              {/* Merkez Mühür veya 5. Gizli Dostluk Mektubu Butonu */}
              <div className="relative z-10 text-center">
                {allFourInspected ? (
                  <button
                    type="button"
                    onClick={() => setIsFifthLetterOpen(true)}
                    className="cursor-pointer inline-flex items-center gap-2.5 rounded-full border border-champagne-gold bg-obsidian/92 px-6 py-3 font-mono text-xs font-semibold tracking-[0.18em] text-champagne-gold shadow-[0_0_32px_rgba(212,175,55,0.35)] transition-all hover:bg-champagne-gold/20"
                  >
                    <MailOpen className="h-4 w-4 text-bioluminescent" />
                    4 Işık İpi Birleşti · 5. Gizli Dostluk Mektubunu Aç
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-2 rounded-full border border-bioluminescent/25 bg-obsidian/85 px-5 py-2 font-mono text-[11px] text-moonlight-silver/70">
                    <Sparkles className="h-3.5 w-3.5 text-bioluminescent" />
                    5. Gizli Mektubu uyandırmak için 4 emanete dokun ({inspectedRelicIds.length}/4)
                  </div>
                )}
              </div>
            </div>

            {/* Alt İki Emanet Kartı */}
            <div className="relative z-10 grid grid-cols-1 gap-4 md:grid-cols-2">
              {UNNAMED_SACRED_RELICS.slice(2, 4).map((relic) => {
                const isInspected = inspectedRelicIds.includes(relic.id);
                return (
                  <button
                    key={relic.id}
                    type="button"
                    onClick={() => handleOpenRelic(relic)}
                    className={`cursor-pointer group flex items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300 ${
                      isInspected
                        ? "border-bioluminescent/55 bg-obsidian/88 shadow-[0_0_24px_rgba(52,211,153,0.14)]"
                        : "border-white/12 bg-obsidian/85 hover:border-bioluminescent/40"
                    }`}
                  >
                    <RelicMiniEmblem relicId={relic.id} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          style={{ color: relic.accentHex }}
                          className="font-mono text-[10px] tracking-[0.22em] uppercase"
                        >
                          Emanet {relic.romanNumeral}
                        </span>
                        <span className="font-mono text-[10px] text-bioluminescent">
                          {isInspected ? "✓ İncelendi" : "Dokun →"}
                        </span>
                      </div>
                      <h3 className="mt-1 truncate font-serif text-xl italic text-lily-ivory group-hover:text-champagne-gold transition-colors">
                        {relic.symbolicTitle}
                      </h3>
                      <p className="mt-0.5 truncate font-sans text-xs text-moonlight-silver/70">
                        {relic.floatingHint}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 5. Gizli Dostluk Mektubu Modalı */}
      <AnimatePresence>
        {isFifthLetterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="max-h-[84dvh] w-full max-w-xl overflow-y-auto rounded-3xl border border-champagne-gold/55 bg-[#06120C] p-6 sm:p-8 shadow-[0_28px_70px_rgba(0,0,0,0.92)]"
            >
              <p className="font-mono text-[10px] tracking-[0.26em] text-champagne-gold uppercase">
                {ANIME_FIFTH_SECRET_LETTER.badge}
              </p>
              <h3 className="mt-2 font-serif text-3xl italic text-lily-ivory">
                {ANIME_FIFTH_SECRET_LETTER.title}
              </h3>

              <div className="mt-5 space-y-3.5 border-y border-white/10 py-5 font-serif text-base leading-relaxed text-moonlight-silver/95">
                <p className="italic text-champagne-gold">
                  {ANIME_FIFTH_SECRET_LETTER.salutation}
                </p>
                {ANIME_FIFTH_SECRET_LETTER.paragraphs.map((para, idx) => (
                  <p key={`fifth-letter-p-${idx}`}>{para}</p>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="font-serif text-sm italic text-bioluminescent">
                  {ANIME_FIFTH_SECRET_LETTER.signature}
                </span>
                <button
                  type="button"
                  onClick={() => setIsFifthLetterOpen(false)}
                  className="cursor-pointer rounded-full border border-white/20 bg-obsidian/80 px-4 py-1.5 font-mono text-xs text-lily-ivory hover:border-champagne-gold"
                >
                  Mühürle & Kapat
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
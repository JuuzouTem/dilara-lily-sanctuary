"use client";

import { useState } from "react";
import {
  CloudRain,
  Disc3,
  Lock,
  Moon,
  MoonStar,
  Sparkles,
  Volume2,
} from "lucide-react";
import GiftUnlockModal from "@/components/shared/GiftUnlockModal";
import { PHYGITAL_GIFT_CONFIG } from "@/data/dilaraPersonalData";
import { useHybridAudio } from "@/hooks/useHybridAudio";
import { useSanctuaryStore } from "@/store/useSanctuaryStore";
import FeistMoonObservatory from "./FeistMoonObservatory";
import LanaVinylUniverse from "./LanaVinylUniverse";
import ThisILoveRainPiano from "./ThisILoveRainPiano";

type SongUniverseTab = "lana" | "feist" | "gnr" | "moonlight-gift";

export default function Bud1AstralVinyl() {
  const isMoonlightUnlocked = useSanctuaryStore((s) => s.isMoonlightUnlocked);
  const isNightlightMode = useSanctuaryStore((s) => s.isNightlightMode);
  const setNightlightMode = useSanctuaryStore((s) => s.setNightlightMode);

  const {
    activeSongId,
    isPlaying,
    isScorePlaying,
    missingFilePath,
    playSongTrack,
    stopCurrentTrack,
    setAcousticLowpassHz,
    playNextThisILovePianoStep,
    startSheetMusicAutoPlay,
  } = useHybridAudio();

  const [activeUniverse, setActiveUniverse] = useState<SongUniverseTab>("lana");
  const [isUnlockModalOpen, setIsUnlockModalOpen] = useState<boolean>(false);

  const switchUniverseCleanly = (nextTab: SongUniverseTab) => {
    stopCurrentTrack();
    setActiveUniverse(nextTab);
  };

  const handleSelectGiftTab = () => {
    if (isMoonlightUnlocked) {
      switchUniverseCleanly("moonlight-gift");
    } else {
      setIsUnlockModalOpen(true);
    }
  };

  return (
    <div className="sanctuary-glass relative max-h-[82dvh] w-full max-w-5xl overflow-y-auto rounded-3xl p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-bioluminescent/15 pb-4">
        <div>
          <p className="font-mono text-[10px] tracking-[0.26em] text-champagne-gold uppercase">
            ★ Aktif Tomurcuk I · Astral Gramofon &amp; Ay Rasathanesi
          </p>
          <h2 className="mt-0.5 font-serif text-2xl italic text-lily-ivory sm:text-3xl">
            Üç Şarkı Evreni &amp; Işığa Tutulan Sır
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => switchUniverseCleanly("lana")}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs transition-all ${
              activeUniverse === "lana"
                ? "border border-bioluminescent bg-bioluminescent/20 text-lily-ivory"
                : "border border-white/10 bg-obsidian/65 text-moonlight-silver/70 hover:text-lily-ivory"
            }`}
          >
            <Disc3 className="h-3.5 w-3.5" />
            Lana Plak Rafı
          </button>

          <button
            type="button"
            onClick={() => switchUniverseCleanly("feist")}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs transition-all ${
              activeUniverse === "feist"
                ? "border border-champagne-gold bg-champagne-gold/20 text-champagne-gold"
                : "border border-white/10 bg-obsidian/65 text-moonlight-silver/70 hover:text-lily-ivory"
            }`}
          >
            <Moon className="h-3.5 w-3.5" />
            My Moon My Man
          </button>

          <button
            type="button"
            onClick={() => switchUniverseCleanly("gnr")}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs transition-all ${
              activeUniverse === "gnr"
                ? "border border-bioluminescent bg-bioluminescent/20 text-lily-ivory"
                : "border border-white/10 bg-obsidian/65 text-moonlight-silver/70 hover:text-lily-ivory"
            }`}
          >
            <CloudRain className="h-3.5 w-3.5" />
            This I Love
          </button>

          <button
            type="button"
            onClick={handleSelectGiftTab}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all ${
              activeUniverse === "moonlight-gift"
                ? "border-champagne-gold bg-champagne-gold/25 text-champagne-gold"
                : isMoonlightUnlocked
                  ? "border-champagne-gold/50 bg-emerald-950/60 text-champagne-gold"
                  : "border-champagne-gold/35 bg-obsidian/80 text-champagne-gold/85 hover:border-champagne-gold"
            }`}
          >
            {isMoonlightUnlocked ? (
              <MoonStar className="h-3.5 w-3.5 text-bioluminescent" />
            ) : (
              <Lock className="h-3 w-3" />
            )}
            {isMoonlightUnlocked ? "★ Ay Plağı Açık" : "4. Mühürlü Zarf"}
          </button>
        </div>
      </div>

      <div className="mt-5">
        {activeUniverse === "lana" && (
          <LanaVinylUniverse
            activeSongId={activeSongId}
            isPlaying={isPlaying}
            isFallbackSynthActive={false}
            onPlayVinyl={(songId) => {
              setNightlightMode(false);
              playSongTrack(songId, { withVinylCrackle: true });
            }}
            onStopVinyl={stopCurrentTrack}
          />
        )}

        {activeUniverse === "feist" && (
          <FeistMoonObservatory
            activeSongId={activeSongId}
            isPlaying={isPlaying}
            missingFilePath={missingFilePath}
            onPlayMoonSong={(songId, cutoffHz) => {
              setNightlightMode(false);
              playSongTrack(songId, { initialCutoffHz: cutoffHz });
            }}
            onStopMoonSong={stopCurrentTrack}
            onUpdateAcousticCutoffHz={setAcousticLowpassHz}
          />
        )}

        {activeUniverse === "gnr" && (
          <ThisILoveRainPiano
            activeSongId={activeSongId}
            isPlaying={isPlaying}
            isScorePlaying={isScorePlaying}
            missingFilePath={missingFilePath}
            onPlayFullSong={() => {
              setNightlightMode(false);
              playSongTrack("gnr-this-i-love");
            }}
            onStopAll={stopCurrentTrack}
            onPlayAuthenticPianoStep={playNextThisILovePianoStep}
            onStartSheetAutoPlay={(onBeat) => {
              setNightlightMode(false);
              startSheetMusicAutoPlay(onBeat);
            }}
          />
        )}

        {activeUniverse === "moonlight-gift" && isMoonlightUnlocked && (
          <div className="grid grid-cols-1 items-center gap-5 rounded-3xl border border-champagne-gold/45 bg-[#06130D] p-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.24em] text-bioluminescent uppercase">
                <Sparkles className="h-3.5 w-3.5 text-champagne-gold" />
                Fiziksel Ay Plağı Mührü Kırıldı
              </span>
              <h3 className="font-serif text-3xl italic text-lily-ivory">
                Oda Gece Lambası &amp; Özel Ses Kaydı
              </h3>
              <p className="font-serif text-base italic leading-relaxed text-moonlight-silver/90">
                “{PHYGITAL_GIFT_CONFIG.personalMoonlightMessage}”
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    if (activeSongId === "personal-voice-note" && isPlaying) {
                      stopCurrentTrack();
                    } else {
                      setNightlightMode(false);
                      playSongTrack("personal-voice-note");
                    }
                  }}
                  className="cursor-pointer inline-flex items-center gap-2 rounded-2xl border border-bioluminescent/55 bg-bioluminescent/20 px-4 py-2.5 font-mono text-xs text-lily-ivory hover:bg-bioluminescent/30"
                >
                  <Volume2 className="h-4 w-4 text-bioluminescent" />
                  {activeSongId === "personal-voice-note" && isPlaying
                    ? "Özel Ses Kaydını Durdur"
                    : "Özel Ses Kaydını Dinle (ses.mp3)"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    stopCurrentTrack();
                    setNightlightMode(!isNightlightMode);
                  }}
                  className={`cursor-pointer inline-flex items-center gap-2 rounded-2xl border px-4 py-2.5 font-mono text-xs transition-all ${
                    isNightlightMode
                      ? "border-champagne-gold bg-champagne-gold/25 text-champagne-gold shadow-[0_0_25px_rgba(212,175,55,0.3)]"
                      : "border-champagne-gold/45 bg-obsidian/80 text-champagne-gold hover:bg-champagne-gold/15"
                  }`}
                >
                  <MoonStar className="h-4 w-4" />
                  {isNightlightMode
                    ? "Gece Lambası (Ultraviolence): AÇIK"
                    : "Oda Gece Lambası (Ultraviolence) Başlat"}
                </button>
              </div>

              {missingFilePath && (
                <p className="font-mono text-[10px] text-rose-300/85">
                  Ses dosyası bekleniyor: <code>public{missingFilePath}</code>
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-white/10 bg-obsidian/75 p-4 text-center lg:col-span-5">
              <p className="font-mono text-[10px] tracking-[0.2em] text-champagne-gold uppercase">
                Gece Lambası Modu
              </p>
              <p className="mt-2 font-sans text-xs leading-relaxed text-moonlight-silver/80">
                Gece Lambası Modunu açtığında arka planda{" "}
                <strong className="text-lily-ivory">
                  Lana Del Rey — Ultraviolence
                </strong>{" "}
                döngüde çalmaya başlar; üstteki tomurcuğa dokunup ana zambağa dönersen odanda biyolüminesan gece lambası olarak açık bırakabilirsin!
              </p>
            </div>
          </div>
        )}
      </div>

      <GiftUnlockModal
        isOpen={isUnlockModalOpen}
        giftType="song-moonlight"
        onClose={() => setIsUnlockModalOpen(false)}
        onUnlockedSuccess={() => switchUniverseCleanly("moonlight-gift")}
      />
    </div>
  );
}
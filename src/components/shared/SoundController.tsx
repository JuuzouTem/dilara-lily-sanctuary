"use client";

import { useEffect, useRef } from "react";
import { MoonStar, Volume2, VolumeX } from "lucide-react";
import { useSanctuaryStore } from "@/store/useSanctuaryStore";

const NIGHTLIGHT_ULTRAVIOLENCE_PATH = "/audio/songs/lana-ultraviolence.mp3";

/**
 * Oda Gece Lambası açıldığında yapay müzik kutusu yerine doğrudan
 * public/audio/songs/lana-ultraviolence.mp3 dosyasını döngüde çalar.
 */
export default function SoundController() {
  const isAudioMuted = useSanctuaryStore((s) => s.isAudioMuted);
  const toggleAudioMuted = useSanctuaryStore((s) => s.toggleAudioMuted);
  const isMoonlightUnlocked = useSanctuaryStore((s) => s.isMoonlightUnlocked);
  const isNightlightMode = useSanctuaryStore((s) => s.isNightlightMode);
  const setNightlightMode = useSanctuaryStore((s) => s.setNightlightMode);

  const nightlightAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (nightlightAudioRef.current) {
      nightlightAudioRef.current.muted = isAudioMuted;
    }
  }, [isAudioMuted]);

  useEffect(() => {
    const stopNightlightAudio = () => {
      if (nightlightAudioRef.current) {
        const el = nightlightAudioRef.current;
        el.onerror = null;
        el.pause();
        el.currentTime = 0;
        el.removeAttribute("src");
        el.load();
        nightlightAudioRef.current = null;
      }
    };

    if (!isNightlightMode) {
      stopNightlightAudio();
      return stopNightlightAudio;
    }

    const audio = new Audio(NIGHTLIGHT_ULTRAVIOLENCE_PATH);
    audio.loop = true;
    audio.volume = 0.72;
    audio.muted = isAudioMuted;
    audio.onerror = () => {
      // Dosya henüz eklenmediyse sessiz kal, hata fırlatma
    };

    nightlightAudioRef.current = audio;
    audio.play().catch(() => {
      // Tarayıcı etkileşim bekliyorsa sessiz kal
    });

    return stopNightlightAudio;
  }, [isAudioMuted, isNightlightMode]);

  return (
    <div className="fixed right-5 bottom-5 z-40 flex items-center gap-2">
      {isMoonlightUnlocked && (
        <button
          type="button"
          onClick={() => setNightlightMode(!isNightlightMode)}
          title="Oda Gece Lambası · Lana Del Rey - Ultraviolence"
          className={`cursor-pointer inline-flex items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-[10px] tracking-wider uppercase backdrop-blur-md transition-all ${
            isNightlightMode
              ? "border-champagne-gold bg-champagne-gold/25 text-champagne-gold shadow-[0_0_24px_rgba(212,175,55,0.35)]"
              : "border-bioluminescent/30 bg-obsidian/75 text-jade-mist/85 hover:border-bioluminescent/60"
          }`}
        >
          <MoonStar className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">
            {isNightlightMode
              ? "Gece Lambası (Ultraviolence): Açık"
              : "Gece Lambası"}
          </span>
        </button>
      )}

      <button
        type="button"
        onClick={toggleAudioMuted}
        aria-label={isAudioMuted ? "Sesi Aç" : "Sesi Kapat"}
        className="cursor-pointer rounded-full border border-white/15 bg-obsidian/75 p-2.5 text-moonlight-silver/80 backdrop-blur-md transition-all hover:border-bioluminescent/45 hover:text-lily-ivory"
      >
        {isAudioMuted ? (
          <VolumeX className="h-4 w-4 text-rose-300" />
        ) : (
          <Volume2 className="h-4 w-4 text-bioluminescent" />
        )}
      </button>
    </div>
  );
}
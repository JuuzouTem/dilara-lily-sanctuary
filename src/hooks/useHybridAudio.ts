"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  THIS_I_LOVE_SHEET_CLUSTERS,
  type SheetMusicBeatCluster,
} from "@/components/buds/Bud1AstralVinyl/thisILoveScore";
import { useSanctuaryStore } from "@/store/useSanctuaryStore";

export type SanctuarySongId =
  | "lana-butterfly"
  | "lana-bel-air"
  | "lana-paris-texas"
  | "feist-moon"
  | "finneas-moon"
  | "gnr-this-i-love"
  | "personal-voice-note";

export interface SongTrackMetadata {
  id: SanctuarySongId;
  title: string;
  artist: string;
  expectedPublicPath: string;
}

export const SANCTUARY_SONG_CATALOG: Record<
  SanctuarySongId,
  SongTrackMetadata
> = {
  "lana-butterfly": {
    id: "lana-butterfly",
    title: "Happiness is a butterfly",
    artist: "Lana Del Rey",
    expectedPublicPath: "/audio/songs/lana-happiness-is-a-butterfly.mp3",
  },
  "lana-bel-air": {
    id: "lana-bel-air",
    title: "Bel Air",
    artist: "Lana Del Rey",
    expectedPublicPath: "/audio/songs/lana-bel-air.mp3",
  },
  "lana-paris-texas": {
    id: "lana-paris-texas",
    title: "Paris, Texas",
    artist: "Lana Del Rey",
    expectedPublicPath: "/audio/songs/lana-paris-texas.mp3",
  },
  "feist-moon": {
    id: "feist-moon",
    title: "My Moon My Man",
    artist: "Feist",
    expectedPublicPath: "/audio/songs/feist-my-moon-my-man.mp3",
  },
  "finneas-moon": {
    id: "finneas-moon",
    title: "My Moon My Man (Blood Moon Cover)",
    artist: "FINNEAS",
    expectedPublicPath: "/audio/songs/finneas-my-moon-my-man.mp3",
  },
  "gnr-this-i-love": {
    id: "gnr-this-i-love",
    title: "This I Love",
    artist: "Guns N' Roses",
    expectedPublicPath: "/audio/songs/gnr-this-i-love.mp3",
  },
  "personal-voice-note": {
    id: "personal-voice-note",
    title: "Özel Yılbaşı Ses Kaydı",
    artist: "Hediye Sahibinden Dilara'ya",
    expectedPublicPath: "/audio/songs/ses.mp3",
  },
};

function triggerGrandPianoVoice(
  ctx: AudioContext,
  output: AudioNode,
  freqHz: number,
  gainPeak: number,
  decaySec: number
): void {
  const now = ctx.currentTime;

  const oscMain = ctx.createOscillator();
  const oscUnison = ctx.createOscillator();
  const oscHarmonic = ctx.createOscillator();

  oscMain.type = "triangle";
  oscUnison.type = "sine";
  oscHarmonic.type = "sine";

  oscMain.frequency.setValueAtTime(freqHz, now);
  oscUnison.frequency.setValueAtTime(freqHz * 1.0012, now);
  oscHarmonic.frequency.setValueAtTime(freqHz * 2, now);

  const hammerFilter = ctx.createBiquadFilter();
  hammerFilter.type = "lowpass";
  hammerFilter.frequency.setValueAtTime(Math.min(7600, freqHz * 6.8), now);
  hammerFilter.frequency.exponentialRampToValueAtTime(
    Math.max(380, freqHz * 1.85),
    now + 0.45
  );

  const harmonicGain = ctx.createGain();
  harmonicGain.gain.setValueAtTime(0.16, now);
  harmonicGain.gain.exponentialRampToValueAtTime(0.008, now + 0.35);

  const envGain = ctx.createGain();
  envGain.gain.setValueAtTime(0.0004, now);
  envGain.gain.linearRampToValueAtTime(gainPeak, now + 0.01);
  envGain.gain.exponentialRampToValueAtTime(gainPeak * 0.44, now + 0.3);
  envGain.gain.exponentialRampToValueAtTime(0.0003, now + decaySec);

  oscMain.connect(hammerFilter);
  oscUnison.connect(hammerFilter);
  oscHarmonic.connect(harmonicGain);
  harmonicGain.connect(hammerFilter);

  hammerFilter.connect(envGain);
  envGain.connect(output);

  oscMain.start(now);
  oscUnison.start(now);
  oscHarmonic.start(now);

  const stopAt = now + decaySec + 0.05;
  oscMain.stop(stopAt);
  oscUnison.stop(stopAt);
  oscHarmonic.stop(stopAt);
}

export function useHybridAudio() {
  const isAudioMuted = useSanctuaryStore((s) => s.isAudioMuted);
  const isAudioMutedRef = useRef<boolean>(isAudioMuted);

  const [activeSongId, setActiveSongId] = useState<SanctuarySongId | null>(
    null
  );
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isScorePlaying, setIsScorePlaying] = useState<boolean>(false);
  const [missingFilePath, setMissingFilePath] = useState<string | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterFilterRef = useRef<BiquadFilterNode | null>(null);
  const pianoMasterBusRef = useRef<GainNode | null>(null);
  const htmlAudioRef = useRef<HTMLAudioElement | null>(null);
  const mediaSourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const crackleSourceRef = useRef<AudioBufferSourceNode | null>(null);

  const scoreClusterIdxRef = useRef<number>(0);
  const scheduledTimersRef = useRef<number[]>([]);
  const isScoreLoopingRef = useRef<boolean>(false);

  useEffect(() => {
    isAudioMutedRef.current = isAudioMuted;
    if (htmlAudioRef.current) {
      htmlAudioRef.current.muted = isAudioMuted;
    }
  }, [isAudioMuted]);

  const getOrCreateAudioContext = useCallback((): AudioContext | null => {
    if (typeof window === "undefined") return null;
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;

      const ctx = new AudioCtx();
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 15000;
      filter.Q.value = 0.7;
      filter.connect(ctx.destination);

      audioCtxRef.current = ctx;
      masterFilterRef.current = filter;
    }

    if (audioCtxRef.current.state === "suspended") {
      void audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  }, []);

  const ensureFreshPianoBus = useCallback(
    (ctx: AudioContext): GainNode => {
      if (!pianoMasterBusRef.current) {
        const bus = ctx.createGain();
        bus.gain.value = 1;

        const delay = ctx.createDelay();
        delay.delayTime.value = 0.18;
        const fb = ctx.createGain();
        fb.gain.value = 0.22;
        const wet = ctx.createGain();
        wet.gain.value = 0.2;

        bus.connect(ctx.destination);
        bus.connect(delay);
        delay.connect(fb);
        fb.connect(delay);
        delay.connect(wet);
        wet.connect(ctx.destination);

        pianoMasterBusRef.current = bus;
      }
      return pianoMasterBusRef.current;
    },
    []
  );

  const clearScheduledPianoTimers = useCallback(() => {
    isScoreLoopingRef.current = false;
    setIsScorePlaying(false);

    scheduledTimersRef.current.forEach((tid) => window.clearTimeout(tid));
    scheduledTimersRef.current = [];

    // Devam eden sustain seslerini anında yumuşakça sustur
    if (pianoMasterBusRef.current && audioCtxRef.current) {
      const oldBus = pianoMasterBusRef.current;
      pianoMasterBusRef.current = null;
      try {
        oldBus.gain.setTargetAtTime(
          0.0001,
          audioCtxRef.current.currentTime,
          0.025
        );
        window.setTimeout(() => {
          try {
            oldBus.disconnect();
          } catch {
            // Yoksay
          }
        }, 120);
      } catch {
        // Yoksay
      }
    }
  }, []);

  const stopVinylCrackle = useCallback(() => {
    if (crackleSourceRef.current) {
      try {
        crackleSourceRef.current.stop();
      } catch {
        // Yoksay
      }
      crackleSourceRef.current.disconnect();
      crackleSourceRef.current = null;
    }
  }, []);

  const startVinylCrackle = useCallback(() => {
    stopVinylCrackle();
    if (isAudioMutedRef.current) return;
    const ctx = getOrCreateAudioContext();
    if (!ctx) return;

    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i += 1) {
      const pop = Math.random() > 0.9988 ? (Math.random() * 2 - 1) * 0.35 : 0;
      const hiss = (Math.random() * 2 - 1) * 0.012;
      data[i] = pop + hiss;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const highpass = ctx.createBiquadFilter();
    highpass.type = "highpass";
    highpass.frequency.value = 1800;

    const crackleGain = ctx.createGain();
    crackleGain.gain.value = 0.1;

    source.connect(highpass);
    highpass.connect(crackleGain);
    crackleGain.connect(ctx.destination);
    source.start();
    crackleSourceRef.current = source;
  }, [getOrCreateAudioContext, stopVinylCrackle]);

  const stopCurrentTrack = useCallback(() => {
    clearScheduledPianoTimers();

    if (htmlAudioRef.current) {
      const audioEl = htmlAudioRef.current;
      audioEl.onended = null;
      audioEl.onerror = null;
      audioEl.pause();
      audioEl.currentTime = 0;
      audioEl.removeAttribute("src");
      audioEl.load();
      htmlAudioRef.current = null;
    }

    if (mediaSourceRef.current) {
      try {
        mediaSourceRef.current.disconnect();
      } catch {
        // Yoksay
      }
      mediaSourceRef.current = null;
    }

    stopVinylCrackle();
    setIsPlaying(false);
    setActiveSongId(null);
  }, [clearScheduledPianoTimers, stopVinylCrackle]);

  const playSongTrack = useCallback(
    (
      songId: SanctuarySongId,
      options?: { withVinylCrackle?: boolean; initialCutoffHz?: number }
    ) => {
      stopCurrentTrack();
      setMissingFilePath(null);

      const track = SANCTUARY_SONG_CATALOG[songId];
      const ctx = getOrCreateAudioContext();

      if (ctx && masterFilterRef.current) {
        masterFilterRef.current.frequency.setValueAtTime(
          options?.initialCutoffHz ?? 15000,
          ctx.currentTime
        );
      }

      const audio = new Audio();
      audio.src = track.expectedPublicPath;
      audio.loop = songId !== "personal-voice-note";
      audio.muted = isAudioMutedRef.current;

      audio.onended = () => {
        stopVinylCrackle();
        setIsPlaying(false);
        setActiveSongId(null);
      };

      audio.onerror = () => {
        stopVinylCrackle();
        setIsPlaying(false);
        setActiveSongId(null);
        setMissingFilePath(track.expectedPublicPath);
      };

      if (ctx && masterFilterRef.current) {
        try {
          const sourceNode = ctx.createMediaElementSource(audio);
          sourceNode.connect(masterFilterRef.current);
          mediaSourceRef.current = sourceNode;
        } catch {
          // Standart çıkış kullanılır
        }
      }

      htmlAudioRef.current = audio;
      setActiveSongId(songId);
      setIsPlaying(true);

      if (options?.withVinylCrackle) {
        startVinylCrackle();
      }

      audio.play().catch(() => {
        stopVinylCrackle();
        setIsPlaying(false);
        setActiveSongId(null);
        setMissingFilePath(track.expectedPublicPath);
      });
    },
    [getOrCreateAudioContext, startVinylCrackle, stopCurrentTrack, stopVinylCrackle]
  );

  const setAcousticLowpassHz = useCallback((cutoffHz: number) => {
    const ctx = audioCtxRef.current;
    const filter = masterFilterRef.current;
    if (!ctx || !filter) return;
    const clampedHz = Math.max(320, Math.min(16000, cutoffHz));
    filter.frequency.setTargetAtTime(clampedHz, ctx.currentTime, 0.08);
  }, []);

  /**
   * Tek bir nota kağıdı cümlesini (Cluster) sağ ve sol el partisiyle çalar.
   */
  const playSheetCluster = useCallback(
    (cluster: SheetMusicBeatCluster, onSubNoteVisual?: () => void) => {
      if (isAudioMutedRef.current) return;
      const ctx = getOrCreateAudioContext();
      if (!ctx) return;

      const pianoBus = ensureFreshPianoBus(ctx);

      cluster.notes.forEach((sub) => {
        const tid = window.setTimeout(() => {
          if (isAudioMutedRef.current || !audioCtxRef.current) return;
          onSubNoteVisual?.();

          sub.rhHz.forEach((hz, idx) => {
            const perVoiceGain =
              sub.rhHz.length > 1 ? sub.velocity * 0.72 : sub.velocity;
            triggerGrandPianoVoice(
              audioCtxRef.current!,
              pianoBus,
              hz,
              idx === sub.rhHz.length - 1 ? perVoiceGain : perVoiceGain * 0.8,
              sub.durationSec
            );
          });

          sub.lhHz?.forEach((bassHz) => {
            triggerGrandPianoVoice(
              audioCtxRef.current!,
              pianoBus,
              bassHz,
              sub.velocity * 0.78,
              sub.durationSec + 0.6
            );
          });
        }, sub.delayMs);

        scheduledTimersRef.current.push(tid);
      });
    },
    [ensureFreshPianoBus, getOrCreateAudioContext]
  );

  /**
   * Yağmur damlasına dokunulduğunda sıradaki orijinal nota kağıdı motifini çalar.
   */
  const playNextThisILovePianoStep = useCallback((): string => {
    const cluster =
      THIS_I_LOVE_SHEET_CLUSTERS[
        scoreClusterIdxRef.current % THIS_I_LOVE_SHEET_CLUSTERS.length
      ]!;
    scoreClusterIdxRef.current += 1;

    playSheetCluster(cluster);
    return `${cluster.measureLabel} · ${cluster.chordLabel}`;
  }, [playSheetCluster]);

  /**
   * Gönderilen nota kağıdının tamamını tam ritminde baştan sona otomatik çalar!
   */
  const startSheetMusicAutoPlay = useCallback(
    (onBeatVisual?: (label: string) => void) => {
      stopCurrentTrack();
      isScoreLoopingRef.current = true;
      setIsScorePlaying(true);
      scoreClusterIdxRef.current = 0;

      const scheduleNextMeasureCluster = () => {
        if (!isScoreLoopingRef.current) return;

        const cluster =
          THIS_I_LOVE_SHEET_CLUSTERS[
            scoreClusterIdxRef.current % THIS_I_LOVE_SHEET_CLUSTERS.length
          ]!;
        scoreClusterIdxRef.current += 1;

        playSheetCluster(cluster, () => {
          onBeatVisual?.(`${cluster.measureLabel} · ${cluster.chordLabel}`);
        });

        const nextTid = window.setTimeout(
          scheduleNextMeasureCluster,
          cluster.durationToNextClusterMs
        );
        scheduledTimersRef.current.push(nextTid);
      };

      scheduleNextMeasureCluster();
    },
    [playSheetCluster, stopCurrentTrack]
  );

  useEffect(() => {
    return () => {
      stopCurrentTrack();
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
    };
  }, [stopCurrentTrack]);

  return {
    activeSongId,
    isPlaying,
    isScorePlaying,
    missingFilePath,
    playSongTrack,
    stopCurrentTrack,
    setAcousticLowpassHz,
    playNextThisILovePianoStep,
    startSheetMusicAutoPlay,
    stopSheetMusicAutoPlay: clearScheduledPianoTimers,
  };
}
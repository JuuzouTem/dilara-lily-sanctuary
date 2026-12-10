"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { CloudRain, Music, Play, Sparkles, Square } from "lucide-react";
import type { SanctuarySongId } from "@/hooks/useHybridAudio";

interface FallingPianoDrop {
  id: number;
  x: number;
  y: number;
  speedY: number;
  radius: number;
  isGold: boolean;
}

interface PianoWaterRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  colorHex: string;
}

export interface ThisILoveRainPianoProps {
  activeSongId: SanctuarySongId | null;
  isPlaying: boolean;
  isScorePlaying: boolean;
  missingFilePath: string | null;
  onPlayFullSong: () => void;
  onStopAll: () => void;
  onPlayAuthenticPianoStep: () => string;
  onStartSheetAutoPlay: (onBeatVisual: (label: string) => void) => void;
}

export default function ThisILoveRainPiano({
  activeSongId,
  isPlaying,
  isScorePlaying,
  missingFilePath,
  onPlayFullSong,
  onStopAll,
  onPlayAuthenticPianoStep,
  onStartSheetAutoPlay,
}: ThisILoveRainPianoProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const canvasSizeRef = useRef<{ w: number; h: number }>({ w: 740, h: 300 });
  const specialLightPosRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 370,
    y: 155,
    active: false,
  });

  const [notesPlayedCount, setNotesPlayedCount] = useState<number>(0);
  const [currentMeasureLabel, setCurrentMeasureLabel] = useState<string>(
    "Ölçü 5 · Hazır"
  );

  const isFullSongMode = isPlaying && activeSongId === "gnr-this-i-love";
  const isVisualSpotlightMode = isFullSongMode || isScorePlaying;
  const isSpotlightRef = useRef<boolean>(isVisualSpotlightMode);

  useEffect(() => {
    isSpotlightRef.current = isVisualSpotlightMode;
  }, [isVisualSpotlightMode]);

  const dropsRef = useRef<FallingPianoDrop[]>([]);
  const ripplesRef = useRef<PianoWaterRipple[]>([]);
  const onPlayStepRef = useRef(onPlayAuthenticPianoStep);

  useEffect(() => {
    onPlayStepRef.current = onPlayAuthenticPianoStep;
  }, [onPlayAuthenticPianoStep]);

  const spawnVisualRippleOnRandomDrop = useCallback((label: string) => {
    setCurrentMeasureLabel(label);
    setNotesPlayedCount((c) => c + 1);

    const drops = dropsRef.current;
    const picked =
      drops.length > 0
        ? drops[Math.floor(Math.random() * drops.length)]
        : null;

    const rx = picked ? picked.x : canvasSizeRef.current.w * 0.5;
    const ry = picked
      ? Math.max(40, Math.min(canvasSizeRef.current.h - 30, picked.y))
      : canvasSizeRef.current.h * 0.5;

    ripplesRef.current.push({
      x: rx,
      y: ry,
      radius: 6,
      maxRadius: 72,
      alpha: 0.95,
      colorHex: picked?.isGold ? "#D4AF37" : "#34D399",
    });

    if (picked) {
      picked.y = -18;
      picked.x = 32 + Math.random() * Math.max(80, canvasSizeRef.current.w - 64);
    }
  }, []);

  const triggerManualStepAt = (x: number, y: number, isGold: boolean) => {
    const label = onPlayStepRef.current();
    setCurrentMeasureLabel(label);
    setNotesPlayedCount((c) => c + 1);

    ripplesRef.current.push({
      x,
      y,
      radius: 6,
      maxRadius: 68,
      alpha: 0.95,
      colorHex: isGold ? "#D4AF37" : "#34D399",
    });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 740;
    let height = 300;
    let animId = 0;
    let lastTime = performance.now();

    const syncDimensions = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(220, Math.floor(rect.height));
      canvasSizeRef.current = { w: width, h: height };

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dropsRef.current = Array.from({ length: 12 }, (_, idx) => ({
        id: idx + 1,
        x: 36 + ((idx * 67) % Math.max(120, width - 72)),
        y: (idx * 41) % height,
        speedY: 42 + (idx % 4) * 12,
        radius: 6.8 + (idx % 3) * 1.6,
        isGold: idx % 3 === 0,
      }));
    };

    syncDimensions();
    window.addEventListener("resize", syncDimensions);

    const renderLoop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) * 0.001);
      lastTime = now;

      ctx.fillStyle = "#030806";
      ctx.fillRect(0, 0, width, height);

      const light = specialLightPosRef.current;
      if (light.active || isSpotlightRef.current) {
        const lx = light.active ? light.x : width * 0.5;
        const ly = light.active ? light.y : height * 0.48;

        ctx.save();
        ctx.beginPath();
        ctx.arc(lx, ly, 128, 0, Math.PI * 2);
        ctx.clip();

        const glow = ctx.createRadialGradient(lx, ly, 8, lx, ly, 128);
        glow.addColorStop(0, "rgba(212, 175, 55, 0.22)");
        glow.addColorStop(0.6, "rgba(52, 211, 153, 0.12)");
        glow.addColorStop(1, "rgba(3, 8, 6, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);

        const cx = width * 0.5;
        const cy = height * 0.46;
        ctx.strokeStyle = "rgba(246, 249, 244, 0.72)";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(cx - 72, cy);
        ctx.bezierCurveTo(cx - 34, cy - 34, cx + 34, cy - 34, cx + 72, cy);
        ctx.bezierCurveTo(cx + 34, cy + 32, cx - 34, cy + 32, cx - 72, cy);
        ctx.stroke();

        ctx.strokeStyle = "rgba(52, 211, 153, 0.85)";
        ctx.beginPath();
        ctx.arc(cx, cy, 22, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = "#D4AF37";
        ctx.beginPath();
        ctx.arc(cx, cy, 7, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = "italic 14px Georgia, serif";
        ctx.fillStyle = "rgba(250, 253, 249, 0.9)";
        ctx.textAlign = "center";
        ctx.fillText(
          "“There is a special light still shining bright...”",
          cx,
          cy + 58
        );
        ctx.restore();
      }

      dropsRef.current.forEach((drop) => {
        drop.y += drop.speedY * dt;
        if (drop.y > height + 16) {
          drop.y = -16;
          drop.x = 32 + Math.random() * Math.max(80, width - 64);
        }

        const dropColor = drop.isGold ? "#D4AF37" : "#34D399";
        ctx.save();
        ctx.fillStyle = dropColor;
        ctx.shadowColor = dropColor;
        ctx.shadowBlur = 12;

        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y - drop.radius * 1.6);
        ctx.quadraticCurveTo(
          drop.x + drop.radius,
          drop.y,
          drop.x,
          drop.y + drop.radius
        );
        ctx.quadraticCurveTo(
          drop.x - drop.radius,
          drop.y,
          drop.x,
          drop.y - drop.radius * 1.6
        );
        ctx.fill();
        ctx.restore();
      });

      ripplesRef.current = ripplesRef.current.filter((r) => r.alpha > 0.03);
      ripplesRef.current.forEach((ripple) => {
        ripple.radius += 72 * dt;
        ripple.alpha *= 0.94;

        ctx.strokeStyle = ripple.colorHex;
        ctx.globalAlpha = ripple.alpha;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(
          ripple.x,
          ripple.y,
          ripple.radius,
          ripple.radius * 0.48,
          0,
          0,
          Math.PI * 2
        );
        ctx.stroke();
        ctx.globalAlpha = 1;
      });

      animId = window.requestAnimationFrame(renderLoop);
    };

    animId = window.requestAnimationFrame(renderLoop);
    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", syncDimensions);
    };
  }, []);

  const handleCanvasInteraction = (
    event: ReactPointerEvent<HTMLCanvasElement>,
    isClick: boolean
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;

    specialLightPosRef.current = { x: px, y: py, active: true };
    if (isScorePlaying) return;

    let hitDrop = false;
    dropsRef.current.forEach((drop) => {
      const dist = Math.hypot(drop.x - px, drop.y - py);
      if (dist < drop.radius + 18) {
        hitDrop = true;
        triggerManualStepAt(drop.x, drop.y, drop.isGold);
        drop.y = -20;
        drop.x = 32 + Math.random() * Math.max(80, rect.width - 64);
      }
    });

    if (!hitDrop && isClick) {
      triggerManualStepAt(px, py, false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <p className="flex items-center gap-1.5 font-sans text-xs text-moonlight-silver/80">
          <CloudRain className="h-3.5 w-3.5 shrink-0 text-bioluminescent" />
          Damlalara dokunarak çal veya{" "}
          <strong className="text-champagne-gold">Nota Kağıdını Çal</strong> ile
          tam piyano partisyonunu dinle.
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              isScorePlaying
                ? onStopAll()
                : onStartSheetAutoPlay(spawnVisualRippleOnRandomDrop)
            }
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all ${
              isScorePlaying
                ? "border-champagne-gold bg-champagne-gold/25 text-champagne-gold"
                : "border-champagne-gold/50 bg-champagne-gold/15 text-champagne-gold hover:bg-champagne-gold/25"
            }`}
          >
            {isScorePlaying ? (
              <>
                <Square className="h-3 w-3 fill-current" />
                Piyano Partisyonunu Durdur
              </>
            ) : (
              <>
                <Music className="h-3.5 w-3.5" />
                Nota Kağıdını Çal (Solo Piyano)
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => (isFullSongMode ? onStopAll() : onPlayFullSong())}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-bioluminescent/55 bg-bioluminescent/15 px-3.5 py-1.5 font-mono text-xs text-lily-ivory hover:bg-bioluminescent/25"
          >
            {isFullSongMode ? (
              <>
                <Square className="h-3 w-3 fill-current text-champagne-gold" />
                MP3 Durdur
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current text-bioluminescent" />
                Tam Şarkı (MP3)
              </>
            )}
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-bioluminescent/25 bg-[#030806] shadow-[0_24px_60px_rgba(0,0,0,0.9)]">
        <canvas
          ref={canvasRef}
          onPointerDown={(e) => handleCanvasInteraction(e, true)}
          onPointerMove={(e) => handleCanvasInteraction(e, false)}
          onPointerLeave={() => {
            specialLightPosRef.current.active = false;
          }}
          style={{ touchAction: "none" }}
          className="block h-[275px] sm:h-[305px] w-full cursor-pointer"
        />

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-obsidian/90 px-4 py-2.5">
          <span className="flex items-center gap-1.5 font-mono text-[10px] text-champagne-gold uppercase">
            <Sparkles className="h-3 w-3" />
            {currentMeasureLabel} · Dokunuş: {notesPlayedCount}
          </span>
          <span className="font-mono text-[10px] text-moonlight-silver/60">
            5 Diyez (G#m → F# → E → D#) · Orijinal Piyano Partisyonu
          </span>
        </div>
      </div>

      {missingFilePath && activeSongId === "gnr-this-i-love" && (
        <p className="font-mono text-[10px] text-rose-300/85">
          Tam şarkı MP3 dosyası bekleniyor: <code>public{missingFilePath}</code>
        </p>
      )}
    </div>
  );
}
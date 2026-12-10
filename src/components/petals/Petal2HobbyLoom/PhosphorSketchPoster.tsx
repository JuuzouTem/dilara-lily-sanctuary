"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { toPng } from "html-to-image";
import { Download, Eraser, Sparkles, Trash2, Undo2 } from "lucide-react";
import type { SynthesizedStorySeed } from "@/data/storyPrompts";

interface PhosphorBrushPreset {
  id: string;
  label: string;
  coreColor: string;
  glowColor: string;
  shadowBlur: number;
  isEraser?: boolean;
}

const PHOSPHOR_BRUSHES: readonly PhosphorBrushPreset[] = [
  {
    id: "emerald-phosphor",
    label: "Zümrüt Işık",
    coreColor: "#D1FAE5",
    glowColor: "#34D399",
    shadowBlur: 14,
  },
  {
    id: "champagne-gold",
    label: "Altın Varak",
    coreColor: "#FEF3C7",
    glowColor: "#D4AF37",
    shadowBlur: 13,
  },
  {
    id: "moonlight-chalk",
    label: "Ay Tebeşiri",
    coreColor: "#F1F5F9",
    glowColor: "#94A3B8",
    shadowBlur: 7,
  },
  {
    id: "crimson-fate",
    label: "Kader Kızılı",
    coreColor: "#FFE4E6",
    glowColor: "#FB7185",
    shadowBlur: 13,
  },
  {
    id: "obsidian-eraser",
    label: "Silgi",
    coreColor: "#050E09",
    glowColor: "#050E09",
    shadowBlur: 0,
    isEraser: true,
  },
];

export interface PhosphorSketchPosterProps {
  activeStorySeed: SynthesizedStorySeed;
}

export default function PhosphorSketchPoster({
  activeStorySeed,
}: PhosphorSketchPosterProps) {
  const posterFrameRef = useRef<HTMLDivElement | null>(null);
  const sketchCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const undoStackRef = useRef<ImageData[]>([]);

  const [selectedBrushId, setSelectedBrushId] =
    useState<string>("emerald-phosphor");
  const [brushSize, setBrushSize] = useState<number>(3.5);
  const [posterTitle, setPosterTitle] = useState<string>(
    activeStorySeed.suggestedTitle
  );
  const [canUndo, setCanUndo] = useState<boolean>(false);
  const [isExportingPoster, setIsExportingPoster] = useState<boolean>(false);

  const drawingStateRef = useRef<{
    isDrawing: boolean;
    lastX: number;
    lastY: number;
    midX: number;
    midY: number;
  }>({
    isDrawing: false,
    lastX: 0,
    lastY: 0,
    midX: 0,
    midY: 0,
  });

  useEffect(() => {
    setPosterTitle(activeStorySeed.suggestedTitle);
  }, [activeStorySeed.suggestedTitle]);

  const activeBrush =
    PHOSPHOR_BRUSHES.find((b) => b.id === selectedBrushId) ??
    PHOSPHOR_BRUSHES[0];

  const fillCanvasDarkBase = useCallback((canvas: HTMLCanvasElement) => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = "#040C08";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
  }, []);

  // Sabit iç çözünürlük (960x540) ile tüm ekranlarda ve PNG çıktıda keskin çizgi kalitesi
  useEffect(() => {
    const canvas = sketchCanvasRef.current;
    if (!canvas) return;
    fillCanvasDarkBase(canvas);
    undoStackRef.current = [];
    setCanUndo(false);
  }, [fillCanvasDarkBase]);

  const mapPointerToCanvasCoords = (
    event: ReactPointerEvent<HTMLCanvasElement>
  ): { x: number; y: number; pressureFactor: number } => {
    const canvas = event.currentTarget;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / Math.max(1, rect.width);
    const scaleY = canvas.height / Math.max(1, rect.height);

    const pressureFactor =
      event.pointerType === "pen" && event.pressure > 0
        ? 0.45 + event.pressure * 1.15
        : 1;

    return {
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY,
      pressureFactor,
    };
  };

  const pushSnapshotForUndo = () => {
    const canvas = sketchCanvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
    undoStackRef.current = [...undoStackRef.current.slice(-14), snapshot];
    setCanUndo(true);
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    pushSnapshotForUndo();

    const { x, y } = mapPointerToCanvasCoords(event);
    drawingStateRef.current = {
      isDrawing: true,
      lastX: x,
      lastY: y,
      midX: x,
      midY: y,
    };
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!drawingStateRef.current.isDrawing || !activeBrush) return;

    const canvas = sketchCanvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const { x, y, pressureFactor } = mapPointerToCanvasCoords(event);
    const prev = drawingStateRef.current;
    const nextMidX = (prev.lastX + x) * 0.5;
    const nextMidY = (prev.lastY + y) * 0.5;

    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (activeBrush.isEraser) {
      ctx.strokeStyle = "#040C08";
      ctx.shadowBlur = 0;
      ctx.lineWidth = brushSize * 5.2 * pressureFactor;
    } else {
      ctx.strokeStyle = activeBrush.coreColor;
      ctx.shadowColor = activeBrush.glowColor;
      ctx.shadowBlur = activeBrush.shadowBlur;
      ctx.lineWidth = brushSize * pressureFactor;
    }

    ctx.beginPath();
    ctx.moveTo(prev.midX, prev.midY);
    ctx.quadraticCurveTo(prev.lastX, prev.lastY, nextMidX, nextMidY);
    ctx.stroke();
    ctx.restore();

    drawingStateRef.current = {
      isDrawing: true,
      lastX: x,
      lastY: y,
      midX: nextMidX,
      midY: nextMidY,
    };
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!drawingStateRef.current.isDrawing) return;
    drawingStateRef.current.isDrawing = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleUndo = () => {
    const canvas = sketchCanvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || undoStackRef.current.length === 0) return;

    const previousSnapshot = undoStackRef.current.pop();
    if (previousSnapshot) {
      ctx.putImageData(previousSnapshot, 0, 0);
    }
    setCanUndo(undoStackRef.current.length > 0);
  };

  const handleClearCanvas = () => {
    const canvas = sketchCanvasRef.current;
    if (!canvas) return;
    pushSnapshotForUndo();
    fillCanvasDarkBase(canvas);
  };

  const handleDownloadPosterPng = async () => {
    if (!posterFrameRef.current || isExportingPoster) return;
    setIsExportingPoster(true);

    try {
      const dataUrl = await toPng(posterFrameRef.current, {
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: "#040C08",
      });

      const anchor = document.createElement("a");
      anchor.download = `dilara-kurgu-posteri-${Date.now()}.png`;
      anchor.href = dataUrl;
      anchor.click();
    } catch {
      // İndirme engellenirse sessizce devam et
    } finally {
      setIsExportingPoster(false);
    }
  };

  return (
    <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
      {/* Sol Panel: Fırçalar, Başlık Düzenleme ve PNG İndirme */}
      <div className="space-y-4 rounded-2xl border border-bioluminescent/20 bg-obsidian/75 p-4 sm:p-5 lg:col-span-4">
        <div>
          <span className="font-mono text-[10px] tracking-[0.22em] text-bioluminescent uppercase">
            Fosforlu Işık Fırçaları
          </span>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {PHOSPHOR_BRUSHES.map((brush) => {
              const isSelected = brush.id === selectedBrushId;
              return (
                <button
                  key={brush.id}
                  type="button"
                  onClick={() => setSelectedBrushId(brush.id)}
                  className={`cursor-pointer flex items-center gap-2 rounded-xl border px-3 py-2 text-left font-mono text-xs transition-all ${
                    isSelected
                      ? "border-bioluminescent bg-bioluminescent/20 text-lily-ivory"
                      : "border-white/10 bg-forest-deep/60 text-moonlight-silver/75 hover:border-bioluminescent/40"
                  }`}
                >
                  {brush.isEraser ? (
                    <Eraser className="h-3.5 w-3.5 text-moonlight-silver" />
                  ) : (
                    <span
                      style={{
                        backgroundColor: brush.glowColor,
                        boxShadow: `0 0 10px ${brush.glowColor}`,
                      }}
                      className="h-3 w-3 rounded-full shrink-0"
                    />
                  )}
                  <span className="truncate">{brush.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <label className="block">
          <span className="font-mono text-[10px] tracking-wider text-moonlight-silver/70 uppercase">
            Kalem Kalınlığı ({brushSize.toFixed(1)}px · Tablet Basınç Duyarlı)
          </span>
          <input
            type="range"
            min={1.5}
            max={12}
            step={0.5}
            value={brushSize}
            onChange={(e) => setBrushSize(Number(e.target.value))}
            className="mt-1.5 w-full accent-emerald-400"
          />
        </label>

        <label className="block">
          <span className="font-mono text-[10px] tracking-wider text-moonlight-silver/70 uppercase">
            Poster Kurgu Başlığı
          </span>
          <input
            type="text"
            maxLength={56}
            value={posterTitle}
            onChange={(e) => setPosterTitle(e.target.value)}
            className="mt-1 w-full rounded-xl border border-champagne-gold/30 bg-forest-deep/85 px-3 py-2 font-serif text-base italic text-lily-ivory outline-none focus:border-champagne-gold"
          />
        </label>

        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            disabled={!canUndo}
            onClick={handleUndo}
            className="cursor-pointer flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-obsidian/70 px-3 py-2 font-mono text-xs text-moonlight-silver/85 hover:text-lily-ivory disabled:cursor-not-allowed disabled:opacity-35"
          >
            <Undo2 className="h-3.5 w-3.5" />
            Geri Al
          </button>

          <button
            type="button"
            onClick={handleClearCanvas}
            className="cursor-pointer flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-400/25 bg-rose-950/30 px-3 py-2 font-mono text-xs text-rose-200/85 hover:bg-rose-950/50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Temizle
          </button>
        </div>

        <button
          type="button"
          onClick={handleDownloadPosterPng}
          disabled={isExportingPoster}
          className="cursor-pointer w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-champagne-gold/55 bg-champagne-gold/20 px-4 py-3 font-mono text-xs font-medium tracking-wider text-champagne-gold transition-all hover:bg-champagne-gold/30 disabled:opacity-50"
        >
          <Download className="h-4 w-4" />
          {isExportingPoster
            ? "Poster İşleniyor..."
            : "PNG Kurgu Posteri İndir"}
        </button>
      </div>

      {/* Sağ Panel: İndirilebilir Çerçeveli Fosforlu Eskiz & Kurgu Posteri */}
      <div className="lg:col-span-8">
        <div
          ref={posterFrameRef}
          className="rounded-3xl border border-champagne-gold/35 bg-[#040C08] p-4 sm:p-5 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-bioluminescent/15 pb-2.5">
            <div>
              <span className="flex items-center gap-1 font-mono text-[9px] tracking-[0.26em] text-champagne-gold uppercase">
                <Sparkles className="h-3 w-3" />
                GECE ZAMBAĞI KURGU ARŞİVİ
              </span>
              <h3 className="mt-0.5 font-serif text-2xl italic text-lily-ivory">
                {posterTitle || "İsimsiz Gece Eskizi"}
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {activeStorySeed.cardBadges.slice(0, 2).map((badgeText) => (
                <span
                  key={badgeText}
                  className="rounded-full border border-bioluminescent/25 bg-emerald-950/50 px-2.5 py-0.5 font-mono text-[9px] text-jade-mist"
                >
                  {badgeText}
                </span>
              ))}
            </div>
          </div>

          {/* Karanlık Fosforlu Eskiz Tuvali */}
          <div className="overflow-hidden rounded-2xl border border-bioluminescent/25 bg-[#040C08]">
            <canvas
              ref={sketchCanvasRef}
              width={960}
              height={520}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              style={{ touchAction: "none" }}
              className="aspect-[960/520] w-full cursor-crosshair block"
            />
          </div>

          <p className="mt-3 font-serif text-xs italic leading-relaxed text-moonlight-silver/75">
            “{activeStorySeed.poeticSynopsis}”
          </p>
        </div>
      </div>
    </div>
  );
}
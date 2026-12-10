"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Download, Eraser, Feather, Stamp, Trash2, Undo2 } from "lucide-react";
import {
  SURREAL_ANATOMY_STAMPS,
  type SurrealStampKind,
} from "./surrealArtData";

type ArtMediumId =
  | "charcoal"
  | "fine-ink"
  | "emerald-watercolor"
  | "gold-leaf"
  | "eraser";

interface ArtMediumPreset {
  id: ArtMediumId;
  label: string;
  swatchHex: string;
}

const ART_MEDIA_PRESETS: readonly ArtMediumPreset[] = [
  { id: "charcoal", label: "Kömür Kalem", swatchHex: "#CBD5E1" },
  { id: "fine-ink", label: "Çini Mürekkep", swatchHex: "#FAFDF9" },
  { id: "emerald-watercolor", label: "Zümrüt Suluboya", swatchHex: "#34D399" },
  { id: "gold-leaf", label: "Altın Varak", swatchHex: "#D4AF37" },
  { id: "eraser", label: "Hamur Silgi", swatchHex: "#08120D" },
];

function drawAnatomicalStampOnCanvas(
  ctx: CanvasRenderingContext2D,
  stampKind: SurrealStampKind,
  x: number,
  y: number,
  scale: number,
  rotateDeg: number
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate((rotateDeg * Math.PI) / 180);
  ctx.scale(scale, scale);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (stampKind === "aquiline-nose") {
    // Belirgin Orta Kemerli Temiz Yan Profil Damgası
    ctx.strokeStyle = "#F1F5F9";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-18, -72);
    ctx.bezierCurveTo(-10, -52, -8, -34, -15, -20); // Derin burun kökü
    ctx.bezierCurveTo(-12, -12, 18, 0, 34, 18); // Belirgin orta kemer çıkıntısı
    ctx.bezierCurveTo(46, 32, 54, 48, 64, 61);
    ctx.bezierCurveTo(69, 68, 65, 76, 52, 79);
    ctx.bezierCurveTo(41, 82, 30, 81, 22, 81);
    ctx.bezierCurveTo(25, 89, 34, 95, 41, 101);
    ctx.bezierCurveTo(44, 105, 39, 112, 25, 115);
    ctx.stroke();

    // Doğal burun deliği
    ctx.fillStyle = "#34D399";
    ctx.beginPath();
    ctx.ellipse(41, 74, 8, 2.2, 0.1, 0, Math.PI * 2);
    ctx.fill();

    // Yandan kirpikli göz
    ctx.strokeStyle = "#FAFDF9";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-58, -16);
    ctx.quadraticCurveTo(-42, -26, -28, -22);
    ctx.stroke();
  } else if (stampKind === "surreal-eye") {
    ctx.strokeStyle = "#FAFDF9";
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(-54, 0);
    ctx.bezierCurveTo(-28, -28, 28, -28, 54, 0);
    ctx.bezierCurveTo(28, 26, -28, 26, -54, 0);
    ctx.stroke();

    ctx.strokeStyle = "rgba(212, 175, 55, 0.65)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-58, -5);
    ctx.bezierCurveTo(-28, -38, 28, -38, 58, -4);
    ctx.stroke();

    ctx.fillStyle = "rgba(52, 211, 153, 0.28)";
    ctx.strokeStyle = "#34D399";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#030906";
    ctx.beginPath();
    ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(-5, -5, 3, 0, Math.PI * 2);
    ctx.fill();
  } else if (stampKind === "parted-lips") {
    ctx.strokeStyle = "#E2E8F0";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-68, 0);
    ctx.bezierCurveTo(-42, -16, -20, -34, -6, -22);
    ctx.bezierCurveTo(-2, -19, 2, -19, 6, -22);
    ctx.bezierCurveTo(20, -34, 42, -16, 68, 0);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-68, 0);
    ctx.bezierCurveTo(-34, 42, 34, 42, 68, 0);
    ctx.stroke();

    ctx.strokeStyle = "#34D399";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, 4, 14, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#D4AF37";
    ctx.beginPath();
    ctx.arc(0, 4, 4.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (stampKind === "slender-fingers") {
    // 5 Parmaklı Dik Açık El (Avuç İçi Sürreal Göz Damgası — %100 net el silüeti)
    ctx.strokeStyle = "#E2E8F0";
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    // Sol bilekten başla -> Başparmak -> İşaret -> Orta -> Yüzük -> Serçe -> Sağ bilek
    ctx.moveTo(-22, 82);
    ctx.lineTo(-26, 48);
    ctx.quadraticCurveTo(-48, 32, -62, 6); // Başparmak dış
    ctx.quadraticCurveTo(-66, -6, -54, -8); // Başparmak ucu
    ctx.quadraticCurveTo(-40, -2, -32, 18); // Başparmak iç oyuğu
    ctx.lineTo(-30, -54); // İşaret parmağı sol
    ctx.quadraticCurveTo(-29, -66, -20, -66); // İşaret ucu
    ctx.quadraticCurveTo(-12, -66, -12, -54);
    ctx.lineTo(-11, -18);
    ctx.lineTo(-8, -74); // Orta parmak
    ctx.quadraticCurveTo(-7, -86, 2, -86);
    ctx.quadraticCurveTo(10, -86, 10, -74);
    ctx.lineTo(10, -18);
    ctx.lineTo(14, -64); // Yüzük parmağı
    ctx.quadraticCurveTo(15, -76, 24, -75);
    ctx.quadraticCurveTo(31, -74, 30, -62);
    ctx.lineTo(27, -12);
    ctx.lineTo(34, -44); // Serçe parmağı
    ctx.quadraticCurveTo(36, -54, 44, -52);
    ctx.quadraticCurveTo(50, -50, 48, -40);
    ctx.lineTo(40, 26); // Avuç sağ kenar
    ctx.quadraticCurveTo(36, 54, 24, 82); // Sağ bilek
    ctx.stroke();

    // Avuç İçi Sürreal Göz ve Kirpikler
    ctx.strokeStyle = "#34D399";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-22, 22);
    ctx.quadraticCurveTo(4, 4, 30, 22);
    ctx.quadraticCurveTo(4, 40, -22, 22);
    ctx.stroke();

    ctx.fillStyle = "#D4AF37";
    ctx.beginPath();
    ctx.arc(4, 22, 7.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#040B08";
    ctx.beginPath();
    ctx.arc(4, 22, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export default function SurrealSketchbook() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const undoSnapshotsRef = useRef<ImageData[]>([]);

  const [interactionMode, setInteractionMode] = useState<"draw" | "stamp">(
    "draw"
  );
  const [selectedMedium, setSelectedMedium] = useState<ArtMediumId>("charcoal");
  const [selectedStamp, setSelectedStamp] =
    useState<SurrealStampKind>("aquiline-nose");
  const [strokeSize, setStrokeSize] = useState<number>(4);
  const [stampScale, setStampScale] = useState<number>(1.05);
  const [stampRotateDeg, setStampRotateDeg] = useState<number>(0);
  const [canUndo, setCanUndo] = useState<boolean>(false);

  const pointerStrokeRef = useRef<{
    isDrawing: boolean;
    lastX: number;
    lastY: number;
  }>({
    isDrawing: false,
    lastX: 0,
    lastY: 0,
  });

  const resetDarkPaperSurface = useCallback((canvas: HTMLCanvasElement) => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = "#07110C";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "rgba(212, 175, 55, 0.16)";
    ctx.lineWidth = 1;
    ctx.strokeRect(18, 18, canvas.width - 36, canvas.height - 36);
    ctx.restore();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    resetDarkPaperSurface(canvas);
    undoSnapshotsRef.current = [];
    setCanUndo(false);
  }, [resetDarkPaperSurface]);

  const saveUndoSnapshot = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const snap = ctx.getImageData(0, 0, canvas.width, canvas.height);
    undoSnapshotsRef.current = [...undoSnapshotsRef.current.slice(-14), snap];
    setCanUndo(true);
  };

  const getCanvasPoint = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const canvas = event.currentTarget;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / Math.max(1, rect.width);
    const scaleY = canvas.height / Math.max(1, rect.height);
    const pressure =
      event.pointerType === "pen" && event.pressure > 0
        ? 0.45 + event.pressure * 1.15
        : 1;

    return {
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY,
      pressure,
    };
  };

  const handleCanvasPointerDown = (
    event: ReactPointerEvent<HTMLCanvasElement>
  ) => {
    event.preventDefault();
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    saveUndoSnapshot();
    const { x, y } = getCanvasPoint(event);

    if (interactionMode === "stamp") {
      drawAnatomicalStampOnCanvas(
        ctx,
        selectedStamp,
        x,
        y,
        stampScale,
        stampRotateDeg
      );
      return;
    }

    event.currentTarget.setPointerCapture(event.pointerId);
    pointerStrokeRef.current = {
      isDrawing: true,
      lastX: x,
      lastY: y,
    };
  };

  const handleCanvasPointerMove = (
    event: ReactPointerEvent<HTMLCanvasElement>
  ) => {
    if (interactionMode !== "draw" || !pointerStrokeRef.current.isDrawing) {
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const { x, y, pressure } = getCanvasPoint(event);
    const { lastX, lastY } = pointerStrokeRef.current;

    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (selectedMedium === "charcoal") {
      ctx.strokeStyle = "rgba(216, 228, 221, 0.55)";
      ctx.lineWidth = strokeSize * 1.15 * pressure;
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(x, y);
      ctx.stroke();

      for (let grain = 0; grain < 4; grain += 1) {
        const jx = (Math.random() - 0.5) * strokeSize * 1.8;
        const jy = (Math.random() - 0.5) * strokeSize * 1.8;
        ctx.fillStyle = "rgba(226, 232, 240, 0.34)";
        ctx.fillRect(x + jx, y + jy, 1.4, 1.4);
      }
    } else if (selectedMedium === "fine-ink") {
      ctx.strokeStyle = "#FAFDF9";
      ctx.lineWidth = Math.max(1, strokeSize * 0.65 * pressure);
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else if (selectedMedium === "emerald-watercolor") {
      ctx.strokeStyle = "rgba(52, 211, 153, 0.14)";
      ctx.shadowColor = "#34D399";
      ctx.shadowBlur = 16;
      ctx.lineWidth = strokeSize * 4.2 * pressure;
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else if (selectedMedium === "gold-leaf") {
      ctx.strokeStyle = "#FDE68A";
      ctx.shadowColor = "#D4AF37";
      ctx.shadowBlur = 8;
      ctx.lineWidth = strokeSize * 0.9 * pressure;
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.strokeStyle = "#07110C";
      ctx.lineWidth = strokeSize * 4.5 * pressure;
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(x, y);
      ctx.stroke();
    }

    ctx.restore();
    pointerStrokeRef.current = {
      isDrawing: true,
      lastX: x,
      lastY: y,
    };
  };

  const handleCanvasPointerUp = (
    event: ReactPointerEvent<HTMLCanvasElement>
  ) => {
    if (!pointerStrokeRef.current.isDrawing) return;
    pointerStrokeRef.current.isDrawing = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleUndo = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || undoSnapshotsRef.current.length === 0) return;

    const prevSnap = undoSnapshotsRef.current.pop();
    if (prevSnap) {
      ctx.putImageData(prevSnap, 0, 0);
    }
    setCanUndo(undoSnapshotsRef.current.length > 0);
  };

  const handleClearAll = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    saveUndoSnapshot();
    resetDarkPaperSurface(canvas);
  };

  const handleDownloadArtwork = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL("image/png");
    const anchor = document.createElement("a");
    anchor.download = `dilara-surreal-eskiz-${Date.now()}.png`;
    anchor.href = dataUrl;
    anchor.click();
  };

  return (
    <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
      <div className="space-y-4 rounded-2xl border border-bioluminescent/20 bg-obsidian/75 p-4 lg:col-span-4">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setInteractionMode("draw")}
            className={`cursor-pointer inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 font-mono text-xs transition-all ${
              interactionMode === "draw"
                ? "border-bioluminescent bg-bioluminescent/20 text-lily-ivory"
                : "border-white/10 bg-forest-deep/60 text-moonlight-silver/70"
            }`}
          >
            <Feather className="h-3.5 w-3.5" />
            Serbest Çizim
          </button>

          <button
            type="button"
            onClick={() => setInteractionMode("stamp")}
            className={`cursor-pointer inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 font-mono text-xs transition-all ${
              interactionMode === "stamp"
                ? "border-champagne-gold bg-champagne-gold/20 text-champagne-gold"
                : "border-white/10 bg-forest-deep/60 text-moonlight-silver/70"
            }`}
          >
            <Stamp className="h-3.5 w-3.5" />
            Anatomik Damga
          </button>
        </div>

        {interactionMode === "draw" ? (
          <div className="space-y-3">
            <span className="block font-mono text-[10px] tracking-[0.2em] text-bioluminescent uppercase">
              Sanat Malzemesi Seç
            </span>
            <div className="grid grid-cols-2 gap-2">
              {ART_MEDIA_PRESETS.map((medium) => (
                <button
                  key={medium.id}
                  type="button"
                  onClick={() => setSelectedMedium(medium.id)}
                  className={`cursor-pointer flex items-center gap-2 rounded-xl border px-3 py-2 text-left font-mono text-xs transition-all ${
                    selectedMedium === medium.id
                      ? "border-bioluminescent bg-bioluminescent/20 text-lily-ivory"
                      : "border-white/10 bg-obsidian/60 text-moonlight-silver/75"
                  }`}
                >
                  {medium.id === "eraser" ? (
                    <Eraser className="h-3.5 w-3.5 text-moonlight-silver" />
                  ) : (
                    <span
                      style={{ backgroundColor: medium.swatchHex }}
                      className="h-3 w-3 shrink-0 rounded-full"
                    />
                  )}
                  <span className="truncate">{medium.label}</span>
                </button>
              ))}
            </div>

            <label className="block pt-1">
              <span className="font-mono text-[10px] text-moonlight-silver/70 uppercase">
                Uç Kalınlığı ({strokeSize}px)
              </span>
              <input
                type="range"
                min={1.5}
                max={12}
                step={0.5}
                value={strokeSize}
                onChange={(e) => setStrokeSize(Number(e.target.value))}
                className="mt-1 w-full accent-emerald-400"
              />
            </label>
          </div>
        ) : (
          <div className="space-y-3">
            <span className="block font-mono text-[10px] tracking-[0.2em] text-champagne-gold uppercase">
              Tuvale Dokunarak Damgala
            </span>
            <div className="grid grid-cols-2 gap-2">
              {SURREAL_ANATOMY_STAMPS.map((stamp) => (
                <button
                  key={stamp.id}
                  type="button"
                  onClick={() => setSelectedStamp(stamp.id)}
                  className={`cursor-pointer rounded-xl border px-3 py-2 text-left transition-all ${
                    selectedStamp === stamp.id
                      ? "border-champagne-gold bg-champagne-gold/20 text-lily-ivory"
                      : "border-white/10 bg-obsidian/60 text-moonlight-silver/75"
                  }`}
                >
                  <span className="block font-mono text-xs font-medium">
                    {stamp.label}
                  </span>
                  <span className="block font-sans text-[10px] text-moonlight-silver/55">
                    {stamp.subtitle}
                  </span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <label className="block">
                <span className="font-mono text-[9px] text-moonlight-silver/65 uppercase">
                  Boyut ({Math.round(stampScale * 100)}%)
                </span>
                <input
                  type="range"
                  min={0.6}
                  max={1.8}
                  step={0.05}
                  value={stampScale}
                  onChange={(e) => setStampScale(Number(e.target.value))}
                  className="mt-1 w-full accent-amber-400"
                />
              </label>

              <label className="block">
                <span className="font-mono text-[9px] text-moonlight-silver/65 uppercase">
                  Açı ({stampRotateDeg}°)
                </span>
                <input
                  type="range"
                  min={-45}
                  max={45}
                  step={5}
                  value={stampRotateDeg}
                  onChange={(e) => setStampRotateDeg(Number(e.target.value))}
                  className="mt-1 w-full accent-emerald-400"
                />
              </label>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2 border-t border-white/10 pt-3">
          <button
            type="button"
            disabled={!canUndo}
            onClick={handleUndo}
            className="cursor-pointer flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-obsidian/70 px-3 py-2 font-mono text-xs text-moonlight-silver/85 hover:text-lily-ivory disabled:opacity-35"
          >
            <Undo2 className="h-3.5 w-3.5" />
            Geri Al
          </button>

          <button
            type="button"
            onClick={handleClearAll}
            className="cursor-pointer flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-400/25 bg-rose-950/30 px-3 py-2 font-mono text-xs text-rose-200/85 hover:bg-rose-950/50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Temizle
          </button>
        </div>

        <button
          type="button"
          onClick={handleDownloadArtwork}
          className="cursor-pointer w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-champagne-gold/55 bg-champagne-gold/20 px-4 py-2.5 font-mono text-xs font-medium tracking-wider text-champagne-gold hover:bg-champagne-gold/30"
        >
          <Download className="h-4 w-4" />
          Eskiz Tablosunu PNG İndir
        </button>
      </div>

      <div className="lg:col-span-8">
        <div className="overflow-hidden rounded-3xl border border-champagne-gold/30 bg-[#07110C] shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
          <canvas
            ref={canvasRef}
            width={920}
            height={540}
            onPointerDown={handleCanvasPointerDown}
            onPointerMove={handleCanvasPointerMove}
            onPointerUp={handleCanvasPointerUp}
            onPointerCancel={handleCanvasPointerUp}
            style={{ touchAction: "none" }}
            className={`block aspect-[920/540] w-full ${
              interactionMode === "stamp" ? "cursor-copy" : "cursor-crosshair"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
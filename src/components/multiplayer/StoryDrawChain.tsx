"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { toPng } from "html-to-image";
import {
  CheckCircle2,
  Download,
  Eraser,
  RotateCcw,
  Send,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  STORY_STARTER_SUGGESTIONS,
  type ChaosCardCode,
} from "@/data/multiplayerLexicon";
import type {
  GuildRoomState,
  SharedStrokePoint,
} from "@/hooks/usePeerMultiplayer";
import CanvasColorPalette from "./CanvasColorPalette";

interface LocalTimedStroke {
  colorHex: string;
  width: number;
  createdAtMs: number;
  points: SharedStrokePoint[];
}

export interface StoryDrawChainProps {
  roomState: GuildRoomState;
  myPeerId: string;
  isHost: boolean;
  isVipFounder: boolean;
  onSubmitStep: (step: number, bookIndex: number, payload: string) => void;
  onReturnToLobby: () => void;
}

export default function StoryDrawChain({
  roomState,
  myPeerId,
  isHost,
  isVipFounder,
  onSubmitStep,
  onReturnToLobby,
}: StoryDrawChainProps) {
  const [textDraft, setTextDraft] = useState<string>("");
  const [brushHex, setBrushHex] = useState<string>("#34D399");
  const [brushWidth, setBrushWidth] = useState<number>(4.5);
  const [isEraser, setIsEraser] = useState<boolean>(false);
  const [submittedForStep, setSubmittedForStep] = useState<number | null>(null);
  const [isExportingArchive, setIsExportingArchive] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const archiveExportRef = useRef<HTMLDivElement | null>(null);
  const completedStrokesRef = useRef<LocalTimedStroke[]>([]);
  const activePointsRef = useRef<SharedStrokePoint[]>([]);
  const spotlightCursorRef = useRef<{ x: number; y: number }>({
    x: 360,
    y: 170,
  });

  // Rastgele karıştırılmış dairesel halka üzerinden geri dönmeyen hedef defter hesabı (#6)
  const ringOrder =
    roomState.storyChainOrderPeerIds.length > 0
      ? roomState.storyChainOrderPeerIds
      : roomState.players.map((p) => p.peerId);

  const ringLength = Math.max(1, ringOrder.length);
  const myRingIndex = Math.max(0, ringOrder.indexOf(myPeerId));
  const currentStep = roomState.storyRoundStep;
  const totalSteps = roomState.storyTotalSteps || 3;

  // b = ((k - s) mod N + N) mod N -> Kitap b, s adımında ring[(b + s) mod N] oyuncusuna gider!
  const targetBookIndex =
    (((myRingIndex - currentStep) % ringLength) + ringLength) % ringLength;
  const targetBook = roomState.storyBooks[targetBookIndex];

  const isDrawingStep = currentStep % 2 === 1;
  const previousEntry =
    currentStep > 0
      ? targetBook?.entries.find((e) => e.stepIndex === currentStep - 1) ?? null
      : null;

  useEffect(() => {
    setSubmittedForStep(null);
    setTextDraft("");
    setIsEraser(false);
    completedStrokesRef.current = [];
    activePointsRef.current = [];
  }, [currentStep, roomState.stage]);

  // Çizim adımlarında 5 Kaos Kartını (HAYALET 1.5sn solma & KARANLIK fener) canlı işleyen döngü
  useEffect(() => {
    if (!isDrawingStep || roomState.stage !== "playing") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;

    const renderLoop = () => {
      const now = Date.now();
      ctx.fillStyle = "#040C08";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const isDarkChaos = roomState.activeChaosCard === "KARANLIK";
      const isGhostChaos = roomState.activeChaosCard === "HAYALET";

      if (isDarkChaos) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(
          spotlightCursorRef.current.x,
          spotlightCursorRef.current.y,
          75,
          0,
          Math.PI * 2
        );
        ctx.clip();
      }

      const drawSingle = (stroke: LocalTimedStroke, ignoreGhost: boolean) => {
        if (
          !ignoreGhost &&
          isGhostChaos &&
          now - stroke.createdAtMs > 1500
        ) {
          return;
        }
        if (stroke.points.length < 2) return;

        ctx.save();
        ctx.strokeStyle = stroke.colorHex;
        ctx.lineWidth = stroke.width;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        if (isVipFounder && stroke.colorHex !== "#040C08") {
          ctx.shadowColor = stroke.colorHex;
          ctx.shadowBlur = 8;
        }
        ctx.beginPath();
        ctx.moveTo(stroke.points[0]!.x, stroke.points[0]!.y);
        for (let i = 1; i < stroke.points.length; i += 1) {
          ctx.lineTo(stroke.points[i]!.x, stroke.points[i]!.y);
        }
        ctx.stroke();
        ctx.restore();
      };

      completedStrokesRef.current.forEach((s) => drawSingle(s, false));

      if (activePointsRef.current.length > 1) {
        drawSingle(
          {
            colorHex: isEraser ? "#040C08" : brushHex,
            width: isEraser ? brushWidth * 3.5 : brushWidth,
            createdAtMs: now,
            points: activePointsRef.current,
          },
          true
        );
      }

      if (isDarkChaos) {
        ctx.restore();
        ctx.strokeStyle = "rgba(192, 132, 252, 0.4)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(
          spotlightCursorRef.current.x,
          spotlightCursorRef.current.y,
          75,
          0,
          Math.PI * 2
        );
        ctx.stroke();
      }

      animId = window.requestAnimationFrame(renderLoop);
    };

    animId = window.requestAnimationFrame(renderLoop);
    return () => {
      window.cancelAnimationFrame(animId);
    };
  }, [
    brushHex,
    brushWidth,
    isDrawingStep,
    isEraser,
    isVipFounder,
    roomState.activeChaosCard,
    roomState.stage,
  ]);

  const applyChaosTransform = (
    rawX: number,
    rawY: number,
    width: number,
    height: number,
    chaos: ChaosCardCode | null
  ): SharedStrokePoint => {
    let x = chaos === "AYNA" ? width - rawX : rawX;
    let y = chaos === "AYNA" ? height - rawY : rawY;

    if (chaos === "DEPREM") {
      x += (Math.random() - 0.5) * 15;
      y += (Math.random() - 0.5) * 15;
    }
    return { x: Math.round(x), y: Math.round(y) };
  };

  const handleCanvasDown = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    event.preventDefault();
    const canvas = event.currentTarget;
    canvas.setPointerCapture(event.pointerId);
    const rect = canvas.getBoundingClientRect();
    const rx =
      ((event.clientX - rect.left) / Math.max(1, rect.width)) * canvas.width;
    const ry =
      ((event.clientY - rect.top) / Math.max(1, rect.height)) * canvas.height;
    spotlightCursorRef.current = { x: rx, y: ry };

    const pt = applyChaosTransform(
      rx,
      ry,
      canvas.width,
      canvas.height,
      roomState.activeChaosCard
    );
    activePointsRef.current = [pt];
  };

  const handleCanvasMove = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const canvas = event.currentTarget;
    const rect = canvas.getBoundingClientRect();
    const rx =
      ((event.clientX - rect.left) / Math.max(1, rect.width)) * canvas.width;
    const ry =
      ((event.clientY - rect.top) / Math.max(1, rect.height)) * canvas.height;
    spotlightCursorRef.current = { x: rx, y: ry };

    if (activePointsRef.current.length === 0) return;
    const pt = applyChaosTransform(
      rx,
      ry,
      canvas.width,
      canvas.height,
      roomState.activeChaosCard
    );
    activePointsRef.current.push(pt);
  };

  const handleCanvasUp = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (activePointsRef.current.length > 1) {
      completedStrokesRef.current.push({
        colorHex: isEraser ? "#040C08" : brushHex,
        width: isEraser ? brushWidth * 3.5 : brushWidth,
        createdAtMs: Date.now(),
        points: [...activePointsRef.current],
      });
    }
    activePointsRef.current = [];

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleClearDrawing = () => {
    completedStrokesRef.current = [];
    activePointsRef.current = [];
  };

  const handleTextSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = textDraft.trim();
    if (!trimmed) return;
    setSubmittedForStep(currentStep);
    onSubmitStep(currentStep, targetBookIndex, trimmed);
  };

  const handleDrawingSubmit = () => {
    // Gönderirken HAYALET/KARANLIK maskesini kaldırıp tam çizimi temiz bir tuvalden dışa aktarır
    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = 720;
    exportCanvas.height = 340;
    const ctx = exportCanvas.getContext("2d");

    if (ctx) {
      ctx.fillStyle = "#040C08";
      ctx.fillRect(0, 0, 720, 340);
      completedStrokesRef.current.forEach((stroke) => {
        if (stroke.points.length < 2) return;
        ctx.strokeStyle = stroke.colorHex;
        ctx.lineWidth = stroke.width;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(stroke.points[0]!.x, stroke.points[0]!.y);
        for (let i = 1; i < stroke.points.length; i += 1) {
          ctx.lineTo(stroke.points[i]!.x, stroke.points[i]!.y);
        }
        ctx.stroke();
      });
    }

    const dataUrl = exportCanvas.toDataURL("image/png");
    setSubmittedForStep(currentStep);
    onSubmitStep(currentStep, targetBookIndex, dataUrl);
  };

  const handleDownloadStoryArchive = async () => {
    if (!archiveExportRef.current || isExportingArchive) return;
    setIsExportingArchive(true);
    try {
      const pngUrl = await toPng(archiveExportRef.current, {
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: "#040B08",
      });
      const anchor = document.createElement("a");
      anchor.download = `zambak-hikaye-arsivi-${roomState.roomCode}.png`;
      anchor.href = pngUrl;
      anchor.click();
    } catch {
      // Engellenirse sessiz geç
    } finally {
      setIsExportingArchive(false);
    }
  };

  // --- OYUN SONU: TÜM ADIMLARIYLA RESİMLİ HİKAYE ARŞİVİ ---
  if (roomState.stage === "results") {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-serif text-2xl italic text-lily-ivory">
            Ekibin Resimli Kaos Hikaye Arşivi ({totalSteps} Tur)
          </h3>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadStoryArchive}
              disabled={isExportingArchive}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-champagne-gold bg-champagne-gold/20 px-4 py-2 font-mono text-xs text-champagne-gold hover:bg-champagne-gold/30"
            >
              <Download className="h-4 w-4" />
              {isExportingArchive ? "Hazırlanıyor..." : "PNG Kolajı İndir"}
            </button>

            {isHost && (
              <button
                type="button"
                onClick={onReturnToLobby}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-bioluminescent/50 bg-bioluminescent/15 px-4 py-2 font-mono text-xs text-lily-ivory"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Lobiye Dön
              </button>
            )}
          </div>
        </div>

        <div
          ref={archiveExportRef}
          className="grid grid-cols-1 gap-4 rounded-3xl border border-champagne-gold/35 bg-[#040B08] p-5 md:grid-cols-2"
        >
          {roomState.storyBooks.map((book, idx) => (
            <div
              key={`${book.ownerPeerId}-${idx}`}
              className="space-y-3 rounded-2xl border border-bioluminescent/25 bg-obsidian/90 p-4"
            >
              <span className="font-mono text-[10px] tracking-[0.2em] text-champagne-gold uppercase">
                Hikaye Defteri #{idx + 1} · Başlatan: {book.ownerName}
              </span>

              {book.entries.map((entry) =>
                entry.kind === "text" ? (
                  <p
                    key={`e-${entry.stepIndex}`}
                    className="rounded-xl border border-white/10 bg-forest-deep/70 p-3 font-serif text-sm italic text-lily-ivory"
                  >
                    <span className="block font-mono text-[9px] not-italic text-bioluminescent">
                      Tur {entry.stepIndex + 1} · Yazan: {entry.authorName}
                    </span>
                    “{entry.content}”
                  </p>
                ) : (
                  <div
                    key={`e-${entry.stepIndex}`}
                    className="overflow-hidden rounded-xl border border-white/15"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={entry.content}
                      alt={`${entry.authorName} çizimi`}
                      className="w-full object-cover"
                    />
                    <span className="block bg-obsidian px-2.5 py-1 font-mono text-[9px] text-champagne-gold">
                      Tur {entry.stepIndex + 1} · Çizen: {entry.authorName}
                    </span>
                  </div>
                )
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (submittedForStep === currentStep) {
    return (
      <div className="rounded-3xl border border-bioluminescent/30 bg-obsidian/80 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-bioluminescent" />
        <h4 className="mt-3 font-serif text-2xl italic text-lily-ivory">
          Gönderildi! Diğer oyuncuların turu tamamlaması bekleniyor...
        </h4>
        <p className="mt-1 font-mono text-xs text-champagne-gold">
          Tur {currentStep + 1}/{totalSteps} · Tamamlanan:{" "}
          {roomState.storySubmissionsCount}/{ringLength}
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-bioluminescent/25 bg-obsidian/85 p-5">
      {!isDrawingStep ? (
        <form onSubmit={handleTextSubmit} className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs text-bioluminescent uppercase">
              Tur {currentStep + 1}/{totalSteps} ·{" "}
              {currentStep === 0
                ? "Kurgu Başlangıcı Yaz"
                : "Çizime Bakarak Hikayenin Devamını Yaz!"}
            </span>

            {currentStep === 0 && (
              <button
                type="button"
                onClick={() => {
                  const pick =
                    STORY_STARTER_SUGGESTIONS[
                      Math.floor(
                        Math.random() * STORY_STARTER_SUGGESTIONS.length
                      )
                    ]!;
                  setTextDraft(pick);
                }}
                className="cursor-pointer inline-flex items-center gap-1 font-mono text-[10px] text-champagne-gold hover:underline"
              >
                <Sparkles className="h-3 w-3" />
                İlham Cümlesi Ver
              </button>
            )}
          </div>

          {currentStep > 0 && previousEntry?.kind === "drawing" && (
            <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-bioluminescent/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previousEntry.content}
                alt="Önceki tur çizimi"
                className="w-full object-cover"
              />
            </div>
          )}

          <textarea
            rows={2}
            maxLength={160}
            value={textDraft}
            onChange={(e) => setTextDraft(e.target.value)}
            placeholder={
              currentStep === 0
                ? "Absürt veya dramatik bir başlangıç cümlesi yaz..."
                : "Bu çizimde sence ne yaşanıyor? Cümleye dök..."
            }
            className="w-full rounded-2xl border border-white/15 bg-forest-deep/85 p-3.5 font-serif text-base text-lily-ivory outline-none focus:border-bioluminescent"
          />

          <button
            type="submit"
            className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-champagne-gold bg-champagne-gold/20 px-5 py-2.5 font-mono text-xs text-champagne-gold hover:bg-champagne-gold/30"
          >
            <Send className="h-3.5 w-3.5" />
            Sıradaki Oyuncuya Gönder →
          </button>
        </form>
      ) : (
        <div className="space-y-3">
          <div className="rounded-2xl border border-champagne-gold/35 bg-forest-deep/75 p-3">
            <span className="font-mono text-[10px] text-champagne-gold uppercase">
              Tur {currentStep + 1}/{totalSteps} · Bu Cümlenin Resmini Çiz:
            </span>
            <p className="mt-0.5 font-serif text-lg italic text-lily-ivory">
              “{previousEntry?.content ?? "Gece yarısı sürprizi"}”
            </p>
          </div>

          {/* Çizim Telefonunda HERKESTE Tam #HEX Renk Paleti (#5) */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-obsidian/70 p-2.5">
            <CanvasColorPalette
              selectedColor={brushHex}
              allowAllHexColors={true}
              onSelectColor={(hex) => {
                setBrushHex(hex);
                setIsEraser(false);
              }}
            />

            <div className="flex items-center gap-2">
              <input
                type="range"
                min={2}
                max={14}
                step={1}
                value={brushWidth}
                onChange={(e) => setBrushWidth(Number(e.target.value))}
                title="Kalem kalınlığı"
                className="w-20 accent-emerald-400"
              />

              <button
                type="button"
                onClick={() => setIsEraser((prev) => !prev)}
                className={`cursor-pointer inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 font-mono text-xs ${
                  isEraser
                    ? "border-champagne-gold bg-champagne-gold/20 text-champagne-gold"
                    : "border-white/15 text-moonlight-silver/80"
                }`}
              >
                <Eraser className="h-3.5 w-3.5" />
                Silgi
              </button>

              <button
                type="button"
                onClick={handleClearDrawing}
                className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-white/15 px-2.5 py-1.5 font-mono text-xs text-moonlight-silver/80"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Temizle
              </button>

              <button
                type="button"
                onClick={handleDrawingSubmit}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-bioluminescent bg-bioluminescent/20 px-4 py-1.5 font-mono text-xs text-lily-ivory"
              >
                <Send className="h-3.5 w-3.5" />
                Gönder
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#040C08]">
            <canvas
              ref={canvasRef}
              width={720}
              height={340}
              onPointerDown={handleCanvasDown}
              onPointerMove={handleCanvasMove}
              onPointerUp={handleCanvasUp}
              onPointerCancel={handleCanvasUp}
              style={{ touchAction: "none" }}
              className="block aspect-[720/340] w-full cursor-crosshair"
            />
          </div>
        </div>
      )}
    </div>
  );
}
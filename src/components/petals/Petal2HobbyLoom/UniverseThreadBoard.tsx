"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  Link2,
  LocateFixed,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  UserPlus,
  X,
} from "lucide-react";
import {
  useSanctuaryStore,
  type UniverseCharacterNode,
  type UniverseFateThread,
} from "@/store/useSanctuaryStore";

const CHARACTER_PALETTE_SWATCHES: readonly { hex: string; name: string }[] = [
  { hex: "#34D399", name: "Zümrüt" },
  { hex: "#D4AF37", name: "Altın" },
  { hex: "#FB7185", name: "Kızıl" },
  { hex: "#38BDF8", name: "Gece Mavisi" },
  { hex: "#C084FC", name: "Gotik Mor" },
];

const CARD_WIDTH = 188;
const CARD_HEIGHT = 96;
const CARD_HALF_WIDTH = CARD_WIDTH / 2;
const CARD_HALF_HEIGHT = CARD_HEIGHT / 2;

const MIN_ZOOM = 0.25;
const MAX_ZOOM = 2.4;

interface CameraTransform {
  panX: number;
  panY: number;
  zoom: number;
}

function clampZoom(value: number): number {
  return Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, value));
}

export default function UniverseThreadBoard() {
  const universeNodes = useSanctuaryStore((s) => s.universeNodes);
  const universeThreads = useSanctuaryStore((s) => s.universeThreads);
  const setUniverseNodes = useSanctuaryStore((s) => s.setUniverseNodes);
  const setUniverseThreads = useSanctuaryStore((s) => s.setUniverseThreads);

  const boardViewportRef = useRef<HTMLDivElement | null>(null);
  const universeNodesRef = useRef<UniverseCharacterNode[]>(universeNodes);

  useEffect(() => {
    universeNodesRef.current = universeNodes;
  }, [universeNodes]);

  // Sonsuz Tuval Kamera Durumu (panX, panY, zoom)
  const [camera, setCamera] = useState<CameraTransform>({
    panX: 40,
    panY: 30,
    zoom: 1,
  });
  const cameraRef = useRef<CameraTransform>(camera);

  useEffect(() => {
    cameraRef.current = camera;
  }, [camera]);

  const [isExpandedCanvas, setIsExpandedCanvas] = useState<boolean>(false);
  const [isPanningCanvas, setIsPanningCanvas] = useState<boolean>(false);

  // Yeni karakter formu
  const [newCharName, setNewCharName] = useState<string>("");
  const [newCharArchetype, setNewCharArchetype] = useState<string>("");
  const [newCharNote, setNewCharNote] = useState<string>("");
  const [newCharColor, setNewCharColor] = useState<string>("#34D399");

  // Kader ipi formu
  const [sourceLinkNodeId, setSourceLinkNodeId] = useState<string>("");
  const [targetLinkNodeId, setTargetLinkNodeId] = useState<string>("");
  const [threadType, setThreadType] = useState<
    "emerald-soul" | "crimson-tension"
  >("emerald-soul");
  const [threadLabel, setThreadLabel] = useState<string>("Gizli İttifak");

  // Çoklu dokunuş (2 parmak pinch-to-zoom), boş alan kaydırma (pan) ve kart sürükleme durumu
  const activePointersRef = useRef<Map<number, { x: number; y: number }>>(
    new Map()
  );

  const pinchStateRef = useRef<{
    active: boolean;
    prevDistance: number;
    prevMidX: number;
    prevMidY: number;
  }>({
    active: false,
    prevDistance: 0,
    prevMidX: 0,
    prevMidY: 0,
  });

  const panDragRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startClientX: number;
    startClientY: number;
    originPanX: number;
    originPanY: number;
  }>({
    active: false,
    pointerId: null,
    startClientX: 0,
    startClientY: 0,
    originPanX: 0,
    originPanY: 0,
  });

  const cardDragRef = useRef<{
    nodeId: string | null;
    pointerId: number | null;
    startClientX: number;
    startClientY: number;
    originWorldX: number;
    originWorldY: number;
  }>({
    nodeId: null,
    pointerId: null,
    startClientX: 0,
    startClientY: 0,
    originWorldX: 0,
    originWorldY: 0,
  });

  /**
   * Belirli bir ekran/tuval noktası (focalX, focalY) etrafında kaymasız zoom uygular.
   */
  const zoomAroundViewportPoint = useCallback(
    (nextZoomRaw: number, focalViewportX: number, focalViewportY: number) => {
      setCamera((prev) => {
        const nextZoom = clampZoom(nextZoomRaw);
        const scaleRatio = nextZoom / prev.zoom;
        const nextPanX =
          focalViewportX - (focalViewportX - prev.panX) * scaleRatio;
        const nextPanY =
          focalViewportY - (focalViewportY - prev.panY) * scaleRatio;

        return {
          panX: nextPanX,
          panY: nextPanY,
          zoom: Number(nextZoom.toFixed(3)),
        };
      });
    },
    []
  );

  // Mouse tekerleği (Wheel) ve Trackpad kıstırma ile yakınlaştırma/uzaklaştırma (dış sayfa kaymasını engeller)
  useEffect(() => {
    const viewportEl = boardViewportRef.current;
    if (!viewportEl) return;

    const handleNativeWheel = (event: WheelEvent) => {
      event.preventDefault();
      event.stopPropagation();

      const rect = viewportEl.getBoundingClientRect();
      const focalX = event.clientX - rect.left;
      const focalY = event.clientY - rect.top;

      const sensitivity = event.ctrlKey ? 0.0045 : 0.0015;
      const zoomFactor = Math.exp(-event.deltaY * sensitivity);
      const targetZoom = cameraRef.current.zoom * zoomFactor;

      zoomAroundViewportPoint(targetZoom, focalX, focalY);
    };

    viewportEl.addEventListener("wheel", handleNativeWheel, { passive: false });
    return () => {
      viewportEl.removeEventListener("wheel", handleNativeWheel);
    };
  }, [zoomAroundViewportPoint]);

  /**
   * Tüm karakter ağını hesaplayıp ekrana sığacak şekilde ortalar.
   */
  const handleFitEntireNetwork = useCallback(() => {
    const viewportEl = boardViewportRef.current;
    const nodes = universeNodesRef.current;
    if (!viewportEl || nodes.length === 0) {
      setCamera({ panX: 40, panY: 30, zoom: 1 });
      return;
    }

    const rect = viewportEl.getBoundingClientRect();
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    nodes.forEach((n) => {
      minX = Math.min(minX, n.x);
      minY = Math.min(minY, n.y);
      maxX = Math.max(maxX, n.x + CARD_WIDTH);
      maxY = Math.max(maxY, n.y + CARD_HEIGHT);
    });

    const padding = 56;
    const worldSpanW = Math.max(240, maxX - minX + padding * 2);
    const worldSpanH = Math.max(180, maxY - minY + padding * 2);

    const fittedZoom = clampZoom(
      Math.min(rect.width / worldSpanW, rect.height / worldSpanH, 1.15)
    );

    const worldCenterX = (minX + maxX) * 0.5;
    const worldCenterY = (minY + maxY) * 0.5;

    setCamera({
      panX: rect.width * 0.5 - worldCenterX * fittedZoom,
      panY: rect.height * 0.5 - worldCenterY * fittedZoom,
      zoom: Number(fittedZoom.toFixed(3)),
    });
  }, []);

  const handleStepZoomButton = (direction: 1 | -1) => {
    const viewportEl = boardViewportRef.current;
    const rect = viewportEl?.getBoundingClientRect();
    const cx = rect ? rect.width * 0.5 : 320;
    const cy = rect ? rect.height * 0.5 : 210;
    zoomAroundViewportPoint(
      cameraRef.current.zoom * (direction > 0 ? 1.22 : 0.82),
      cx,
      cy
    );
  };

  // Yeni karakteri o an bakılan kameranın tam merkezine ekler
  const handleAddCharacter = (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = newCharName.trim();
    if (!trimmedName) return;

    const rect = boardViewportRef.current?.getBoundingClientRect();
    const viewW = rect?.width ?? 640;
    const viewH = rect?.height ?? 420;
    const cam = cameraRef.current;

    const jitter = ((universeNodes.length % 5) - 2) * 26;
    const spawnWorldX = Math.round(
      (viewW * 0.5 - cam.panX) / cam.zoom - CARD_HALF_WIDTH + jitter
    );
    const spawnWorldY = Math.round(
      (viewH * 0.5 - cam.panY) / cam.zoom - CARD_HALF_HEIGHT + jitter
    );

    const createdNode: UniverseCharacterNode = {
      id: `char-${Date.now()}`,
      name: trimmedName,
      archetype: newCharArchetype.trim() || "Gizemli Figür",
      colorHex: newCharColor,
      note: newCharNote.trim() || "Henüz sırrı açığa çıkmadı.",
      x: spawnWorldX,
      y: spawnWorldY,
    };

    setUniverseNodes([...universeNodes, createdNode]);
    setNewCharName("");
    setNewCharArchetype("");
    setNewCharNote("");
  };

  const handleDeleteCharacter = (nodeId: string) => {
    setUniverseNodes(universeNodes.filter((n) => n.id !== nodeId));
    setUniverseThreads(
      universeThreads.filter(
        (t) => t.fromNodeId !== nodeId && t.toNodeId !== nodeId
      )
    );
  };

  const handleCreateThread = (event: FormEvent) => {
    event.preventDefault();
    if (
      !sourceLinkNodeId ||
      !targetLinkNodeId ||
      sourceLinkNodeId === targetLinkNodeId
    ) {
      return;
    }

    const createdThread: UniverseFateThread = {
      id: `thread-${Date.now()}`,
      fromNodeId: sourceLinkNodeId,
      toNodeId: targetLinkNodeId,
      threadType,
      label: threadLabel.trim() || "Kader Bağı",
    };

    setUniverseThreads([...universeThreads, createdThread]);
  };

  const handleRemoveThread = (threadId: string) => {
    setUniverseThreads(universeThreads.filter((t) => t.id !== threadId));
  };

  // --- TUVAL ARKA PLAN & İKİ PARMAK KISTIRMA (PINCH-TO-ZOOM) ETKİLEŞİMLERİ ---
  const computeTwoPointerMetrics = () => {
    const pts = Array.from(activePointersRef.current.values());
    if (pts.length < 2) return null;
    const p1 = pts[0]!;
    const p2 = pts[1]!;
    return {
      distance: Math.hypot(p2.x - p1.x, p2.y - p1.y),
      midX: (p1.x + p2.x) * 0.5,
      midY: (p1.y + p2.y) * 0.5,
    };
  };

  const handleBoardPointerDown = (
    event: ReactPointerEvent<HTMLDivElement>
  ) => {
    const targetEl = event.target as HTMLElement;
    const clickedInsideInteractiveBadge = Boolean(
      targetEl.closest("[data-thread-badge]")
    );
    if (clickedInsideInteractiveBadge) return;

    const clickedInsideCard = Boolean(targetEl.closest("[data-character-card]"));

    activePointersRef.current.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
    });

    // İki parmak dokunduğu anda Pinch-to-Zoom moduna geç
    if (activePointersRef.current.size === 2) {
      cardDragRef.current.nodeId = null;
      panDragRef.current.active = false;
      setIsPanningCanvas(false);

      const metrics = computeTwoPointerMetrics();
      if (metrics) {
        pinchStateRef.current = {
          active: true,
          prevDistance: Math.max(10, metrics.distance),
          prevMidX: metrics.midX,
          prevMidY: metrics.midY,
        };
      }
      return;
    }

    // Boş alana tek parmak / sol tık yapıldıysa sonsuz tuvali kaydır (Pan)
    if (!clickedInsideCard && activePointersRef.current.size === 1) {
      event.currentTarget.setPointerCapture(event.pointerId);
      panDragRef.current = {
        active: true,
        pointerId: event.pointerId,
        startClientX: event.clientX,
        startClientY: event.clientY,
        originPanX: cameraRef.current.panX,
        originPanY: cameraRef.current.panY,
      };
      setIsPanningCanvas(true);
    }
  };

  const handleBoardPointerMove = (
    event: ReactPointerEvent<HTMLDivElement>
  ) => {
    if (activePointersRef.current.has(event.pointerId)) {
      activePointersRef.current.set(event.pointerId, {
        x: event.clientX,
        y: event.clientY,
      });
    }

    // 1. İki Parmak Pinch-to-Zoom + Eşzamanlı Kaydırma
    if (pinchStateRef.current.active && activePointersRef.current.size >= 2) {
      const metrics = computeTwoPointerMetrics();
      const viewportRect = boardViewportRef.current?.getBoundingClientRect();
      if (!metrics || !viewportRect) return;

      const scaleDelta =
        metrics.distance / Math.max(10, pinchStateRef.current.prevDistance);
      const midDeltaX = metrics.midX - pinchStateRef.current.prevMidX;
      const midDeltaY = metrics.midY - pinchStateRef.current.prevMidY;

      const focalVx = metrics.midX - viewportRect.left;
      const focalVy = metrics.midY - viewportRect.top;

      setCamera((prev) => {
        const nextZoom = clampZoom(prev.zoom * scaleDelta);
        const appliedRatio = nextZoom / prev.zoom;
        const zoomedPanX = focalVx - (focalVx - prev.panX) * appliedRatio;
        const zoomedPanY = focalVy - (focalVy - prev.panY) * appliedRatio;

        return {
          panX: zoomedPanX + midDeltaX,
          panY: zoomedPanY + midDeltaY,
          zoom: Number(nextZoom.toFixed(3)),
        };
      });

      pinchStateRef.current = {
        active: true,
        prevDistance: Math.max(10, metrics.distance),
        prevMidX: metrics.midX,
        prevMidY: metrics.midY,
      };
      return;
    }

    // 2. Tek Parmak / Fare ile Sınırsız Tuval Kaydırma (Pan)
    if (
      panDragRef.current.active &&
      panDragRef.current.pointerId === event.pointerId
    ) {
      const dx = event.clientX - panDragRef.current.startClientX;
      const dy = event.clientY - panDragRef.current.startClientY;

      setCamera((prev) => ({
        ...prev,
        panX: panDragRef.current.originPanX + dx,
        panY: panDragRef.current.originPanY + dy,
      }));
    }
  };

  const releasePointerFromBoard = (
    event: ReactPointerEvent<HTMLDivElement>
  ) => {
    activePointersRef.current.delete(event.pointerId);

    if (activePointersRef.current.size < 2) {
      pinchStateRef.current.active = false;
    }

    if (panDragRef.current.pointerId === event.pointerId) {
      panDragRef.current.active = false;
      panDragRef.current.pointerId = null;
      setIsPanningCanvas(false);
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    }
  };

  // --- SINIRSIZ UZAYDA KARAKTER KARTI SÜRÜKLEME (Zoom oranına göre 1:1 hassas) ---
  const handleCardPointerDown = (
    event: ReactPointerEvent<HTMLDivElement>,
    node: UniverseCharacterNode
  ) => {
    const targetTag = (event.target as HTMLElement).tagName.toLowerCase();
    if (targetTag === "button" || targetTag === "svg" || targetTag === "path") {
      return;
    }

    activePointersRef.current.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
    });

    if (activePointersRef.current.size >= 2) return;

    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);

    cardDragRef.current = {
      nodeId: node.id,
      pointerId: event.pointerId,
      startClientX: event.clientX,
      startClientY: event.clientY,
      originWorldX: node.x,
      originWorldY: node.y,
    };
  };

  const handleCardPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (activePointersRef.current.has(event.pointerId)) {
      activePointersRef.current.set(event.pointerId, {
        x: event.clientX,
        y: event.clientY,
      });
    }

    if (pinchStateRef.current.active || activePointersRef.current.size >= 2) {
      return;
    }

    const activeId = cardDragRef.current.nodeId;
    if (!activeId || cardDragRef.current.pointerId !== event.pointerId) return;

    const currentZoom = cameraRef.current.zoom;
    const worldDx =
      (event.clientX - cardDragRef.current.startClientX) / currentZoom;
    const worldDy =
      (event.clientY - cardDragRef.current.startClientY) / currentZoom;

    // SINIRSIZ DÜNYA: Hiçbir kenar kısıtlaması (clamp) olmadan -∞ .. +∞ her yöne sürüklenebilir!
    const nextWorldX = Math.round(cardDragRef.current.originWorldX + worldDx);
    const nextWorldY = Math.round(cardDragRef.current.originWorldY + worldDy);

    setUniverseNodes(
      universeNodesRef.current.map((n) =>
        n.id === activeId ? { ...n, x: nextWorldX, y: nextWorldY } : n
      )
    );
  };

  const handleCardPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    activePointersRef.current.delete(event.pointerId);
    if (cardDragRef.current.pointerId === event.pointerId) {
      cardDragRef.current.nodeId = null;
      cardDragRef.current.pointerId = null;
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    }
  };

  const gridSpacingPx = Number((26 * camera.zoom).toFixed(2));

  return (
    <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
      {/* Sol Panel: Karakter Ekleme & Kader İpi Bağlama (Tam Genişlik modunda gizlenebilir) */}
      {!isExpandedCanvas && (
        <div className="space-y-4 lg:col-span-4">
          <form
            onSubmit={handleAddCharacter}
            className="space-y-3 rounded-2xl border border-bioluminescent/20 bg-obsidian/75 p-4"
          >
            <p className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.22em] text-bioluminescent uppercase">
              <UserPlus className="h-3.5 w-3.5" />
              Yeni Karakter Kartı Ekle
            </p>

            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                maxLength={22}
                value={newCharName}
                onChange={(e) => setNewCharName(e.target.value)}
                placeholder="Karakter Adı..."
                className="rounded-xl border border-white/15 bg-forest-deep/80 px-3 py-1.5 font-sans text-xs text-lily-ivory outline-none focus:border-bioluminescent"
              />
              <input
                type="text"
                maxLength={22}
                value={newCharArchetype}
                onChange={(e) => setNewCharArchetype(e.target.value)}
                placeholder="Unvan / Rol..."
                className="rounded-xl border border-white/15 bg-forest-deep/80 px-3 py-1.5 font-sans text-xs text-lily-ivory outline-none focus:border-bioluminescent"
              />
            </div>

            <input
              type="text"
              maxLength={70}
              value={newCharNote}
              onChange={(e) => setNewCharNote(e.target.value)}
              placeholder="Kısa sır veya karakter notu..."
              className="w-full rounded-xl border border-white/15 bg-forest-deep/80 px-3 py-1.5 font-sans text-xs text-lily-ivory outline-none focus:border-bioluminescent"
            />

            <div className="flex items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-1.5">
                {CHARACTER_PALETTE_SWATCHES.map((swatch) => (
                  <button
                    key={swatch.hex}
                    type="button"
                    title={swatch.name}
                    onClick={() => setNewCharColor(swatch.hex)}
                    style={{ backgroundColor: swatch.hex }}
                    className={`cursor-pointer h-5 w-5 rounded-full transition-transform ${
                      newCharColor === swatch.hex
                        ? "scale-125 ring-2 ring-white"
                        : "opacity-70 hover:opacity-100"
                    }`}
                  />
                ))}
              </div>

              <button
                type="submit"
                className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-bioluminescent/45 bg-bioluminescent/15 px-3 py-1.5 font-mono text-xs text-lily-ivory hover:bg-bioluminescent/25"
              >
                <Plus className="h-3.5 w-3.5" />
                Panoya Ekle
              </button>
            </div>
          </form>

          <form
            onSubmit={handleCreateThread}
            className="space-y-3 rounded-2xl border border-champagne-gold/25 bg-obsidian/75 p-4"
          >
            <p className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.22em] text-champagne-gold uppercase">
              <Link2 className="h-3.5 w-3.5" />
              Kader İpi Bağla
            </p>

            <div className="grid grid-cols-2 gap-2">
              <select
                value={sourceLinkNodeId}
                onChange={(e) => setSourceLinkNodeId(e.target.value)}
                className="rounded-xl border border-white/15 bg-forest-deep/90 px-2.5 py-1.5 font-sans text-xs text-lily-ivory outline-none"
              >
                <option value="">1. Karakter...</option>
                {universeNodes.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.name}
                  </option>
                ))}
              </select>

              <select
                value={targetLinkNodeId}
                onChange={(e) => setTargetLinkNodeId(e.target.value)}
                className="rounded-xl border border-white/15 bg-forest-deep/90 px-2.5 py-1.5 font-sans text-xs text-lily-ivory outline-none"
              >
                <option value="">2. Karakter...</option>
                {universeNodes.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setThreadType("emerald-soul")}
                className={`cursor-pointer rounded-xl border px-2.5 py-1.5 font-mono text-[11px] transition-all ${
                  threadType === "emerald-soul"
                    ? "border-bioluminescent bg-bioluminescent/20 text-bioluminescent"
                    : "border-white/10 bg-obsidian/60 text-moonlight-silver/60"
                }`}
              >
                ● Zümrüt Ruh İpi
              </button>

              <button
                type="button"
                onClick={() => setThreadType("crimson-tension")}
                className={`cursor-pointer rounded-xl border px-2.5 py-1.5 font-mono text-[11px] transition-all ${
                  threadType === "crimson-tension"
                    ? "border-rose-400 bg-rose-500/20 text-rose-300"
                    : "border-white/10 bg-obsidian/60 text-moonlight-silver/60"
                }`}
              >
                ● Kızıl Gerilim İpi
              </button>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                maxLength={26}
                value={threadLabel}
                onChange={(e) => setThreadLabel(e.target.value)}
                placeholder="Bağ etiketi (Örn: Eski Söz)"
                className="flex-1 rounded-xl border border-white/15 bg-forest-deep/80 px-3 py-1.5 font-sans text-xs text-lily-ivory outline-none focus:border-champagne-gold"
              />
              <button
                type="submit"
                className="cursor-pointer rounded-xl border border-champagne-gold/45 bg-champagne-gold/20 px-3 py-1.5 font-mono text-xs text-champagne-gold hover:bg-champagne-gold/30"
              >
                Bağla
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Sağ / Tam Alan: SONSUZ TUVAL (Mouse Wheel + 2 Parmak Pinch-to-Zoom + Pan) */}
      <div className={isExpandedCanvas ? "lg:col-span-12" : "lg:col-span-8"}>
        <div
          ref={boardViewportRef}
          onPointerDown={handleBoardPointerDown}
          onPointerMove={handleBoardPointerMove}
          onPointerUp={releasePointerFromBoard}
          onPointerCancel={releasePointerFromBoard}
          style={{
            touchAction: "none",
            backgroundImage:
              "radial-gradient(rgba(52, 211, 153, 0.16) 1.2px, transparent 1.2px)",
            backgroundSize: `${gridSpacingPx}px ${gridSpacingPx}px`,
            backgroundPosition: `${camera.panX.toFixed(1)}px ${camera.panY.toFixed(
              1
            )}px`,
          }}
          className={`relative w-full overflow-hidden rounded-3xl border border-bioluminescent/25 bg-[#040C08] shadow-inner select-none ${
            isExpandedCanvas ? "h-[64dvh]" : "h-[430px]"
          } ${isPanningCanvas ? "cursor-grabbing" : "cursor-grab"}`}
        >
          {/* Üst Sol Yardımcı Bilgi & Genişletme Butonu */}
          <div className="pointer-events-none absolute top-3 left-3 right-3 z-30 flex items-center justify-between gap-2">
            <span className="rounded-full border border-white/10 bg-obsidian/80 px-3 py-1 font-mono text-[10px] text-moonlight-silver/70 backdrop-blur-md">
              Sonsuz Pano · Tekerlek / İki Parmak: Yakınlaştır · Boşluktan Sürükle: Gezin
            </span>

            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => setIsExpandedCanvas((prev) => !prev)}
              title={isExpandedCanvas ? " Yan Paneli Göster" : "Panoyu Tam Genişlet"}
              className="pointer-events-auto cursor-pointer inline-flex items-center gap-1 rounded-full border border-white/15 bg-obsidian/85 px-3 py-1 font-mono text-[10px] text-lily-ivory backdrop-blur-md hover:border-bioluminescent/50"
            >
              {isExpandedCanvas ? (
                <>
                  <Minimize2 className="h-3 w-3 text-bioluminescent" />
                  Paneli Aç
                </>
              ) : (
                <>
                  <Maximize2 className="h-3 w-3 text-bioluminescent" />
                  Tam Genişlik
                </>
              )}
            </button>
          </div>

          {/* DÖNÜŞTÜRÜLMÜŞ SONSUZ DÜNYA KATMANI (-∞ .. +∞) */}
          <div
            style={{
              transform: `translate(${camera.panX}px, ${camera.panY}px) scale(${camera.zoom})`,
              transformOrigin: "0 0",
            }}
            className="pointer-events-none absolute top-0 left-0 h-0 w-0"
          >
            {/* Sınırsız SVG Kader İpleri (overflow="visible" sayesinde negatif/büyük tüm koordinatları çizer) */}
            <svg
              width={1}
              height={1}
              overflow="visible"
              style={{ overflow: "visible" }}
              className="pointer-events-none absolute top-0 left-0"
            >
              {universeThreads.map((thread) => {
                const fromNode = universeNodes.find(
                  (n) => n.id === thread.fromNodeId
                );
                const toNode = universeNodes.find(
                  (n) => n.id === thread.toNodeId
                );
                if (!fromNode || !toNode) return null;

                const x1 = fromNode.x + CARD_HALF_WIDTH;
                const y1 = fromNode.y + CARD_HALF_HEIGHT;
                const x2 = toNode.x + CARD_HALF_WIDTH;
                const y2 = toNode.y + CARD_HALF_HEIGHT;
                const ctrlY = (y1 + y2) * 0.5 + 28;

                const strokeHex =
                  thread.threadType === "crimson-tension"
                    ? "#FB7185"
                    : "#34D399";

                return (
                  <path
                    key={thread.id}
                    d={`M ${x1} ${y1} Q ${(x1 + x2) * 0.5} ${ctrlY}, ${x2} ${y2}`}
                    stroke={strokeHex}
                    strokeWidth={2.3}
                    strokeDasharray={
                      thread.threadType === "crimson-tension"
                        ? "6 4"
                        : undefined
                    }
                    fill="none"
                    opacity={0.88}
                  />
                );
              })}
            </svg>

            {/* İp Etiketleri */}
            {universeThreads.map((thread) => {
              const fromNode = universeNodes.find(
                (n) => n.id === thread.fromNodeId
              );
              const toNode = universeNodes.find(
                (n) => n.id === thread.toNodeId
              );
              if (!fromNode || !toNode) return null;

              const midX = (fromNode.x + toNode.x) * 0.5 + CARD_HALF_WIDTH;
              const midY = (fromNode.y + toNode.y) * 0.5 + CARD_HALF_HEIGHT + 14;

              return (
                <button
                  key={`badge-${thread.id}`}
                  data-thread-badge="true"
                  type="button"
                  title="Bağı kaldırmak için tıkla"
                  onClick={() => handleRemoveThread(thread.id)}
                  style={{ left: `${midX}px`, top: `${midY}px` }}
                  className={`pointer-events-auto cursor-pointer absolute z-10 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[9px] backdrop-blur-md transition-transform hover:scale-105 ${
                    thread.threadType === "crimson-tension"
                      ? "border-rose-400/50 bg-rose-950/90 text-rose-200"
                      : "border-bioluminescent/50 bg-emerald-950/90 text-jade-mist"
                  }`}
                >
                  {thread.label} ×
                </button>
              );
            })}

            {/* Sınırsız Uzayda Sürüklenebilir Karakter Kartları */}
            {universeNodes.map((node) => (
              <div
                key={node.id}
                data-character-card="true"
                onPointerDown={(e) => handleCardPointerDown(e, node)}
                onPointerMove={handleCardPointerMove}
                onPointerUp={handleCardPointerUp}
                onPointerCancel={handleCardPointerUp}
                style={{
                  left: `${node.x}px`,
                  top: `${node.y}px`,
                  width: `${CARD_WIDTH}px`,
                  touchAction: "none",
                  borderColor: `${node.colorHex}77`,
                }}
                className="pointer-events-auto absolute z-20 cursor-grab rounded-2xl border bg-obsidian/94 p-3 shadow-[0_12px_28px_rgba(0,0,0,0.82)] select-none active:cursor-grabbing"
              >
                <div className="flex items-start justify-between gap-1.5">
                  <div className="flex min-w-0 items-center gap-1.5">
                    <span
                      style={{ backgroundColor: node.colorHex }}
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                    />
                    <h4 className="truncate font-serif text-base font-semibold text-lily-ivory">
                      {node.name}
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteCharacter(node.id)}
                    aria-label="Karakteri sil"
                    className="cursor-pointer rounded p-0.5 text-moonlight-silver/45 hover:text-rose-300"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                <span
                  style={{ color: node.colorHex }}
                  className="mt-0.5 block truncate font-mono text-[9px] tracking-wider uppercase"
                >
                  {node.archetype}
                </span>

                <p className="mt-1.5 line-clamp-2 font-sans text-[11px] leading-snug text-moonlight-silver/75">
                  {node.note}
                </p>
              </div>
            ))}
          </div>

          {/* Alt Sağ: Yakınlaştırma Kontrolleri & Tüm Ağı Sığdır Butonu */}
          <div
            onPointerDown={(e) => e.stopPropagation()}
            className="pointer-events-auto absolute right-3 bottom-3 z-30 flex items-center gap-1.5 rounded-2xl border border-white/15 bg-obsidian/90 p-1.5 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => handleStepZoomButton(-1)}
              title="Uzaklaştır"
              className="cursor-pointer rounded-lg p-1.5 text-moonlight-silver/80 hover:bg-white/10 hover:text-lily-ivory"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>

            <span className="min-w-[44px] text-center font-mono text-[10px] text-champagne-gold">
              %{Math.round(camera.zoom * 100)}
            </span>

            <button
              type="button"
              onClick={() => handleStepZoomButton(1)}
              title="Yakınlaştır"
              className="cursor-pointer rounded-lg p-1.5 text-moonlight-silver/80 hover:bg-white/10 hover:text-lily-ivory"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>

            <div className="mx-0.5 h-4 w-[1px] bg-white/15" />

            <button
              type="button"
              onClick={handleFitEntireNetwork}
              title="Tüm Karakter Ağını Ekrana Sığdır"
              className="cursor-pointer inline-flex items-center gap-1 rounded-lg px-2 py-1 font-mono text-[10px] text-bioluminescent hover:bg-bioluminescent/15"
            >
              <LocateFixed className="h-3.5 w-3.5" />
              Ağı Ortala
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
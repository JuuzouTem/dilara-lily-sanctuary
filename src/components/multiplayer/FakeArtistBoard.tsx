"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { EyeOff, Play, RotateCcw, Sparkles, Vote } from "lucide-react";
import type { ChaosCardCode } from "@/data/multiplayerLexicon";
import type {
  GuildRoomState,
  SharedCanvasStroke,
  SharedStrokePoint,
} from "@/hooks/usePeerMultiplayer";
import CanvasColorPalette, {
  BASIC_PLAYER_COLORS,
} from "./CanvasColorPalette";

export interface FakeArtistBoardProps {
  roomState: GuildRoomState;
  myPeerId: string;
  isHost: boolean;
  isVipFounder: boolean;
  onSubmitStroke: (stroke: SharedCanvasStroke) => void;
  onSubmitVote: (suspectPeerId: string) => void;
  onNextRound: () => void;
  onReturnToLobby: () => void;
}

export default function FakeArtistBoard({
  roomState,
  myPeerId,
  isHost,
  isVipFounder,
  onSubmitStroke,
  onSubmitVote,
  onNextRound,
  onReturnToLobby,
}: FakeArtistBoardProps) {
  const fakeState = roomState.fakeArtist;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const currentDraftPointsRef = useRef<SharedStrokePoint[]>([]);
  const cursorSpotlightRef = useRef<{ x: number; y: number }>({
    x: 360,
    y: 170,
  });

  // KURAL (#5): Sahte Ressam'da yalnızca Dilara (isHost || isVipFounder) tüm #HEX renklerine erişir;
  // misafirler yalnızca BASIC_PLAYER_COLORS kullanabilir!
  const hasFullColorPrivilege = isHost || isVipFounder;

  const [selectedColor, setSelectedColor] = useState<string>(
    BASIC_PLAYER_COLORS[0] ?? "#F8FAFC"
  );

  const activeTurnPeerId = fakeState
    ? fakeState.turnOrderPeerIds[fakeState.currentTurnIndex]
    : null;
  const isMyTurn =
    fakeState?.phase === "drawing" && activeTurnPeerId === myPeerId;
  const amIFakeArtist = fakeState?.fakeArtistPeerId === myPeerId;

  useEffect(() => {
    const myIdx = Math.max(
      0,
      roomState.players.findIndex((p) => p.peerId === myPeerId)
    );
    const initialBasic =
      BASIC_PLAYER_COLORS[myIdx % BASIC_PLAYER_COLORS.length] ?? "#22C55E";
    setSelectedColor(hasFullColorPrivilege ? "#34D399" : initialBasic);
  }, [hasFullColorPrivilege, myPeerId, roomState.players.length]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !fakeState) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;

    const renderBoard = () => {
      const now = Date.now();
      ctx.fillStyle = "#040C08";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const drawStrokeList = (strokes: readonly SharedCanvasStroke[]) => {
        strokes.forEach((stroke) => {
          if (
            roomState.activeChaosCard === "HAYALET" &&
            fakeState.phase === "drawing" &&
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
          if (stroke.isVipGlow) {
            ctx.shadowColor = stroke.colorHex;
            ctx.shadowBlur = 10;
          }

          ctx.beginPath();
          ctx.moveTo(stroke.points[0]!.x, stroke.points[0]!.y);
          for (let i = 1; i < stroke.points.length; i += 1) {
            ctx.lineTo(stroke.points[i]!.x, stroke.points[i]!.y);
          }
          ctx.stroke();
          ctx.restore();
        });
      };

      const isDarknessActive =
        roomState.activeChaosCard === "KARANLIK" &&
        fakeState.phase === "drawing";

      if (isDarknessActive) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(
          cursorSpotlightRef.current.x,
          cursorSpotlightRef.current.y,
          75,
          0,
          Math.PI * 2
        );
        ctx.clip();
      }

      drawStrokeList(roomState.sharedStrokes);

      if (currentDraftPointsRef.current.length > 1) {
        drawStrokeList([
          {
            id: "draft",
            authorPeerId: myPeerId,
            colorHex: selectedColor,
            width: 4,
            isVipGlow: hasFullColorPrivilege,
            createdAtMs: now,
            points: currentDraftPointsRef.current,
          },
        ]);
      }

      if (isDarknessActive) {
        ctx.restore();
        ctx.strokeStyle = "rgba(192, 132, 252, 0.35)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(
          cursorSpotlightRef.current.x,
          cursorSpotlightRef.current.y,
          75,
          0,
          Math.PI * 2
        );
        ctx.stroke();
      }

      animId = window.requestAnimationFrame(renderBoard);
    };

    animId = window.requestAnimationFrame(renderBoard);
    return () => {
      window.cancelAnimationFrame(animId);
    };
  }, [
    fakeState,
    hasFullColorPrivilege,
    myPeerId,
    roomState.activeChaosCard,
    roomState.sharedStrokes,
    selectedColor,
  ]);

  if (!fakeState) return null;

  const transformPointByChaos = (
    rawX: number,
    rawY: number,
    w: number,
    h: number,
    chaos: ChaosCardCode | null
  ): SharedStrokePoint => {
    let x = chaos === "AYNA" ? w - rawX : rawX;
    let y = chaos === "AYNA" ? h - rawY : rawY;
    if (chaos === "DEPREM") {
      x += (Math.random() - 0.5) * 15;
      y += (Math.random() - 0.5) * 15;
    }
    return { x: Math.round(x), y: Math.round(y) };
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const canvas = event.currentTarget;
    const rect = canvas.getBoundingClientRect();
    const rx =
      ((event.clientX - rect.left) / Math.max(1, rect.width)) * canvas.width;
    const ry =
      ((event.clientY - rect.top) / Math.max(1, rect.height)) * canvas.height;
    cursorSpotlightRef.current = { x: rx, y: ry };

    if (!isMyTurn) return;
    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);

    const pt = transformPointByChaos(
      rx,
      ry,
      canvas.width,
      canvas.height,
      roomState.activeChaosCard
    );
    currentDraftPointsRef.current = [pt];
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const canvas = event.currentTarget;
    const rect = canvas.getBoundingClientRect();
    const rx =
      ((event.clientX - rect.left) / Math.max(1, rect.width)) * canvas.width;
    const ry =
      ((event.clientY - rect.top) / Math.max(1, rect.height)) * canvas.height;
    cursorSpotlightRef.current = { x: rx, y: ry };

    if (!isMyTurn || currentDraftPointsRef.current.length === 0) return;
    const pt = transformPointByChaos(
      rx,
      ry,
      canvas.width,
      canvas.height,
      roomState.activeChaosCard
    );
    currentDraftPointsRef.current.push(pt);
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!isMyTurn || currentDraftPointsRef.current.length === 0) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    const finishedPoints = [...currentDraftPointsRef.current];
    currentDraftPointsRef.current = [];

    if (finishedPoints.length > 1) {
      onSubmitStroke({
        id: `stk-${Date.now()}`,
        authorPeerId: myPeerId,
        colorHex: selectedColor,
        width: 4,
        isVipGlow: hasFullColorPrivilege,
        createdAtMs: Date.now(),
        points: finishedPoints,
      });
    }
  };

  const activePlayerName =
    roomState.players.find((p) => p.peerId === activeTurnPeerId)?.nickname ??
    "Oyuncu";
  const myVote = fakeState.votesByVoter[myPeerId];
  const fakeArtistPlayer = roomState.players.find(
    (p) => p.peerId === fakeState.fakeArtistPeerId
  );

  return (
    <div className="space-y-3.5">
      {/* Gizli Kelime / Rol Bilgi Çubuğu */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-bioluminescent/25 bg-obsidian/85 p-3.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-xl border border-white/10 bg-forest-deep/80 px-3 py-1.5 font-mono text-xs text-moonlight-silver">
            Kategori:{" "}
            <strong className="text-jade-mist">{fakeState.categoryHint}</strong>
          </span>

          {amIFakeArtist ? (
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400/50 bg-rose-950/60 px-3.5 py-1.5 font-mono text-xs font-semibold text-rose-200">
              <EyeOff className="h-3.5 w-3.5" />
              SEN SAHTE RESSAMSIN! (Çaktırmadan Uyum Sağla)
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-champagne-gold/50 bg-champagne-gold/15 px-3.5 py-1.5 font-mono text-xs text-champagne-gold">
              <Sparkles className="h-3.5 w-3.5" />
              Gizli Kelime: <strong>{fakeState.secretWord}</strong>
            </span>
          )}
        </div>

        <div className="font-mono text-xs">
          {fakeState.phase === "drawing" ? (
            <span
              className={
                isMyTurn
                  ? "font-bold text-bioluminescent animate-pulse"
                  : "text-moonlight-silver/75"
              }
            >
              {isMyTurn
                ? `SIRA SENDE: Tek Çizgi Çek! (${
                    fakeState.strokesCompleted + 1
                  }/${fakeState.totalTurns})`
                : `Sıradaki: ${activePlayerName} (${
                    fakeState.strokesCompleted + 1
                  }/${fakeState.totalTurns})`}
            </span>
          ) : fakeState.phase === "voting" ? (
            <span className="text-champagne-gold">
              Oylama Zamanı! Sahte Ressam Kim?
            </span>
          ) : (
            <span className="text-bioluminescent">Tur Sonucu Açıklandı!</span>
          )}
        </div>
      </div>

      {/* Renk Seçici: Dilara'da tam #HEX paleti, diğer oyuncularda sadece Basic 8 renk (#5) */}
      {fakeState.phase === "drawing" && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-obsidian/75 px-3.5 py-2">
          <span className="font-mono text-[10px] text-moonlight-silver/70 uppercase">
            {hasFullColorPrivilege
              ? "★ Kurucu Tam HEX Renk Paletin:"
              : "Temel Renk Paleti:"}
          </span>
          <CanvasColorPalette
            selectedColor={selectedColor}
            allowAllHexColors={hasFullColorPrivilege}
            onSelectColor={setSelectedColor}
          />
        </div>
      )}

      {/* Ortak Çizim Tuvali */}
      <div className="overflow-hidden rounded-3xl border border-bioluminescent/30 bg-[#040C08]">
        <canvas
          ref={canvasRef}
          width={760}
          height={330}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ touchAction: "none" }}
          className={`block aspect-[760/330] w-full ${
            isMyTurn ? "cursor-crosshair" : "cursor-not-allowed"
          }`}
        />
      </div>

      {fakeState.phase === "voting" && (
        <div className="rounded-2xl border border-champagne-gold/40 bg-obsidian/90 p-4">
          <p className="flex items-center gap-1.5 font-mono text-xs text-champagne-gold uppercase">
            <Vote className="h-4 w-4" />
            Kelimeyi Bilmeden Çizen Sahte Ressam Kim? Oy Ver:
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {roomState.players.map((p) => (
              <button
                key={p.peerId}
                type="button"
                disabled={Boolean(myVote)}
                onClick={() => onSubmitVote(p.peerId)}
                className={`cursor-pointer rounded-xl border px-4 py-2 font-sans text-xs transition-all ${
                  myVote === p.peerId
                    ? "border-champagne-gold bg-champagne-gold/25 text-lily-ivory"
                    : "border-white/15 bg-forest-deep/75 text-moonlight-silver hover:border-bioluminescent"
                }`}
              >
                {p.nickname}
              </button>
            ))}
          </div>
        </div>
      )}

      {fakeState.phase === "revealed" && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-bioluminescent/45 bg-emerald-950/45 p-4">
          <div>
            <p className="font-serif text-xl italic text-lily-ivory">
              Sahte Ressam:{" "}
              <strong className="text-champagne-gold">
                {fakeArtistPlayer?.nickname ?? "Bilinmiyor"}
              </strong>{" "}
              · Gizli Kelime:{" "}
              <strong className="text-bioluminescent">
                {fakeState.secretWord}
              </strong>
            </p>
            <p className="mt-1 font-mono text-[11px] text-moonlight-silver/75">
              Puanlar oyuncu tablosuna eklendi{" "}
              {roomState.scoreMultiplier > 1 ? "(FANTA 2X PUAN AKTİFTİ!)" : ""}.
            </p>
          </div>

          {isHost && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onNextRound}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-champagne-gold bg-champagne-gold/20 px-4 py-2 font-mono text-xs text-champagne-gold"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Yeni El Başlat
              </button>
              <button
                type="button"
                onClick={onReturnToLobby}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-obsidian/80 px-3.5 py-2 font-mono text-xs text-lily-ivory"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Lobi
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
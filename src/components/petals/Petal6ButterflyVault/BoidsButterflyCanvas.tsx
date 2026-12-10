"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { BUTTERFLY_FINGER_WHISPERS } from "@/data/dilaraPersonalData";
import type { CustomWishCocoon } from "@/store/useSanctuaryStore";

export interface BoidsButterflyCanvasProps {
  unlockedCocoonColors: readonly string[];
  customWishes: readonly CustomWishCocoon[];
  releasingWishIds: readonly string[];
  onWishFlyAwayComplete: (wishId: string) => void;
}

interface ButterflyAgent {
  key: string;
  wishId?: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  wanderSeed: number;
  flapPhase: number;
  flapSpeed: number;
  scale: number;
  primaryHex: string;
  secondaryHex: string;
  customWhisper?: string;
  isPerched: boolean;
  isFlyingAway: boolean;
}

interface StardustTrailMote {
  x: number;
  y: number;
  vy: number;
  alpha: number;
  radius: number;
  colorHex: string;
}

interface SpeechBubbleState {
  text: string;
  butterflyX: number;
  butterflyY: number;
  canvasWidth: number;
  isCustomWish: boolean;
}

const WING_TINT_MAP: Record<
  CustomWishCocoon["wingTint"],
  { primary: string; secondary: string }
> = {
  emerald: { primary: "#34D399", secondary: "#A7F3D0" },
  gold: { primary: "#D4AF37", secondary: "#FDE68A" },
  moonlight: { primary: "#E2E8F0", secondary: "#38BDF8" },
};

function drawDetailedSwallowtailButterfly(
  ctx: CanvasRenderingContext2D,
  butterfly: ButterflyAgent,
  isSettledOnFinger: boolean
): void {
  const headingRad = isSettledOnFinger
    ? -0.22
    : Math.atan2(butterfly.vy, butterfly.vx) + Math.PI * 0.5;
  const wingSpread = 0.25 + 0.75 * Math.abs(Math.sin(butterfly.flapPhase));

  ctx.save();
  ctx.translate(butterfly.x, butterfly.y);

  if (isSettledOnFinger) {
    ctx.strokeStyle = "rgba(212, 175, 55, 0.5)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, 2, 16, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.rotate(headingRad);
  ctx.scale(butterfly.scale, butterfly.scale);

  const auraRadius = butterfly.isFlyingAway ? 34 : 24;
  const aura = ctx.createRadialGradient(0, 0, 1, 0, 0, auraRadius);
  aura.addColorStop(
    0,
    butterfly.isFlyingAway ? "#FDE68A99" : `${butterfly.primaryHex}55`
  );
  aura.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, auraRadius, 0, Math.PI * 2);
  ctx.fill();

  [-1, 1].forEach((side) => {
    ctx.save();
    ctx.scale(side * wingSpread, 1);

    ctx.fillStyle = butterfly.secondaryHex;
    ctx.strokeStyle = "#04110B";
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.bezierCurveTo(14, 2, 18, 13, 12, 19);
    ctx.lineTo(14, 26);
    ctx.lineTo(9, 21);
    ctx.bezierCurveTo(4, 22, 1, 15, 0, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = butterfly.primaryHex;
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.bezierCurveTo(8, -12, 22, -16, 24, -5);
    ctx.bezierCurveTo(25, 4, 15, 8, 0, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = "rgba(4, 17, 11, 0.55)";
    ctx.lineWidth = 0.65;
    ctx.beginPath();
    ctx.moveTo(1, 1);
    ctx.lineTo(17, -6);
    ctx.moveTo(6, -1);
    ctx.lineTo(19, 0);
    ctx.stroke();

    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(19, -5, 1.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  });

  ctx.fillStyle = "#06140E";
  ctx.beginPath();
  ctx.ellipse(0, 3, 1.6, 8.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#E2E8F0";
  ctx.lineWidth = 0.65;
  ctx.beginPath();
  ctx.moveTo(-0.5, -5);
  ctx.quadraticCurveTo(-4, -11, -6.5, -12);
  ctx.moveTo(0.5, -5);
  ctx.quadraticCurveTo(4, -11, 6.5, -12);
  ctx.stroke();

  ctx.restore();
}

export default function BoidsButterflyCanvas({
  unlockedCocoonColors,
  customWishes,
  releasingWishIds,
  onWishFlyAwayComplete,
}: BoidsButterflyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const butterfliesRef = useRef<ButterflyAgent[]>([]);
  const trailMotesRef = useRef<StardustTrailMote[]>([]);
  const completedFlyAwaySetRef = useRef<Set<string>>(new Set());
  const onFlyCompleteRef = useRef(onWishFlyAwayComplete);

  useEffect(() => {
    onFlyCompleteRef.current = onWishFlyAwayComplete;
  }, [onWishFlyAwayComplete]);

  const pointerStateRef = useRef<{
    isInside: boolean;
    x: number;
    y: number;
    anchorX: number;
    anchorY: number;
    stillSinceMs: number;
    perchedButterflyKey: string | null;
    hasPhysicallyLanded: boolean;
    pendingWhisperText: string;
    pendingIsCustom: boolean;
  }>({
    isInside: false,
    x: 0,
    y: 0,
    anchorX: 0,
    anchorY: 0,
    stillSinceMs: 0,
    perchedButterflyKey: null,
    hasPhysicallyLanded: false,
    pendingWhisperText: "",
    pendingIsCustom: false,
  });

  const [speechBubble, setSpeechBubble] = useState<SpeechBubbleState | null>(
    null
  );

  // Mevcut kelebeklerin konumlarını sıfırlamadan artımlı (incremental) sürü senkronizasyonu
  useEffect(() => {
    const existingByKey = new Map(
      butterfliesRef.current.map((b) => [b.key, b])
    );
    const nextFlock: ButterflyAgent[] = [];

    const basePalette = [
      { primary: "#34D399", secondary: "#A7F3D0" },
      { primary: "#E2E8F0", secondary: "#A7F3D0" },
      { primary: "#D4AF37", secondary: "#FEF3C7" },
    ] as const;

    for (let i = 0; i < 12; i += 1) {
      const key = `base-${i}`;
      const existing = existingByKey.get(key);
      if (existing) {
        nextFlock.push(existing);
      } else {
        const pal = basePalette[i % basePalette.length]!;
        nextFlock.push({
          key,
          x: 70 + ((i * 59) % 600),
          y: 55 + ((i * 43) % 210),
          vx: Math.cos(i * 1.1) * 1.4,
          vy: Math.sin(i * 1.1) * 1.4,
          wanderSeed: i * 2.1,
          flapPhase: i * 0.9,
          flapSpeed: 8.5 + (i % 4) * 1.1,
          scale: 0.9 + (i % 3) * 0.12,
          primaryHex: pal.primary,
          secondaryHex: pal.secondary,
          isPerched: false,
          isFlyingAway: false,
        });
      }
    }

    unlockedCocoonColors.forEach((hex, idx) => {
      const key = `cocoon-${idx}`;
      const existing = existingByKey.get(key);
      if (existing) {
        nextFlock.push(existing);
      } else {
        nextFlock.push({
          key,
          x: 140 + ((idx * 95) % 480),
          y: 80 + ((idx * 55) % 160),
          vx: 1.3,
          vy: -1.0,
          wanderSeed: 30 + idx * 1.7,
          flapPhase: idx * 1.2,
          flapSpeed: 9.2,
          scale: 1.08,
          primaryHex: hex,
          secondaryHex: "#FAFDF9",
          isPerched: false,
          isFlyingAway: false,
        });
      }
    });

    customWishes.forEach((wish, idx) => {
      const key = `wish-${wish.id}`;
      const existing = existingByKey.get(key);
      const isReleasing = releasingWishIds.includes(wish.id);

      if (existing) {
        existing.isFlyingAway = isReleasing;
        nextFlock.push(existing);
      } else {
        const tint = WING_TINT_MAP[wish.wingTint];
        nextFlock.push({
          key,
          wishId: wish.id,
          x: 340 + ((idx % 5) - 2) * 45,
          y: 255,
          vx: (idx % 2 === 0 ? 1 : -1) * 1.1,
          vy: -1.6,
          wanderSeed: 70 + idx * 2.3,
          flapPhase: idx * 0.7,
          flapSpeed: 9.6,
          scale: 1.15,
          primaryHex: tint.primary,
          secondaryHex: tint.secondary,
          customWhisper: `“${wish.wishText}”`,
          isPerched: false,
          isFlyingAway: isReleasing,
        });
      }
    });

    butterfliesRef.current = nextFlock;
  }, [customWishes, releasingWishIds, unlockedCocoonColors]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 760;
    let height = 330;
    let animId = 0;
    let lastTime = performance.now();

    const syncSize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(230, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncSize();
    window.addEventListener("resize", syncSize);

    const renderFrame = (now: number) => {
      const dt = Math.min(0.04, (now - lastTime) * 0.001);
      lastTime = now;
      const elapsedSec = now * 0.001;

      ctx.clearRect(0, 0, width, height);

      // Sera Cam Kubbe Çizgileri
      ctx.strokeStyle = "rgba(52, 211, 153, 0.09)";
      ctx.lineWidth = 1.2;
      for (let archX = width * 0.2; archX < width; archX += width * 0.2) {
        ctx.beginPath();
        ctx.moveTo(archX, height);
        ctx.quadraticCurveTo(archX, 24, width * 0.5, 8);
        ctx.stroke();
      }

      const flock = butterfliesRef.current;

      // Eğer gökyüzüne uçurulan bir kelebek varsa tavan penceresinde ay ışığı huzmesi açılır
      const anyFlyingAway = flock.some((b) => b.isFlyingAway);
      if (anyFlyingAway) {
        const skyBeam = ctx.createRadialGradient(
          width * 0.5,
          0,
          4,
          width * 0.5,
          0,
          120
        );
        skyBeam.addColorStop(0, "rgba(253, 230, 138, 0.34)");
        skyBeam.addColorStop(0.55, "rgba(52, 211, 153, 0.14)");
        skyBeam.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = skyBeam;
        ctx.fillRect(0, 0, width, 135);
      }

      // Gökyüzüne yükselen kelebeklerin bıraktığı yıldız tozu izleri
      trailMotesRef.current = trailMotesRef.current.filter(
        (m) => m.alpha > 0.04
      );
      trailMotesRef.current.forEach((mote) => {
        mote.y += mote.vy * (dt * 60);
        mote.alpha *= 0.94;
        ctx.fillStyle = mote.colorHex;
        ctx.globalAlpha = mote.alpha;
        ctx.beginPath();
        ctx.arc(mote.x, mote.y, mote.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      const pState = pointerStateRef.current;
      const holdElapsedMs = pState.isInside ? now - pState.stillSinceMs : 0;
      const holdProgress = Math.min(1, holdElapsedMs / 1500);

      if (
        pState.isInside &&
        holdProgress > 0.08 &&
        pState.perchedButterflyKey === null
      ) {
        ctx.strokeStyle = "rgba(212, 175, 55, 0.55)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(
          pState.x,
          pState.y,
          18,
          -Math.PI * 0.5,
          -Math.PI * 0.5 + holdProgress * Math.PI * 2
        );
        ctx.stroke();
      }

      if (
        pState.isInside &&
        holdElapsedMs >= 1500 &&
        pState.perchedButterflyKey === null
      ) {
        const freeCandidates = flock.filter((b) => !b.isFlyingAway);
        if (freeCandidates.length > 0) {
          let closest = freeCandidates[0]!;
          let minDist = Infinity;
          freeCandidates.forEach((b) => {
            const d = Math.hypot(b.x - pState.x, b.y - pState.y);
            if (d < minDist) {
              minDist = d;
              closest = b;
            }
          });

          pState.perchedButterflyKey = closest.key;
          pState.hasPhysicallyLanded = false;
          pState.pendingWhisperText =
            closest.customWhisper ??
            BUTTERFLY_FINGER_WHISPERS[
              Math.floor(Math.random() * BUTTERFLY_FINGER_WHISPERS.length)
            ]!;
          pState.pendingIsCustom = Boolean(closest.customWhisper);
          closest.isPerched = true;
        }
      }

      for (let i = 0; i < flock.length; i += 1) {
        const b = flock[i]!;

        // 1. SERADAN GÖKYÜZÜNE UÇUP GİDEN DİLEK KELEBEĞİ ANİMASYONU
        if (b.isFlyingAway && b.wishId) {
          if (pState.perchedButterflyKey === b.key) {
            pState.perchedButterflyKey = null;
            pState.hasPhysicallyLanded = false;
            setSpeechBubble(null);
          }

          const domeCenterX = width * 0.5;
          b.vx =
            (domeCenterX - b.x) * 0.022 +
            Math.sin(elapsedSec * 6 + b.wanderSeed) * 1.35;
          b.vy = -3.2;
          b.x += b.vx * (dt * 60);
          b.y += b.vy * (dt * 60);
          b.flapPhase += dt * 16;

          if (Math.random() < 0.65) {
            trailMotesRef.current.push({
              x: b.x + (Math.random() - 0.5) * 14,
              y: b.y + 8,
              vy: 0.45,
              alpha: 0.9,
              radius: 1.4 + Math.random() * 1.6,
              colorHex: Math.random() > 0.5 ? "#FDE68A" : b.primaryHex,
            });
          }

          drawDetailedSwallowtailButterfly(ctx, b, false);

          // Tavan kubbesinden tamamen çıktıysa kalıcı olarak sil
          if (b.y < -34 && !completedFlyAwaySetRef.current.has(b.wishId)) {
            completedFlyAwaySetRef.current.add(b.wishId);
            onFlyCompleteRef.current(b.wishId);
          }
          continue;
        }

        // 2. PARMAĞA KONMA DURUMU
        if (b.key === pState.perchedButterflyKey && pState.isInside) {
          const targetX = pState.x;
          const targetY = pState.y - 6;
          const dx = targetX - b.x;
          const dy = targetY - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist > 4.5) {
            b.vx += (dx / dist) * 0.38;
            b.vy += (dy / dist) * 0.38;
            b.vx *= 0.85;
            b.vy *= 0.85;
            b.x += b.vx;
            b.y += b.vy;
            b.flapPhase += dt * b.flapSpeed;
            drawDetailedSwallowtailButterfly(ctx, b, false);
          } else {
            b.x = targetX;
            b.y = targetY;
            b.flapPhase += dt * 2.2;

            if (!pState.hasPhysicallyLanded) {
              pState.hasPhysicallyLanded = true;
              setSpeechBubble({
                text: pState.pendingWhisperText,
                butterflyX: targetX,
                butterflyY: targetY,
                canvasWidth: width,
                isCustomWish: pState.pendingIsCustom,
              });
            }

            drawDetailedSwallowtailButterfly(ctx, b, true);
          }
          continue;
        }

        b.isPerched = false;

        // 3. TOPAKLANMAYI ÖNLEYEN FERAH BOIDS + ORGANİK GEZİNME FİZİĞİ
        let sepX = 0;
        let sepY = 0;
        let alignX = 0;
        let alignY = 0;
        let neighborCount = 0;

        for (let j = 0; j < flock.length; j += 1) {
          if (i === j) continue;
          const other = flock[j]!;
          if (other.isPerched || other.isFlyingAway) continue;

          const dx = other.x - b.x;
          const dy = other.y - b.y;
          const dist = Math.hypot(dx, dy);

          // Geniş ayrılma (78px) ile kelebekler birbirinin üstüne binmez, seraya yayılır
          if (dist > 0 && dist < 78) {
            const pushStrength = (78 - dist) / 78;
            sepX -= (dx / dist) * pushStrength * 0.22;
            sepY -= (dy / dist) * pushStrength * 0.22;
          }

          if (dist > 45 && dist < 115) {
            alignX += other.vx;
            alignY += other.vy;
            neighborCount += 1;
          }
        }

        if (neighborCount > 0) {
          alignX /= neighborCount;
          alignY /= neighborCount;
          b.vx += (alignX - b.vx) * 0.015;
          b.vy += (alignY - b.vy) * 0.015;
        }

        // Her kelebeğin kendine özgü hafif organik kanat süzülüş açısı
        const wanderAngle =
          elapsedSec * 0.85 + b.wanderSeed + Math.sin(elapsedSec * 0.4 + b.wanderSeed);
        b.vx += sepX + Math.cos(wanderAngle) * 0.045;
        b.vy += sepY + Math.sin(wanderAngle) * 0.045;

        const margin = 44;
        if (b.x < margin) b.vx += 0.16;
        if (b.x > width - margin) b.vx -= 0.16;
        if (b.y < margin) b.vy += 0.16;
        if (b.y > height - margin) b.vy -= 0.16;

        const speed = Math.hypot(b.vx, b.vy) || 1;
        const maxSpeed = 1.95;
        const minSpeed = 0.9;
        if (speed > maxSpeed) {
          b.vx = (b.vx / speed) * maxSpeed;
          b.vy = (b.vy / speed) * maxSpeed;
        } else if (speed < minSpeed) {
          b.vx = (b.vx / speed) * minSpeed;
          b.vy = (b.vy / speed) * minSpeed;
        }

        b.x += b.vx * (dt * 60);
        b.y += b.vy * (dt * 60);
        b.flapPhase += dt * b.flapSpeed;

        drawDetailedSwallowtailButterfly(ctx, b, false);
      }

      animId = window.requestAnimationFrame(renderFrame);
    };

    animId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", syncSize);
    };
  }, []);

  const updatePointerCoords = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const pState = pointerStateRef.current;

    const movedDist = Math.hypot(x - pState.anchorX, y - pState.anchorY);
    pState.isInside = true;
    pState.x = x;
    pState.y = y;

    if (movedDist > 26) {
      pState.anchorX = x;
      pState.anchorY = y;
      pState.stillSinceMs = performance.now();
      if (pState.perchedButterflyKey !== null) {
        pState.perchedButterflyKey = null;
        pState.hasPhysicallyLanded = false;
        setSpeechBubble(null);
      }
    }
  };

  const handlePointerEnterOrDown = (
    event: ReactPointerEvent<HTMLCanvasElement>
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    pointerStateRef.current = {
      isInside: true,
      x,
      y,
      anchorX: x,
      anchorY: y,
      stillSinceMs: performance.now(),
      perchedButterflyKey: null,
      hasPhysicallyLanded: false,
      pendingWhisperText: "",
      pendingIsCustom: false,
    };
    setSpeechBubble(null);
  };

  const handlePointerLeave = () => {
    pointerStateRef.current.isInside = false;
    pointerStateRef.current.perchedButterflyKey = null;
    pointerStateRef.current.hasPhysicallyLanded = false;
    setSpeechBubble(null);
  };

  const BUBBLE_WIDTH = 228;
  const placeOnLeft = speechBubble
    ? speechBubble.butterflyX > speechBubble.canvasWidth * 0.56
    : false;
  const placeBelow = speechBubble ? speechBubble.butterflyY < 104 : false;

  const bubbleLeftPx = speechBubble
    ? placeOnLeft
      ? Math.max(10, speechBubble.butterflyX - 32 - BUBBLE_WIDTH)
      : Math.min(
          speechBubble.canvasWidth - BUBBLE_WIDTH - 10,
          speechBubble.butterflyX + 32
        )
    : 0;

  const bubbleTopPx = speechBubble
    ? placeBelow
      ? speechBubble.butterflyY + 24
      : Math.max(12, speechBubble.butterflyY - 82)
    : 0;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-bioluminescent/25 bg-[#030A07] shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
      <canvas
        ref={canvasRef}
        onPointerEnter={handlePointerEnterOrDown}
        onPointerDown={handlePointerEnterOrDown}
        onPointerMove={updatePointerCoords}
        onPointerLeave={handlePointerLeave}
        style={{ touchAction: "none" }}
        className="block h-[290px] sm:h-[330px] w-full cursor-pointer"
      />

      <AnimatePresence>
        {speechBubble && (
          <motion.div
            key={`${speechBubble.butterflyX}-${speechBubble.butterflyY}`}
            initial={{ opacity: 0, scale: 0.78 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.32, ease: "easeOut" }}
            style={{
              left: `${bubbleLeftPx}px`,
              top: `${bubbleTopPx}px`,
              width: `${BUBBLE_WIDTH}px`,
              transformOrigin: `${placeOnLeft ? "100%" : "0%"} ${
                placeBelow ? "0%" : "100%"
              }`,
            }}
            className="pointer-events-none absolute z-20 rounded-2xl border border-champagne-gold/55 bg-obsidian/92 px-3.5 py-2.5 shadow-[0_14px_32px_rgba(0,0,0,0.85)] backdrop-blur-md"
          >
            <span
              className={`absolute h-3 w-3 rotate-45 border-champagne-gold/55 bg-obsidian/92 ${
                placeOnLeft ? "-right-[7px]" : "-left-[7px]"
              } ${placeBelow ? "top-3" : "bottom-3"} ${
                placeOnLeft ? "border-t border-r" : "border-b border-l"
              }`}
            />

            <span className="flex items-center gap-1 font-mono text-[9px] tracking-[0.18em] text-champagne-gold uppercase">
              <Sparkles className="h-2.5 w-2.5 shrink-0" />
              {speechBubble.isCustomWish
                ? "Dilek Kelebeğin Fısıldıyor"
                : "Kelebek Fısıldıyor"}
            </span>
            <p className="mt-1 font-serif text-xs italic leading-snug text-lily-ivory">
              {speechBubble.text}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-obsidian/85 px-4 py-2.5">
        <p className="font-sans text-xs text-moonlight-silver/80">
          Parmağını veya fare imlecini serada{" "}
          <strong className="text-bioluminescent">
            1.5 saniye hareketsiz tut
          </strong>
          ; kelebek parmağına konduğunda konuşma baloncuğu belirecek.
        </p>
        <span className="font-mono text-[10px] text-champagne-gold uppercase">
          Aktif Sürü: {12 + unlockedCocoonColors.length + customWishes.length}{" "}
          Kelebek
        </span>
      </div>
    </div>
  );
}
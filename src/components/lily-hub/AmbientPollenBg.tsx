"use client";

import { useEffect, useRef } from "react";

export interface AmbientPollenBgProps {
  isNightlightMode?: boolean;
  isCategoryOpen?: boolean;
}

type SanctuaryParticleKind = "pollen" | "frost";

interface SanctuaryParticle {
  kind: SanctuaryParticleKind;
  x: number;
  y: number;
  radius: number;
  velocityX: number;
  velocityY: number;
  swayAmplitude: number;
  swayFrequency: number;
  swayPhase: number;
  luminescencePhase: number;
  luminescenceSpeed: number;
  baseAlpha: number;
  parallaxDepth: number;
  tintIndex: number;
  frostRgb: string;
}

const POLLEN_TINTS_RGB: readonly string[] = [
  "52, 211, 153",
  "167, 243, 208",
  "212, 175, 55",
];

const FROST_TINTS_RGB: readonly string[] = [
  "226, 232, 240",
  "246, 249, 244",
];

function buildPollenSpriteCache(): HTMLCanvasElement[] {
  return POLLEN_TINTS_RGB.map((rgb) => {
    const sprite = document.createElement("canvas");
    sprite.width = 64;
    sprite.height = 64;
    const sCtx = sprite.getContext("2d");
    if (!sCtx) return sprite;

    const grad = sCtx.createRadialGradient(32, 32, 0, 32, 32, 30);
    grad.addColorStop(0, `rgba(${rgb}, 1)`);
    grad.addColorStop(0.38, `rgba(${rgb}, 0.36)`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);

    sCtx.fillStyle = grad;
    sCtx.beginPath();
    sCtx.arc(32, 32, 30, 0, Math.PI * 2);
    sCtx.fill();

    sCtx.fillStyle = "rgba(246, 249, 244, 0.95)";
    sCtx.beginPath();
    sCtx.arc(32, 32, 3.6, 0, Math.PI * 2);
    sCtx.fill();

    return sprite;
  });
}

function createSanctuaryParticle(
  viewportWidth: number,
  viewportHeight: number
): SanctuaryParticle {
  const isPollenSpore = Math.random() < 0.68;
  const kind: SanctuaryParticleKind = isPollenSpore ? "pollen" : "frost";

  return {
    kind,
    x: Math.random() * viewportWidth,
    y: Math.random() * viewportHeight,
    radius: isPollenSpore
      ? 0.95 + Math.random() * 2.0
      : 0.75 + Math.random() * 1.4,
    velocityX: (Math.random() - 0.5) * 0.16,
    velocityY: isPollenSpore
      ? -(0.08 + Math.random() * 0.22)
      : 0.1 + Math.random() * 0.24,
    swayAmplitude: 0.12 + Math.random() * 0.3,
    swayFrequency: 0.35 + Math.random() * 0.75,
    swayPhase: Math.random() * Math.PI * 2,
    luminescencePhase: Math.random() * Math.PI * 2,
    luminescenceSpeed: 0.6 + Math.random() * 1.3,
    baseAlpha: isPollenSpore
      ? 0.3 + Math.random() * 0.5
      : 0.18 + Math.random() * 0.34,
    parallaxDepth: 6 + Math.random() * 16,
    tintIndex: Math.floor(Math.random() * POLLEN_TINTS_RGB.length),
    frostRgb:
      FROST_TINTS_RGB[Math.floor(Math.random() * FROST_TINTS_RGB.length)] ??
      "226, 232, 240",
  };
}

export default function AmbientPollenBg({
  isNightlightMode = false,
  isCategoryOpen = false,
}: AmbientPollenBgProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const nightlightModeRef = useRef<boolean>(isNightlightMode);

  useEffect(() => {
    nightlightModeRef.current = isNightlightMode;
  }, [isNightlightMode]);

  useEffect(() => {
    const canvasElement = canvasRef.current;
    if (!canvasElement) return;

    const canvasContext = canvasElement.getContext("2d");
    if (!canvasContext) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const pollenSprites = buildPollenSpriteCache();

    let viewportWidth = window.innerWidth;
    let viewportHeight = window.innerHeight;
    let animationFrameHandle = 0;
    let isTabHidden = document.hidden;

    const pointerTargetNormalized = { x: 0, y: 0 };
    const pointerCurrentNormalized = { x: 0, y: 0 };

    let sanctuaryParticles: SanctuaryParticle[] = [];

    const syncCanvasDimensions = () => {
      viewportWidth = window.innerWidth;
      viewportHeight = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvasElement.width = Math.floor(viewportWidth * dpr);
      canvasElement.height = Math.floor(viewportHeight * dpr);
      canvasElement.style.width = `${viewportWidth}px`;
      canvasElement.style.height = `${viewportHeight}px`;

      canvasContext.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetParticleCount = Math.min(
        92,
        Math.max(40, Math.floor((viewportWidth * viewportHeight) / 21000))
      );

      sanctuaryParticles = Array.from({ length: targetParticleCount }, () =>
        createSanctuaryParticle(viewportWidth, viewportHeight)
      );
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (viewportWidth === 0 || viewportHeight === 0) return;
      pointerTargetNormalized.x = (event.clientX / viewportWidth - 0.5) * 2;
      pointerTargetNormalized.y = (event.clientY / viewportHeight - 0.5) * 2;
    };

    const startTimestamp = performance.now();

    const renderFrame = (currentTimestamp: number) => {
      if (isTabHidden) return;

      const elapsedSeconds = (currentTimestamp - startTimestamp) * 0.001;

      pointerCurrentNormalized.x +=
        (pointerTargetNormalized.x - pointerCurrentNormalized.x) * 0.04;
      pointerCurrentNormalized.y +=
        (pointerTargetNormalized.y - pointerCurrentNormalized.y) * 0.04;

      canvasContext.clearRect(0, 0, viewportWidth, viewportHeight);

      const nightlightMultiplier = nightlightModeRef.current ? 1.35 : 1;
      const motionSpeedMultiplier = prefersReducedMotion ? 0.15 : 1;

      for (let index = 0; index < sanctuaryParticles.length; index += 1) {
        const particle = sanctuaryParticles[index];
        if (!particle) continue;

        const organicSway =
          Math.sin(
            elapsedSeconds * particle.swayFrequency + particle.swayPhase
          ) * particle.swayAmplitude;

        particle.x +=
          (particle.velocityX + organicSway * 0.25) * motionSpeedMultiplier;
        particle.y += particle.velocityY * motionSpeedMultiplier;

        const wrapMargin = 24;
        if (particle.x < -wrapMargin) particle.x = viewportWidth + wrapMargin;
        if (particle.x > viewportWidth + wrapMargin) particle.x = -wrapMargin;
        if (particle.y < -wrapMargin) particle.y = viewportHeight + wrapMargin;
        if (particle.y > viewportHeight + wrapMargin) particle.y = -wrapMargin;

        const renderX =
          particle.x + pointerCurrentNormalized.x * particle.parallaxDepth;
        const renderY =
          particle.y + pointerCurrentNormalized.y * particle.parallaxDepth;

        const pulseFactor =
          0.55 +
          0.45 *
            Math.sin(
              elapsedSeconds * particle.luminescenceSpeed +
                particle.luminescencePhase
            );

        const computedAlpha = Math.min(
          0.95,
          particle.baseAlpha * pulseFactor * nightlightMultiplier
        );

        if (particle.kind === "pollen") {
          const sprite = pollenSprites[particle.tintIndex];
          if (sprite) {
            const drawSize =
              particle.radius * (nightlightModeRef.current ? 11.5 : 9.2);
            canvasContext.globalAlpha = computedAlpha;
            canvasContext.drawImage(
              sprite,
              renderX - drawSize * 0.5,
              renderY - drawSize * 0.5,
              drawSize,
              drawSize
            );
            canvasContext.globalAlpha = 1;
          }
        } else {
          const arm = particle.radius * 2.0;
          canvasContext.strokeStyle = `rgba(${particle.frostRgb}, ${
            computedAlpha * 0.7
          })`;
          canvasContext.lineWidth = 0.65;

          for (let axisIndex = 0; axisIndex < 3; axisIndex += 1) {
            const axisAngle =
              (axisIndex * Math.PI) / 3 + elapsedSeconds * 0.12;
            const cosAngle = Math.cos(axisAngle) * arm;
            const sinAngle = Math.sin(axisAngle) * arm;

            canvasContext.beginPath();
            canvasContext.moveTo(renderX - cosAngle, renderY - sinAngle);
            canvasContext.lineTo(renderX + cosAngle, renderY + sinAngle);
            canvasContext.stroke();
          }
        }
      }

      animationFrameHandle = window.requestAnimationFrame(renderFrame);
    };

    const handleVisibilityChange = () => {
      isTabHidden = document.hidden;
      if (isTabHidden) {
        window.cancelAnimationFrame(animationFrameHandle);
      } else {
        animationFrameHandle = window.requestAnimationFrame(renderFrame);
      }
    };

    syncCanvasDimensions();
    window.addEventListener("resize", syncCanvasDimensions);
    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.addEventListener("visibilitychange", handleVisibilityChange);

    animationFrameHandle = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(animationFrameHandle);
      window.removeEventListener("resize", syncCanvasDimensions);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-obsidian"
    >
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          background: isNightlightMode
            ? `
              radial-gradient(circle at 50% 50%, rgba(14, 34, 24, 0.96) 0%, rgba(8, 19, 13, 0.94) 46%, #030805 100%),
              radial-gradient(circle at 50% 48%, rgba(52, 211, 153, 0.16) 0%, rgba(212, 175, 55, 0.06) 36%, transparent 70%)
            `
            : isCategoryOpen
              ? `
                radial-gradient(circle at 18% 50%, rgba(14, 34, 24, 0.92) 0%, rgba(8, 19, 13, 0.95) 48%, #030805 100%),
                radial-gradient(circle at 12% 50%, rgba(52, 211, 153, 0.09) 0%, transparent 55%)
              `
              : `
                radial-gradient(circle at 50% 50%, #0E2218 0%, #08130D 48%, #030805 100%)
              `,
        }}
      />

      <div
        className="absolute inset-0 transition-all duration-1000"
        style={{
          background: `
            radial-gradient(circle at 50% 50%, rgba(52, 211, 153, ${
              isNightlightMode ? "0.14" : "0.075"
            }) 0%, rgba(212, 175, 55, 0.03) 28%, transparent 62%),
            radial-gradient(ellipse at 50% 0%, rgba(226, 232, 240, 0.045) 0%, transparent 50%)
          `,
        }}
      />

      <svg
        className="absolute inset-0 h-full w-full opacity-[0.055]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient
            id="botanicalVeinFadeLeft"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#34D399" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#D4AF37" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#08130D" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id="botanicalVeinFadeRight"
            x1="100%"
            y1="100%"
            x2="0%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#34D399" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#E2E8F0" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#08130D" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M-40 -20 C 120 90, 230 220, 340 410 M75 72 C 155 85, 225 65, 290 30 M145 162 C 235 180, 315 150, 370 110 M215 265 C 290 285, 355 270, 410 238 M95 110 C 82 185, 55 245, 12 310 M178 212 C 165 288, 138 345, 92 405"
          stroke="url(#botanicalVeinFadeLeft)"
          strokeWidth="1.15"
          strokeLinecap="round"
        />

        <path
          d="M1480 920 C 1310 800, 1205 665, 1095 480 M1360 825 C 1275 810, 1205 830, 1140 865 M1285 730 C 1195 715, 1120 742, 1065 782 M1215 628 C 1140 608, 1075 622, 1020 655 M1340 785 C 1352 710, 1380 650, 1425 585 M1255 682 C 1268 605, 1295 548, 1342 490"
          stroke="url(#botanicalVeinFadeRight)"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
      </svg>

      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      <svg className="absolute inset-0 h-full w-full opacity-[0.032] mix-blend-soft-light">
        <filter id="sanctuaryFilmGrain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves={3}
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#sanctuaryFilmGrain)" />
      </svg>

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, transparent 54%, rgba(3, 8, 5, 0.72) 100%)",
        }}
      />
    </div>
  );
}
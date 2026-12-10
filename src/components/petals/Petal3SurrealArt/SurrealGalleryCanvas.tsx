"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Eye, Hand, Search, Sparkles, User } from "lucide-react";
import {
  IRIS_FIBER_ANGLES,
  LIP_VOID_STARS,
  UNSPOKEN_LIP_WHISPERS,
} from "./surrealArtData";

type GalleryCompositionId =
  | "fingers-single-eye"
  | "eye-in-lips"
  | "aquiline-profile";

const BROW_HAIR_STROKES: readonly {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}[] = Array.from({ length: 22 }, (_, i) => {
  const t = i / 21;
  const baseX = 216 + t * 92;
  const archY = 114 - Math.sin(t * Math.PI * 0.88) * 21 + t * 4;
  return {
    x1: Number(baseX.toFixed(1)),
    y1: Number((archY + 4.5).toFixed(1)),
    x2: Number((baseX + 6 - t * 3).toFixed(1)),
    y2: Number((archY - 4.5).toFixed(1)),
  };
});

export default function SurrealGalleryCanvas() {
  const [activeComposition, setActiveComposition] =
    useState<GalleryCompositionId>("fingers-single-eye");
  const [isXRayLoupeEnabled, setIsXRayLoupeEnabled] = useState<boolean>(false);

  const [fingerAperture, setFingerAperture] = useState<number>(0.55);

  const targetPointerSvgRef = useRef<{ x: number; y: number }>({
    x: 380,
    y: 212,
  });
  const [smoothGazeSvg, setSmoothGazeSvg] = useState<{ x: number; y: number }>({
    x: 380,
    y: 212,
  });
  const [loupeSvgPos, setLoupeSvgPos] = useState<{ x: number; y: number }>({
    x: 380,
    y: 215,
  });

  const [isLipEyeBlinking, setIsLipEyeBlinking] = useState<boolean>(false);
  const [whisperIndex, setWhisperIndex] = useState<number>(0);

  const dragFingerStateRef = useRef<{
    isDragging: boolean;
    startY: number;
    startAperture: number;
  }>({
    isDragging: false,
    startY: 0,
    startAperture: 0.55,
  });

  const lastProximityBlinkMsRef = useRef<number>(0);

  useEffect(() => {
    let frameHandle = 0;

    const animateSmoothEyeTracking = () => {
      setSmoothGazeSvg((prev) => {
        const dx = targetPointerSvgRef.current.x - prev.x;
        const dy = targetPointerSvgRef.current.y - prev.y;
        if (Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15) {
          return prev;
        }
        return {
          x: prev.x + dx * 0.14,
          y: prev.y + dy * 0.14,
        };
      });

      frameHandle = window.requestAnimationFrame(animateSmoothEyeTracking);
    };

    frameHandle = window.requestAnimationFrame(animateSmoothEyeTracking);
    return () => {
      window.cancelAnimationFrame(frameHandle);
    };
  }, []);

  useEffect(() => {
    if (activeComposition !== "eye-in-lips") return;

    let blinkTimeoutId = 0;
    const intervalId = window.setInterval(() => {
      setIsLipEyeBlinking(true);
      blinkTimeoutId = window.setTimeout(() => {
        setIsLipEyeBlinking(false);
      }, 170);
    }, 4800);

    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(blinkTimeoutId);
    };
  }, [activeComposition]);

  const convertEventToSvgPoint = (
    event: ReactPointerEvent<SVGSVGElement>
  ): { x: number; y: number } => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 760;
    const y = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 430;
    return {
      x: Math.max(0, Math.min(760, x)),
      y: Math.max(0, Math.min(430, y)),
    };
  };

  const triggerManualBlinkAndWhisper = () => {
    setIsLipEyeBlinking(true);
    setWhisperIndex((prev) => (prev + 1) % UNSPOKEN_LIP_WHISPERS.length);
    window.setTimeout(() => {
      setIsLipEyeBlinking(false);
    }, 190);
  };

  const handleArtworkPointerDown = (
    event: ReactPointerEvent<SVGSVGElement>
  ) => {
    const pt = convertEventToSvgPoint(event);
    targetPointerSvgRef.current = pt;
    setLoupeSvgPos(pt);

    if (activeComposition === "fingers-single-eye" && !isXRayLoupeEnabled) {
      event.currentTarget.setPointerCapture(event.pointerId);
      dragFingerStateRef.current = {
        isDragging: true,
        startY: event.clientY,
        startAperture: fingerAperture,
      };
    } else if (activeComposition === "eye-in-lips") {
      triggerManualBlinkAndWhisper();
    }
  };

  const handleArtworkPointerMove = (
    event: ReactPointerEvent<SVGSVGElement>
  ) => {
    const pt = convertEventToSvgPoint(event);
    targetPointerSvgRef.current = pt;
    setLoupeSvgPos(pt);

    if (dragFingerStateRef.current.isDragging) {
      const deltaY = dragFingerStateRef.current.startY - event.clientY;
      const nextAperture = Math.max(
        0.1,
        Math.min(1, dragFingerStateRef.current.startAperture + deltaY / 140)
      );
      setFingerAperture(Number(nextAperture.toFixed(3)));
    }

    if (activeComposition === "eye-in-lips") {
      const distToLipEye = Math.hypot(pt.x - 380, pt.y - 232);
      const now = performance.now();
      if (
        distToLipEye < 78 &&
        now - lastProximityBlinkMsRef.current > 2400
      ) {
        lastProximityBlinkMsRef.current = now;
        triggerManualBlinkAndWhisper();
      }
    }
  };

  const handleArtworkPointerUp = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (dragFingerStateRef.current.isDragging) {
      dragFingerStateRef.current.isDragging = false;
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    }
  };

  const computeIrisOffset = (
    eyeCx: number,
    eyeCy: number,
    maxRx: number,
    maxRy: number
  ) => {
    const dx = smoothGazeSvg.x - eyeCx;
    const dy = smoothGazeSvg.y - eyeCy;
    const distance = Math.hypot(dx, dy) || 1;
    const factor = Math.min(1, distance / 185);
    return {
      ox: Number(((dx / distance) * maxRx * factor).toFixed(2)),
      oy: Number(((dy / distance) * maxRy * factor).toFixed(2)),
    };
  };

  // Göz boşluğun tam ortasına (cx = 380, cy = 212) hizalandı
  const singleEyeOffset = computeIrisOffset(380, 212, 19, 9);
  const lipEyeOffset = computeIrisOffset(380, 232, 22, 11);
  const profileEyeOffset = computeIrisOffset(286, 151, 3.2, 4.5);

  const indexPivotDeg = Number((-fingerAperture * 13.5).toFixed(2));
  const thumbPivotDeg = Number((fingerAperture * 13.5).toFixed(2));

  const aquilinePortraitFillPath =
    "M 165 26 " +
    "L 294 26 " +
    "C 308 54, 320 84, 321 112 " +
    "C 322 128, 309 140, 309 151 " +
    "C 310 158, 352 170, 372 190 " +
    "C 386 205, 396 226, 412 246 " +
    "C 419 255, 415 265, 400 269 " +
    "C 386 272, 372 271, 362 271 " +
    "C 365 281, 375 289, 385 296 " +
    "C 389 302, 383 310, 365 314 " +
    "C 382 318, 386 329, 374 338 " +
    "C 363 345, 359 351, 361 360 " +
    "C 365 372, 370 382, 364 394 " +
    "C 356 408, 332 415, 294 418 " +
    "L 165 418 Z";

  const aquilineContourStrokePath =
    "M 294 26 " +
    "C 308 54, 320 84, 321 112 " +
    "C 322 128, 309 140, 309 151 " +
    "C 310 158, 352 170, 372 190 " +
    "C 386 205, 396 226, 412 246 " +
    "C 419 255, 415 265, 400 269 " +
    "C 386 272, 372 271, 362 271 " +
    "C 365 281, 375 289, 385 296 " +
    "C 389 302, 383 310, 365 314 " +
    "C 382 318, 386 329, 374 338 " +
    "C 363 345, 359 351, 361 360 " +
    "C 365 372, 370 382, 364 394 " +
    "C 356 408, 332 415, 294 418";

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveComposition("fingers-single-eye")}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs transition-all ${
              activeComposition === "fingers-single-eye"
                ? "border border-bioluminescent bg-bioluminescent/20 text-lily-ivory"
                : "border border-white/10 bg-obsidian/70 text-moonlight-silver/70 hover:text-lily-ivory"
            }`}
          >
            <Hand className="h-3.5 w-3.5 text-bioluminescent" />
            I · Parmaklar Arasında Tek Göz
          </button>

          <button
            type="button"
            onClick={() => setActiveComposition("eye-in-lips")}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs transition-all ${
              activeComposition === "eye-in-lips"
                ? "border border-champagne-gold bg-champagne-gold/20 text-champagne-gold"
                : "border border-white/10 bg-obsidian/70 text-moonlight-silver/70 hover:text-lily-ivory"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            II · Dudaklar İçinde Göz
          </button>

          <button
            type="button"
            onClick={() => setActiveComposition("aquiline-profile")}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs transition-all ${
              activeComposition === "aquiline-profile"
                ? "border border-bioluminescent bg-bioluminescent/20 text-lily-ivory"
                : "border border-white/10 bg-obsidian/70 text-moonlight-silver/70 hover:text-lily-ivory"
            }`}
          >
            <User className="h-3.5 w-3.5 text-champagne-gold" />
            III · Kemerli Burun Etüdü
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsXRayLoupeEnabled((prev) => !prev)}
          className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all ${
            isXRayLoupeEnabled
              ? "border-champagne-gold bg-champagne-gold/25 text-lily-ivory shadow-[0_0_20px_rgba(212,175,55,0.28)]"
              : "border-bioluminescent/30 bg-forest-deep/70 text-jade-mist hover:border-bioluminescent/60"
          }`}
        >
          <Search className="h-3.5 w-3.5 text-champagne-gold" />
          X-Ray Merceği: {isXRayLoupeEnabled ? "AÇIK" : "KAPALI"}
        </button>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-bioluminescent/25 bg-[#050D09] shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
        <svg
          viewBox="0 0 760 430"
          onPointerDown={handleArtworkPointerDown}
          onPointerMove={handleArtworkPointerMove}
          onPointerUp={handleArtworkPointerUp}
          onPointerCancel={handleArtworkPointerUp}
          style={{ touchAction: "none" }}
          className={`block aspect-[760/430] w-full select-none ${
            isXRayLoupeEnabled
              ? "cursor-none"
              : activeComposition === "fingers-single-eye"
                ? "cursor-ns-resize"
                : "cursor-pointer"
          }`}
        >
          <defs>
            <radialGradient id="surrealIrisEmerald" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#04120B" />
              <stop offset="28%" stopColor="#34D399" />
              <stop offset="66%" stopColor="#145338" />
              <stop offset="90%" stopColor="#D4AF37" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#05170F" />
            </radialGradient>

            <linearGradient
              id="sideHandSkinGrad"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#DFECE4" />
              <stop offset="48%" stopColor="#B8CEC2" />
              <stop offset="86%" stopColor="#6E897B" />
              <stop offset="100%" stopColor="#263E32" />
            </linearGradient>

            <linearGradient
              id="sideThumbSkinGrad"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#9AB2A5" />
              <stop offset="45%" stopColor="#CFE0D6" />
              <stop offset="88%" stopColor="#6D887A" />
              <stop offset="100%" stopColor="#233A2E" />
            </linearGradient>

            <linearGradient
              id="backFingersShadeGrad"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#89A295" />
              <stop offset="60%" stopColor="#526C5F" />
              <stop offset="100%" stopColor="#1C3127" />
            </linearGradient>

            <filter
              id="handDepthShadow"
              x="-15%"
              y="-20%"
              width="135%"
              height="145%"
            >
              <feDropShadow
                dx="0"
                dy="8"
                stdDeviation="8"
                floodColor="#010503"
                floodOpacity="0.82"
              />
            </filter>

            <filter
              id="softAlarBlur"
              x="-30%"
              y="-30%"
              width="160%"
              height="160%"
            >
              <feGaussianBlur stdDeviation="3.2" />
            </filter>

            <linearGradient
              id="portraitChiaroscuroGrad"
              x1="0%"
              y1="35%"
              x2="100%"
              y2="45%"
            >
              <stop offset="0%" stopColor="#050D09" stopOpacity="0" />
              <stop offset="22%" stopColor="#162B21" stopOpacity="0.72" />
              <stop offset="62%" stopColor="#9BB2A5" stopOpacity="0.92" />
              <stop offset="88%" stopColor="#DCE7E0" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#F2F7F4" stopOpacity="0.98" />
            </linearGradient>

            <radialGradient id="cheekHighlightGrad" cx="58%" cy="46%" r="42%">
              <stop offset="0%" stopColor="#FAFDF9" stopOpacity="0.38" />
              <stop offset="60%" stopColor="#A7F3D0" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#050D09" stopOpacity="0" />
            </radialGradient>

            <linearGradient
              id="velvetSurrealLipsGrad"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#1C3D2E" />
              <stop offset="45%" stopColor="#2E644C" />
              <stop offset="82%" stopColor="#8AA899" />
              <stop offset="100%" stopColor="#11261C" />
            </linearGradient>

            {/* Göz kesim maskesi de tam merkeze (cx = 380, cy = 212) alındı */}
            <clipPath id="singleEyeAlmondClip">
              <path d="M 294 212 C 326 174, 434 174, 466 212 C 434 250, 326 250, 294 212 Z" />
            </clipPath>

            <clipPath id="partedLipsVoidClip">
              <path
                d={
                  isLipEyeBlinking
                    ? "M 232 232 C 295 230, 465 230, 528 232 C 465 234, 295 234, 232 232 Z"
                    : "M 228 230 C 288 192, 472 192, 532 230 C 472 276, 288 276, 228 230 Z"
                }
              />
            </clipPath>

            <clipPath id="profileEyeWedgeClip">
              <path d="M 250 153 C 266 142, 282 140, 293 144 C 294 152, 293 158, 289 163 C 274 162, 260 158, 250 153 Z" />
            </clipPath>

            <clipPath id="xraySpotlightClip">
              <circle cx={loupeSvgPos.x} cy={loupeSvgPos.y} r={96} />
            </clipPath>
          </defs>

          <rect width="760" height="430" fill="#050D09" />
          <ellipse
            cx="380"
            cy="215"
            rx="315"
            ry="180"
            fill="#0D2419"
            fillOpacity="0.55"
          />

          {/* ========================================================================= */}
          {/* KOMPOZİSYON I: BOŞLUĞUN TAM ORTASINA HİZALANMIŞ TEK GÖZ & YANDAN EL       */}
          {/* ========================================================================= */}
          {activeComposition === "fingers-single-eye" && (
            <g>
              {/* 1. Boşluğun Tam Ortasında (cx = 380, cy = 212) Duran Canlı Tek Göz */}
              <g
                style={{
                  opacity: 0.84 + fingerAperture * 0.16,
                  transition: "opacity 150ms ease",
                }}
              >
                <ellipse
                  cx="380"
                  cy="212"
                  rx="100"
                  ry="52"
                  fill="#162C21"
                  fillOpacity="0.55"
                />

                {/* Tek Göz Akı */}
                <path
                  d="M 294 212 C 326 174, 434 174, 466 212 C 434 250, 326 250, 294 212 Z"
                  fill="#E5EFE9"
                  stroke="#07160F"
                  strokeWidth="2.4"
                />

                {/* Göz Pınarı */}
                <path
                  d="M 297 212 C 304 207, 310 208, 312 212 C 310 216, 304 217, 297 212 Z"
                  fill="#7D625B"
                  fillOpacity="0.6"
                />

                {/* İmleci Takip Eden Zümrüt-Altın İris */}
                <g clipPath="url(#singleEyeAlmondClip)">
                  <g
                    transform={`translate(${380 + singleEyeOffset.ox} ${
                      212 + singleEyeOffset.oy
                    })`}
                  >
                    <circle r="30" fill="url(#surrealIrisEmerald)" />
                    {IRIS_FIBER_ANGLES.map((deg) => (
                      <line
                        key={`single-side-fiber-${deg}`}
                        x1="10"
                        y1="0"
                        x2="27.5"
                        y2="0"
                        stroke={deg % 30 === 0 ? "#D4AF37" : "#A7F3D0"}
                        strokeOpacity="0.54"
                        strokeWidth="0.9"
                        transform={`rotate(${deg})`}
                      />
                    ))}
                    <circle r="12" fill="#020604" />
                    <circle
                      cx="-7"
                      cy="-7"
                      r="4.6"
                      fill="#FFFFFF"
                      fillOpacity="0.95"
                    />
                    <circle
                      cx="6"
                      cy="5.5"
                      r="2"
                      fill="#A7F3D0"
                      fillOpacity="0.85"
                    />
                  </g>
                </g>

                {/* Göz Kapağı Kıvrımı ve Kirpikler */}
                <path
                  d="M 290 203 C 326 164, 434 164, 470 204"
                  stroke="#D4AF37"
                  strokeOpacity="0.52"
                  strokeWidth="1.3"
                  fill="none"
                />
                <path
                  d="M 292 212 C 326 172, 434 172, 468 212"
                  stroke="#040B07"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 320 192 L 312 180 M 342 184 L 337 170 M 366 180 L 364 165 M 392 180 L 395 165 M 418 184 L 424 170 M 442 192 L 451 180"
                  stroke="#040B07"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </g>

              {/* 2. Yandan Görünen Gerçek İnsan Eli */}
              <g filter="url(#handDepthShadow)">
                {/* Arka Orta ve Yüzük Parmakları */}
                <g
                  transform={`rotate(${indexPivotDeg} 238 148)`}
                  opacity="0.92"
                >
                  <path
                    d="M 225 112 L 352 74 C 362 71, 372 73, 380 79 L 458 122 C 470 129, 466 144, 452 143 L 368 108 L 245 138 Z"
                    fill="#2C4438"
                    stroke="#0A1912"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M 218 122 L 372 86 C 382 84, 392 86, 400 92 L 494 146 C 508 154, 502 172, 484 168 L 386 122 L 242 152 Z"
                    fill="url(#backFingersShadeGrad)"
                    stroke="#0A1912"
                    strokeWidth="1.5"
                  />
                </g>

                {/* Sol Bilek ve C-Biçimli Başparmak-İşaret Oyuğu */}
                <path
                  d={
                    "M -14 156 " +
                    "C 58 154, 118 148, 174 134 " +
                    "L 246 122 " +
                    "L 264 164 " +
                    "C 242 184, 240 236, 264 256 " +
                    "L 228 298 " +
                    "C 168 302, 118 282, 62 272 " +
                    "L -14 268 Z"
                  }
                  fill="url(#sideHandSkinGrad)"
                  stroke="#0B1E15"
                  strokeWidth="1.8"
                />

                {/* ÜST PARMAK: YANDAN İŞARET PARMAĞI (Bilek kökünde sert çizgi olmadan el sırtıyla bütünleşir) */}
                <g transform={`rotate(${indexPivotDeg} 246 142)`}>
                  <path
                    d={
                      "M 232 123 " +
                      "C 244 118, 256 118, 266 121 " +
                      "L 382 118 " +
                      "C 392 117, 401 120, 408 126 " +
                      "L 476 158 " +
                      "C 483 161, 490 165, 496 170 " +
                      "L 542 198 " +
                      "C 554 206, 550 222, 534 222 " +
                      "C 512 222, 492 214, 474 202 " +
                      "C 448 194, 418 182, 392 166 " +
                      "C 352 168, 302 170, 258 165 Z"
                    }
                    fill="url(#sideHandSkinGrad)"
                  />
                  {/* Yalnızca dış ve iç parmak sınırını çizen açık kontur (kök dikişini yok eder) */}
                  <path
                    d={
                      "M 238 121 " +
                      "C 248 118, 257 118, 266 121 " +
                      "L 382 118 " +
                      "C 392 117, 401 120, 408 126 " +
                      "L 476 158 " +
                      "C 483 161, 490 165, 496 170 " +
                      "L 542 198 " +
                      "C 554 206, 550 222, 534 222 " +
                      "C 512 222, 492 214, 474 202 " +
                      "C 448 194, 418 182, 392 166 " +
                      "C 352 168, 304 170, 260 165"
                    }
                    stroke="#0B1E15"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    fill="none"
                  />
                  {/* Yandan Görünen İşaret Parmağı Tırnağı */}
                  <path
                    d="M 516 183 L 543 199 C 546 202, 544 206, 539 205 L 512 189 Z"
                    fill="#F6FAF7"
                    stroke="#476355"
                    strokeWidth="1"
                  />
                  <path
                    d="M 392 166 L 397 148 M 474 202 L 480 186"
                    stroke="#355043"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </g>

                {/* ALT PARMAK: YANDAN KALIN BAŞPARMAK */}
                <g transform={`rotate(${thumbPivotDeg} 242 272)`}>
                  <path
                    d={
                      "M 216 295 " +
                      "C 256 314, 308 320, 356 312 " +
                      "C 394 306, 430 294, 462 276 " +
                      "L 528 242 " +
                      "C 542 234, 538 216, 520 218 " +
                      "C 492 220, 464 232, 438 248 " +
                      "C 394 252, 334 258, 260 254 Z"
                    }
                    fill="url(#sideThumbSkinGrad)"
                  />
                  <path
                    d={
                      "M 222 297 " +
                      "C 258 314, 308 320, 356 312 " +
                      "C 394 306, 430 294, 462 276 " +
                      "L 528 242 " +
                      "C 542 234, 538 216, 520 218 " +
                      "C 492 220, 464 232, 438 248 " +
                      "C 394 252, 336 258, 260 254"
                    }
                    stroke="#0B1E15"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    fill="none"
                  />
                  {/* Yandan Başparmak Tırnağı */}
                  <path
                    d="M 502 255 L 530 241 C 534 238, 532 234, 527 236 L 498 250 Z"
                    fill="#F6FAF7"
                    stroke="#476355"
                    strokeWidth="1"
                  />
                  <path
                    d="M 438 248 L 446 265"
                    stroke="#355043"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </g>
              </g>
            </g>
          )}

          {/* ===================================================================== */}
          {/* KOMPOZİSYON II: DUDAKLAR İÇİNDE YILDIZLI BOŞLUK VE CANLI YEŞİL GÖZ    */}
          {/* ===================================================================== */}
          {activeComposition === "eye-in-lips" && (
            <g>
              <path
                d="M 186 230 C 236 196, 298 142, 352 162 C 366 167, 374 174, 380 174 C 386 174, 394 167, 408 162 C 462 142, 524 196, 574 230 C 512 196, 248 196, 186 230 Z"
                fill="url(#velvetSurrealLipsGrad)"
                stroke="#A7F3D0"
                strokeOpacity="0.55"
                strokeWidth="1.5"
              />

              <path
                d="M 186 230 C 248 274, 512 274, 574 230 C 522 304, 452 338, 380 338 C 308 338, 238 304, 186 230 Z"
                fill="url(#velvetSurrealLipsGrad)"
                stroke="#D4AF37"
                strokeOpacity="0.5"
                strokeWidth="1.5"
              />

              <path
                d="M 310 302 C 355 316, 405 316, 450 302 M 340 288 L 336 312 M 380 292 L 380 318 M 420 288 L 424 312"
                stroke="#FAFDF9"
                strokeOpacity="0.32"
                strokeWidth="1.2"
                strokeLinecap="round"
                fill="none"
              />

              <g clipPath="url(#partedLipsVoidClip)">
                <rect x="215" y="175" width="330" height="120" fill="#020704" />

                {LIP_VOID_STARS.map((star, idx) => (
                  <circle
                    key={`void-star-${idx}`}
                    cx={star.cx}
                    cy={star.cy}
                    r={star.r}
                    fill={star.isGold ? "#D4AF37" : "#E2E8F0"}
                    fillOpacity={star.opacity}
                  />
                ))}

                <g
                  transform={`translate(${380 + lipEyeOffset.ox} ${
                    232 + lipEyeOffset.oy
                  })`}
                >
                  <circle r="42" fill="#34D399" fillOpacity="0.16" />
                  <circle
                    r="34"
                    fill="url(#surrealIrisEmerald)"
                    stroke="#D4AF37"
                    strokeOpacity="0.65"
                    strokeWidth="1.2"
                  />
                  {IRIS_FIBER_ANGLES.map((deg) => (
                    <line
                      key={`lip-fiber-${deg}`}
                      x1="12"
                      y1="0"
                      x2="31"
                      y2="0"
                      stroke={deg % 30 === 0 ? "#D4AF37" : "#A7F3D0"}
                      strokeOpacity="0.58"
                      strokeWidth="0.9"
                      transform={`rotate(${deg})`}
                    />
                  ))}
                  <circle r="13.5" fill="#010402" />
                  <circle
                    cx="-8.5"
                    cy="-8"
                    r="5"
                    fill="#FFFFFF"
                    fillOpacity="0.94"
                  />
                  <circle
                    cx="7"
                    cy="6.5"
                    r="2.2"
                    fill="#34D399"
                    fillOpacity="0.85"
                  />
                </g>
              </g>

              <path
                d={
                  isLipEyeBlinking
                    ? "M 232 232 C 295 230, 465 230, 528 232"
                    : "M 228 230 C 288 192, 472 192, 532 230 C 472 276, 288 276, 228 230 Z"
                }
                stroke="#34D399"
                strokeOpacity="0.62"
                strokeWidth="1.6"
                fill="none"
              />
            </g>
          )}

          {/* ===================================================================== */}
          {/* KOMPOZİSYON III: BELİRGİN KEMERLİ BURUN YAN PROFİL ETÜDÜ              */}
          {/* ===================================================================== */}
          {activeComposition === "aquiline-profile" && (
            <g transform="translate(55, 0)">
              <path
                d={aquilinePortraitFillPath}
                fill="url(#portraitChiaroscuroGrad)"
              />
              <path
                d={aquilinePortraitFillPath}
                fill="url(#cheekHighlightGrad)"
              />

              <path
                d="M 326 168 C 348 182, 366 202, 384 232 C 370 232, 354 236, 344 252 C 334 232, 326 200, 326 168 Z"
                fill="#4E6B5C"
                fillOpacity="0.32"
                filter="url(#softAlarBlur)"
              />
              <ellipse
                cx="354"
                cy="256"
                rx="14"
                ry="9"
                fill="#355243"
                fillOpacity="0.35"
                filter="url(#softAlarBlur)"
              />

              <path
                d={aquilineContourStrokePath}
                stroke="#FAFDF9"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />

              <ellipse
                cx="402"
                cy="251"
                rx="6.5"
                ry="4.2"
                transform="rotate(24 402 251)"
                fill="#FFFFFF"
                fillOpacity="0.45"
              />

              <path
                d="M 369 262 C 378 257, 392 258, 397 263 C 389 266, 376 266, 369 262 Z"
                fill="#07130D"
              />

              <path
                d="M 385 296 C 372 294, 354 303, 335 316 C 350 315, 360 314, 365 314 C 383 310, 389 302, 385 296 Z"
                fill="#294D3C"
                fillOpacity="0.65"
              />
              <path
                d="M 365 314 C 352 316, 342 317, 333 317"
                stroke="#081811"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />

              <g stroke="#0A1A13" strokeLinecap="round">
                {BROW_HAIR_STROKES.map((hair, idx) => (
                  <line
                    key={`brow-hair-${idx}`}
                    x1={hair.x1}
                    y1={hair.y1}
                    x2={hair.x2}
                    y2={hair.y2}
                    strokeWidth={idx < 14 ? 1.5 : 1.1}
                    strokeOpacity={0.78}
                  />
                ))}
              </g>

              <g>
                <path
                  d="M 244 145 C 263 133, 281 132, 294 139"
                  stroke="#183225"
                  strokeOpacity="0.72"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 250 153 C 266 142, 282 140, 293 144 C 294 152, 293 158, 289 163 C 274 162, 260 158, 250 153 Z"
                  fill="#E4EEE8"
                />
                <g clipPath="url(#profileEyeWedgeClip)">
                  <ellipse
                    cx={287 + profileEyeOffset.ox}
                    cy={152 + profileEyeOffset.oy}
                    rx="6.8"
                    ry="10.5"
                    fill="url(#surrealIrisEmerald)"
                  />
                  <ellipse
                    cx={289 + profileEyeOffset.ox}
                    cy={152 + profileEyeOffset.oy}
                    rx="3.1"
                    ry="5.2"
                    fill="#020604"
                  />
                  <circle
                    cx={287 + profileEyeOffset.ox}
                    cy={148 + profileEyeOffset.oy}
                    r="2"
                    fill="#FFFFFF"
                  />
                </g>

                <path
                  d="M 248 153 C 265 141, 282 139, 295 144"
                  stroke="#040B07"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 252 155 C 266 160, 279 163, 289 163"
                  stroke="#244234"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  fill="none"
                />

                <path
                  d={
                    "M 274 142 C 284 140, 295 135, 303 127 " +
                    "M 279 142 C 290 139, 301 134, 309 125 " +
                    "M 284 142 C 295 140, 305 135, 313 127 " +
                    "M 288 143 C 298 142, 307 138, 314 132 " +
                    "M 292 144 C 300 144, 307 141, 312 136"
                  }
                  stroke="#030805"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            </g>
          )}

          {/* ===================================================================== */}
          {/* X-RAY ESKİZ IŞIK MERCEĞİ                                              */}
          {/* ===================================================================== */}
          {isXRayLoupeEnabled && (
            <g>
              <g clipPath="url(#xraySpotlightClip)">
                <rect width="760" height="430" fill="#0E1A14" />
                <path
                  d="M 380 20 L 380 410 M 80 215 L 680 215"
                  stroke="#34D399"
                  strokeOpacity="0.25"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />

                {activeComposition === "fingers-single-eye" && (
                  <g stroke="#D4AF37" fill="none">
                    <g transform={`rotate(${indexPivotDeg} 246 142)`}>
                      <path
                        d="M 248 142 L 392 142 L 480 176 L 538 208"
                        stroke="#34D399"
                        strokeDasharray="4 3"
                        strokeWidth="1.5"
                      />
                      <circle cx="248" cy="142" r="7" />
                      <circle cx="392" cy="142" r="6" />
                      <circle cx="480" cy="176" r="5" />
                    </g>
                    <g transform={`rotate(${thumbPivotDeg} 242 272)`}>
                      <path
                        d="M 242 272 L 348 286 L 444 260 L 524 230"
                        stroke="#34D399"
                        strokeDasharray="4 3"
                        strokeWidth="1.5"
                      />
                      <circle cx="348" cy="286" r="7" />
                      <circle cx="444" cy="260" r="6" />
                    </g>
                    <circle
                      cx="380"
                      cy="212"
                      r="32"
                      stroke="#D4AF37"
                      strokeWidth="1.4"
                    />
                  </g>
                )}

                {activeComposition === "eye-in-lips" && (
                  <g stroke="#D4AF37" fill="none">
                    <circle cx="352" cy="194" r="28" strokeDasharray="3 3" />
                    <circle cx="408" cy="194" r="28" strokeDasharray="3 3" />
                    <circle cx="380" cy="276" r="44" strokeDasharray="4 3" />
                    <circle
                      cx="380"
                      cy="232"
                      r="34"
                      stroke="#34D399"
                      strokeWidth="1.6"
                    />
                  </g>
                )}

                {activeComposition === "aquiline-profile" && (
                  <g transform="translate(55, 0)" stroke="#D4AF37" fill="none">
                    <path
                      d="M 309 151 L 372 190 L 414 248 L 362 271 Z"
                      stroke="#34D399"
                      strokeWidth="1.4"
                      strokeDasharray="4 3"
                    />
                    <path
                      d={aquilineContourStrokePath}
                      stroke="#FAFDF9"
                      strokeOpacity="0.85"
                      strokeWidth="1.5"
                    />
                    <circle cx="309" cy="151" r="4.5" fill="#34D399" />
                    <circle cx="372" cy="190" r="5.5" fill="#D4AF37" />
                    <circle cx="412" cy="246" r="4.5" fill="#34D399" />
                    <text
                      x="382"
                      y="188"
                      fill="#D4AF37"
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      Belirgin Kemer (Rhinion)
                    </text>
                  </g>
                )}
              </g>

              <circle
                cx={loupeSvgPos.x}
                cy={loupeSvgPos.y}
                r={96}
                stroke="#D4AF37"
                strokeWidth="2"
                fill="none"
              />
              <circle
                cx={loupeSvgPos.x}
                cy={loupeSvgPos.y}
                r={101}
                stroke="#34D399"
                strokeOpacity="0.4"
                strokeDasharray="4 4"
                strokeWidth="1"
                fill="none"
              />
            </g>
          )}
        </svg>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-obsidian/85 px-4 py-3">
          {activeComposition === "fingers-single-eye" && (
            <>
              <span className="font-sans text-xs text-moonlight-silver/80">
                Yandan görünen işaret parmağı ve başparmağı esneterek{" "}
                <strong className="text-jade-mist">aradaki tek gözü</strong>{" "}
                arala:
              </span>
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] text-champagne-gold uppercase">
                  Parmak Açıklığı: %{Math.round(fingerAperture * 100)}
                </span>
                <input
                  type="range"
                  min={0.1}
                  max={1}
                  step={0.02}
                  value={fingerAperture}
                  onChange={(e) => setFingerAperture(Number(e.target.value))}
                  className="w-36 accent-emerald-400"
                />
              </div>
            </>
          )}

          {activeComposition === "eye-in-lips" && (
            <div className="flex w-full items-center justify-between gap-3">
              <p className="flex items-center gap-2 font-serif text-sm italic text-lily-ivory">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-champagne-gold" />
                “{UNSPOKEN_LIP_WHISPERS[whisperIndex]}”
              </p>
              <button
                type="button"
                onClick={triggerManualBlinkAndWhisper}
                className="cursor-pointer shrink-0 rounded-full border border-champagne-gold/40 bg-champagne-gold/15 px-3 py-1 font-mono text-[10px] text-champagne-gold hover:bg-champagne-gold/25"
              >
                Göz Kırp & Fısılda
              </button>
            </div>
          )}

          {activeComposition === "aquiline-profile" && (
            <p className="font-sans text-xs text-moonlight-silver/80">
              Klasik yan profil kemerli burun etüdü · İnşa eksenlerini görmek için sağ üstten{" "}
              <strong className="text-champagne-gold">X-Ray Merceği</strong>&apos;ni açıp profil üzerinde gezdirin.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
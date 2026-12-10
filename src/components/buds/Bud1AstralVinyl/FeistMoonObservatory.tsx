"use client";

import {
  useEffect,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Flashlight, Moon, Play, Square } from "lucide-react";
import type { SanctuarySongId } from "@/hooks/useHybridAudio";

interface HiddenNightFragment {
  id: string;
  x: number;
  y: number;
  tag: string;
  line: string;
}

const HIDDEN_DARK_FRAGMENTS: readonly HiddenNightFragment[] = [
  {
    id: "frag-1",
    x: 135,
    y: 78,
    tag: "Fısıltı I",
    line: "“Shed some light on me please...”",
  },
  {
    id: "frag-2",
    x: 550,
    y: 50,
    tag: "Gece Notu",
    line: "Karanlık ne kadar koyuysa, tuttuğun küçük ışık o kadar anlamlıdır.",
  },
  {
    id: "frag-3",
    x: 160,
    y: 238,
    tag: "Yörünge Eskizi",
    line: "Hilalden dolunaya dönen her gece, kendi ritmini bulur.",
  },
  {
    id: "frag-4",
    x: 550,
    y: 236,
    tag: "★ Dolunay Sırrı",
    line: "Gerçek dünyadaki Ay Plağına da böyle arkadan ışık tutmayı unutma...",
  },
];

const ORBIT_POLLEN_SEEDS = Array.from({ length: 16 }, (_, idx) => ({
  angleRad: (idx / 16) * Math.PI * 2,
  baseRadius: 88 + (idx % 4) * 18,
  size: 1.4 + (idx % 3) * 0.7,
}));

export interface FeistMoonObservatoryProps {
  activeSongId: SanctuarySongId | null;
  isPlaying: boolean;
  missingFilePath: string | null;
  onPlayMoonSong: (
    songId: "feist-moon" | "finneas-moon",
    initialCutoffHz: number
  ) => void;
  onStopMoonSong: () => void;
  onUpdateAcousticCutoffHz: (cutoffHz: number) => void;
}

export default function FeistMoonObservatory({
  activeSongId,
  isPlaying,
  missingFilePath,
  onPlayMoonSong,
  onStopMoonSong,
  onUpdateAcousticCutoffHz,
}: FeistMoonObservatoryProps) {
  const [moonPhase, setMoonPhase] = useState<number>(0.28);
  const [isBloodMoon, setIsBloodMoon] = useState<boolean>(false);
  const [beamPos, setBeamPos] = useState<{ x: number; y: number }>({
    x: 150,
    y: 95,
  });

  const isFullMoon = moonPhase >= 0.96;
  const isCurrentMoonAudioPlaying =
    isPlaying &&
    (activeSongId === "feist-moon" || activeSongId === "finneas-moon");

  // Ay evresi değiştikçe sesin akustik filtresi güncellenir; Dolunaydan çıkılırsa Kanlı Ay kapanır
  useEffect(() => {
    const cutoffHz = Math.round(480 + moonPhase ** 2 * 14500);
    onUpdateAcousticCutoffHz(cutoffHz);

    if (moonPhase < 0.96 && isBloodMoon) {
      setIsBloodMoon(false);
      if (isPlaying && activeSongId === "finneas-moon") {
        onPlayMoonSong("feist-moon", cutoffHz);
      }
    }
  }, [
    activeSongId,
    isBloodMoon,
    isPlaying,
    moonPhase,
    onPlayMoonSong,
    onUpdateAcousticCutoffHz,
  ]);

  // SADECE tam Dolunay (moonPhase >= 0.96) olduğunda Ay'a tıklanınca Kırmızıya döner ve Finneas çalar!
  const handleMoonClick = () => {
    if (!isFullMoon) return;

    const nextBloodState = !isBloodMoon;
    setIsBloodMoon(nextBloodState);

    if (nextBloodState) {
      onPlayMoonSong("finneas-moon", 15000);
    } else {
      onPlayMoonSong("feist-moon", 15000);
    }
  };

  const handlePointerMoveOnSky = (
    event: ReactPointerEvent<SVGSVGElement>
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 740;
    const y = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 310;
    setBeamPos({
      x: Math.max(0, Math.min(740, x)),
      y: Math.max(0, Math.min(310, y)),
    });
  };

  const R = 58;
  const terminatorRx = Number((Math.abs(1 - 2 * moonPhase) * R).toFixed(2));
  const innerSweepFlag = moonPhase < 0.5 ? 0 : 1;
  const litMoonPath = `M 0 ${-R} A ${R} ${R} 0 0 1 0 ${R} A ${terminatorRx} ${R} 0 0 ${innerSweepFlag} 0 ${-R} Z`;

  const beamRadius = Math.round(92 + moonPhase * 52);
  const phaseLabel = isBloodMoon
    ? "★ Kanlı Dolunay (FINNEAS Versiyonu)"
    : moonPhase < 0.32
      ? "Hilal (Derin Boğuk Akustik)"
      : moonPhase < 0.96
        ? "Büyüyen Ay (Dengeli Akustik)"
        : "Dolunay (Tam Akustik)";

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-1.5 font-sans text-xs text-moonlight-silver/80">
          <Flashlight className="h-3.5 w-3.5 text-champagne-gold" />
          İmlecini/parmağını karanlıkta fener gibi gezdirerek gizli satırları aydınlat; Ay&apos;ın evresini çevirdikçe sesi dönüştür.
        </p>

        <button
          type="button"
          onClick={() => {
            if (isCurrentMoonAudioPlaying) {
              onStopMoonSong();
            } else {
              const initialHz = Math.round(480 + moonPhase ** 2 * 14500);
              onPlayMoonSong(
                isBloodMoon ? "finneas-moon" : "feist-moon",
                initialHz
              );
            }
          }}
          className={`cursor-pointer inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs transition-all ${
            isBloodMoon
              ? "border-rose-500/70 bg-rose-950/60 text-rose-200 hover:bg-rose-900/60"
              : "border-champagne-gold/55 bg-champagne-gold/20 text-champagne-gold hover:bg-champagne-gold/30"
          }`}
        >
          {isCurrentMoonAudioPlaying ? (
            <>
              <Square className="h-3 w-3 fill-current" />
              {activeSongId === "finneas-moon"
                ? "My Moon My Man (Finneas) · Durdur"
                : "My Moon My Man (Feist) · Durdur"}
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 fill-current" />
              {isBloodMoon
                ? "My Moon My Man (Finneas) · Başlat"
                : "My Moon My Man (Feist) · Başlat"}
            </>
          )}
        </button>
      </div>

      <div
        className={`relative overflow-hidden rounded-3xl border bg-[#010403] shadow-[0_24px_60px_rgba(0,0,0,0.92)] transition-colors duration-700 ${
          isBloodMoon ? "border-rose-500/50" : "border-bioluminescent/25"
        }`}
      >
        <svg
          viewBox="0 0 740 310"
          onPointerDown={handlePointerMoveOnSky}
          onPointerMove={handlePointerMoveOnSky}
          style={{ touchAction: "none" }}
          className="block aspect-[740/310] w-full cursor-none select-none"
        >
          <defs>
            <radialGradient id="lunarSurfaceSilverGrad" cx="38%" cy="38%" r="65%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </radialGradient>

            {/* Kanlı Dolunay (Blood Moon) Kırmızı Gradyanı */}
            <radialGradient id="lunarSurfaceBloodGrad" cx="36%" cy="34%" r="68%">
              <stop offset="0%" stopColor="#FECACA" />
              <stop offset="35%" stopColor="#EF4444" />
              <stop offset="75%" stopColor="#991B1B" />
              <stop offset="100%" stopColor="#450A0A" />
            </radialGradient>

            <radialGradient
              id="shedSomeLightMaskGrad"
              gradientUnits="userSpaceOnUse"
              cx={beamPos.x}
              cy={beamPos.y}
              r={beamRadius}
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="58%" stopColor="#FFFFFF" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>

            <mask id="flashlightSpotlightMask">
              <rect width="740" height="310" fill="#000000" />
              <circle
                cx={beamPos.x}
                cy={beamPos.y}
                r={beamRadius}
                fill="url(#shedSomeLightMaskGrad)"
              />
            </mask>

            <clipPath id="litLunarPhaseClip">
              <path d={litMoonPath} />
            </clipPath>
          </defs>

          <rect
            width="740"
            height="310"
            fill={isBloodMoon ? "#090204" : "#020504"}
          />

          <g mask="url(#flashlightSpotlightMask)">
            <rect
              width="740"
              height="310"
              fill={isBloodMoon ? "#24070D" : "#091D14"}
            />

            <path
              d="M 75 60 L 145 95 L 210 72 M 530 70 L 605 96 L 660 64 M 95 225 L 175 252 L 230 228"
              stroke={isBloodMoon ? "#FB7185" : "#34D399"}
              strokeOpacity="0.35"
              strokeDasharray="3 3"
              fill="none"
            />

            {HIDDEN_DARK_FRAGMENTS.map((frag) => (
              <g key={frag.id} transform={`translate(${frag.x}, ${frag.y})`}>
                <text
                  x="0"
                  y="0"
                  textAnchor="middle"
                  fill={isBloodMoon ? "#FDA4AF" : "#D4AF37"}
                  fontSize="9.5"
                  fontFamily="monospace"
                >
                  {frag.tag}
                </text>
                <text
                  x="0"
                  y="18"
                  textAnchor="middle"
                  fill="#FAFDF9"
                  fontSize="12.5"
                  fontStyle="italic"
                  fontFamily="Georgia, serif"
                >
                  {frag.line}
                </text>
              </g>
            ))}
          </g>

          <circle
            cx={beamPos.x}
            cy={beamPos.y}
            r={beamRadius}
            fill={isBloodMoon ? "#F43F5E" : "#FDE68A"}
            fillOpacity="0.06"
            stroke={isBloodMoon ? "#FB7185" : "#D4AF37"}
            strokeOpacity="0.3"
            strokeWidth="1"
          />

          {/* Merkezdeki Ay (Dolunay olduğunda tıklanabilir!) */}
          <g
            transform="translate(370, 155)"
            onClick={(e) => {
              e.stopPropagation();
              handleMoonClick();
            }}
            className={isFullMoon ? "cursor-pointer" : undefined}
          >
            {ORBIT_POLLEN_SEEDS.map((seed, idx) => {
              const pullFactor = 1.18 - moonPhase * 0.42;
              const r = seed.baseRadius * pullFactor;
              const px = Number((Math.cos(seed.angleRad) * r).toFixed(1));
              const py = Number((Math.sin(seed.angleRad) * r * 0.72).toFixed(1));

              return (
                <circle
                  key={`lunar-pollen-${idx}`}
                  cx={px}
                  cy={py}
                  r={seed.size}
                  fill={
                    isBloodMoon
                      ? idx % 2 === 0
                        ? "#EF4444"
                        : "#FCA5A5"
                      : idx % 2 === 0
                        ? "#D4AF37"
                        : "#34D399"
                  }
                  fillOpacity={0.35 + moonPhase * 0.55}
                />
              );
            })}

            {/* Dış Ay Koronası */}
            <circle
              r={R + 22 + moonPhase * 24}
              fill={isBloodMoon ? "#DC2626" : "#FDE68A"}
              fillOpacity={isBloodMoon ? 0.28 : 0.05 + moonPhase * 0.14}
            />

            <circle
              r={R}
              fill="#07110D"
              stroke={isBloodMoon ? "#EF4444" : "#1E362B"}
              strokeWidth={isBloodMoon ? "2" : "1.2"}
            />

            <path
              d={litMoonPath}
              fill={
                isBloodMoon
                  ? "url(#lunarSurfaceBloodGrad)"
                  : "url(#lunarSurfaceSilverGrad)"
              }
            />

            <g
              clipPath="url(#litLunarPhaseClip)"
              fill={isBloodMoon ? "#450A0A" : "#94A3B8"}
              opacity={isBloodMoon ? "0.42" : "0.32"}
            >
              <circle cx="-14" cy="-18" r="11" />
              <circle cx="18" cy="-8" r="15" />
              <circle cx="8" cy="22" r="9" />
              <circle cx="-22" cy="14" r="7" />
              <circle cx="28" cy="18" r="6" />
            </g>
          </g>
        </svg>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-obsidian/90 px-4 py-3">
          <div className="flex items-center gap-2">
            <Moon
              className={`h-4 w-4 ${
                isBloodMoon ? "text-rose-400" : "text-champagne-gold"
              }`}
            />
            <span
              className={`font-mono text-xs ${
                isBloodMoon ? "text-rose-300 font-semibold" : "text-jade-mist"
              }`}
            >
              {phaseLabel}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] text-moonlight-silver/60">
              Hilal ☾
            </span>
            <input
              type="range"
              min={0.14}
              max={1}
              step={0.02}
              value={moonPhase}
              onChange={(e) => setMoonPhase(Number(e.target.value))}
              className={isBloodMoon ? "w-40 accent-rose-500" : "w-40 accent-amber-300"}
            />
            <span className="font-mono text-[10px] text-champagne-gold">
              ◯ Dolunay
            </span>
          </div>
        </div>
      </div>

      {missingFilePath && (
        <p className="font-mono text-[10px] text-rose-300/85">
          Ses dosyası bekleniyor: <code>public{missingFilePath}</code>
        </p>
      )}
    </div>
  );
}
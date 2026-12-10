"use client";

import { useState } from "react";
import LilyBud, {
  type ActiveBudCategoryId,
  type LilyBudConfig,
} from "./LilyBud";
import LilyPetal, {
  type LilyPetalConfig,
  type PetalCategoryId,
} from "./LilyPetal";

// 1.2 Etkileşim Kuralları: Saat yönünde 1'den 6'ya kesin açısal yerleşim
export const MASTER_LILY_PETALS: readonly LilyPetalConfig[] = [
  {
    id: "bl",
    petalNumber: 1,
    baseAngleDeg: -120, // Sol-Üst
    whorlLayer: "outer",
    romanNumeral: "I",
    whisperTitle: "Gece Pisti",
    whisperSubtitle: "X-Hunter · Yağmurlu Kokpit",
    contourVariant: 0,
  },
  {
    id: "hobby",
    petalNumber: 2,
    baseAngleDeg: -60, // Sağ-Üst
    whorlLayer: "inner",
    romanNumeral: "II",
    whisperTitle: "Kurgu Simyacısı",
    whisperSubtitle: "Eskiz Tuvali & Evren Ağı",
    contourVariant: 1,
  },
  {
    id: "drawing",
    petalNumber: 3,
    baseAngleDeg: 0, // Sağ / Doğu / 0°
    whorlLayer: "outer",
    romanNumeral: "III",
    whisperTitle: "Sürreal Anatomi",
    whisperSubtitle: "Bakışın ve Eskizin Aynası",
    contourVariant: 1,
  },
  {
    id: "book",
    petalNumber: 4,
    baseAngleDeg: 60, // Sağ-Alt
    whorlLayer: "inner",
    romanNumeral: "IV",
    whisperTitle: "Saat 03:14",
    whisperSubtitle: "Silinen Satırlar & Yazar Modu",
    contourVariant: 2,
  },
  {
    id: "anime",
    petalNumber: 5,
    baseAngleDeg: 120, // Sol-Alt
    whorlLayer: "outer",
    romanNumeral: "V",
    whisperTitle: "Dört Ruhun Anıtı",
    whisperSubtitle: "İsimsiz Hafıza Tapınağı",
    contourVariant: 2,
  },
  {
    id: "butterfly",
    petalNumber: 6,
    baseAngleDeg: 180, // Sol / Batı / 180°
    whorlLayer: "inner",
    romanNumeral: "VI",
    whisperTitle: "Kelebek Serası",
    whisperSubtitle: "Zaman Kapsülü Kozaları",
    contourVariant: 0,
  },
];

// 5 Tomurcuk: Yalnızca 2 tanesi aktif/tıklanabilir, 3 tanesi pasif/mat
export const MASTER_LILY_BUDS: readonly LilyBudConfig[] = [
  {
    id: "passive-west",
    isActive: false,
    lateralSweepDirection: -1,
    breatheDelaySec: 0.2,
    idleCurve: {
      p0x: 0,
      p0y: 0,
      p1x: -36,
      p1y: 6,
      p2x: -82,
      p2y: 16,
      p3x: -124,
      p3y: 30,
    },
  },
  {
    id: "passive-south",
    isActive: false,
    lateralSweepDirection: 1,
    breatheDelaySec: 1.7,
    idleCurve: {
      p0x: 0,
      p0y: 0,
      p1x: -4,
      p1y: 42,
      p2x: -8,
      p2y: 88,
      p3x: -6,
      p3y: 132,
    },
  },
  {
    id: "passive-east",
    isActive: false,
    lateralSweepDirection: 1,
    breatheDelaySec: 3.1,
    idleCurve: {
      p0x: 0,
      p0y: 0,
      p1x: 38,
      p1y: 8,
      p2x: 84,
      p2y: 18,
      p3x: 122,
      p3y: 34,
    },
  },
  {
    id: "song",
    isActive: true,
    activeCategory: "song",
    whisperTitle: "Astral Gramofon",
    whisperSubtitle: "Ay Plağı & Üç Şarkı Evreni",
    lateralSweepDirection: -1,
    breatheDelaySec: 0.4,
    idleCurve: {
      p0x: 0,
      p0y: 0,
      p1x: -18,
      p1y: -58,
      p2x: -44,
      p2y: -112,
      p3x: -60,
      p3y: -158,
    },
    // Yerçekimiyle sarktığında alt yaprakların (+291) ötesine (+368..+402) temizce iner
    droopedCurve: {
      p0x: 0,
      p0y: 0,
      p1x: -24,
      p1y: 112,
      p2x: -5,
      p2y: 252,
      p3x: 0,
      p3y: 368,
    },
  },
  {
    id: "game",
    isActive: true,
    activeCategory: "game",
    whisperTitle: "Zümrüt Oyun Salonu",
    whisperSubtitle: "Multiplayer Parti & Kaos Kulübü",
    lateralSweepDirection: 1,
    breatheDelaySec: 1.5,
    idleCurve: {
      p0x: 0,
      p0y: 0,
      p1x: 18,
      p1y: -56,
      p2x: 46,
      p2y: -108,
      p3x: 62,
      p3y: -154,
    },
    droopedCurve: {
      p0x: 0,
      p0y: 0,
      p1x: 24,
      p1y: 112,
      p2x: 5,
      p2y: 252,
      p3x: 0,
      p3y: 368,
    },
  },
];

export interface HoverWhisperDescriptor {
  badge: string;
  title: string;
  subtitle: string;
  isStarredPhygital: boolean;
}

export interface MasterLilySVGProps {
  activePetalId?: PetalCategoryId | null;
  activeBudId?: ActiveBudCategoryId | null;
  budDroopProgress?: number;
  onSelectPetal?: (petalId: PetalCategoryId) => void;
  onSelectBud?: (budId: ActiveBudCategoryId) => void;
  onWhisperChange?: (whisper: HoverWhisperDescriptor | null) => void;
}

export default function MasterLilySVG({
  activePetalId = null,
  activeBudId = null,
  budDroopProgress = 0,
  onSelectPetal,
  onSelectBud,
  onWhisperChange,
}: MasterLilySVGProps) {
  const [hoveredPetalId, setHoveredPetalId] =
    useState<PetalCategoryId | null>(null);
  const [hoveredBudId, setHoveredBudId] =
    useState<ActiveBudCategoryId | null>(null);

  const outerWhorlPetals = MASTER_LILY_PETALS.filter(
    (petal) => petal.whorlLayer === "outer"
  );
  const innerWhorlPetals = MASTER_LILY_PETALS.filter(
    (petal) => petal.whorlLayer === "inner"
  );

  const passiveBuds = MASTER_LILY_BUDS.filter((bud) => !bud.isActive);
  const activeBuds = MASTER_LILY_BUDS.filter((bud) => bud.isActive);

  const isAnyCategoryOpen = activePetalId !== null || activeBudId !== null;

  const handleHoverPetal = (petalId: PetalCategoryId | null) => {
    setHoveredPetalId(petalId);
    if (!onWhisperChange) return;

    if (!petalId) {
      onWhisperChange(null);
      return;
    }

    const foundPetal = MASTER_LILY_PETALS.find((item) => item.id === petalId);
    if (foundPetal) {
      onWhisperChange({
        badge: `Yaprak ${foundPetal.romanNumeral}`,
        title: foundPetal.whisperTitle,
        subtitle: foundPetal.whisperSubtitle,
        isStarredPhygital: false,
      });
    }
  };

  const handleHoverBud = (budId: ActiveBudCategoryId | null) => {
    setHoveredBudId(budId);
    if (!onWhisperChange) return;

    if (!budId) {
      onWhisperChange(null);
      return;
    }

    const foundBud = MASTER_LILY_BUDS.find(
      (item) => item.activeCategory === budId
    );
    if (foundBud && foundBud.whisperTitle && foundBud.whisperSubtitle) {
      onWhisperChange({
        badge: budId === "song" ? "★ Yıldızlı Tomurcuk I" : "★ Yıldızlı Tomurcuk II",
        title: foundBud.whisperTitle,
        subtitle: foundBud.whisperSubtitle,
        isStarredPhygital: true,
      });
    }
  };

  return (
    <svg
      viewBox="-440 -440 880 880"
      overflow="visible"
      className="h-full w-full select-none"
      aria-label="Gece Zambağı Merkez Sığınağı"
    >
      <defs>
        {/* İç halka yaprakların alt halkaya düşürdüğü yumuşak botanik derinlik gölgesi */}
        <filter
          id="petalOverlapShadow"
          x="-20%"
          y="-35%"
          width="145%"
          height="170%"
        >
          <feDropShadow
            dx="0"
            dy="6"
            stdDeviation="10"
            floodColor="#020704"
            floodOpacity="0.68"
          />
        </filter>

        {/* Çiçeğin tamamının arka plan üzerindeki kadifemsi derinlik gölgesi */}
        <filter
          id="masterLilyAuraShadow"
          x="-30%"
          y="-30%"
          width="160%"
          height="160%"
        >
          <feDropShadow
            dx="0"
            dy="18"
            stdDeviation="24"
            floodColor="#010402"
            floodOpacity="0.82"
          />
        </filter>

        {/* Aktif Tomurcuk ışıltı filtresi */}
        <filter
          id="activeBudGlowFilter"
          x="-60%"
          y="-60%"
          width="220%"
          height="220%"
        >
          <feGaussianBlur stdDeviation="3.2" result="blurredGlow" />
          <feMerge>
            <feMergeNode in="blurredGlow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Dış Halka Yaprak Gövde Gradyanı */}
        <linearGradient
          id="lilyOuterPetalBodyGrad"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0%" stopColor="#0D2D1E" />
          <stop offset="16%" stopColor="#265C43" />
          <stop offset="38%" stopColor="#B5D4C4" />
          <stop offset="68%" stopColor="#E4EFE9" />
          <stop offset="90%" stopColor="#F3F8F4" />
          <stop offset="100%" stopColor="#FAFDF9" />
        </linearGradient>

        {/* İç Halka Yaprak Gövde Gradyanı */}
        <linearGradient
          id="lilyInnerPetalBodyGrad"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0%" stopColor="#0F3322" />
          <stop offset="15%" stopColor="#2B684C" />
          <stop offset="36%" stopColor="#C6E1D3" />
          <stop offset="64%" stopColor="#EDF5F0" />
          <stop offset="88%" stopColor="#F7FBF7" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>

        {/* Orta Damar Alt Yarı Boyuna Katlanma Gölgesi */}
        <linearGradient
          id="lilyPetalFoldShadeGrad"
          x1="15%"
          y1="0%"
          x2="85%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#071C12" stopOpacity="0.42" />
          <stop offset="48%" stopColor="#275340" stopOpacity="0.22" />
          <stop offset="85%" stopColor="#94B8A7" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#E2E8F0" stopOpacity="0.04" />
        </linearGradient>

        {/* Merkez Nektar Boğazı */}
        <linearGradient
          id="lilyNectarThroatGrad"
          x1="0%"
          y1="50%"
          x2="46%"
          y2="50%"
        >
          <stop offset="0%" stopColor="#04110B" stopOpacity="0.95" />
          <stop offset="28%" stopColor="#0E3B27" stopOpacity="0.72" />
          <stop offset="58%" stopColor="#34D399" stopOpacity="0.22" />
          <stop offset="80%" stopColor="#D4AF37" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
        </linearGradient>

        {/* Hover / Seçim Biyolüminesan İç Işıma */}
        <linearGradient
          id="lilyBioluminescentHoverGrad"
          x1="0%"
          y1="50%"
          x2="100%"
          y2="50%"
        >
          <stop offset="0%" stopColor="#34D399" stopOpacity="0.34" />
          <stop offset="45%" stopColor="#A7F3D0" stopOpacity="0.22" />
          <stop offset="82%" stopColor="#D4AF37" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FAFDF9" stopOpacity="0.38" />
        </linearGradient>

        {/* Ana Damar Ağı Gradyanı */}
        <linearGradient
          id="lilyPrimaryVeinGrad"
          x1="0%"
          y1="50%"
          x2="100%"
          y2="50%"
        >
          <stop offset="0%" stopColor="#34D399" stopOpacity="0.65" />
          <stop offset="35%" stopColor="#28664B" stopOpacity="0.48" />
          <stop offset="75%" stopColor="#7BA692" stopOpacity="0.36" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.28" />
        </linearGradient>

        {/* Orta Omurga Damar (Midrib) Gradyanı */}
        <linearGradient
          id="lilyMidribRidgeGrad"
          x1="0%"
          y1="50%"
          x2="100%"
          y2="50%"
        >
          <stop offset="0%" stopColor="#174D36" />
          <stop offset="24%" stopColor="#34D399" />
          <stop offset="56%" stopColor="#D4AF37" />
          <stop offset="86%" stopColor="#F6F9F4" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>

        {/* Saten Kenar Işık Çizgileri */}
        <linearGradient
          id="lilyIdleRimHighlightGrad"
          x1="0%"
          y1="50%"
          x2="100%"
          y2="50%"
        >
          <stop offset="0%" stopColor="#34D399" stopOpacity="0.15" />
          <stop offset="55%" stopColor="#F6F9F4" stopOpacity="0.68" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.92" />
        </linearGradient>

        <linearGradient
          id="lilyActiveRimGlowGrad"
          x1="0%"
          y1="50%"
          x2="100%"
          y2="50%"
        >
          <stop offset="0%" stopColor="#34D399" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#D4AF37" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
        </linearGradient>

        {/* Çiy Damlası Kırılma Gradyanı */}
        <radialGradient id="lilyDewdropGrad" cx="35%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="42%" stopColor="#A7F3D0" stopOpacity="0.58" />
          <stop offset="82%" stopColor="#144530" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#071C12" stopOpacity="0.72" />
        </radialGradient>

        {/* Merkez Kalp Yuvası */}
        <radialGradient id="lilyCenterHeartGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#030D08" stopOpacity="0.96" />
          <stop offset="45%" stopColor="#0C2E1F" stopOpacity="0.82" />
          <stop offset="78%" stopColor="#34D399" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
        </radialGradient>

        {/* Pasif Tomurcuk Mat Gradyanları */}
        <linearGradient
          id="passiveBudStemGrad"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#0E291C" />
          <stop offset="60%" stopColor="#2A4F3D" />
          <stop offset="100%" stopColor="#466B58" />
        </linearGradient>

        <linearGradient
          id="passiveBudHeadGrad"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0%" stopColor="#284235" />
          <stop offset="55%" stopColor="#466353" />
          <stop offset="100%" stopColor="#5D7868" />
        </linearGradient>

        {/* Aktif Yıldızlı Tomurcuk Gradyanları */}
        <linearGradient
          id="activeBudStemGrad"
          x1="0%"
          y1="100%"
          x2="0%"
          y2="0%"
        >
          <stop offset="0%" stopColor="#0D3322" />
          <stop offset="48%" stopColor="#28996B" />
          <stop offset="84%" stopColor="#8CE2B8" />
          <stop offset="100%" stopColor="#D4AF37" />
        </linearGradient>

        <linearGradient
          id="activeBudCapsuleGrad"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0%" stopColor="#145238" />
          <stop offset="42%" stopColor="#34D399" />
          <stop offset="78%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#FAFDF9" />
        </linearGradient>

        <linearGradient
          id="activeBudInnerCoreGrad"
          x1="0%"
          y1="50%"
          x2="100%"
          y2="50%"
        >
          <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.65" />
          <stop offset="60%" stopColor="#FAFDF9" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
        </linearGradient>

        <radialGradient id="activeBudShimmerAuraGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#34D399" stopOpacity="0.52" />
          <stop offset="48%" stopColor="#D4AF37" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Merkez Arka Plan Biyolüminesan Zambak Halesi */}
      <circle
        cx={0}
        cy={0}
        r={290}
        fill="url(#activeBudShimmerAuraGrad)"
        opacity={0.26}
        className="pointer-events-none"
      />

      {/* ANA ÇİÇEK GÖVDESİ (6 Taç Yaprak + 5 Tomurcuk) */}
      <g filter="url(#masterLilyAuraShadow)">
        {/* Katman 1: Dış Halka Taç Yapraklar (1: Sol-Üst, 3: Sağ, 5: Sol-Alt) */}
        <g data-layer="outer-whorl-petals">
          {outerWhorlPetals.map((petalConfig) => (
            <LilyPetal
              key={petalConfig.id}
              petalConfig={petalConfig}
              isSelected={activePetalId === petalConfig.id}
              isAnyCategoryOpen={isAnyCategoryOpen}
              isHovered={hoveredPetalId === petalConfig.id}
              onSelectPetal={(id) => onSelectPetal?.(id)}
              onHoverPetal={handleHoverPetal}
            />
          ))}
        </g>

        {/* Katman 2: İç Halka Taç Yapraklar (2: Sağ-Üst, 4: Sağ-Alt, 6: Sol) */}
        <g data-layer="inner-whorl-petals">
          {innerWhorlPetals.map((petalConfig) => (
            <LilyPetal
              key={petalConfig.id}
              petalConfig={petalConfig}
              isSelected={activePetalId === petalConfig.id}
              isAnyCategoryOpen={isAnyCategoryOpen}
              isHovered={hoveredPetalId === petalConfig.id}
              onSelectPetal={(id) => onSelectPetal?.(id)}
              onHoverPetal={handleHoverPetal}
            />
          ))}
        </g>

        {/* Katman 3: Nektar Kalbi (6 yaprağın merkezdeki doğal kadifemsi birleşim gölgesi) */}
        <circle
          cx={0}
          cy={0}
          r={34}
          fill="url(#lilyCenterHeartGrad)"
          className="pointer-events-none"
        />
        <circle
          cx={0}
          cy={0}
          r={7.5}
          fill="#0B291C"
          stroke="#34D399"
          strokeOpacity={0.42}
          strokeWidth={1}
          className="pointer-events-none"
        />

        {/* Katman 4: 3 Pasif Dekoratif Tomurcuk (pointer-events: none) */}
        <g data-layer="passive-buds" style={{ pointerEvents: "none" }}>
          {passiveBuds.map((budConfig) => (
            <LilyBud
              key={budConfig.id}
              budConfig={budConfig}
              isSelected={false}
              isHovered={false}
            />
          ))}
        </g>

        {/* Katman 5: 2 Aktif Yıldızlı Phygital Tomurcuk (Şarkı & Oyun) */}
        <g data-layer="active-starred-buds">
          {activeBuds.map((budConfig) => {
            const isThisBudActive = activeBudId === budConfig.activeCategory;
            const isThisBudHovered = hoveredBudId === budConfig.activeCategory;

            return (
              <LilyBud
                key={budConfig.id}
                budConfig={budConfig}
                budDroopProgress={isThisBudActive ? budDroopProgress : 0}
                isSelected={isThisBudActive}
                isHovered={isThisBudHovered}
                onSelectActiveBud={(id) => onSelectBud?.(id)}
                onHoverActiveBud={handleHoverBud}
              />
            );
          })}
        </g>
      </g>
    </svg>
  );
}
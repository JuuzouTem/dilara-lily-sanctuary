"use client";

import type { KeyboardEvent } from "react";

export type PetalCategoryId =
  | "bl"
  | "hobby"
  | "drawing"
  | "book"
  | "anime"
  | "butterfly";

export interface LilyPetalConfig {
  id: PetalCategoryId;
  petalNumber: 1 | 2 | 3 | 4 | 5 | 6;
  baseAngleDeg: number;
  whorlLayer: "outer" | "inner";
  romanNumeral: string;
  whisperTitle: string;
  whisperSubtitle: string;
  contourVariant: 0 | 1 | 2;
}

export const PETAL_TIP_RADIUS_SVG = 336;

interface PetalSpeckle {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  rotateDeg: number;
  isGoldTinted: boolean;
  opacity: number;
}

interface PetalDewdrop {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  rotateDeg: number;
}

interface PetalContourGeometry {
  fullSilhouettePath: string;
  lowerHalfShadePath: string;
  upperMarginHighlightPath: string;
  lowerMarginHighlightPath: string;
  primaryVeinPaths: readonly string[];
  capillaryVeinPaths: readonly string[];
  speckles: readonly PetalSpeckle[];
  dewdrops: readonly PetalDewdrop[];
}

// Dış halka (1, 3, 5) — daha zarif mızraksı kıvrım; uç noktası tam (336, 0)
const OUTER_WHORL_GEOMETRY: PetalContourGeometry = {
  fullSilhouettePath:
    "M 0 0 " +
    "C 18 -10, 40 -26, 68 -42 " +
    "C 104 -61, 146 -68, 188 -62 " +
    "C 226 -56, 262 -41, 294 -22 " +
    "C 312 -11, 325 -4, 336 0 " +
    "C 325 4, 312 11, 294 22 " +
    "C 262 41, 226 56, 188 62 " +
    "C 146 68, 104 61, 68 42 " +
    "C 40 26, 18 10, 0 0 Z",
  lowerHalfShadePath:
    "M 0 0 " +
    "C 92 2.2, 214 1.4, 336 0 " +
    "C 325 4, 312 11, 294 22 " +
    "C 262 41, 226 56, 188 62 " +
    "C 146 68, 104 61, 68 42 " +
    "C 40 26, 18 10, 0 0 Z",
  upperMarginHighlightPath:
    "M 34 -22 C 88 -54, 152 -67, 212 -56 C 258 -47, 298 -24, 334 -0.8",
  lowerMarginHighlightPath:
    "M 42 26 C 96 56, 156 66, 214 55 C 258 46, 298 23, 334 0.8",
  primaryVeinPaths: [
    "M 18 -2 C 66 -20, 128 -46, 206 -49 C 252 -50, 292 -26, 322 -6",
    "M 34 -2 C 88 -16, 152 -34, 228 -34 C 268 -34, 302 -17, 327 -3.5",
    "M 58 -1.5 C 116 -11, 180 -21, 252 -19 C 284 -18, 310 -9, 330 -1.8",
    "M 92 -1 C 148 -6, 208 -10, 274 -8 C 298 -7, 316 -3.5, 332 -0.8",
    "M 18 2 C 66 20, 128 46, 206 49 C 252 50, 292 26, 322 6",
    "M 34 2 C 88 16, 152 34, 228 34 C 268 34, 302 17, 327 3.5",
    "M 58 1.5 C 116 11, 180 21, 252 19 C 284 18, 310 9, 330 1.8",
    "M 92 1 C 148 6, 208 10, 274 8 C 298 7, 316 3.5, 332 0.8",
  ],
  capillaryVeinPaths: [
    "M 96 -28 C 122 -38, 152 -46, 184 -52",
    "M 134 -24 C 164 -33, 194 -39, 226 -42",
    "M 168 -14 C 198 -21, 228 -25, 258 -26",
    "M 96 28 C 122 38, 152 46, 184 52",
    "M 134 24 C 164 33, 194 39, 226 42",
    "M 168 14 C 198 21, 228 25, 258 26",
  ],
  speckles: [
    { cx: 48, cy: -9, rx: 3.1, ry: 1.2, rotateDeg: -14, isGoldTinted: true, opacity: 0.62 },
    { cx: 56, cy: 11, rx: 2.8, ry: 1.1, rotateDeg: 15, isGoldTinted: false, opacity: 0.58 },
    { cx: 68, cy: -18, rx: 3.4, ry: 1.25, rotateDeg: -18, isGoldTinted: false, opacity: 0.55 },
    { cx: 74, cy: 6, rx: 2.5, ry: 0.95, rotateDeg: 8, isGoldTinted: true, opacity: 0.6 },
    { cx: 86, cy: -12, rx: 2.9, ry: 1.1, rotateDeg: -10, isGoldTinted: false, opacity: 0.52 },
    { cx: 92, cy: 21, rx: 3.2, ry: 1.15, rotateDeg: 19, isGoldTinted: false, opacity: 0.5 },
    { cx: 108, cy: -27, rx: 2.7, ry: 1.0, rotateDeg: -16, isGoldTinted: true, opacity: 0.48 },
    { cx: 114, cy: 14, rx: 2.4, ry: 0.95, rotateDeg: 12, isGoldTinted: false, opacity: 0.46 },
    { cx: 128, cy: -8, rx: 2.2, ry: 0.85, rotateDeg: -6, isGoldTinted: true, opacity: 0.44 },
    { cx: 136, cy: 29, rx: 2.6, ry: 0.95, rotateDeg: 17, isGoldTinted: false, opacity: 0.4 },
    { cx: 152, cy: -21, rx: 2.1, ry: 0.8, rotateDeg: -12, isGoldTinted: false, opacity: 0.36 },
    { cx: 166, cy: 9, rx: 1.9, ry: 0.75, rotateDeg: 7, isGoldTinted: true, opacity: 0.34 },
    { cx: 184, cy: -15, rx: 1.7, ry: 0.7, rotateDeg: -8, isGoldTinted: false, opacity: 0.28 },
    { cx: 196, cy: 18, rx: 1.6, ry: 0.65, rotateDeg: 10, isGoldTinted: false, opacity: 0.25 },
  ],
  dewdrops: [
    { cx: 146, cy: -32, rx: 4.6, ry: 3.2, rotateDeg: -14 },
    { cx: 224, cy: 19, rx: 3.5, ry: 2.5, rotateDeg: 11 },
  ],
};

// İç halka (2, 4, 6) — daha geniş, dalgalı (ruffled) saten kenarlı; uç noktası yine tam (336, 0)
const INNER_WHORL_GEOMETRY: PetalContourGeometry = {
  fullSilhouettePath:
    "M 0 0 " +
    "C 16 -13, 38 -32, 66 -51 " +
    "C 96 -71, 128 -79, 162 -76 " +
    "C 188 -74, 210 -64, 234 -56 " +
    "C 262 -46, 286 -30, 308 -15 " +
    "C 320 -7, 329 -2.5, 336 0 " +
    "C 329 2.5, 320 7, 308 15 " +
    "C 286 30, 262 46, 234 56 " +
    "C 210 64, 188 74, 162 76 " +
    "C 128 79, 96 71, 66 51 " +
    "C 38 32, 16 13, 0 0 Z",
  lowerHalfShadePath:
    "M 0 0 " +
    "C 94 2.6, 216 1.6, 336 0 " +
    "C 329 2.5, 320 7, 308 15 " +
    "C 286 30, 262 46, 234 56 " +
    "C 210 64, 188 74, 162 76 " +
    "C 128 79, 96 71, 66 51 " +
    "C 38 32, 16 13, 0 0 Z",
  upperMarginHighlightPath:
    "M 30 -26 C 82 -65, 138 -78, 190 -69 C 242 -60, 290 -29, 334 -0.8",
  lowerMarginHighlightPath:
    "M 36 30 C 88 67, 142 78, 194 68 C 244 58, 292 28, 334 0.8",
  primaryVeinPaths: [
    "M 16 -2.5 C 62 -26, 118 -58, 186 -62 C 238 -65, 284 -33, 320 -7",
    "M 30 -2 C 82 -20, 144 -43, 216 -43 C 262 -43, 298 -20, 326 -4",
    "M 52 -1.8 C 108 -14, 172 -27, 246 -25 C 282 -24, 308 -11, 329 -2",
    "M 84 -1.2 C 142 -8, 204 -13, 272 -10 C 298 -9, 316 -4, 332 -0.9",
    "M 16 2.5 C 62 26, 118 58, 186 62 C 238 65, 284 33, 320 7",
    "M 30 2 C 82 20, 144 43, 216 43 C 262 43, 298 20, 326 4",
    "M 52 1.8 C 108 14, 172 27, 246 25 C 282 24, 308 11, 329 2",
    "M 84 1.2 C 142 8, 204 13, 272 10 C 298 9, 316 4, 332 0.9",
  ],
  capillaryVeinPaths: [
    "M 88 -34 C 116 -47, 146 -57, 178 -64",
    "M 124 -28 C 156 -39, 188 -47, 222 -50",
    "M 162 -17 C 194 -25, 226 -30, 258 -31",
    "M 88 34 C 116 47, 146 57, 178 64",
    "M 124 28 C 156 39, 188 47, 222 50",
    "M 162 17 C 194 25, 226 30, 258 31",
  ],
  speckles: [
    { cx: 44, cy: -12, rx: 3.3, ry: 1.25, rotateDeg: -16, isGoldTinted: true, opacity: 0.64 },
    { cx: 52, cy: 14, rx: 3.0, ry: 1.15, rotateDeg: 17, isGoldTinted: false, opacity: 0.6 },
    { cx: 64, cy: -23, rx: 3.5, ry: 1.3, rotateDeg: -21, isGoldTinted: false, opacity: 0.56 },
    { cx: 72, cy: 8, rx: 2.7, ry: 1.0, rotateDeg: 9, isGoldTinted: true, opacity: 0.58 },
    { cx: 84, cy: -15, rx: 3.1, ry: 1.15, rotateDeg: -13, isGoldTinted: false, opacity: 0.54 },
    { cx: 90, cy: 27, rx: 3.4, ry: 1.2, rotateDeg: 22, isGoldTinted: false, opacity: 0.5 },
    { cx: 104, cy: -34, rx: 2.9, ry: 1.05, rotateDeg: -19, isGoldTinted: true, opacity: 0.48 },
    { cx: 112, cy: 17, rx: 2.6, ry: 0.95, rotateDeg: 14, isGoldTinted: false, opacity: 0.46 },
    { cx: 126, cy: -11, rx: 2.4, ry: 0.9, rotateDeg: -8, isGoldTinted: true, opacity: 0.44 },
    { cx: 134, cy: 36, rx: 2.8, ry: 1.0, rotateDeg: 20, isGoldTinted: false, opacity: 0.4 },
    { cx: 148, cy: -26, rx: 2.3, ry: 0.85, rotateDeg: -14, isGoldTinted: false, opacity: 0.37 },
    { cx: 162, cy: 12, rx: 2.1, ry: 0.8, rotateDeg: 9, isGoldTinted: true, opacity: 0.35 },
    { cx: 178, cy: -19, rx: 1.9, ry: 0.75, rotateDeg: -10, isGoldTinted: false, opacity: 0.3 },
    { cx: 194, cy: 23, rx: 1.8, ry: 0.7, rotateDeg: 13, isGoldTinted: false, opacity: 0.27 },
    { cx: 212, cy: -9, rx: 1.5, ry: 0.6, rotateDeg: -5, isGoldTinted: true, opacity: 0.24 },
  ],
  dewdrops: [
    { cx: 132, cy: 39, rx: 4.8, ry: 3.4, rotateDeg: 16 },
    { cx: 198, cy: -34, rx: 3.8, ry: 2.7, rotateDeg: -13 },
    { cx: 268, cy: 12, rx: 2.9, ry: 2.1, rotateDeg: 8 },
  ],
};

export interface LilyPetalProps {
  petalConfig: LilyPetalConfig;
  isSelected: boolean;
  isAnyCategoryOpen: boolean;
  isHovered: boolean;
  onSelectPetal: (petalId: PetalCategoryId) => void;
  onHoverPetal: (petalId: PetalCategoryId | null) => void;
}

export default function LilyPetal({
  petalConfig,
  isSelected,
  isAnyCategoryOpen,
  isHovered,
  onSelectPetal,
  onHoverPetal,
}: LilyPetalProps) {
  const geometry =
    petalConfig.whorlLayer === "inner"
      ? INNER_WHORL_GEOMETRY
      : OUTER_WHORL_GEOMETRY;

  const isHighlighted = isHovered || isSelected;
  const isDimmedByOtherSelection = isAnyCategoryOpen && !isSelected;

  const handleKeyDown = (event: KeyboardEvent<SVGGElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelectPetal(petalConfig.id);
    }
  };

  return (
    <g
      transform={`rotate(${petalConfig.baseAngleDeg})`}
      data-petal-id={petalConfig.id}
      data-petal-number={petalConfig.petalNumber}
      role="button"
      tabIndex={0}
      aria-label={
        isSelected
          ? `${petalConfig.petalNumber}. Yaprak (${petalConfig.whisperTitle}) açık — merkeze dönmek için tıklayın`
          : `${petalConfig.petalNumber}. Yaprak — ${petalConfig.whisperTitle}`
      }
      onClick={(event) => {
        event.stopPropagation();
        onSelectPetal(petalConfig.id);
      }}
      onPointerEnter={() => onHoverPetal(petalConfig.id)}
      onPointerLeave={() => onHoverPetal(null)}
      onFocus={() => onHoverPetal(petalConfig.id)}
      onBlur={() => onHoverPetal(null)}
      onKeyDown={handleKeyDown}
      style={{ pointerEvents: "visiblePainted" }}
      className="cursor-pointer outline-none"
    >
      <g
        filter={
          petalConfig.whorlLayer === "inner"
            ? "url(#petalOverlapShadow)"
            : undefined
        }
        style={{
          opacity: isDimmedByOtherSelection ? 0.42 : 1,
          transition: "opacity 650ms ease",
        }}
      >
        {/* 1. Ana Saten Yaprak Gövdesi (Fildişi - Ay Gümüşü - Yeşim Geçişi) */}
        <path
          d={geometry.fullSilhouettePath}
          fill={
            petalConfig.whorlLayer === "inner"
              ? "url(#lilyInnerPetalBodyGrad)"
              : "url(#lilyOuterPetalBodyGrad)"
          }
        />

        {/* 2. Orta Damar Alt Yarı Boyuna Işık/Gölge Kırılması (3D Katlanma Hissi) */}
        <path
          d={geometry.lowerHalfShadePath}
          fill="url(#lilyPetalFoldShadeGrad)"
        />

        {/* 3. Derin Zümrüt & Şampanya Altını Nektar Boğazı (Merkez 0 -> 125) */}
        <path
          d={geometry.fullSilhouettePath}
          fill="url(#lilyNectarThroatGrad)"
        />

        {/* 4. Hover / Seçili Biyolüminesan İç Işıma Katmanı */}
        <path
          d={geometry.fullSilhouettePath}
          fill="url(#lilyBioluminescentHoverGrad)"
          style={{
            opacity: isHighlighted ? 0.92 : 0.14,
            transition: "opacity 420ms ease",
          }}
        />

        {/* 5. Yay-Paralel Ana Damar Ağı (Monocot Arcuate Veins) */}
        <g
          stroke="url(#lilyPrimaryVeinGrad)"
          fill="none"
          strokeLinecap="round"
          style={{
            opacity: isHighlighted ? 0.88 : 0.56,
            transition: "opacity 400ms ease",
          }}
        >
          {geometry.primaryVeinPaths.map((veinPath, veinIndex) => (
            <path
              key={`primary-vein-${veinIndex}`}
              d={veinPath}
              strokeWidth={veinIndex % 4 < 2 ? 0.95 : 0.68}
            />
          ))}
        </g>

        {/* 6. İnce Kılcal Damar Bağlantıları */}
        <g
          stroke="#1D5B41"
          strokeOpacity={isHighlighted ? 0.42 : 0.24}
          strokeWidth={0.45}
          fill="none"
          strokeLinecap="round"
        >
          {geometry.capillaryVeinPaths.map((capillaryPath, capIndex) => (
            <path key={`capillary-vein-${capIndex}`} d={capillaryPath} />
          ))}
        </g>

        {/* 7. Organik Zambak Benekleri (Papillae & Speckles) */}
        <g>
          {geometry.speckles.map((speckle, speckleIndex) => {
            // Her yaprak varyantında hafif doğal kaydırma (deterministik, SSR güvenli)
            const variantOffsetY =
              (petalConfig.contourVariant - 1) * (speckleIndex % 2 === 0 ? 1.8 : -1.8);
            const cyAdjusted = Number((speckle.cy + variantOffsetY).toFixed(2));

            return (
              <ellipse
                key={`speckle-${speckleIndex}`}
                cx={speckle.cx}
                cy={cyAdjusted}
                rx={speckle.rx}
                ry={speckle.ry}
                transform={`rotate(${speckle.rotateDeg} ${speckle.cx} ${cyAdjusted})`}
                fill={speckle.isGoldTinted ? "#8A6D24" : "#113826"}
                fillOpacity={speckle.opacity}
              />
            );
          })}
        </g>

        {/* 8. Ana Omurga Damar (Midrib) — Gölge Oluk + Kabartma Fildişi/Altın Sırt */}
        <path
          d="M 4 1.3 C 95 1.7, 215 1.1, 332 0.3"
          stroke="rgba(6, 22, 15, 0.36)"
          strokeWidth={2.5}
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 2 0 C 95 0.3, 215 0.15, 334 0"
          stroke="url(#lilyMidribRidgeGrad)"
          strokeWidth={2.35}
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 18 -0.4 C 115 -0.2, 228 -0.1, 335 0"
          stroke="#FAFDF9"
          strokeOpacity={isHighlighted ? 0.95 : 0.72}
          strokeWidth={0.85}
          strokeLinecap="round"
          fill="none"
        />

        {/* 9. Kıvrımlı Saten Kenar Işık Vurguları (Ruffled Rim Specular) */}
        <path
          d={geometry.upperMarginHighlightPath}
          stroke={
            isHighlighted
              ? "url(#lilyActiveRimGlowGrad)"
              : "url(#lilyIdleRimHighlightGrad)"
          }
          strokeWidth={isHighlighted ? 1.65 : 1.1}
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={geometry.lowerMarginHighlightPath}
          stroke={
            isHighlighted
              ? "url(#lilyActiveRimGlowGrad)"
              : "url(#lilyIdleRimHighlightGrad)"
          }
          strokeWidth={isHighlighted ? 1.35 : 0.85}
          strokeOpacity={0.78}
          strokeLinecap="round"
          fill="none"
        />

        {/* 10. Yaprak Ucu İnci/Zümrüt Dokunuşu (Sol kenarda kenetlenince parlayan uç) */}
        <ellipse
          cx={331.5}
          cy={0}
          rx={4.8}
          ry={1.9}
          fill={isHighlighted ? "#A7F3D0" : "#F6F9F4"}
          fillOpacity={isHighlighted ? 0.95 : 0.78}
        />

        {/* 11. Kristal Çiy Damlaları (Dewdrops) */}
        {geometry.dewdrops.map((dewdrop, dewIndex) => (
          <g
            key={`dewdrop-${dewIndex}`}
            transform={`translate(${dewdrop.cx} ${dewdrop.cy}) rotate(${dewdrop.rotateDeg})`}
          >
            <ellipse
              cx={0.9}
              cy={1.2}
              rx={dewdrop.rx}
              ry={dewdrop.ry}
              fill="rgba(4, 15, 10, 0.38)"
            />
            <ellipse
              cx={0}
              cy={0}
              rx={dewdrop.rx}
              ry={dewdrop.ry}
              fill="url(#lilyDewdropGrad)"
              stroke="rgba(246, 249, 244, 0.55)"
              strokeWidth={0.45}
            />
            <ellipse
              cx={-dewdrop.rx * 0.32}
              cy={-dewdrop.ry * 0.34}
              rx={dewdrop.rx * 0.34}
              ry={dewdrop.ry * 0.24}
              fill="#FFFFFF"
              fillOpacity={0.92}
            />
          </g>
        ))}
      </g>
    </g>
  );
}
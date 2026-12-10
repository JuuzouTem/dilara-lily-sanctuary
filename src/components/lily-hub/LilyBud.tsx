"use client";

import type { KeyboardEvent } from "react";

export type ActiveBudCategoryId = "song" | "game";
export type LilyBudId =
  | ActiveBudCategoryId
  | "passive-west"
  | "passive-south"
  | "passive-east";

export interface CubicBezierControlPoints {
  p0x: number;
  p0y: number;
  p1x: number;
  p1y: number;
  p2x: number;
  p2y: number;
  p3x: number;
  p3y: number;
}

export interface LilyBudConfig {
  id: LilyBudId;
  isActive: boolean;
  activeCategory?: ActiveBudCategoryId;
  whisperTitle?: string;
  whisperSubtitle?: string;
  lateralSweepDirection: -1 | 1;
  breatheDelaySec: number;
  idleCurve: CubicBezierControlPoints;
  droopedCurve?: CubicBezierControlPoints;
}

export interface ComputedBudMorphGeometry {
  stemPathD: string;
  tipX: number;
  tipY: number;
  headAngleDeg: number;
}

function lerpNumber(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

/**
 * Aktif tomurcuğun `0` (dik/doğal) ile `1` (yerçekimiyle aşağı sarkan) durumu
 * arasındaki organik Cubic Bezier eğrisini ve tomurcuk başı teğet açısını hesaplar.
 * Adım 3'teki GSAP motoru tarafından da doğrudan kullanılır.
 */
export function computeBudMorphGeometry(
  budConfig: LilyBudConfig,
  budDroopProgress: number
): ComputedBudMorphGeometry {
  const clampedProgress = Math.max(0, Math.min(1, budDroopProgress));
  const { idleCurve, droopedCurve, lateralSweepDirection } = budConfig;

  if (!droopedCurve || clampedProgress === 0) {
    const idleAngleRad = Math.atan2(
      idleCurve.p3y - idleCurve.p2y,
      idleCurve.p3x - idleCurve.p2x
    );
    return {
      stemPathD: `M ${idleCurve.p0x} ${idleCurve.p0y} C ${idleCurve.p1x} ${idleCurve.p1y}, ${idleCurve.p2x} ${idleCurve.p2y}, ${idleCurve.p3x} ${idleCurve.p3y}`,
      tipX: idleCurve.p3x,
      tipY: idleCurve.p3y,
      headAngleDeg: Number(((idleAngleRad * 180) / Math.PI).toFixed(2)),
    };
  }

  // Sapın merkezden kırılmadan yan-dıştan kavis alarak yerçekimiyle sarkmasını sağlayan yay
  const lateralGravityArc =
    Math.sin(clampedProgress * Math.PI) * lateralSweepDirection * 64;

  const p0x = lerpNumber(idleCurve.p0x, droopedCurve.p0x, clampedProgress);
  const p0y = lerpNumber(idleCurve.p0y, droopedCurve.p0y, clampedProgress);

  const p1x =
    lerpNumber(idleCurve.p1x, droopedCurve.p1x, clampedProgress) +
    lateralGravityArc * 0.42;
  const p1y = lerpNumber(idleCurve.p1y, droopedCurve.p1y, clampedProgress);

  const p2x =
    lerpNumber(idleCurve.p2x, droopedCurve.p2x, clampedProgress) +
    lateralGravityArc * 0.78;
  const p2y = lerpNumber(idleCurve.p2y, droopedCurve.p2y, clampedProgress);

  const p3x =
    lerpNumber(idleCurve.p3x, droopedCurve.p3x, clampedProgress) +
    lateralGravityArc;
  const p3y = lerpNumber(idleCurve.p3y, droopedCurve.p3y, clampedProgress);

  const tangentAngleRad = Math.atan2(p3y - p2y, p3x - p2x);

  return {
    stemPathD: `M ${p0x.toFixed(2)} ${p0y.toFixed(2)} C ${p1x.toFixed(
      2
    )} ${p1y.toFixed(2)}, ${p2x.toFixed(2)} ${p2y.toFixed(2)}, ${p3x.toFixed(
      2
    )} ${p3y.toFixed(2)}`,
    tipX: Number(p3x.toFixed(2)),
    tipY: Number(p3y.toFixed(2)),
    headAngleDeg: Number(((tangentAngleRad * 180) / Math.PI).toFixed(2)),
  };
}

export interface LilyBudProps {
  budConfig: LilyBudConfig;
  budDroopProgress?: number;
  isSelected: boolean;
  isHovered: boolean;
  onSelectActiveBud?: (budId: ActiveBudCategoryId) => void;
  onHoverActiveBud?: (budId: ActiveBudCategoryId | null) => void;
}

export default function LilyBud({
  budConfig,
  budDroopProgress = 0,
  isSelected,
  isHovered,
  onSelectActiveBud,
  onHoverActiveBud,
}: LilyBudProps) {
  const morphGeometry = computeBudMorphGeometry(budConfig, budDroopProgress);

  // KURAL #1: 3 pasif tomurcuk doğal mat dokudadır ve kesinlikle tıklanamaz (pointer-events: none)
  if (!budConfig.isActive || !budConfig.activeCategory) {
    return (
      <g
        className="lily-passive-breathe pointer-events-none"
        style={{
          pointerEvents: "none",
          animationDelay: `${budConfig.breatheDelaySec}s`,
        }}
        aria-hidden="true"
      >
        {/* Mat Organik Sap (Filament) */}
        <path
          d={morphGeometry.stemPathD}
          stroke="url(#passiveBudStemGrad)"
          strokeWidth={2.5}
          strokeLinecap="round"
          fill="none"
        />

        {/* Mat Doğal Polen Başçığı / Kapalı Tomurcuk (Anther) */}
        <g
          transform={`translate(${morphGeometry.tipX} ${morphGeometry.tipY}) rotate(${morphGeometry.headAngleDeg})`}
        >
          <path
            d="M -4 0 C -1 -5.5, 8 -6.5, 16 -3.8 C 20 -2.4, 22.5 -1, 24 0 C 22.5 1, 20 2.4, 16 3.8 C 8 6.5, -1 5.5, -4 0 Z"
            fill="url(#passiveBudHeadGrad)"
            stroke="#243B2E"
            strokeWidth={0.7}
          />
          {/* Doğal polen yarığı çizgisi */}
          <path
            d="M -1.5 0 C 6 -0.8, 14 -0.6, 21.5 0"
            stroke="#14231B"
            strokeOpacity={0.65}
            strokeWidth={0.8}
            strokeLinecap="round"
            fill="none"
          />
        </g>
      </g>
    );
  }

  // Aktif 2 Yıldızlı Phygital Tomurcuk (Şarkı & Oyun)
  const activeCategory = budConfig.activeCategory;
  const isHighlighted = isHovered || isSelected;

  const handleKeyDown = (event: KeyboardEvent<SVGGElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelectActiveBud?.(activeCategory);
    }
  };

  return (
    <g
      data-active-bud-id={activeCategory}
      role="button"
      tabIndex={0}
      aria-label={
        isSelected
          ? `${budConfig.whisperTitle} tomurcuğu açık — merkeze dönmek için tıklayın`
          : `Yıldızlı Tomurcuk — ${budConfig.whisperTitle}`
      }
      onClick={(event) => {
        event.stopPropagation();
        onSelectActiveBud?.(activeCategory);
      }}
      onPointerEnter={() => onHoverActiveBud?.(activeCategory)}
      onPointerLeave={() => onHoverActiveBud?.(null)}
      onFocus={() => onHoverActiveBud?.(activeCategory)}
      onBlur={() => onHoverActiveBud?.(null)}
      onKeyDown={handleKeyDown}
      className="cursor-pointer outline-none"
    >
      {/* Dokunmatik / Tablet için görünmez genişletilmiş sap yakalama alanı */}
      <path
        data-bud-hit-stem={activeCategory}
        d={morphGeometry.stemPathD}
        stroke="transparent"
        strokeWidth={22}
        strokeLinecap="round"
        fill="none"
      />

      {/* Aktif Sap Yumuşak Biyolüminesan Dış Işıma */}
      <path
        data-bud-glow-stem={activeCategory}
        d={morphGeometry.stemPathD}
        stroke="#34D399"
        strokeOpacity={isHighlighted ? 0.42 : 0.18}
        strokeWidth={6}
        strokeLinecap="round"
        fill="none"
      />

      {/* Aktif Zümrüt-Altın Sap (Filament) */}
      <path
        data-bud-stem={activeCategory}
        d={morphGeometry.stemPathD}
        stroke="url(#activeBudStemGrad)"
        strokeWidth={3.1}
        strokeLinecap="round"
        fill="none"
      />

      {/* Aktif Tomurcuk Başlığı + Zümrüt-Altın Çiy/Polen Işıltısı */}
      <g
        data-bud-head={activeCategory}
        transform={`translate(${morphGeometry.tipX} ${morphGeometry.tipY}) rotate(${morphGeometry.headAngleDeg})`}
      >
        {/* Dokunmatik / Üstten Sarkma Geri Dönüş Yakalama Çemberi */}
        <circle cx={14} cy={0} r={24} fill="transparent" />

        {/* Idle Shimmer: Nefes Alan Zümrüt-Altın Hale */}
        <circle
          cx={15}
          cy={0}
          r={isHighlighted ? 23 : 18}
          fill="url(#activeBudShimmerAuraGrad)"
          className="lily-active-halo"
        />

        {/* Dış Çanak Kıvrımları (3 Katmanlı Sanatsal Tomurcuk Kapsülü) */}
        <path
          d="M -3 0 C 1 -9.5, 13 -11, 24 -5.2 C 28.5 -2.8, 31.5 -1, 34 0 C 31.5 1, 28.5 2.8, 24 5.2 C 13 11, 1 9.5, -3 0 Z"
          fill="url(#activeBudCapsuleGrad)"
          filter="url(#activeBudGlowFilter)"
          stroke="#D4AF37"
          strokeOpacity={isHighlighted ? 0.95 : 0.65}
          strokeWidth={0.95}
        />

        {/* İç Altın-Fildişi Tomurcuk Yarığı (Işık Sızan Merkez) */}
        <path
          d="M 1 0 C 9 -4.4, 19 -4.2, 31 0 C 19 4.2, 9 4.4, 1 0 Z"
          fill="url(#activeBudInnerCoreGrad)"
        />

        {/* Sap-Tomurcuk Birleşim Kadehi (Calyx) */}
        <path
          d="M -5.5 -2.2 C -1 -4.8, 4 -3.6, 7 0 C 4 3.6, -1 4.8, -5.5 2.2 Z"
          fill="#134E35"
          stroke="#34D399"
          strokeOpacity={0.5}
          strokeWidth={0.6}
        />

        {/* Tomurcuk Ucundaki Parlayan Altın-Zümrüt Çiy/Polen Damlası */}
        <circle
          cx={34.5}
          cy={0}
          r={isHighlighted ? 3.2 : 2.5}
          fill="#FAFDF9"
          stroke="#D4AF37"
          strokeWidth={0.8}
        />

        {/* Çevresindeki Mikro Yıldız/Polen Parıltıları */}
        <g
          className="lily-active-sparkle"
          style={{ animationDelay: `${budConfig.breatheDelaySec}s` }}
        >
          <circle cx={26} cy={-10} r={1.25} fill="#D4AF37" />
          <circle cx={29} cy={9.5} r={1.1} fill="#34D399" />
          <circle cx={39} cy={-4.5} r={0.95} fill="#FAFDF9" />
        </g>
      </g>
    </g>
  );
}
"use client";

import { useState, type ChangeEvent } from "react";
import { Pipette } from "lucide-react";

// Sahte Ressam modunda misafir oyuncuların erişebildiği temel (basic) renkler
export const BASIC_PLAYER_COLORS: readonly string[] = [
  "#F8FAFC", // Beyaz
  "#EF4444", // Kırmızı
  "#F97316", // Turuncu
  "#EAB308", // Sarı
  "#22C55E", // Yeşil
  "#3B82F6", // Mavi
  "#A855F7", // Mor
  "#EC4899", // Pembe
];

// Tam erişimde (Çizim Telefonunda herkeste, Sahte Ressamda yalnızca Dilara'da) sunulan hızlı palet + sınırsız #HEX
export const EXTENDED_RICHPALETTE_COLORS: readonly string[] = [
  "#FAFDF9",
  "#94A3B8",
  "#EF4444",
  "#FB7185",
  "#F97316",
  "#FBBF24",
  "#D4AF37",
  "#84CC16",
  "#22C55E",
  "#34D399",
  "#14B8A6",
  "#38BDF8",
  "#3B82F6",
  "#6366F1",
  "#A855F7",
  "#EC4899",
  "#A16207",
  "#FDBA74",
];

export interface CanvasColorPaletteProps {
  selectedColor: string;
  allowAllHexColors: boolean;
  onSelectColor: (hex: string) => void;
}

export default function CanvasColorPalette({
  selectedColor,
  allowAllHexColors,
  onSelectColor,
}: CanvasColorPaletteProps) {
  const [hexDraft, setHexDraft] = useState<string>(selectedColor);

  const handleHexInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    let val = event.target.value.trim();
    if (!val.startsWith("#")) {
      val = `#${val}`;
    }
    setHexDraft(val.toUpperCase());

    if (/^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})$/.test(val)) {
      onSelectColor(val.toUpperCase());
    }
  };

  const swatches = allowAllHexColors
    ? EXTENDED_RICHPALETTE_COLORS
    : BASIC_PLAYER_COLORS;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex flex-wrap items-center gap-1.5">
        {swatches.map((hex) => {
          const isActive = selectedColor.toUpperCase() === hex.toUpperCase();
          return (
            <button
              key={hex}
              type="button"
              onClick={() => {
                onSelectColor(hex);
                setHexDraft(hex);
              }}
              style={{ backgroundColor: hex }}
              className={`cursor-pointer h-5 w-5 rounded-full transition-transform ${
                isActive
                  ? "scale-125 ring-2 ring-white"
                  : "opacity-80 hover:opacity-100"
              }`}
            />
          );
        })}
      </div>

      {/* Sınırsız Renk Tekerleği ve #HEX Kod Girişi */}
      {allowAllHexColors && (
        <div className="flex items-center gap-1.5 rounded-xl border border-champagne-gold/35 bg-obsidian/85 px-2.5 py-1">
          <label
            title="Renk Tekerleğinden Seç"
            className="relative flex cursor-pointer items-center gap-1"
          >
            <Pipette className="h-3.5 w-3.5 text-champagne-gold" />
            <input
              type="color"
              value={
                /^#[0-9A-Fa-f]{6}$/.test(selectedColor)
                  ? selectedColor
                  : "#34D399"
              }
              onChange={(e) => {
                const picked = e.target.value.toUpperCase();
                onSelectColor(picked);
                setHexDraft(picked);
              }}
              className="h-5 w-5 cursor-pointer rounded border-0 bg-transparent p-0"
            />
          </label>

          <input
            type="text"
            maxLength={7}
            value={hexDraft}
            onChange={handleHexInputChange}
            placeholder="#34D399"
            aria-label="HEX renk kodu"
            className="w-[68px] bg-transparent font-mono text-[11px] text-lily-ivory uppercase outline-none"
          />
        </div>
      )}
    </div>
  );
}
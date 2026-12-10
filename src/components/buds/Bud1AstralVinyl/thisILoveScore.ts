/**
 * Guns N' Roses — "This I Love" Orijinal 5 Diyezli (G# Minör) Piyano Partisyonu
 * Gönderilen 5 sayfalık nota kağıdından ölçü ölçü (Sağ El + Sol El) birebir aktarılmıştır.
 */

const N = {
  // Bas Anahtarı (Sol El) Oktavları
  Csharp2: 69.3,
  Dsharp2: 77.78,
  E2: 82.41,
  Fsharp2: 92.5,
  Gsharp2: 103.83,
  Asharp2: 116.54,
  B2: 123.47,
  Csharp3: 138.59,
  Dsharp3: 155.56,
  E3: 164.81,
  Fsharp3: 185.0,

  // Sol Anahtarı (Sağ El) ve 8va Oktavları
  Gsharp3: 207.65,
  Asharp3: 233.08,
  B3: 246.94,
  Csharp4: 277.18,
  Dnat4: 293.66, // 29. Ölçüdeki bekar (♮) Re notası!
  Dsharp4: 311.13,
  E4: 329.63,
  Fsharp4: 369.99,
  Gsharp4: 415.3,
  Asharp4: 466.16,
  B4: 493.88,
  Csharp5: 554.37,
  Dsharp5: 622.25,
  E5: 659.25,
  Fsharp5: 739.99,
  Gsharp5: 830.61,
  Asharp5: 932.33,
} as const;

export interface SheetMusicSubNote {
  delayMs: number;
  rhHz: readonly number[];
  lhHz?: readonly number[];
  durationSec: number;
  velocity: number;
}

export interface SheetMusicBeatCluster {
  measureLabel: string;
  chordLabel: string;
  durationToNextClusterMs: number;
  notes: readonly SheetMusicSubNote[];
}

/**
 * Ölçü 5 (Anrusis) -> Ölçü 31 arası orijinal nota kağıdı yürüyüşü:
 * Hem yağmur damlalarına tek tek dokunurken cümle bütünlüğünü korur,
 * hem de "Nota Kağıdını Çal" modunda tam 4/4 ritmiyle kesintisiz icra edilir.
 */
export const THIS_I_LOVE_SHEET_CLUSTERS: readonly SheetMusicBeatCluster[] = [
  // --- ÖLÇÜ 5: Giriş Üçlü Sekizlik Pickup (D#4 - B4 - A#4) ---
  {
    measureLabel: "Ölçü 5",
    chordLabel: "Pickup",
    durationToNextClusterMs: 1140,
    notes: [
      { delayMs: 0, rhHz: [N.Dsharp4], durationSec: 1.4, velocity: 0.19 },
      { delayMs: 380, rhHz: [N.B4], durationSec: 1.5, velocity: 0.24 },
      { delayMs: 760, rhHz: [N.Asharp4], durationSec: 1.4, velocity: 0.21 },
    ],
  },

  // --- ÖLÇÜ 6: G#m (Sol el G#2 noktalı dörtlük -> A#2 - B2 - G#2 - F#2) ---
  {
    measureLabel: "Ölçü 6",
    chordLabel: "G#m",
    durationToNextClusterMs: 760,
    notes: [
      {
        delayMs: 0,
        rhHz: [N.Gsharp4],
        lhHz: [N.Gsharp2],
        durationSec: 2.6,
        velocity: 0.22,
      },
      { delayMs: 380, rhHz: [N.Asharp4], durationSec: 1.3, velocity: 0.2 },
    ],
  },
  {
    measureLabel: "Ölçü 6",
    chordLabel: "G#m",
    durationToNextClusterMs: 1520,
    notes: [
      {
        delayMs: 0,
        rhHz: [N.B3, N.Dsharp4, N.Gsharp4],
        durationSec: 2.6,
        velocity: 0.22,
      },
      { delayMs: 570, rhHz: [], lhHz: [N.Asharp2], durationSec: 1.1, velocity: 0.14 },
      { delayMs: 760, rhHz: [], lhHz: [N.B2], durationSec: 1.4, velocity: 0.15 },
    ],
  },
  {
    measureLabel: "Ölçü 6",
    chordLabel: "G#m → F#",
    durationToNextClusterMs: 760,
    notes: [
      {
        delayMs: 0,
        rhHz: [N.Gsharp4],
        lhHz: [N.Gsharp2],
        durationSec: 1.3,
        velocity: 0.2,
      },
      {
        delayMs: 380,
        rhHz: [N.Fsharp4],
        lhHz: [N.Fsharp2],
        durationSec: 1.3,
        velocity: 0.19,
      },
    ],
  },

  // --- ÖLÇÜ 7: F# Majör (Sol el F#2 -> F#3 oktav yürüyüşü!) ---
  {
    measureLabel: "Ölçü 7",
    chordLabel: "F#",
    durationToNextClusterMs: 760,
    notes: [
      {
        delayMs: 0,
        rhHz: [N.Fsharp4],
        lhHz: [N.Fsharp2],
        durationSec: 2.6,
        velocity: 0.22,
      },
      { delayMs: 380, rhHz: [N.Gsharp4], durationSec: 1.3, velocity: 0.2 },
    ],
  },
  {
    measureLabel: "Ölçü 7",
    chordLabel: "F# → F#7",
    durationToNextClusterMs: 2280,
    notes: [
      {
        delayMs: 0,
        rhHz: [N.Asharp3, N.Csharp4, N.Fsharp4],
        durationSec: 2.5,
        velocity: 0.21,
      },
      { delayMs: 570, rhHz: [], lhHz: [N.Fsharp3], durationSec: 1.3, velocity: 0.15 },
      { delayMs: 760, rhHz: [], lhHz: [N.Fsharp3], durationSec: 1.4, velocity: 0.15 },
      {
        delayMs: 1520,
        rhHz: [N.Asharp3, N.Csharp4, N.Fsharp4],
        lhHz: [N.Fsharp2],
        durationSec: 1.2,
        velocity: 0.18,
      },
      {
        delayMs: 1900,
        rhHz: [N.Asharp3, N.Csharp4, N.E4],
        lhHz: [N.E2],
        durationSec: 1.4,
        velocity: 0.19,
      },
    ],
  },

  // --- ÖLÇÜ 8: E Majör (D#4 - E4 - F#4 - G#4 - A#4 - B4 tırmanışı) ---
  {
    measureLabel: "Ölçü 8",
    chordLabel: "E",
    durationToNextClusterMs: 1520,
    notes: [
      { delayMs: 0, rhHz: [], lhHz: [N.E2], durationSec: 2.8, velocity: 0.2 },
      { delayMs: 380, rhHz: [N.Dsharp4], durationSec: 1.1, velocity: 0.18 },
      { delayMs: 570, rhHz: [N.E4], durationSec: 1.1, velocity: 0.19 },
      { delayMs: 760, rhHz: [N.Fsharp4], durationSec: 1.3, velocity: 0.2 },
      {
        delayMs: 1140,
        rhHz: [N.Gsharp4],
        lhHz: [N.E3],
        durationSec: 1.4,
        velocity: 0.21,
      },
    ],
  },
  {
    measureLabel: "Ölçü 8",
    chordLabel: "E",
    durationToNextClusterMs: 1520,
    notes: [
      {
        delayMs: 0,
        rhHz: [N.Asharp4],
        lhHz: [N.E3],
        durationSec: 1.6,
        velocity: 0.22,
      },
      {
        delayMs: 760,
        rhHz: [N.B4],
        lhHz: [N.E2],
        durationSec: 1.8,
        velocity: 0.24,
      },
    ],
  },

  // --- ÖLÇÜ 9: D#sus4 -> D# (B4 - C#5 -> [A#3, D#4, G#4] -> D#5 - C#5) ---
  {
    measureLabel: "Ölçü 9",
    chordLabel: "D#sus4",
    durationToNextClusterMs: 1900,
    notes: [
      {
        delayMs: 0,
        rhHz: [N.B4],
        lhHz: [N.Dsharp2],
        durationSec: 2.6,
        velocity: 0.22,
      },
      { delayMs: 380, rhHz: [N.Csharp5], durationSec: 1.3, velocity: 0.22 },
      {
        delayMs: 760,
        rhHz: [N.Asharp3, N.Dsharp4, N.Gsharp4],
        durationSec: 2.2,
        velocity: 0.21,
      },
      { delayMs: 1140, rhHz: [], lhHz: [N.Dsharp3], durationSec: 1.5, velocity: 0.16 },
    ],
  },
  {
    measureLabel: "Ölçü 9",
    chordLabel: "D#",
    durationToNextClusterMs: 1140,
    notes: [
      {
        delayMs: 0,
        rhHz: [N.Asharp3, N.Fsharp4, N.Gsharp4],
        durationSec: 1.2,
        velocity: 0.19,
      },
      { delayMs: 380, rhHz: [N.Dsharp5], durationSec: 1.5, velocity: 0.25 },
      {
        delayMs: 760,
        rhHz: [N.Csharp5],
        lhHz: [N.Fsharp2],
        durationSec: 1.4,
        velocity: 0.22,
      },
    ],
  },

  // --- ÖLÇÜ 10: G#m (B4 - C#5 -> [B3, D#4, B4] -> C#5 - B4 - A#4) ---
  {
    measureLabel: "Ölçü 10",
    chordLabel: "G#m",
    durationToNextClusterMs: 3040,
    notes: [
      {
        delayMs: 0,
        rhHz: [N.B4],
        lhHz: [N.Gsharp2],
        durationSec: 2.6,
        velocity: 0.23,
      },
      { delayMs: 380, rhHz: [N.Csharp5], durationSec: 1.3, velocity: 0.22 },
      {
        delayMs: 760,
        rhHz: [N.B3, N.Dsharp4, N.B4],
        durationSec: 2.3,
        velocity: 0.23,
      },
      { delayMs: 1330, rhHz: [], lhHz: [N.Asharp2], durationSec: 1.1, velocity: 0.15 },
      { delayMs: 1520, rhHz: [], lhHz: [N.B2], durationSec: 1.3, velocity: 0.15 },
      {
        delayMs: 2280,
        rhHz: [N.Csharp5],
        lhHz: [N.Gsharp2],
        durationSec: 1.2,
        velocity: 0.21,
      },
      { delayMs: 2530, rhHz: [N.B4], durationSec: 1.2, velocity: 0.2 },
      {
        delayMs: 2780,
        rhHz: [N.Asharp4],
        lhHz: [N.Fsharp2],
        durationSec: 1.2,
        velocity: 0.19,
      },
    ],
  },

  // --- ÖLÇÜ 11: E3 Bas Üzerinde Yükselen Dramatik Oktav Kreşendosu (<) ---
  {
    measureLabel: "Ölçü 11",
    chordLabel: "E (Oktav Yükselişi)",
    durationToNextClusterMs: 1520,
    notes: [
      {
        delayMs: 0,
        rhHz: [N.Dsharp5],
        lhHz: [N.E3],
        durationSec: 2.6,
        velocity: 0.23,
      },
      { delayMs: 570, rhHz: [N.Gsharp4], durationSec: 1.0, velocity: 0.18 },
      {
        delayMs: 760,
        rhHz: [N.Dsharp4, N.Dsharp5],
        durationSec: 1.4,
        velocity: 0.22,
      },
      {
        delayMs: 1140,
        rhHz: [N.E4, N.E5],
        durationSec: 1.4,
        velocity: 0.24,
      },
    ],
  },
  {
    measureLabel: "Ölçü 11",
    chordLabel: "E → D#",
    durationToNextClusterMs: 1520,
    notes: [
      {
        delayMs: 0,
        rhHz: [N.Fsharp4, N.Fsharp5],
        durationSec: 1.5,
        velocity: 0.25,
      },
      {
        delayMs: 380,
        rhHz: [N.Gsharp4, N.Gsharp5],
        lhHz: [N.E3],
        durationSec: 1.6,
        velocity: 0.26,
      },
      {
        delayMs: 760,
        rhHz: [N.Asharp4, N.Asharp5],
        lhHz: [N.Dsharp3],
        durationSec: 1.8,
        velocity: 0.28,
      },
    ],
  },

  // --- ÖLÇÜ 12 & 13: C#m -> D# Zirve Oktav Çözülüşü ---
  {
    measureLabel: "Ölçü 12",
    chordLabel: "C#m (Zirve)",
    durationToNextClusterMs: 3040,
    notes: [
      {
        delayMs: 0,
        rhHz: [N.Fsharp4, N.Fsharp5],
        lhHz: [N.Csharp2],
        durationSec: 2.6,
        velocity: 0.26,
      },
      {
        delayMs: 380,
        rhHz: [N.Gsharp4, N.Gsharp5],
        durationSec: 1.5,
        velocity: 0.27,
      },
      {
        delayMs: 760,
        rhHz: [N.E4, N.E5],
        lhHz: [N.Csharp3],
        durationSec: 2.2,
        velocity: 0.25,
      },
      {
        delayMs: 1900,
        rhHz: [N.E4, N.E5],
        durationSec: 1.2,
        velocity: 0.22,
      },
      {
        delayMs: 2280,
        rhHz: [N.Dsharp4, N.Dsharp5],
        durationSec: 1.2,
        velocity: 0.21,
      },
      {
        delayMs: 2660,
        rhHz: [N.Csharp4, N.Csharp5],
        lhHz: [N.Csharp2],
        durationSec: 1.4,
        velocity: 0.2,
      },
    ],
  },
  {
    measureLabel: "Ölçü 13",
    chordLabel: "D# (Çözülüş)",
    durationToNextClusterMs: 3040,
    notes: [
      {
        delayMs: 0,
        rhHz: [N.Dsharp4, N.Dsharp5],
        lhHz: [N.Dsharp2],
        durationSec: 2.6,
        velocity: 0.24,
      },
      {
        delayMs: 760,
        rhHz: [N.Dsharp5],
        lhHz: [N.Dsharp3],
        durationSec: 1.4,
        velocity: 0.21,
      },
      { delayMs: 1140, rhHz: [N.Csharp5], durationSec: 1.4, velocity: 0.2 },
      { delayMs: 1520, rhHz: [N.B4], durationSec: 1.6, velocity: 0.19 },
      {
        delayMs: 2280,
        rhHz: [N.Asharp4],
        lhHz: [N.Fsharp2],
        durationSec: 1.8,
        velocity: 0.18,
      },
    ],
  },

  // --- SAYFA 2 / ÖLÇÜ 29–31: Karakteristik D♮4 -> D#4 Kromatik Köprü ---
  {
    measureLabel: "Ölçü 29",
    chordLabel: "D#7 (Kromatik Köprü)",
    durationToNextClusterMs: 3040,
    notes: [
      {
        delayMs: 0,
        rhHz: [N.Dnat4],
        lhHz: [N.Dsharp2],
        durationSec: 1.2,
        velocity: 0.21,
      },
      { delayMs: 380, rhHz: [N.Dsharp4], durationSec: 1.2, velocity: 0.21 },
      {
        delayMs: 760,
        rhHz: [N.E4],
        lhHz: [N.Dsharp3],
        durationSec: 1.2,
        velocity: 0.22,
      },
      { delayMs: 1140, rhHz: [N.Fsharp4], durationSec: 1.2, velocity: 0.23 },
      {
        delayMs: 1520,
        rhHz: [N.Gsharp4],
        lhHz: [N.Dsharp3],
        durationSec: 1.3,
        velocity: 0.24,
      },
      { delayMs: 1900, rhHz: [N.Fsharp4], durationSec: 1.2, velocity: 0.22 },
      { delayMs: 2280, rhHz: [N.E4], durationSec: 1.2, velocity: 0.21 },
      {
        delayMs: 2660,
        rhHz: [N.Dnat4],
        lhHz: [N.Dsharp2],
        durationSec: 1.4,
        velocity: 0.2,
      },
    ],
  },
];
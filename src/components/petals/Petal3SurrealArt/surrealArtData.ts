export const UNSPOKEN_LIP_WHISPERS: readonly string[] = [
  "Dilimin ucunda bekleyen her cümle, sonunda sustuğum bir bakışa dönüştü.",
  "Kimi sırlar sesle söylenmez; aralık dudakların sakladığı gecede okunur.",
  "Gözlerim, kelimelerin cesaret edemediği yerden sana bakıyor.",
  "Söylenmemiş her söz, içimde küçük bir yıldız gibi parlamaya devam etti.",
  "Karakalem bir çizginin bittiği yerde, bakışın asıl hikayesi başlar.",
];

export type SurrealStampKind =
  | "aquiline-nose"
  | "surreal-eye"
  | "parted-lips"
  | "slender-fingers";

export interface SurrealStampDefinition {
  id: SurrealStampKind;
  label: string;
  subtitle: string;
}

export const SURREAL_ANATOMY_STAMPS: readonly SurrealStampDefinition[] = [
  {
    id: "aquiline-nose",
    label: "Kemerli Profil",
    subtitle: "Belirgin kemer & profil etüdü",
  },
  {
    id: "surreal-eye",
    label: "Canlı İris",
    subtitle: "Kirpik & ışıltılı göz etüdü",
  },
  {
    id: "parted-lips",
    label: "Sürreal Dudaklar",
    subtitle: "Aralık dudak içi göz mührü",
  },
  {
    id: "slender-fingers",
    label: "Açık El & Göz",
    subtitle: "5 parmaklı avuç içi göz etüdü",
  },
];

export interface StarMotePoint {
  cx: number;
  cy: number;
  r: number;
  opacity: number;
  isGold: boolean;
}

export const LIP_VOID_STARS: readonly StarMotePoint[] = Array.from(
  { length: 34 },
  (_, index) => ({
    cx: Number((238 + ((index * 29) % 284)).toFixed(1)),
    cy: Number((184 + ((index * 19) % 102)).toFixed(1)),
    r: Number((0.7 + (index % 4) * 0.45).toFixed(2)),
    opacity: Number((0.35 + (index % 5) * 0.14).toFixed(2)),
    isGold: index % 3 === 0,
  })
);

export const IRIS_FIBER_ANGLES: readonly number[] = Array.from(
  { length: 24 },
  (_, index) => index * 15
);
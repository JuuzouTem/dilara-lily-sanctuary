"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type FantaLocationId = "bl-cooler" | "game-lobby";

export interface RacerPassProfile {
  codename: string;
  driverNumber: string;
  teamRole: string;
  motto: string;
  customStickerDataUrl?: string | null;
  stickerScale?: number;
  stickerRotateDeg?: number;
  stickerOffsetX?: number;
  stickerOffsetY?: number;
  autoCutoutWhiteBg?: boolean;
}

export interface UniverseCharacterNode {
  id: string;
  name: string;
  archetype: string;
  colorHex: string;
  note: string;
  x: number;
  y: number;
}

export interface UniverseFateThread {
  id: string;
  fromNodeId: string;
  toNodeId: string;
  threadType: "emerald-soul" | "crimson-tension";
  label: string;
}

export interface CustomWishCocoon {
  id: string;
  wishText: string;
  createdAtIso: string;
  wingTint: "emerald" | "gold" | "moonlight";
}

export interface SavedPoetryPostcard {
  id: string;
  songTitle: string;
  verseLines: readonly string[];
  createdAtIso: string;
}

interface SanctuaryState {
  isAudioMuted: boolean;
  isNightlightMode: boolean;

  isMoonlightUnlocked: boolean;
  isGuildFounderUnlocked: boolean;

  racerProfile: RacerPassProfile;
  unlockedRadioIds: string[];

  fantaFoundLocations: FantaLocationId[];

  universeNodes: UniverseCharacterNode[];
  universeThreads: UniverseFateThread[];

  readerMarginComments: Record<string, string[]>;
  inspectedRelicIds: string[];
  openedCocoonIds: string[];
  customWishCocoons: CustomWishCocoon[];
  savedPoetryPostcards: SavedPoetryPostcard[];

  toggleAudioMuted: () => void;
  setNightlightMode: (enabled: boolean) => void;
  unlockMoonlightSeal: () => void;
  unlockGuildFounderSeal: () => void;
  updateRacerProfile: (partial: Partial<RacerPassProfile>) => void;
  unlockRadioChannel: (channelId: string) => void;
  markFantaFound: (location: FantaLocationId) => void;
  setUniverseNodes: (nodes: UniverseCharacterNode[]) => void;
  setUniverseThreads: (threads: UniverseFateThread[]) => void;
  addReaderMarginComment: (paragraphId: string, commentText: string) => void;
  markRelicInspected: (relicId: string) => void;
  markCocoonOpened: (cocoonId: string) => void;
  addCustomWishCocoon: (cocoon: CustomWishCocoon) => void;
  removeCustomWishCocoon: (cocoonId: string) => void;
  addSavedPoetryPostcard: (postcard: SavedPoetryPostcard) => void;
}

const DEFAULT_UNIVERSE_NODES: UniverseCharacterNode[] = [
  {
    id: "node-1",
    name: "Gece Nöbetçisi",
    archetype: "Sır Saklayan",
    colorHex: "#34D399",
    note: "Herkes uyurken çatı katında yıldız haritası çizer.",
    x: 40,
    y: 55,
  },
  {
    id: "node-2",
    name: "Gümüş Yabancı",
    archetype: "Kader Kırılması",
    colorHex: "#D4AF37",
    note: "Yağmurlu bir istasyonda yanlış trenle gelen tanıdık ses.",
    x: 320,
    y: 145,
  },
];

const DEFAULT_UNIVERSE_THREADS: UniverseFateThread[] = [
  {
    id: "thread-1",
    fromNodeId: "node-1",
    toNodeId: "node-2",
    threadType: "emerald-soul",
    label: "Geçmişten Kalan Söz",
  },
];

export const useSanctuaryStore = create<SanctuaryState>()(
  persist(
    (set) => ({
      isAudioMuted: false,
      isNightlightMode: false,
      isMoonlightUnlocked: false,
      isGuildFounderUnlocked: false,

      racerProfile: {
        codename: "DILARA",
        driverNumber: "01",
        teamRole: "X-Hunter Baş Pilotu",
        motto: "Fırtına dindiğinde kokpitte yalnızca tek bir frekans kalır.",
        customStickerDataUrl: null,
        stickerScale: 1,
        stickerRotateDeg: -4,
        stickerOffsetX: 0,
        stickerOffsetY: 0,
        autoCutoutWhiteBg: true,
      },
      unlockedRadioIds: ["freq-101-charlie"],

      fantaFoundLocations: [],

      universeNodes: DEFAULT_UNIVERSE_NODES,
      universeThreads: DEFAULT_UNIVERSE_THREADS,

      readerMarginComments: {},
      inspectedRelicIds: [],
      openedCocoonIds: [],
      customWishCocoons: [],
      savedPoetryPostcards: [],

      toggleAudioMuted: () =>
        set((state) => ({ isAudioMuted: !state.isAudioMuted })),

      setNightlightMode: (enabled) => set({ isNightlightMode: enabled }),

      unlockMoonlightSeal: () => set({ isMoonlightUnlocked: true }),

      unlockGuildFounderSeal: () => set({ isGuildFounderUnlocked: true }),

      updateRacerProfile: (partial) =>
        set((state) => ({
          racerProfile: { ...state.racerProfile, ...partial },
        })),

      unlockRadioChannel: (channelId) =>
        set((state) => ({
          unlockedRadioIds: state.unlockedRadioIds.includes(channelId)
            ? state.unlockedRadioIds
            : [...state.unlockedRadioIds, channelId],
        })),

      markFantaFound: (location) =>
        set((state) => ({
          fantaFoundLocations: state.fantaFoundLocations.includes(location)
            ? state.fantaFoundLocations
            : [...state.fantaFoundLocations, location],
        })),

      setUniverseNodes: (nodes) => set({ universeNodes: nodes }),

      setUniverseThreads: (threads) => set({ universeThreads: threads }),

      addReaderMarginComment: (paragraphId, commentText) =>
        set((state) => {
          const existing = state.readerMarginComments[paragraphId] ?? [];
          return {
            readerMarginComments: {
              ...state.readerMarginComments,
              [paragraphId]: [...existing, commentText],
            },
          };
        }),

      markRelicInspected: (relicId) =>
        set((state) => ({
          inspectedRelicIds: state.inspectedRelicIds.includes(relicId)
            ? state.inspectedRelicIds
            : [...state.inspectedRelicIds, relicId],
        })),

      markCocoonOpened: (cocoonId) =>
        set((state) => ({
          openedCocoonIds: state.openedCocoonIds.includes(cocoonId)
            ? state.openedCocoonIds
            : [...state.openedCocoonIds, cocoonId],
        })),

      addCustomWishCocoon: (cocoon) =>
        set((state) => ({
          customWishCocoons: [cocoon, ...state.customWishCocoons],
        })),

      removeCustomWishCocoon: (cocoonId) =>
        set((state) => ({
          customWishCocoons: state.customWishCocoons.filter(
            (item) => item.id !== cocoonId
          ),
        })),

      addSavedPoetryPostcard: (postcard) =>
        set((state) => ({
          savedPoetryPostcards: [postcard, ...state.savedPoetryPostcards],
        })),
    }),
    {
      name: "dilara-lily-sanctuary-v1",
    }
  )
);
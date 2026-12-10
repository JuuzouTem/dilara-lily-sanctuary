"use client";

import { useState } from "react";
import { Brush, Network, Sparkles } from "lucide-react";
import {
  STORY_ALCHEMIST_DECKS,
  synthesizeStorySeed,
  type StoryAlchemistCard,
  type StoryDeckKey,
  type SynthesizedStorySeed,
} from "@/data/storyPrompts";
import StoryAlchemistDecks from "./StoryAlchemistDecks";
import PhosphorSketchPoster from "./PhosphorSketchPoster";
import UniverseThreadBoard from "./UniverseThreadBoard";

type HobbyModuleTab = "alchemist" | "sketch" | "universe";

function pickRandomCardFromDeck(
  deckKey: StoryDeckKey,
  excludeId?: string
): StoryAlchemistCard {
  const deck = STORY_ALCHEMIST_DECKS[deckKey];
  const candidates =
    deck.length > 1 ? deck.filter((item) => item.id !== excludeId) : deck;
  const randomIndex = Math.floor(Math.random() * candidates.length);
  return candidates[randomIndex] ?? deck[0]!;
}

export default function Petal2HobbyLoom() {
  const [activeTab, setActiveTab] = useState<HobbyModuleTab>("alchemist");

  const [drawnCards, setDrawnCards] = useState<
    Record<StoryDeckKey, StoryAlchemistCard>
  >(() => ({
    archetype: STORY_ALCHEMIST_DECKS.archetype[0]!,
    secret: STORY_ALCHEMIST_DECKS.secret[0]!,
    setting: STORY_ALCHEMIST_DECKS.setting[0]!,
    trope: STORY_ALCHEMIST_DECKS.trope[0]!,
  }));

  const [lockedDecks, setLockedDecks] = useState<Record<StoryDeckKey, boolean>>(
    {
      archetype: false,
      secret: false,
      setting: false,
      trope: false,
    }
  );

  const handleToggleLock = (deckKey: StoryDeckKey) => {
    setLockedDecks((prev) => ({
      ...prev,
      [deckKey]: !prev[deckKey],
    }));
  };

  const handleRedrawSingleDeck = (deckKey: StoryDeckKey) => {
    if (lockedDecks[deckKey]) return;
    setDrawnCards((prev) => ({
      ...prev,
      [deckKey]: pickRandomCardFromDeck(deckKey, prev[deckKey].id),
    }));
  };

  const handleRedrawUnlockedDecks = () => {
    setDrawnCards((prev) => ({
      archetype: lockedDecks.archetype
        ? prev.archetype
        : pickRandomCardFromDeck("archetype", prev.archetype.id),
      secret: lockedDecks.secret
        ? prev.secret
        : pickRandomCardFromDeck("secret", prev.secret.id),
      setting: lockedDecks.setting
        ? prev.setting
        : pickRandomCardFromDeck("setting", prev.setting.id),
      trope: lockedDecks.trope
        ? prev.trope
        : pickRandomCardFromDeck("trope", prev.trope.id),
    }));
  };

  const currentStorySeed: SynthesizedStorySeed =
    synthesizeStorySeed(drawnCards);

  const handleSendSeedToSketch = () => {
    setActiveTab("sketch");
  };

  return (
    <div className="sanctuary-glass relative max-h-[88dvh] w-full max-w-5xl overflow-y-auto rounded-3xl p-5 sm:p-7">
      {/* Üst Başlık ve 3 Yaratıcılık Modülü Sekmesi */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-bioluminescent/15 pb-4">
        <div>
          <p className="font-mono text-[10px] tracking-[0.26em] text-bioluminescent uppercase">
            2. Taç Yaprak · Yaratıcılık & Kurgu Atölyesi
          </p>
          <h2 className="mt-0.5 font-serif text-2xl italic text-lily-ivory sm:text-3xl">
            Kurgu Simyacısı, Fosforlu Eskiz & Evren Panosu
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("alchemist")}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs transition-all ${
              activeTab === "alchemist"
                ? "border border-bioluminescent bg-bioluminescent/20 text-lily-ivory"
                : "border border-white/10 bg-obsidian/60 text-moonlight-silver/70 hover:text-lily-ivory"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            4 Deste Simyacı
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("sketch")}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs transition-all ${
              activeTab === "sketch"
                ? "border border-champagne-gold bg-champagne-gold/20 text-champagne-gold"
                : "border border-white/10 bg-obsidian/60 text-moonlight-silver/70 hover:text-lily-ivory"
            }`}
          >
            <Brush className="h-3.5 w-3.5" />
            Fosforlu Eskiz Tuvali
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("universe")}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs transition-all ${
              activeTab === "universe"
                ? "border border-bioluminescent bg-bioluminescent/20 text-lily-ivory"
                : "border border-white/10 bg-obsidian/60 text-moonlight-silver/70 hover:text-lily-ivory"
            }`}
          >
            <Network className="h-3.5 w-3.5" />
            Karakter & Kader Ağı
          </button>
        </div>
      </div>

      {/* Aktif Modül İçeriği */}
      <div className="mt-5">
        {activeTab === "alchemist" && (
          <StoryAlchemistDecks
            drawnCards={drawnCards}
            lockedDecks={lockedDecks}
            onToggleLock={handleToggleLock}
            onRedrawSingleDeck={handleRedrawSingleDeck}
            onRedrawUnlockedDecks={handleRedrawUnlockedDecks}
            onSendToSketchPoster={handleSendSeedToSketch}
          />
        )}

        {activeTab === "sketch" && (
          <PhosphorSketchPoster activeStorySeed={currentStorySeed} />
        )}

        {activeTab === "universe" && <UniverseThreadBoard />}
      </div>
    </div>
  );
}
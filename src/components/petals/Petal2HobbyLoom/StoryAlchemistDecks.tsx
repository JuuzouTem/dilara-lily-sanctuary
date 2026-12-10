"use client";

import { Lock, RefreshCw, Sparkles, Unlock, Wand2 } from "lucide-react";
import {
  STORY_ALCHEMIST_DECKS,
  STORY_DECK_METADATA,
  synthesizeStorySeed,
  type StoryAlchemistCard,
  type StoryDeckKey,
  type SynthesizedStorySeed,
} from "@/data/storyPrompts";

export interface StoryAlchemistDecksProps {
  drawnCards: Record<StoryDeckKey, StoryAlchemistCard>;
  lockedDecks: Record<StoryDeckKey, boolean>;
  onToggleLock: (deckKey: StoryDeckKey) => void;
  onRedrawSingleDeck: (deckKey: StoryDeckKey) => void;
  onRedrawUnlockedDecks: () => void;
  onSendToSketchPoster: (seed: SynthesizedStorySeed) => void;
}

function DeckBotanicalCrest({ deckKey }: { deckKey: StoryDeckKey }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className="h-8 w-8 shrink-0 text-champagne-gold/85"
      fill="none"
    >
      <circle
        cx="20"
        cy="20"
        r="17"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1"
        strokeDasharray="2 2"
      />
      {deckKey === "archetype" && (
        <path
          d="M 20 7 L 26 20 L 20 33 L 14 20 Z M 20 12 L 20 28"
          stroke="#34D399"
          strokeWidth="1.3"
        />
      )}
      {deckKey === "secret" && (
        <>
          <path
            d="M 9 20 C 13 13, 27 13, 31 20 C 27 27, 13 27, 9 20 Z"
            stroke="#D4AF37"
            strokeWidth="1.3"
          />
          <circle cx="20" cy="20" r="3.5" fill="#34D399" />
        </>
      )}
      {deckKey === "setting" && (
        <path
          d="M 12 31 L 12 17 C 12 11, 28 11, 28 17 L 28 31 M 9 31 L 31 31 M 20 11 L 20 31"
          stroke="#A7F3D0"
          strokeWidth="1.3"
        />
      )}
      {deckKey === "trope" && (
        <path
          d="M 11 12 C 18 12, 22 28, 29 28 M 29 12 C 22 12, 18 28, 11 28"
          stroke="#FB7185"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export default function StoryAlchemistDecks({
  drawnCards,
  lockedDecks,
  onToggleLock,
  onRedrawSingleDeck,
  onRedrawUnlockedDecks,
  onSendToSketchPoster,
}: StoryAlchemistDecksProps) {
  const storySeed = synthesizeStorySeed(drawnCards);
  const allLocked = Object.values(lockedDecks).every(Boolean);

  return (
    <div className="space-y-5">
      {/* Üst Kontrol Çubuğu */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-sans text-xs text-moonlight-silver/75">
          Beğendiğin kartları <strong className="text-champagne-gold">kilitle</strong>, diğerlerini yeniden çekerek kendi özgün hikaye ve çizim tohumunu yarat. (
          {STORY_ALCHEMIST_DECKS.archetype.length ** 4} olası kombinasyon)
        </p>

        <button
          type="button"
          disabled={allLocked}
          onClick={onRedrawUnlockedDecks}
          className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-bioluminescent/45 bg-bioluminescent/15 px-4 py-2 font-mono text-xs font-medium tracking-wider text-lily-ivory transition-all hover:bg-bioluminescent/25 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <RefreshCw className="h-3.5 w-3.5 text-bioluminescent" />
          Kilitlenmeyen Kartları Çek
        </button>
      </div>

      {/* 4 Botanik-Gotik Kart Destesi */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {STORY_DECK_METADATA.map((meta) => {
          const card = drawnCards[meta.key];
          const isLocked = lockedDecks[meta.key];

          return (
            <div
              key={meta.key}
              className={`relative flex flex-col justify-between rounded-2xl border p-4 transition-all duration-300 ${
                isLocked
                  ? "border-champagne-gold/65 bg-emerald-950/55 shadow-[0_0_24px_rgba(212,175,55,0.16)]"
                  : "border-bioluminescent/20 bg-obsidian/75 hover:border-bioluminescent/40"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <DeckBotanicalCrest deckKey={meta.key} />
                    <div>
                      <span className="block font-mono text-[9px] tracking-[0.22em] text-bioluminescent uppercase">
                        Deste {meta.romanNumeral}
                      </span>
                      <span className="block font-sans text-xs font-medium text-moonlight-silver/85">
                        {meta.label}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleLock(meta.key)}
                    title={isLocked ? "Kilidi Aç" : "Kartı Kilitle"}
                    className={`cursor-pointer rounded-lg border p-1.5 transition-all ${
                      isLocked
                        ? "border-champagne-gold/60 bg-champagne-gold/20 text-champagne-gold"
                        : "border-white/10 bg-obsidian/60 text-moonlight-silver/55 hover:text-lily-ivory"
                    }`}
                  >
                    {isLocked ? (
                      <Lock className="h-3.5 w-3.5" />
                    ) : (
                      <Unlock className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <div className="my-3.5 border-t border-white/10 pt-3">
                  <h4 className="font-serif text-xl font-medium italic leading-snug text-lily-ivory">
                    {card.title}
                  </h4>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-moonlight-silver/75">
                    {card.detail}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="font-mono text-[9px] tracking-wider text-moonlight-silver/45 uppercase">
                  {isLocked ? "★ KİLİTLİ KART" : meta.subtitle}
                </span>

                {!isLocked && (
                  <button
                    type="button"
                    onClick={() => onRedrawSingleDeck(meta.key)}
                    className="cursor-pointer font-mono text-[10px] text-bioluminescent/85 hover:text-bioluminescent underline underline-offset-4"
                  >
                    Değiştir
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Sentezlenen Kurgu Tohumu ve Eskiz Tuvaline Gönderme */}
      <div className="rounded-2xl border border-champagne-gold/30 bg-forest-deep/75 p-4 sm:p-5">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="space-y-1.5">
            <p className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.24em] text-champagne-gold uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Sentezlenen Kurgu Tohumu
            </p>
            <h3 className="font-serif text-2xl italic text-lily-ivory">
              “{storySeed.suggestedTitle}”
            </h3>
            <p className="max-w-3xl font-sans text-xs leading-relaxed text-moonlight-silver/85">
              {storySeed.poeticSynopsis}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSendToSketchPoster(storySeed)}
            className="cursor-pointer shrink-0 inline-flex items-center justify-center gap-2 rounded-2xl border border-champagne-gold/55 bg-champagne-gold/20 px-5 py-3 font-mono text-xs font-medium tracking-wider text-champagne-gold transition-all hover:bg-champagne-gold/30"
          >
            <Wand2 className="h-4 w-4" />
            Fosforlu Tuvale Aktar & Çiz →
          </button>
        </div>
      </div>
    </div>
  );
}
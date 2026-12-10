"use client";

import { useState, type FormEvent } from "react";
import { useParams } from "next/navigation";
import { Sparkles, Users } from "lucide-react";
import AmbientPollenBg from "@/components/lily-hub/AmbientPollenBg";
import FakeArtistBoard from "@/components/multiplayer/FakeArtistBoard";
import GameLobby from "@/components/multiplayer/GameLobby";
import StoryDrawChain from "@/components/multiplayer/StoryDrawChain";
import { usePeerMultiplayer } from "@/hooks/usePeerMultiplayer";

/**
 * KURAL #3 (MULTIPLAYER SANDBOX) & KURAL (#2):
 * - Arkadaşlar ana zambak sahnesini (/) ve kişisel içerikleri kesinlikle göremez.
 * - Kaos Konsolu veya aktif kaos kartı uyarısı misafir ekranında KESİNLİKLE görünmez!
 */
export default function IsolatedFriendRoomPage() {
  const params = useParams<{ roomCode: string }>();
  const roomCodeFromUrl = (params?.roomCode ?? "").toUpperCase();

  const [guestName, setGuestName] = useState<string>("");

  const {
    myPeerId,
    connectionStatus,
    errorMessage,
    roomState,
    fantaPingNonce,
    joinRoomAsGuest,
    submitStoryStep,
    submitSharedStroke,
    submitFakeArtistVote,
    triggerFantaLobbyCelebration,
  } = usePeerMultiplayer();

  const handleJoinSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleanedName = guestName.trim();
    if (!cleanedName || !roomCodeFromUrl) return;
    void joinRoomAsGuest(roomCodeFromUrl, cleanedName, false);
  };

  return (
    <main className="relative flex min-h-dvh w-dvw items-center justify-center overflow-y-auto bg-obsidian p-4 sm:p-8 select-none">
      <AmbientPollenBg isCategoryOpen />

      <div className="sanctuary-glass relative z-10 w-full max-w-5xl rounded-3xl p-5 sm:p-7">
        {fantaPingNonce > 0 && (
          <div
            key={fantaPingNonce}
            className="mb-4 rounded-2xl border border-orange-400/50 bg-orange-500/15 px-4 py-2 text-center font-mono text-xs text-orange-200 animate-pulse"
          >
            🥤 FANTA MOLASI PATLATILDI! Turuncu-zümrüt köpükler sahnede!
          </div>
        )}

        <div className="mb-5 flex items-center justify-between border-b border-bioluminescent/15 pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.24em] text-bioluminescent uppercase">
              <Sparkles className="h-3 w-3 text-champagne-gold" />
              Zümrüt Parti Salonu · Davetli Oyuncu Girişi
            </span>
            <h1 className="mt-0.5 font-serif text-2xl italic text-lily-ivory sm:text-3xl">
              Oda Kodu: {roomCodeFromUrl}
            </h1>
          </div>

          <span className="rounded-full border border-white/10 bg-obsidian/70 px-3 py-1 font-mono text-[10px] text-jade-mist">
            Canlı P2P Oda
          </span>
        </div>

        {!roomState ? (
          <form
            onSubmit={handleJoinSubmit}
            className="mx-auto max-w-md space-y-4 rounded-2xl border border-bioluminescent/25 bg-obsidian/80 p-6 text-center"
          >
            <Users className="mx-auto h-8 w-8 text-champagne-gold" />
            <h2 className="font-serif text-2xl italic text-lily-ivory">
              Partiye Katılmak İçin Takma Adını Yaz
            </h2>
            <p className="font-sans text-xs text-moonlight-silver/70">
              Hesap açmana gerek yok; ismini yazıp doğrudan odaya bağlanabilirsin.
            </p>

            <input
              type="text"
              required
              maxLength={18}
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Takma Adın..."
              className="w-full rounded-xl border border-white/15 bg-forest-deep/90 px-4 py-3 text-center font-sans text-sm text-lily-ivory outline-none focus:border-bioluminescent"
            />

            <button
              type="submit"
              disabled={connectionStatus === "connecting"}
              className="cursor-pointer w-full rounded-2xl border border-champagne-gold bg-champagne-gold/25 px-5 py-3 font-mono text-xs font-semibold tracking-wider text-champagne-gold uppercase hover:bg-champagne-gold/35 disabled:opacity-50"
            >
              {connectionStatus === "connecting"
                ? "Odaya Bağlanılıyor..."
                : "Odaya Katıl →"}
            </button>

            {errorMessage && (
              <p className="font-sans text-xs text-rose-300">{errorMessage}</p>
            )}
          </form>
        ) : (
          <div className="space-y-4">
            {roomState.stage === "lobby" ? (
              <GameLobby
                roomState={roomState}
                myPeerId={myPeerId}
                isHost={false}
                isVipFounderUnlocked={false}
                onUpdateModeAndPacks={() => undefined}
                onStartGame={() => undefined}
                onTriggerLobbyFanta={() =>
                  triggerFantaLobbyCelebration(guestName)
                }
              />
            ) : roomState.selectedMode === "story-chain" ? (
              <StoryDrawChain
                roomState={roomState}
                myPeerId={myPeerId}
                isHost={false}
                isVipFounder={false}
                onSubmitStep={submitStoryStep}
                onReturnToLobby={() => undefined}
              />
            ) : (
              <FakeArtistBoard
                roomState={roomState}
                myPeerId={myPeerId}
                isHost={false}
                isVipFounder={false}
                onSubmitStroke={submitSharedStroke}
                onSubmitVote={submitFakeArtistVote}
                onNextRound={() => undefined}
                onReturnToLobby={() => undefined}
              />
            )}
          </div>
        )}
      </div>
    </main>
  );
}
"use client";

import { useState } from "react";
import { Check, Copy, Lock, Palette, Play, Sparkles, Users } from "lucide-react";
import FantaEasterEgg from "@/components/shared/FantaEasterEgg";
import {
  MULTIPLAYER_WORD_PACKS,
  type WordPackId,
} from "@/data/multiplayerLexicon";
import type {
  GuildRoomState,
  MultiplayerGameMode,
} from "@/hooks/usePeerMultiplayer";

export interface GameLobbyProps {
  roomState: GuildRoomState;
  myPeerId: string;
  isHost: boolean;
  isVipFounderUnlocked: boolean;
  onUpdateModeAndPacks: (
    mode: MultiplayerGameMode,
    packIds: WordPackId[]
  ) => void;
  onStartGame: () => void;
  onOpenVipUnlockModal?: () => void;
  onTriggerLobbyFanta: () => void;
}

function VipButterflyCrownBadge() {
  return (
    <svg
      viewBox="0 0 28 24"
      className="h-5 w-5 shrink-0 drop-shadow-[0_0_8px_rgba(52,211,153,0.75)]"
      fill="none"
    >
      <path
        d="M 14 14 C 9 6, 2 7, 4 14 C 5 18, 10 18, 14 15 C 18 18, 23 18, 24 14 C 26 7, 19 6, 14 14 Z"
        fill="#34D399"
        stroke="#D4AF37"
        strokeWidth="1.2"
      />
      <path
        d="M 9 7 L 14 2 L 19 7"
        stroke="#FDE68A"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function GameLobby({
  roomState,
  myPeerId,
  isHost,
  isVipFounderUnlocked,
  onUpdateModeAndPacks,
  onStartGame,
  onOpenVipUnlockModal,
  onTriggerLobbyFanta,
}: GameLobbyProps) {
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const hostHasVip =
    isVipFounderUnlocked ||
    roomState.players.some((p) => p.isHost && p.isVipFounder);

  const handleCopyInviteLink = async () => {
    if (typeof window === "undefined") return;
    const inviteUrl = `${window.location.origin}/play/${roomState.roomCode}`;
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      // Panoya erişim yoksa oda kodu görünür durumda kalır
    }
  };

  const handleTogglePack = (packId: WordPackId, vipOnly: boolean) => {
    if (!isHost) return;
    if (vipOnly && !hostHasVip) {
      onOpenVipUnlockModal?.();
      return;
    }

    const exists = roomState.selectedPackIds.includes(packId);
    const nextPacks = exists
      ? roomState.selectedPackIds.filter((id) => id !== packId)
      : [...roomState.selectedPackIds, packId];

    onUpdateModeAndPacks(
      roomState.selectedMode,
      nextPacks.length > 0 ? nextPacks : ["classic"]
    );
  };

  return (
    <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
      <div className="space-y-4 rounded-2xl border border-bioluminescent/25 bg-obsidian/80 p-4 sm:p-5 lg:col-span-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div>
            <span className="font-mono text-[10px] tracking-[0.22em] text-bioluminescent uppercase">
              Canlı Parti Odası Kodu
            </span>
            <p className="mt-0.5 font-mono text-3xl font-bold tracking-[0.18em] text-champagne-gold">
              {roomState.roomCode}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyInviteLink}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-bioluminescent/45 bg-bioluminescent/15 px-3.5 py-2 font-mono text-xs text-lily-ivory transition-all hover:bg-bioluminescent/25"
          >
            {copiedLink ? (
              <>
                <Check className="h-3.5 w-3.5 text-bioluminescent" />
                Link Kopyalandı!
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-bioluminescent" />
                Davet Linki Kopyala
              </>
            )}
          </button>
        </div>

        <p className="font-sans text-[11px] leading-relaxed text-moonlight-silver/65">
          Arkadaşlarına kopyaladığın{" "}
          <code className="text-jade-mist">/play/{roomState.roomCode}</code>{" "}
          linkini at; hesap açmadan anında bu odaya katılırlar (sana özel ana zambak sığınağını göremezler).
        </p>

        <div className="space-y-2 pt-1">
          <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] text-moonlight-silver/70 uppercase">
            <Users className="h-3.5 w-3.5 text-bioluminescent" />
            Salondaki Oyuncular ({roomState.players.length})
          </span>

          <div className="max-h-48 space-y-2 overflow-y-auto pr-1">
            {roomState.players.map((player) => {
              const isMe = player.peerId === myPeerId;
              return (
                <div
                  key={player.peerId}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-forest-deep/70 px-3.5 py-2"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      style={{ backgroundColor: player.colorHex }}
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                    />
                    {player.isVipFounder && <VipButterflyCrownBadge />}
                    <span className="truncate font-sans text-sm font-medium text-lily-ivory">
                      {player.nickname}
                    </span>
                    {isMe && (
                      <span className="font-mono text-[9px] text-bioluminescent">
                        (Sen)
                      </span>
                    )}
                  </div>

                  <span className="font-mono text-xs text-champagne-gold">
                    {player.score} Puan
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-3">
          <FantaEasterEgg
            locationId="game-lobby"
            variant="lobby-button"
            onCelebrationTrigger={onTriggerLobbyFanta}
          />
        </div>
      </div>

      <div className="space-y-4 rounded-2xl border border-champagne-gold/25 bg-obsidian/80 p-4 sm:p-5 lg:col-span-7">
        <div>
          <span className="font-mono text-[10px] tracking-[0.22em] text-champagne-gold uppercase">
            1. Multiplayer Parti Modunu Seç
          </span>

          <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              disabled={!isHost}
              onClick={() =>
                onUpdateModeAndPacks("story-chain", roomState.selectedPackIds)
              }
              className={`rounded-2xl border p-3.5 text-left transition-all ${
                roomState.selectedMode === "story-chain"
                  ? "border-bioluminescent bg-bioluminescent/20 text-lily-ivory"
                  : "border-white/10 bg-forest-deep/55 text-moonlight-silver/75"
              } ${isHost ? "cursor-pointer" : "cursor-default"}`}
            >
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-bioluminescent" />
                <span className="font-serif text-lg font-semibold italic">
                  Kaos Kurgusu & Çizim Telefonu
                </span>
              </div>
              <p className="mt-1 font-sans text-xs text-moonlight-silver/75">
                1. Tur cümle yaz → 2. Tur resmini çiz → 3. Tur devamını uydur! Sonunda PNG Hikaye Kitabı indir.
              </p>
            </button>

            <button
              type="button"
              disabled={!isHost}
              onClick={() =>
                onUpdateModeAndPacks("fake-artist", roomState.selectedPackIds)
              }
              className={`rounded-2xl border p-3.5 text-left transition-all ${
                roomState.selectedMode === "fake-artist"
                  ? "border-champagne-gold bg-champagne-gold/20 text-lily-ivory"
                  : "border-white/10 bg-forest-deep/55 text-moonlight-silver/75"
              } ${isHost ? "cursor-pointer" : "cursor-default"}`}
            >
              <div className="flex items-center gap-2">
                <Palette className="h-4 w-4 text-champagne-gold" />
                <span className="font-serif text-lg font-semibold italic">
                  Sahte Ressam · Telepati
                </span>
              </div>
              <p className="mt-1 font-sans text-xs text-moonlight-silver/75">
                Aranızdan biri gizli kelimeyi bilmiyor! Ortak tuvale sırayla tek çizgi çekin ve sahtekârı yakalayın.
              </p>
            </button>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-[0.22em] text-bioluminescent uppercase">
              2. Kelime & Fandom Paketleri
            </span>
            {!hostHasVip && isHost && onOpenVipUnlockModal && (
              <button
                type="button"
                onClick={onOpenVipUnlockModal}
                className="cursor-pointer font-mono text-[10px] text-champagne-gold underline"
              >
                Kazı-Kazan VIP Şifresi Gir →
              </button>
            )}
          </div>

          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {MULTIPLAYER_WORD_PACKS.map((pack) => {
              const isSelected = roomState.selectedPackIds.includes(pack.id);
              const isLockedVip = pack.vipOnly && !hostHasVip;

              return (
                <button
                  key={pack.id}
                  type="button"
                  disabled={!isHost}
                  onClick={() => handleTogglePack(pack.id, pack.vipOnly)}
                  className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left font-mono text-xs transition-all ${
                    isLockedVip
                      ? "border-white/10 bg-obsidian/50 text-moonlight-silver/45"
                      : isSelected
                        ? "border-bioluminescent/60 bg-emerald-950/60 text-lily-ivory"
                        : "border-white/10 bg-obsidian/70 text-moonlight-silver/70"
                  } ${isHost ? "cursor-pointer" : "cursor-default"}`}
                >
                  <span className="truncate">{pack.label}</span>
                  {isLockedVip && (
                    <Lock className="h-3.5 w-3.5 shrink-0 text-champagne-gold/70" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {isHost ? (
          <button
            type="button"
            onClick={onStartGame}
            className="cursor-pointer w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-champagne-gold bg-champagne-gold/25 px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.2em] text-champagne-gold uppercase shadow-[0_0_26px_rgba(212,175,55,0.25)] transition-all hover:bg-champagne-gold/35"
          >
            <Play className="h-4 w-4 fill-current" />
            Partiyi Başlat!
          </button>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-forest-deep/60 p-3.5 text-center font-mono text-xs text-jade-mist">
            Oda kurucusunun oyunu başlatması bekleniyor...
          </div>
        )}
      </div>
    </div>
  );
}
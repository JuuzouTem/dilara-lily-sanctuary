"use client";

import { useMemo, useRef, useState } from "react";
import {
  Check,
  Compass,
  Copy,
  Crown,
  Dices,
  ExternalLink,
  Lock,
  LogOut,
  Users,
} from "lucide-react";
import FakeArtistBoard from "@/components/multiplayer/FakeArtistBoard";
import GameLobby from "@/components/multiplayer/GameLobby";
import HostChaosConsole from "@/components/multiplayer/HostChaosConsole";
import StoryDrawChain from "@/components/multiplayer/StoryDrawChain";
import GiftUnlockModal from "@/components/shared/GiftUnlockModal";
import {
  EXTERNAL_CHAOS_ROULETTE_SLICES,
  MULTIPLAYER_WORD_PACKS,
  type ExternalChaosRouletteSlice,
} from "@/data/multiplayerLexicon";
import { usePeerMultiplayer } from "@/hooks/usePeerMultiplayer";
import { useSanctuaryStore } from "@/store/useSanctuaryStore";

function cryptoRandomInt(maxExclusive: number): number {
  if (maxExclusive <= 1) return 0;
  if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
    const arr = new Uint32Array(1);
    window.crypto.getRandomValues(arr);
    return (arr[0] ?? 0) % maxExclusive;
  }
  return Math.floor(Math.random() * maxExclusive);
}

function createShuffledIndexBag(
  totalCount: number,
  forbidFirstIdx: number | null
): number[] {
  const bag = Array.from({ length: totalCount }, (_, i) => i);
  for (let i = bag.length - 1; i > 0; i -= 1) {
    const j = cryptoRandomInt(i + 1);
    const tmp = bag[i]!;
    bag[i] = bag[j]!;
    bag[j] = tmp;
  }

  // Torba yenilendiğinde bile bir önceki son gelen seçeneğin ilk sıraya düşmesini engeller!
  if (
    forbidFirstIdx !== null &&
    bag.length > 1 &&
    bag[0] === forbidFirstIdx
  ) {
    const swapIdx = 1 + cryptoRandomInt(bag.length - 1);
    const first = bag[0]!;
    bag[0] = bag[swapIdx]!;
    bag[swapIdx] = first;
  }

  return bag;
}

function playRouletteTickBurst(isMuted: boolean): void {
  if (isMuted || typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const tickTimes = [
      0.04, 0.12, 0.21, 0.31, 0.43, 0.57, 0.73, 0.92, 1.14, 1.4, 1.7,
    ];

    tickTimes.forEach((offsetSec, idx) => {
      const now = ctx.currentTime + offsetSec;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(620 + idx * 24, now);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.035);
    });

    window.setTimeout(() => void ctx.close(), 2100);
  } catch {
    // Ses engellendiyse sessiz devam et
  }
}

function polarToCartesian(
  cx: number,
  cy: number,
  r: number,
  angleDegFromTop: number
) {
  const rad = ((angleDegFromTop - 90) * Math.PI) / 180;
  return {
    x: Number((cx + r * Math.cos(rad)).toFixed(2)),
    y: Number((cy + r * Math.sin(rad)).toFixed(2)),
  };
}

export default function Bud2EmeraldGuild() {
  const isGuildFounderUnlocked = useSanctuaryStore(
    (s) => s.isGuildFounderUnlocked
  );
  const isAudioMuted = useSanctuaryStore((s) => s.isAudioMuted);

  const {
    myPeerId,
    isHost,
    connectionStatus,
    errorMessage,
    roomState,
    fantaPingNonce,
    createRoomAsHost,
    joinRoomAsGuest,
    disconnectRoom,
    setLobbyModeAndPacks,
    startSelectedGame,
    returnRoomToLobby,
    activateHostChaosCard,
    submitStoryStep,
    submitSharedStroke,
    submitFakeArtistVote,
    triggerFantaLobbyCelebration,
  } = usePeerMultiplayer();

  const [guildTab, setGuildTab] = useState<"party-room" | "external-roulette">(
    "party-room"
  );
  const [nickname, setNickname] = useState<string>("Dilara");
  const [joinCodeInput, setJoinCodeInput] = useState<string>("");
  const [isVipModalOpen, setIsVipModalOpen] = useState<boolean>(false);

  // 12 Bölmeli Sıfır-Tekrar Kaos Ruleti Durumu
  const sliceCount = EXTERNAL_CHAOS_ROULETTE_SLICES.length; // 12
  const sliceAngleDeg = 360 / sliceCount; // 30°

  const shuffleBagRef = useRef<number[]>([]);
  const lastPickedIndexRef = useRef<number | null>(null);

  const [wheelRotationDeg, setWheelRotationDeg] = useState<number>(0);
  const [isWheelSpinning, setIsWheelSpinning] = useState<boolean>(false);
  const [selectedSlice, setSelectedSlice] =
    useState<ExternalChaosRouletteSlice | null>(null);
  const [remainingInBag, setRemainingInBag] = useState<number>(sliceCount);
  const [copiedWords, setCopiedWords] = useState<boolean>(false);

  const customWordListCsv = useMemo(() => {
    const allowedPacks = MULTIPLAYER_WORD_PACKS.filter(
      (p) => !p.vipOnly || isGuildFounderUnlocked
    );
    return allowedPacks.flatMap((p) => p.words).join(", ");
  }, [isGuildFounderUnlocked]);

  const handleSpinChaosRoulette = () => {
    if (isWheelSpinning) return;

    if (shuffleBagRef.current.length === 0) {
      shuffleBagRef.current = createShuffledIndexBag(
        sliceCount,
        lastPickedIndexRef.current
      );
    }

    const pickedIdx = shuffleBagRef.current.shift() ?? 0;
    lastPickedIndexRef.current = pickedIdx;
    setRemainingInBag(shuffleBagRef.current.length);
    setIsWheelSpinning(true);

    playRouletteTickBurst(isAudioMuted);

    // Seçilen dilimi (pickedIdx) tam 12 yönündeki (0° Üst) altın ibrenin altına hizala
    setWheelRotationDeg((currentDeg) => {
      const currentMod = ((currentDeg % 360) + 360) % 360;
      const desiredMod = (360 - pickedIdx * sliceAngleDeg) % 360;
      const forwardDelta = (desiredMod - currentMod + 360) % 360;
      return currentDeg + 1440 + forwardDelta;
    });

    window.setTimeout(() => {
      setSelectedSlice(EXTERNAL_CHAOS_ROULETTE_SLICES[pickedIdx] ?? null);
      setIsWheelSpinning(false);
    }, 1850);
  };

  const handleCopyWordBank = async () => {
    try {
      await navigator.clipboard.writeText(customWordListCsv);
      setCopiedWords(true);
      window.setTimeout(() => setCopiedWords(false), 2400);
    } catch {
      // Kopyalama desteklenmiyorsa metin kutusundan seçilebilir
    }
  };

  return (
    <div className="sanctuary-glass relative max-h-[82dvh] w-full max-w-5xl overflow-y-auto rounded-3xl p-5 sm:p-7">
      {fantaPingNonce > 0 && (
        <div
          key={fantaPingNonce}
          className="mb-3 rounded-2xl border border-orange-400/50 bg-orange-500/15 px-4 py-2 text-center font-mono text-xs text-orange-200 animate-pulse"
        >
          🥤 FANTA MOLASI PATLATILDI! Turuncu-zümrüt köpükler tüm oyuncuların ekranında!
        </div>
      )}

      {/* Üst Başlık ve Sekmeler */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-bioluminescent/15 pb-4">
        <div>
          <p className="font-mono text-[10px] tracking-[0.26em] text-champagne-gold uppercase">
            ★ Aktif Tomurcuk II · Zümrüt Salon & Kaos Kulübü
          </p>
          <h2 className="mt-0.5 font-serif text-2xl italic text-lily-ivory sm:text-3xl">
            Canlı Multiplayer Parti & Kaos Ruleti
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setGuildTab("party-room")}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs transition-all ${
              guildTab === "party-room"
                ? "border border-bioluminescent bg-bioluminescent/20 text-lily-ivory"
                : "border border-white/10 bg-obsidian/65 text-moonlight-silver/70"
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            Canlı P2P Salon
          </button>

          <button
            type="button"
            onClick={() => setGuildTab("external-roulette")}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs transition-all ${
              guildTab === "external-roulette"
                ? "border border-champagne-gold bg-champagne-gold/20 text-champagne-gold"
                : "border border-white/10 bg-obsidian/65 text-moonlight-silver/70"
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            Kaos Ruleti (12 Görev)
          </button>

          <button
            type="button"
            onClick={() => setIsVipModalOpen(true)}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs ${
              isGuildFounderUnlocked
                ? "border-champagne-gold/60 bg-emerald-950/60 text-champagne-gold"
                : "border-white/15 bg-obsidian/75 text-moonlight-silver/80 hover:border-champagne-gold"
            }`}
          >
            {isGuildFounderUnlocked ? (
              <Crown className="h-3.5 w-3.5 text-bioluminescent" />
            ) : (
              <Lock className="h-3 w-3" />
            )}
            {isGuildFounderUnlocked ? "★ VIP Kurucu Aktif" : "VIP Kazı-Kazan"}
          </button>
        </div>
      </div>

      <div className="mt-5">
        {guildTab === "party-room" ? (
          !roomState ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="space-y-4 rounded-3xl border border-bioluminescent/30 bg-obsidian/80 p-5">
                <span className="font-mono text-[10px] tracking-[0.22em] text-bioluminescent uppercase">
                  Sunucusuz WebRTC · Ömür Boyu Ücretsiz
                </span>
                <h3 className="font-serif text-2xl italic text-lily-ivory">
                  Yeni Parti Odası Kur
                </h3>

                <label className="block">
                  <span className="font-mono text-[10px] text-moonlight-silver/70 uppercase">
                    Görünen Oyuncu Adın
                  </span>
                  <input
                    type="text"
                    maxLength={18}
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-white/15 bg-forest-deep/85 px-3.5 py-2.5 font-sans text-sm text-lily-ivory outline-none focus:border-bioluminescent"
                  />
                </label>

                <button
                  type="button"
                  disabled={connectionStatus === "connecting"}
                  onClick={() =>
                    void createRoomAsHost(nickname, isGuildFounderUnlocked)
                  }
                  className="cursor-pointer w-full rounded-2xl border border-champagne-gold bg-champagne-gold/20 px-5 py-3 font-mono text-xs font-semibold tracking-wider text-champagne-gold uppercase hover:bg-champagne-gold/30 disabled:opacity-50"
                >
                  {connectionStatus === "connecting"
                    ? "P2P Oda Açılıyor..."
                    : "Oda Kur & Davet Linki Üret"}
                </button>
              </div>

              <div className="space-y-4 rounded-3xl border border-white/12 bg-obsidian/75 p-5">
                <span className="font-mono text-[10px] tracking-[0.22em] text-moonlight-silver/60 uppercase">
                  Arkadaşının Odasına Bağlan
                </span>
                <h3 className="font-serif text-2xl italic text-lily-ivory">
                  Oda Koduyla Katıl
                </h3>

                <input
                  type="text"
                  maxLength={6}
                  value={joinCodeInput}
                  onChange={(e) =>
                    setJoinCodeInput(e.target.value.toUpperCase())
                  }
                  placeholder="ODA KODU (Örn: ZMB47)"
                  className="w-full rounded-xl border border-white/15 bg-forest-deep/85 px-3.5 py-2.5 font-mono text-sm tracking-[0.2em] text-champagne-gold uppercase outline-none focus:border-champagne-gold"
                />

                <button
                  type="button"
                  disabled={
                    connectionStatus === "connecting" || !joinCodeInput.trim()
                  }
                  onClick={() =>
                    void joinRoomAsGuest(
                      joinCodeInput,
                      nickname,
                      isGuildFounderUnlocked
                    )
                  }
                  className="cursor-pointer w-full rounded-2xl border border-bioluminescent/45 bg-bioluminescent/15 px-5 py-3 font-mono text-xs text-lily-ivory hover:bg-bioluminescent/25 disabled:opacity-40"
                >
                  Odaya Bağlan
                </button>

                {errorMessage && (
                  <p className="font-sans text-xs text-rose-300">
                    {errorMessage}
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-jade-mist">
                  Aktif Oda: <strong>{roomState.roomCode}</strong>
                </span>
                <button
                  type="button"
                  onClick={disconnectRoom}
                  className="cursor-pointer inline-flex items-center gap-1 rounded-full border border-rose-400/30 bg-rose-950/35 px-3 py-1 font-mono text-[10px] text-rose-200"
                >
                  <LogOut className="h-3 w-3" />
                  Odadan Ayrıl
                </button>
              </div>

              <HostChaosConsole
                isHost={isHost}
                isVipFounderUnlocked={isGuildFounderUnlocked}
                activeChaosCard={roomState.activeChaosCard}
                onActivateChaosCard={activateHostChaosCard}
              />

              {roomState.stage === "lobby" ? (
                <GameLobby
                  roomState={roomState}
                  myPeerId={myPeerId}
                  isHost={isHost}
                  isVipFounderUnlocked={isGuildFounderUnlocked}
                  onUpdateModeAndPacks={setLobbyModeAndPacks}
                  onStartGame={startSelectedGame}
                  onOpenVipUnlockModal={() => setIsVipModalOpen(true)}
                  onTriggerLobbyFanta={() =>
                    triggerFantaLobbyCelebration(nickname)
                  }
                />
              ) : roomState.selectedMode === "story-chain" ? (
                <StoryDrawChain
                  roomState={roomState}
                  myPeerId={myPeerId}
                  isHost={isHost}
                  isVipFounder={isGuildFounderUnlocked}
                  onSubmitStep={submitStoryStep}
                  onReturnToLobby={returnRoomToLobby}
                />
              ) : (
                <FakeArtistBoard
                  roomState={roomState}
                  myPeerId={myPeerId}
                  isHost={isHost}
                  isVipFounder={isGuildFounderUnlocked}
                  onSubmitStroke={submitSharedStroke}
                  onSubmitVote={submitFakeArtistVote}
                  onNextRound={startSelectedGame}
                  onReturnToLobby={returnRoomToLobby}
                />
              )}
            </div>
          )
        ) : (
          /* 12 DİLİMLİ SIFIR-TEKRAR DIŞ OYUN KAOS RULETİ */
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
            <div className="space-y-4 rounded-3xl border border-champagne-gold/30 bg-obsidian/85 p-5 text-center lg:col-span-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] text-champagne-gold uppercase">
                  12 Farklı Kaos Meydan Okuması
                </span>
                <span className="font-mono text-[10px] text-bioluminescent">
                  Torbada Kalan: {remainingInBag}/{sliceCount}
                </span>
              </div>

              {/* Üst Sabit Altın İbre + Dönen 12 Dilimli Detaylı Rulet Çarkı */}
              <div className="relative mx-auto h-52 w-52">
                {/* Üst Sabit Altın İbre (Saat 12 Yönü) */}
                <svg
                  viewBox="0 0 28 28"
                  className="pointer-events-none absolute -top-2.5 left-1/2 z-20 h-7 w-7 -translate-x-1/2 drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)]"
                >
                  <polygon
                    points="14,26 4,4 24,4"
                    fill="#FDE68A"
                    stroke="#92400E"
                    strokeWidth="1.8"
                  />
                </svg>

                <svg
                  viewBox="0 0 240 240"
                  style={{
                    transform: `rotate(${wheelRotationDeg}deg)`,
                    transition:
                      "transform 1.8s cubic-bezier(0.16, 0.92, 0.22, 1)",
                  }}
                  className="h-full w-full"
                >
                  <circle
                    cx="120"
                    cy="120"
                    r="114"
                    fill="#040C08"
                    stroke="#D4AF37"
                    strokeWidth="3.5"
                  />

                  {EXTERNAL_CHAOS_ROULETTE_SLICES.map((slice, idx) => {
                    const startDeg = idx * sliceAngleDeg - sliceAngleDeg / 2;
                    const endDeg = idx * sliceAngleDeg + sliceAngleDeg / 2;
                    const p1 = polarToCartesian(120, 120, 108, startDeg);
                    const p2 = polarToCartesian(120, 120, 108, endDeg);
                    const labelPos = polarToCartesian(
                      120,
                      120,
                      80,
                      idx * sliceAngleDeg
                    );
                    const pegPos = polarToCartesian(120, 120, 109, startDeg);

                    return (
                      <g key={slice.id}>
                        <path
                          d={`M 120 120 L ${p1.x} ${p1.y} A 108 108 0 0 1 ${p2.x} ${p2.y} Z`}
                          fill={slice.sliceColorHex}
                          stroke="#D4AF37"
                          strokeOpacity="0.45"
                          strokeWidth="1"
                        />
                        <text
                          x={labelPos.x}
                          y={labelPos.y}
                          fill="#FAFDF9"
                          fontSize="9.5"
                          fontWeight="bold"
                          fontFamily="monospace"
                          textAnchor="middle"
                          dominantBaseline="central"
                          transform={`rotate(${idx * sliceAngleDeg} ${
                            labelPos.x
                          } ${labelPos.y})`}
                        >
                          {slice.wheelNumber}
                        </text>
                        <circle
                          cx={pegPos.x}
                          cy={pegPos.y}
                          r="2.4"
                          fill="#FDE68A"
                        />
                      </g>
                    );
                  })}

                  <circle
                    cx="120"
                    cy="120"
                    r="20"
                    fill="#071911"
                    stroke="#D4AF37"
                    strokeWidth="2.5"
                  />
                  <circle cx="120" cy="120" r="6" fill="#34D399" />
                </svg>
              </div>

              <button
                type="button"
                disabled={isWheelSpinning}
                onClick={handleSpinChaosRoulette}
                className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-champagne-gold bg-champagne-gold/20 px-6 py-2.5 font-mono text-xs font-semibold text-champagne-gold transition-all hover:bg-champagne-gold/30 disabled:opacity-50"
              >
                <Dices className="h-4 w-4" />
                {isWheelSpinning ? "Çark Dönüyor..." : "Kaos Çarkını Çevir!"}
              </button>

              {selectedSlice && (
                <div className="rounded-2xl border border-bioluminescent/45 bg-forest-deep/85 p-4 text-left">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-bioluminescent">
                      Dilim #{selectedSlice.wheelNumber} ·{" "}
                      {selectedSlice.platform}
                    </span>
                    {selectedSlice.targetUrl ? (
                      <a
                        href={selectedSlice.targetUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[10px] text-champagne-gold underline"
                      >
                        Siteyi Aç <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setGuildTab("party-room")}
                        className="cursor-pointer font-mono text-[10px] text-champagne-gold underline"
                      >
                        P2P Salona Geç →
                      </button>
                    )}
                  </div>
                  <h4 className="mt-1 font-serif text-lg italic text-lily-ivory">
                    {selectedSlice.challengeTitle}
                  </h4>
                  <p className="mt-1 font-sans text-xs leading-relaxed text-moonlight-silver/85">
                    {selectedSlice.challengeRule}
                  </p>
                </div>
              )}
            </div>

            {/* Gartic Phone / Skribbl.io Tek Tık Özel Kelime Listesi */}
            <div className="space-y-3 rounded-3xl border border-bioluminescent/25 bg-obsidian/80 p-5 lg:col-span-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] text-bioluminescent uppercase">
                  Gartic Phone / Skribbl.io Özel Kelime Havuzu
                </span>
                <button
                  type="button"
                  onClick={handleCopyWordBank}
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-bioluminescent/45 bg-bioluminescent/15 px-3 py-1.5 font-mono text-xs text-lily-ivory"
                >
                  {copiedWords ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-bioluminescent" />
                      Kopyalandı!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Tümünü Kopyala
                    </>
                  )}
                </button>
              </div>

              <textarea
                readOnly
                rows={9}
                value={customWordListCsv}
                className="w-full rounded-2xl border border-white/10 bg-forest-deep/75 p-3 font-sans text-xs leading-relaxed text-moonlight-silver/85 outline-none"
              />
            </div>
          </div>
        )}
      </div>

      <GiftUnlockModal
        isOpen={isVipModalOpen}
        giftType="game-founder"
        onClose={() => setIsVipModalOpen(false)}
      />
    </div>
  );
}
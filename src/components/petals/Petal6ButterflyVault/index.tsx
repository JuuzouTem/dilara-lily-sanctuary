"use client";

import { useCallback, useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Lock, MailOpen, Plus, Sparkles, Wind } from "lucide-react";
import {
  BUTTERFLY_TIME_COCOONS,
  type TimeCapsuleCocoonConfig,
} from "@/data/dilaraPersonalData";
import {
  useSanctuaryStore,
  type CustomWishCocoon,
} from "@/store/useSanctuaryStore";
import BoidsButterflyCanvas from "./BoidsButterflyCanvas";

function checkCocoonDateStatus(cocoon: TimeCapsuleCocoonConfig): {
  isUnlocked: boolean;
  daysRemaining: number;
} {
  if (cocoon.lockType !== "date" || !cocoon.unlockDateIso) {
    return { isUnlocked: true, daysRemaining: 0 };
  }

  const nowMs = Date.now();
  const targetMs = new Date(cocoon.unlockDateIso).getTime();
  if (nowMs >= targetMs) {
    return { isUnlocked: true, daysRemaining: 0 };
  }

  const daysRemaining = Math.ceil((targetMs - nowMs) / (1000 * 60 * 60 * 24));
  return { isUnlocked: false, daysRemaining };
}

function ChrysalisCocoonSVG({
  colorHex,
  isLocked,
  isOpened,
}: {
  colorHex: string;
  isLocked: boolean;
  isOpened: boolean;
}) {
  return (
    <svg viewBox="0 0 48 64" className="h-14 w-11 shrink-0" fill="none">
      <path
        d="M 6 6 Q 24 10, 42 5"
        stroke="#4D6B5B"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <line x1="24" y1="8" x2="24" y2="18" stroke="#D4AF37" strokeWidth="1.2" />

      <path
        d="M 24 17 C 33 21, 35 35, 31 48 C 28 55, 26 59, 24 61 C 22 59, 20 55, 17 48 C 13 35, 15 21, 24 17 Z"
        fill={isLocked ? "#13221B" : "#0D2D1F"}
        stroke={isLocked ? "#64748B" : colorHex}
        strokeWidth="1.6"
      />
      <path
        d="M 16 30 Q 24 34, 32 30 M 16 38 Q 24 42, 32 38 M 18 46 Q 24 49, 30 46"
        stroke={isLocked ? "#475569" : colorHex}
        strokeOpacity="0.65"
        strokeWidth="1"
      />
      <ellipse
        cx="24"
        cy="34"
        rx="5"
        ry="9"
        fill={isLocked ? "#475569" : colorHex}
        fillOpacity={isOpened ? "0.85" : "0.45"}
      />
    </svg>
  );
}

const TINT_DOT_HEX: Record<CustomWishCocoon["wingTint"], string> = {
  emerald: "#34D399",
  gold: "#D4AF37",
  moonlight: "#E2E8F0",
};

export default function Petal6ButterflyVault() {
  const openedCocoonIds = useSanctuaryStore((s) => s.openedCocoonIds);
  const markCocoonOpened = useSanctuaryStore((s) => s.markCocoonOpened);
  const customWishCocoons = useSanctuaryStore((s) => s.customWishCocoons);
  const addCustomWishCocoon = useSanctuaryStore((s) => s.addCustomWishCocoon);
  const removeCustomWishCocoon = useSanctuaryStore(
    (s) => s.removeCustomWishCocoon
  );

  const [activeVaultTab, setActiveVaultTab] = useState<"cocoons" | "wish">(
    "cocoons"
  );
  const [readingCocoon, setReadingCocoon] =
    useState<TimeCapsuleCocoonConfig | null>(null);

  const [wishDraft, setWishDraft] = useState<string>("");
  const [selectedWingTint, setSelectedWingTint] =
    useState<CustomWishCocoon["wingTint"]>("emerald");
  const [releasingWishIds, setReleasingWishIds] = useState<string[]>([]);

  const unlockedCocoonColors = useMemo(() => {
    return BUTTERFLY_TIME_COCOONS.filter((c) =>
      openedCocoonIds.includes(c.id)
    ).map((c) => c.wingColorHex);
  }, [openedCocoonIds]);

  const handleClickCocoon = (cocoon: TimeCapsuleCocoonConfig) => {
    const status = checkCocoonDateStatus(cocoon);
    if (!status.isUnlocked) return;

    markCocoonOpened(cocoon.id);
    setReadingCocoon(cocoon);
  };

  const handleSealNewWish = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = wishDraft.trim();
    if (!trimmed) return;

    const newWish: CustomWishCocoon = {
      id: `wish-${Date.now()}`,
      wishText: trimmed,
      createdAtIso: new Date().toISOString(),
      wingTint: selectedWingTint,
    };

    addCustomWishCocoon(newWish);
    setWishDraft("");
  };

  const handleReleaseButterflyToSky = (wishId: string) => {
    if (releasingWishIds.includes(wishId)) return;
    setReleasingWishIds((prev) => [...prev, wishId]);

    // Güvenlik yedeği: Sekme arkada olsa bile 1.6sn sonunda kesin silinir
    window.setTimeout(() => {
      removeCustomWishCocoon(wishId);
      setReleasingWishIds((prev) => prev.filter((id) => id !== wishId));
    }, 1600);
  };

  const handleFlyAwayComplete = useCallback(
    (wishId: string) => {
      removeCustomWishCocoon(wishId);
      setReleasingWishIds((prev) => prev.filter((id) => id !== wishId));
    },
    [removeCustomWishCocoon]
  );

  return (
    <div className="sanctuary-glass relative max-h-[88dvh] w-full max-w-5xl overflow-y-auto rounded-3xl p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-bioluminescent/15 pb-4">
        <div>
          <p className="font-mono text-[10px] tracking-[0.26em] text-bioluminescent uppercase">
            6. Taç Yaprak · Biyolüminesans Gece Serası
          </p>
          <h2 className="mt-0.5 font-serif text-2xl italic text-lily-ivory sm:text-3xl">
            Parmağa Konan Kelebekler &amp; Zaman Kozaları
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveVaultTab("cocoons")}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs transition-all ${
              activeVaultTab === "cocoons"
                ? "border border-bioluminescent bg-bioluminescent/20 text-lily-ivory"
                : "border border-white/10 bg-obsidian/60 text-moonlight-silver/70 hover:text-lily-ivory"
            }`}
          >
            <MailOpen className="h-3.5 w-3.5" />
            Zaman Kapsülü Kozaları ({openedCocoonIds.length}/
            {BUTTERFLY_TIME_COCOONS.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveVaultTab("wish")}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs transition-all ${
              activeVaultTab === "wish"
                ? "border border-champagne-gold bg-champagne-gold/20 text-champagne-gold"
                : "border border-white/10 bg-obsidian/60 text-moonlight-silver/70 hover:text-lily-ivory"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Dilek Kozası Mühürle ({customWishCocoons.length})
          </button>
        </div>
      </div>

      <div className="mt-4">
        <BoidsButterflyCanvas
          unlockedCocoonColors={unlockedCocoonColors}
          customWishes={customWishCocoons}
          releasingWishIds={releasingWishIds}
          onWishFlyAwayComplete={handleFlyAwayComplete}
        />
      </div>

      <div className="mt-5">
        {activeVaultTab === "cocoons" ? (
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {BUTTERFLY_TIME_COCOONS.map((cocoon) => {
              const { isUnlocked, daysRemaining } =
                checkCocoonDateStatus(cocoon);
              const isOpened = openedCocoonIds.includes(cocoon.id);

              return (
                <button
                  key={cocoon.id}
                  type="button"
                  disabled={!isUnlocked}
                  onClick={() => handleClickCocoon(cocoon)}
                  className={`flex items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all ${
                    !isUnlocked
                      ? "cursor-not-allowed border-white/8 bg-obsidian/50 opacity-65"
                      : isOpened
                        ? "cursor-pointer border-bioluminescent/50 bg-emerald-950/40 hover:border-bioluminescent"
                        : "cursor-pointer border-champagne-gold/35 bg-obsidian/80 hover:border-champagne-gold"
                  }`}
                >
                  <ChrysalisCocoonSVG
                    colorHex={cocoon.wingColorHex}
                    isLocked={!isUnlocked}
                    isOpened={isOpened}
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono text-[9px] tracking-wider uppercase text-champagne-gold">
                        {!isUnlocked ? (
                          <span className="inline-flex items-center gap-1 text-slate-400">
                            <Lock className="h-2.5 w-2.5" />
                            {daysRemaining} Gün Kaldı
                          </span>
                        ) : isOpened ? (
                          <span className="text-bioluminescent">
                            ✓ Kelebek Doğdu
                          </span>
                        ) : (
                          "Kozayı Aç →"
                        )}
                      </span>
                    </div>

                    <h4 className="mt-0.5 truncate font-serif text-lg italic text-lily-ivory">
                      {cocoon.title}
                    </h4>
                    <p className="mt-0.5 line-clamp-1 font-sans text-[11px] text-moonlight-silver/65">
                      {cocoon.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <form
              onSubmit={handleSealNewWish}
              className="space-y-3.5 rounded-2xl border border-champagne-gold/30 bg-obsidian/80 p-5 lg:col-span-6"
            >
              <p className="font-mono text-[10px] tracking-[0.22em] text-champagne-gold uppercase">
                Geleceğe veya Yeni Yıla Dilek Bırak
              </p>
              <textarea
                rows={3}
                maxLength={180}
                value={wishDraft}
                onChange={(e) => setWishDraft(e.target.value)}
                placeholder="Yeni yıl dileğini veya gelecekteki kendine notunu buraya yaz..."
                className="w-full rounded-xl border border-white/15 bg-forest-deep/85 p-3 font-sans text-xs text-lily-ivory outline-none focus:border-champagne-gold"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-moonlight-silver/70">
                    Kanat Rengi:
                  </span>
                  {(
                    [
                      { key: "emerald", label: "Zümrüt", hex: "#34D399" },
                      { key: "gold", label: "Altın", hex: "#D4AF37" },
                      { key: "moonlight", label: "Ay Gümüşü", hex: "#E2E8F0" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setSelectedWingTint(opt.key)}
                      className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] ${
                        selectedWingTint === opt.key
                          ? "border-white bg-white/15 text-lily-ivory"
                          : "border-white/10 bg-obsidian/60 text-moonlight-silver/65"
                      }`}
                    >
                      <span
                        style={{ backgroundColor: opt.hex }}
                        className="h-2.5 w-2.5 rounded-full"
                      />
                      {opt.label}
                    </button>
                  ))}
                </div>

                <button
                  type="submit"
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-champagne-gold/55 bg-champagne-gold/20 px-4 py-2 font-mono text-xs text-champagne-gold hover:bg-champagne-gold/30"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Mühürle &amp; Seraya Sal
                </button>
              </div>
            </form>

            <div className="max-h-52 space-y-2.5 overflow-y-auto rounded-2xl border border-white/10 bg-obsidian/65 p-4 lg:col-span-6">
              <p className="font-mono text-[10px] tracking-[0.2em] text-bioluminescent uppercase">
                Serada Uçan Dilek Kelebeklerin ({customWishCocoons.length})
              </p>
              {customWishCocoons.length === 0 ? (
                <p className="font-sans text-xs text-moonlight-silver/55">
                  Henüz bir dilek kozası mühürlemedin. Mühürlediğin her dilek yukarıdaki seraya kendi renginde kalıcı bir kelebek olarak katılır.
                </p>
              ) : (
                customWishCocoons.map((wish) => {
                  const isFlyingOut = releasingWishIds.includes(wish.id);
                  return (
                    <div
                      key={wish.id}
                      className={`flex items-center justify-between gap-3 rounded-xl border p-3 transition-all ${
                        isFlyingOut
                          ? "border-champagne-gold/50 bg-champagne-gold/10 opacity-60"
                          : "border-bioluminescent/25 bg-forest-deep/65"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          style={{
                            backgroundColor: TINT_DOT_HEX[wish.wingTint],
                          }}
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                        />
                        <p className="truncate font-serif text-sm italic text-lily-ivory">
                          “{wish.wishText}”
                        </p>
                      </div>

                      <button
                        type="button"
                        disabled={isFlyingOut}
                        onClick={() => handleReleaseButterflyToSky(wish.id)}
                        title="Kelebeği seradan gökyüzüne uçurarak sil"
                        className="cursor-pointer shrink-0 inline-flex items-center gap-1 rounded-full border border-champagne-gold/40 bg-obsidian/80 px-2.5 py-1 font-mono text-[10px] text-champagne-gold transition-all hover:bg-champagne-gold/20 disabled:opacity-50"
                      >
                        <Wind className="h-3 w-3" />
                        {isFlyingOut ? "Uçuyor..." : "Göğe Uçur"}
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {readingCocoon && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              className="max-h-[84dvh] w-full max-w-lg overflow-y-auto rounded-3xl border border-bioluminescent/50 bg-[#06120C] p-6 sm:p-8 shadow-[0_28px_70px_rgba(0,0,0,0.92)]"
            >
              <span className="font-mono text-[10px] tracking-[0.24em] text-bioluminescent uppercase">
                ★ Zaman Kapsülü Kozası Açıldı
              </span>
              <h3 className="mt-1.5 font-serif text-3xl italic text-lily-ivory">
                {readingCocoon.title}
              </h3>

              <div className="mt-4 space-y-3 border-y border-white/10 py-4 font-serif text-base leading-relaxed text-moonlight-silver/95">
                <p className="italic text-champagne-gold">
                  {readingCocoon.letterSalutation}
                </p>
                {readingCocoon.letterBody.map((line, idx) => (
                  <p key={`cocoon-line-${idx}`}>{line}</p>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="font-sans text-xs text-jade-mist/80">
                  ✨ {readingCocoon.whisperMemory}
                </span>
                <button
                  type="button"
                  onClick={() => setReadingCocoon(null)}
                  className="cursor-pointer shrink-0 rounded-full border border-white/20 bg-obsidian/80 px-4 py-1.5 font-mono text-xs text-lily-ivory hover:border-bioluminescent"
                >
                  Kapat
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
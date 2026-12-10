"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Crown, Disc3, KeyRound, Sparkles, X } from "lucide-react";
import { PHYGITAL_GIFT_CONFIG } from "@/data/dilaraPersonalData";
import { useSanctuaryStore } from "@/store/useSanctuaryStore";

export interface GiftUnlockModalProps {
  isOpen: boolean;
  giftType: "song-moonlight" | "game-founder";
  onClose: () => void;
  onUnlockedSuccess?: () => void;
}

const RING_1_OPTIONS = ["M", "S", "A", "L"] as const;
const RING_2_OPTIONS = ["N", "K", "Y", "R"] as const;
const RING_3_OPTIONS = ["0", "4", "1", "7"] as const;

export default function GiftUnlockModal({
  isOpen,
  giftType,
  onClose,
  onUnlockedSuccess,
}: GiftUnlockModalProps) {
  const unlockMoonlightSeal = useSanctuaryStore((s) => s.unlockMoonlightSeal);
  const unlockGuildFounderSeal = useSanctuaryStore(
    (s) => s.unlockGuildFounderSeal
  );

  // Ay Kalibrasyon Halkası (Saat 10, 2 ve 6 yönündeki 3 hilal penceresi: hedef A - Y - 1)
  const [ring1Idx, setRing1Idx] = useState<number>(0);
  const [ring2Idx, setRing2Idx] = useState<number>(0);
  const [ring3Idx, setRing3Idx] = useState<number>(0);

  const [passcodeInput, setPasscodeInput] = useState<string>("");
  const [errorFeedback, setErrorFeedback] = useState<string | null>(null);

  const currentDialCode = `${RING_1_OPTIONS[ring1Idx]}-${RING_2_OPTIONS[ring2Idx]}-${RING_3_OPTIONS[ring3Idx]}`;

  const handleCheckMoonDial = () => {
    if (currentDialCode === PHYGITAL_GIFT_CONFIG.songCalibrationCode) {
      unlockMoonlightSeal();
      setErrorFeedback(null);
      onUnlockedSuccess?.();
      onClose();
    } else {
      setErrorFeedback(
        "Yıldız koordinatları henüz hizalanmadı. Fiziksel ay plağını ışığa tutup 3 hilal penceresine bak."
      );
    }
  };

  const handlePasscodeSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = passcodeInput.trim().toUpperCase();

    if (giftType === "song-moonlight") {
      if (
        cleaned === PHYGITAL_GIFT_CONFIG.songSecretPasscode ||
        cleaned === PHYGITAL_GIFT_CONFIG.songCalibrationCode ||
        cleaned === "AY1"
      ) {
        unlockMoonlightSeal();
        setErrorFeedback(null);
        onUnlockedSuccess?.();
        onClose();
        return;
      }
      setErrorFeedback(
        "Şifre eşleşmedi. El yapımı Ay Plağına arkadan ışık tuttuğunda beliren kodu dene."
      );
    } else {
      if (
        cleaned === PHYGITAL_GIFT_CONFIG.gameFounderPasscode ||
        cleaned === PHYGITAL_GIFT_CONFIG.gameQrHostParam
      ) {
        unlockGuildFounderSeal();
        setErrorFeedback(null);
        onUnlockedSuccess?.();
        onClose();
        return;
      }
      setErrorFeedback(
        "Lonca mührü açılmadı. 'Oyuncu 01: Dilara' kartındaki kazı-kazan şeridinin altındaki şifreyi gir."
      );
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/85 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="relative max-h-[88dvh] w-full max-w-lg overflow-y-auto rounded-3xl border border-champagne-gold/45 bg-[#06120C] p-6 sm:p-7 shadow-[0_28px_70px_rgba(0,0,0,0.92)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Kapat"
              className="cursor-pointer absolute top-5 right-5 rounded-full border border-white/10 bg-obsidian/70 p-1.5 text-moonlight-silver/70 hover:text-lily-ivory"
            >
              <X className="h-4 w-4" />
            </button>

            {giftType === "song-moonlight" ? (
              <div className="space-y-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.24em] text-champagne-gold uppercase">
                    <Disc3 className="h-3.5 w-3.5 text-bioluminescent" />
                    Fiziksel Hediye Köprüsü · Mini Ay Plağı
                  </span>
                  <h3 className="mt-1 font-serif text-2xl italic text-lily-ivory sm:text-3xl">
                    “Shed Some Light On Me Please...”
                  </h3>
                  <p className="mt-1.5 font-sans text-xs leading-relaxed text-moonlight-silver/80">
                    Gerçek dünyadaki el yapımı <strong>Mini Ay Plağına</strong>{" "}
                    telefon flaşı veya masa lambası tut. Saat 10, 2 ve 6
                    yönündeki 3 hilal penceresinde beliren yıldız koordinatlarını
                    aşağıda hizala:
                  </p>
                </div>

                {/* İnteraktif 3 Hilal Pencereli Ay Plağı Kalibrasyon Halkası */}
                <div className="rounded-2xl border border-bioluminescent/25 bg-obsidian/80 p-4 text-center">
                  <div className="mx-auto flex max-w-xs items-center justify-around gap-3 py-2">
                    {/* Saat 10 Penceresi */}
                    <button
                      type="button"
                      onClick={() =>
                        setRing1Idx((i) => (i + 1) % RING_1_OPTIONS.length)
                      }
                      className="cursor-pointer group flex flex-col items-center gap-1.5 rounded-2xl border border-champagne-gold/40 bg-forest-deep/90 px-5 py-3 transition-all hover:border-champagne-gold"
                    >
                      <span className="font-mono text-[9px] text-moonlight-silver/55">
                        SAAT 10 ☾
                      </span>
                      <span className="font-serif text-3xl font-bold text-champagne-gold">
                        {RING_1_OPTIONS[ring1Idx]}
                      </span>
                      <span className="font-mono text-[9px] text-bioluminescent">
                        Çevir ↻
                      </span>
                    </button>

                    {/* Saat 2 Penceresi */}
                    <button
                      type="button"
                      onClick={() =>
                        setRing2Idx((i) => (i + 1) % RING_2_OPTIONS.length)
                      }
                      className="cursor-pointer group flex flex-col items-center gap-1.5 rounded-2xl border border-champagne-gold/40 bg-forest-deep/90 px-5 py-3 transition-all hover:border-champagne-gold"
                    >
                      <span className="font-mono text-[9px] text-moonlight-silver/55">
                        SAAT 02 ☾
                      </span>
                      <span className="font-serif text-3xl font-bold text-champagne-gold">
                        {RING_2_OPTIONS[ring2Idx]}
                      </span>
                      <span className="font-mono text-[9px] text-bioluminescent">
                        Çevir ↻
                      </span>
                    </button>

                    {/* Saat 6 Penceresi */}
                    <button
                      type="button"
                      onClick={() =>
                        setRing3Idx((i) => (i + 1) % RING_3_OPTIONS.length)
                      }
                      className="cursor-pointer group flex flex-col items-center gap-1.5 rounded-2xl border border-champagne-gold/40 bg-forest-deep/90 px-5 py-3 transition-all hover:border-champagne-gold"
                    >
                      <span className="font-mono text-[9px] text-moonlight-silver/55">
                        SAAT 06 ☾
                      </span>
                      <span className="font-serif text-3xl font-bold text-champagne-gold">
                        {RING_3_OPTIONS[ring3Idx]}
                      </span>
                      <span className="font-mono text-[9px] text-bioluminescent">
                        Çevir ↻
                      </span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleCheckMoonDial}
                    className="cursor-pointer mt-3 inline-flex items-center gap-2 rounded-full border border-bioluminescent/55 bg-bioluminescent/20 px-5 py-2 font-mono text-xs text-lily-ivory hover:bg-bioluminescent/30"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-champagne-gold" />
                    Yıldız Halkasını Mühürden Çöz ({currentDialCode})
                  </button>
                </div>

                {/* Alternatif Manuel Şifre Girişi */}
                <form
                  onSubmit={handlePasscodeSubmit}
                  className="flex items-center gap-2 border-t border-white/10 pt-4"
                >
                  <KeyRound className="h-4 w-4 shrink-0 text-champagne-gold/75" />
                  <input
                    type="text"
                    value={passcodeInput}
                    onChange={(e) => setPasscodeInput(e.target.value)}
                    placeholder="Veya plak şifresini yaz (MOONLIGHT-...)"
                    className="flex-1 rounded-xl border border-white/15 bg-obsidian/80 px-3 py-2 font-mono text-xs text-lily-ivory uppercase outline-none focus:border-champagne-gold"
                  />
                  <button
                    type="submit"
                    className="cursor-pointer rounded-xl border border-champagne-gold/50 bg-champagne-gold/20 px-4 py-2 font-mono text-xs text-champagne-gold hover:bg-champagne-gold/30"
                  >
                    Aç
                  </button>
                </form>
              </div>
            ) : (
              <div className="space-y-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.24em] text-champagne-gold uppercase">
                    <Crown className="h-3.5 w-3.5 text-bioluminescent" />
                    Fiziksel Hediye Köprüsü · Kazı-Kazan Lonca Kartı
                  </span>
                  <h3 className="mt-1 font-serif text-2xl italic text-lily-ivory sm:text-3xl">
                    Oyuncu 01: VIP Kurucu Aktivasyonu
                  </h3>
                  <p className="mt-1.5 font-sans text-xs leading-relaxed text-moonlight-silver/80">
                    Hediye zarfındaki fiziksel{" "}
                    <strong>Oyuncu 01: Dilara Kurucu Kartının</strong> altındaki
                    şeridi bozuk parayla kazıdığında ortaya çıkan VIP şifreyi
                    girerek Zümrüt Kelebek Tacını ve 5 Kaos Kartı Konsolunu aç:
                  </p>
                </div>

                <form onSubmit={handlePasscodeSubmit} className="space-y-3">
                  <input
                    type="text"
                    value={passcodeInput}
                    onChange={(e) => setPasscodeInput(e.target.value)}
                    placeholder="KAZI-KAZAN VIP ŞİFRESİ..."
                    className="w-full rounded-2xl border border-champagne-gold/40 bg-obsidian/85 px-4 py-3 text-center font-mono text-sm tracking-[0.2em] text-champagne-gold uppercase outline-none focus:border-bioluminescent"
                  />
                  <button
                    type="submit"
                    className="cursor-pointer w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-bioluminescent/55 bg-bioluminescent/20 px-5 py-3 font-mono text-xs font-semibold tracking-wider text-lily-ivory hover:bg-bioluminescent/30"
                  >
                    <Sparkles className="h-4 w-4 text-champagne-gold" />
                    VIP Kurucu Tacını & Kaos Konsolunu Aktifleştir
                  </button>
                </form>
              </div>
            )}

            {errorFeedback && (
              <p className="mt-3 rounded-xl border border-rose-400/30 bg-rose-950/40 px-3.5 py-2 font-sans text-xs text-rose-200">
                {errorFeedback}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
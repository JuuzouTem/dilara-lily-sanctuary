"use client";

import { useState, type FormEvent } from "react";
import { Flame, Sparkles, X } from "lucide-react";
import {
  PHYSICAL_CHAOS_CARDS,
  type ChaosCardCode,
} from "@/data/multiplayerLexicon";

export interface HostChaosConsoleProps {
  isHost: boolean;
  isVipFounderUnlocked: boolean;
  activeChaosCard: ChaosCardCode | null;
  onActivateChaosCard: (cardCode: ChaosCardCode | null) => void;
}

const VALID_CODES: readonly ChaosCardCode[] = [
  "AYNA",
  "HAYALET",
  "DEPREM",
  "KARANLIK",
  "FANTA",
];

/**
 * KURAL (#2 ve #3):
 * - Misafir oyuncularda (!isHost) KESİNLİKLE hiçbir şey render etmez (null döner).
 * - Yalnızca Dilara (VIP Host) hem lobide oyuna başlamadan önce hem de oyun sırasında
 *   kart kodunu yazıp aktif kaos durumunu kendi gizli ekranında görür.
 */
export default function HostChaosConsole({
  isHost,
  isVipFounderUnlocked,
  activeChaosCard,
  onActivateChaosCard,
}: HostChaosConsoleProps) {
  const [codeInput, setCodeInput] = useState<string>("");
  const [feedback, setFeedback] = useState<string | null>(null);

  // Sadece Dilara'da (Host + VIP) görünür!
  if (!isHost || !isVipFounderUnlocked) {
    return null;
  }

  const activeCardInfo = activeChaosCard
    ? PHYSICAL_CHAOS_CARDS[activeChaosCard]
    : null;

  const triggerCode = (rawCode: string) => {
    const cleaned = rawCode.trim().toUpperCase() as ChaosCardCode;
    if (VALID_CODES.includes(cleaned)) {
      onActivateChaosCard(cleaned);
      setCodeInput("");
      setFeedback(
        `✓ ${cleaned} hazır! (Diğer oyuncular bu paneli göremez; çizimde sürpriz yaşayacaklar)`
      );
      window.setTimeout(() => setFeedback(null), 3000);
    } else {
      setFeedback("Geçersiz kod. (AYNA, HAYALET, DEPREM, KARANLIK veya FANTA)");
    }
  };

  const handleCodeSubmit = (event: FormEvent) => {
    event.preventDefault();
    triggerCode(codeInput);
  };

  return (
    <div className="space-y-2.5 rounded-2xl border border-champagne-gold/40 bg-[#07140E] p-3.5 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-champagne-gold" />
          <span className="font-mono text-[10px] tracking-[0.18em] text-champagne-gold uppercase">
            Gizli VIP Kaos Konsolu (Sadece Sende Görünür)
          </span>
        </div>

        <form onSubmit={handleCodeSubmit} className="flex items-center gap-2">
          <input
            type="text"
            maxLength={12}
            value={codeInput}
            onChange={(e) => setCodeInput(e.target.value)}
            placeholder="Kart Kodu Yaz..."
            className="w-36 rounded-xl border border-champagne-gold/35 bg-obsidian/90 px-3 py-1.5 font-mono text-xs text-lily-ivory uppercase outline-none focus:border-bioluminescent"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-xl border border-bioluminescent/55 bg-bioluminescent/20 px-3.5 py-1.5 font-mono text-xs font-medium text-lily-ivory hover:bg-bioluminescent/30"
          >
            Aktifleştir
          </button>
        </form>
      </div>

      {/* Hızlı Fiziksel Kart Tuşları (Lobide oyun başlamadan da tek tıkla hazırlanabilir) */}
      <div className="flex flex-wrap items-center gap-1.5">
        {VALID_CODES.map((code) => {
          const isArmed = activeChaosCard === code;
          return (
            <button
              key={code}
              type="button"
              onClick={() => triggerCode(code)}
              className={`cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-[10px] transition-all ${
                isArmed
                  ? "border-champagne-gold bg-champagne-gold/25 text-champagne-gold font-bold"
                  : "border-white/10 bg-obsidian/70 text-moonlight-silver/70 hover:text-lily-ivory"
              }`}
            >
              {code}
            </button>
          );
        })}
      </div>

      {/* Yalnızca Dilara'nın Görebildiği Aktif Kaos Durum Satırı */}
      {activeCardInfo && (
        <div
          style={{ borderColor: `${activeCardInfo.accentHex}66` }}
          className="flex items-center justify-between gap-2 rounded-xl border bg-obsidian/90 px-3 py-2"
        >
          <div className="flex items-center gap-2">
            <Flame
              style={{ color: activeCardInfo.accentHex }}
              className="h-3.5 w-3.5 shrink-0 animate-pulse"
            />
            <span className="font-mono text-[11px] text-lily-ivory">
              Aktif Sürpriz:{" "}
              <strong style={{ color: activeCardInfo.accentHex }}>
                {activeCardInfo.title} ({activeCardInfo.code})
              </strong>{" "}
              — {activeCardInfo.shortRule}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onActivateChaosCard(null)}
            className="cursor-pointer inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-moonlight-silver/80 hover:text-lily-ivory"
          >
            <X className="h-3 w-3" />
            Kapat
          </button>
        </div>
      )}

      {feedback && (
        <p className="font-mono text-[10px] text-bioluminescent">{feedback}</p>
      )}
    </div>
  );
}
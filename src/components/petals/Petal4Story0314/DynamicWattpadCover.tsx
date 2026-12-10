"use client";

import { useMemo, useRef, useState } from "react";
import { toPng } from "html-to-image";
import { BookOpen, Download, Sparkles } from "lucide-react";
import type {
  AuthorMoodTheme,
  StoryEndingDefinition,
} from "./story0314Types";

export interface DynamicWattpadCoverProps {
  dominantMood: AuthorMoodTheme;
  earnedEnding: StoryEndingDefinition | null;
  caughtConfessionsCount: number;
  completedChoicesCount: number;
  unlockedEndingsCount: number;
}

interface CoverVisualPreset {
  defaultTitle: string;
  subtitle: string;
  genreTag: string;
  accentHex: string;
  gradientCss: string;
}

const COVER_PRESETS: Record<AuthorMoodTheme, CoverVisualPreset> = {
  "crimson-tension": {
    defaultTitle: "SİLİNEN ON SANİYE",
    subtitle: "Saat 03:14'te gönderilmeyen her cümle bir gün kapını çalar.",
    genreTag: "#1 GECE GERİLİMİ · 5 PERDELİ KURGU",
    accentHex: "#FB7185",
    gradientCss:
      "radial-gradient(circle at 50% 25%, rgba(251,113,133,0.28) 0%, rgba(14,34,24,0.92) 52%, #040907 100%)",
  },
  "emerald-chaos": {
    defaultTitle: "MAVİ TIK & GECE YARISI",
    subtitle: "Klişeleri yıkanların sabaha karşı kurduğu kaotik ittifak.",
    genreTag: "#1 MİZAH & ROMANTİK KAOS",
    accentHex: "#34D399",
    gradientCss:
      "radial-gradient(circle at 50% 25%, rgba(52,211,153,0.32) 0%, rgba(8,24,16,0.94) 55%, #030805 100%)",
  },
  "gold-confession": {
    defaultTitle: "YAĞMURDAN KORUNAN ESKİZ",
    subtitle: "Kelimelerin sustuğu yerde başlayan gece yarısı sığınağı.",
    genreTag: "#1 ŞİİRSEL KURGU · 03:14 SERİSİ",
    accentHex: "#D4AF37",
    gradientCss:
      "radial-gradient(circle at 50% 24%, rgba(212,175,55,0.3) 0%, rgba(14,34,24,0.94) 55%, #030805 100%)",
  },
};

export default function DynamicWattpadCover({
  dominantMood,
  earnedEnding,
  caughtConfessionsCount,
  completedChoicesCount,
  unlockedEndingsCount,
}: DynamicWattpadCoverProps) {
  const effectiveMood = earnedEnding?.moodTheme ?? dominantMood;
  const preset = COVER_PRESETS[effectiveMood];
  const coverElementRef = useRef<HTMLDivElement | null>(null);

  const [customTitle, setCustomTitle] = useState<string>("");
  const [authorHandle, setAuthorHandle] = useState<string>("@dilara_0314");
  const [customQuote, setCustomQuote] = useState<string>("");
  const [isExportingCover, setIsExportingCover] = useState<boolean>(false);

  const baseTitle = earnedEnding?.coverTitle ?? preset.defaultTitle;
  const baseSubtitle = earnedEnding?.coverSubtitle ?? preset.subtitle;

  const activeTitle = customTitle.trim() || baseTitle;
  const activeQuote = customQuote.trim() || baseSubtitle;

  const statsLabel = useMemo(() => {
    const readsMillion = (1.1 + completedChoicesCount * 0.35).toFixed(1);
    const votesThousand = 210 + caughtConfessionsCount * 62;
    return `👁 ${readsMillion}M Okunma · ★ ${votesThousand}B Oy`;
  }, [caughtConfessionsCount, completedChoicesCount]);

  const handleDownloadCover = async () => {
    if (!coverElementRef.current || isExportingCover) return;
    setIsExportingCover(true);

    try {
      const dataUrl = await toPng(coverElementRef.current, {
        pixelRatio: 2.5,
        cacheBust: true,
        backgroundColor: "#040907",
      });

      const anchor = document.createElement("a");
      anchor.download = `wattpad-kapak-0314-${Date.now()}.png`;
      anchor.href = dataUrl;
      anchor.click();
    } catch {
      // Engellenirse sessiz devam et
    } finally {
      setIsExportingCover(false);
    }
  };

  return (
    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
      <div className="space-y-4 rounded-2xl border border-bioluminescent/20 bg-obsidian/75 p-5 lg:col-span-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono text-[10px] tracking-[0.24em] text-champagne-gold uppercase">
              {earnedEnding ? earnedEnding.badge : "Tanrısal Yazar Modu Çıktısı"}
            </p>
            <h3 className="mt-0.5 font-serif text-2xl italic text-lily-ivory">
              Dinamik Kitap Kapağı Stüdyosu
            </h3>
          </div>
          <BookOpen className="h-5 w-5 text-bioluminescent" />
        </div>

        <div className="flex flex-wrap gap-2 font-mono text-[10px]">
          <span className="rounded-full border border-bioluminescent/35 bg-emerald-950/60 px-3 py-1 text-jade-mist">
            Yakalanan Silinen İtiraf: {caughtConfessionsCount}/5
          </span>
          <span className="rounded-full border border-champagne-gold/35 bg-obsidian/70 px-3 py-1 text-champagne-gold">
            Keşfedilen Final: {unlockedEndingsCount}/6
          </span>
        </div>

        <label className="block">
          <span className="font-mono text-[10px] tracking-wider text-moonlight-silver/70 uppercase">
            Kitap Adı (Ulaştığın sona göre otomatik üretildi)
          </span>
          <input
            type="text"
            maxLength={36}
            value={customTitle}
            onChange={(e) => setCustomTitle(e.target.value)}
            placeholder={baseTitle}
            className="mt-1 w-full rounded-xl border border-white/15 bg-forest-deep/85 px-3.5 py-2 font-serif text-base text-lily-ivory outline-none focus:border-champagne-gold"
          />
        </label>

        <label className="block">
          <span className="font-mono text-[10px] tracking-wider text-moonlight-silver/70 uppercase">
            Yazar Mahlası
          </span>
          <input
            type="text"
            maxLength={24}
            value={authorHandle}
            onChange={(e) => setAuthorHandle(e.target.value)}
            className="mt-1 w-full rounded-xl border border-white/15 bg-forest-deep/85 px-3.5 py-2 font-mono text-xs text-bioluminescent outline-none focus:border-bioluminescent"
          />
        </label>

        <label className="block">
          <span className="font-mono text-[10px] tracking-wider text-moonlight-silver/70 uppercase">
            Kapak Alt Sözü
          </span>
          <input
            type="text"
            maxLength={85}
            value={customQuote}
            onChange={(e) => setCustomQuote(e.target.value)}
            placeholder={baseSubtitle}
            className="mt-1 w-full rounded-xl border border-white/15 bg-forest-deep/85 px-3.5 py-2 font-sans text-xs text-moonlight-silver outline-none focus:border-champagne-gold"
          />
        </label>

        <button
          type="button"
          onClick={handleDownloadCover}
          disabled={isExportingCover}
          className="cursor-pointer w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-champagne-gold/55 bg-champagne-gold/20 px-4 py-3 font-mono text-xs font-medium tracking-wider text-champagne-gold transition-all hover:bg-champagne-gold/30 disabled:opacity-50"
        >
          <Download className="h-4 w-4" />
          {isExportingCover
            ? "Kapak Basılıyor..."
            : "Sanatsal Kitap Kapağını PNG İndir"}
        </button>
      </div>

      <div className="flex justify-center lg:col-span-6">
        <div
          ref={coverElementRef}
          style={{
            background: preset.gradientCss,
            borderColor: `${preset.accentHex}66`,
          }}
          className="relative flex aspect-[2/3] w-full max-w-[290px] flex-col justify-between overflow-hidden rounded-2xl border p-6 text-center shadow-[0_28px_65px_rgba(0,0,0,0.9)]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 240 360"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
            fill="none"
          >
            <rect
              x="14"
              y="14"
              width="212"
              height="332"
              rx="10"
              stroke={preset.accentHex}
              strokeOpacity="0.45"
              strokeWidth="1"
            />
            <circle
              cx="120"
              cy="148"
              r="58"
              stroke={preset.accentHex}
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            {effectiveMood === "crimson-tension" && (
              <path
                d="M 85 110 L 155 110 L 155 190 L 85 190 Z M 120 110 L 120 190 M 85 150 L 155 150"
                stroke="#FB7185"
                strokeWidth="1.6"
              />
            )}
            {effectiveMood === "emerald-chaos" && (
              <path
                d="M 82 155 L 108 125 L 122 148 L 138 118 L 158 155 Z"
                stroke="#34D399"
                strokeWidth="1.8"
              />
            )}
            {effectiveMood === "gold-confession" && (
              <path
                d="M 134 108 C 106 112, 94 142, 108 168 C 118 184, 140 188, 154 178 C 132 180, 118 162, 122 138 C 124 124, 130 114, 134 108 Z"
                stroke="#D4AF37"
                strokeWidth="1.8"
              />
            )}
          </svg>

          <div className="relative z-10 space-y-1">
            <span
              style={{ color: preset.accentHex }}
              className="inline-flex items-center gap-1 font-mono text-[8px] tracking-[0.22em] uppercase"
            >
              <Sparkles className="h-2.5 w-2.5" />
              {preset.genreTag}
            </span>
            <p className="font-mono text-[10px] tracking-[0.3em] text-moonlight-silver/60">
              {earnedEnding
                ? `ÖZEL BASKI · FİNAL #${earnedEnding.endingNumber}`
                : "SAAT 03:14 EDİSYONU"}
            </p>
          </div>

          <div className="relative z-10 my-auto py-6">
            <h4 className="font-serif text-2xl sm:text-3xl font-semibold tracking-wide text-lily-ivory uppercase drop-shadow-md">
              {activeTitle}
            </h4>
            <div
              style={{ backgroundColor: preset.accentHex }}
              className="mx-auto my-3 h-[1.5px] w-14 opacity-80"
            />
            <p className="px-2 font-serif text-xs italic leading-relaxed text-moonlight-silver/90">
              “{activeQuote}”
            </p>
          </div>

          <div className="relative z-10 space-y-1.5 border-t border-white/10 pt-3">
            <p className="font-mono text-xs font-medium tracking-wider text-lily-ivory">
              {authorHandle || "@dilara_0314"}
            </p>
            <p
              style={{ color: preset.accentHex }}
              className="font-mono text-[9px] tracking-wider"
            >
              {statsLabel}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
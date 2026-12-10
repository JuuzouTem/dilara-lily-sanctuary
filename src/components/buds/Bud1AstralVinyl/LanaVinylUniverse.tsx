"use client";

import {
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { toPng } from "html-to-image";
import { BookmarkCheck, Disc3, Download, Sparkles } from "lucide-react";
import {
  SANCTUARY_SONG_CATALOG,
  type SanctuarySongId,
} from "@/hooks/useHybridAudio";
import { useSanctuaryStore } from "@/store/useSanctuaryStore";

type LanaSongKey = "lana-butterfly" | "lana-bel-air" | "lana-paris-texas";

interface LanaVinylRecordInfo {
  id: LanaSongKey;
  title: string;
  atmosphereTag: string;
  labelColorHex: string;
  verseOptions: readonly string[];
}

const LANA_VINYL_SHELF: readonly LanaVinylRecordInfo[] = [
  {
    id: "lana-butterfly",
    title: "Happiness is a butterfly",
    atmosphereTag: "Gece Kelebeği · 8mm Melankoli",
    labelColorHex: "#34D399",
    verseOptions: [
      "Mutluluk avucuna zorla kapatabileceğin bir şey değil; yalnızca karanlıkta sabit durduğunda omzuna konan bir kelebek.",
      "Gece yarısı sokak lambalarının altında, yakalanmaktan korkmayan tek şey içimizdeki o ince fısıltıydı.",
    ],
  },
  {
    id: "lana-bel-air",
    title: "Bel Air",
    atmosphereTag: "Sisli Sera & Güller · Rüya Katmanı",
    labelColorHex: "#D4AF37",
    verseOptions: [
      "Zümrüt ağaçların gölgesinde bekleyen o sakin kapıdan içeri adım attığında, dışarıdaki bütün gürültü geride kalır.",
      "Güllerin ve ay ışığının karıştığı bu bahçede, kimseye açıklamak zorunda olmadığın bir huzur var.",
    ],
  },
  {
    id: "lana-paris-texas",
    title: "Paris, Texas",
    atmosphereTag: "Antik Müzik Kutusu · Yolculuk",
    labelColorHex: "#38BDF8",
    verseOptions: [
      "Doğru zaman geldiğinde gitmekten de, kalbinin ait olduğu sığınağa geri dönmekten de korkmazsın.",
      "Eski bir müzik kutusunun her dönüşünde, pencereden akan tren ışıkları gibi tanıdık bir melodi uyanır.",
    ],
  },
];

export interface LanaVinylUniverseProps {
  activeSongId: SanctuarySongId | null;
  isPlaying: boolean;
  isFallbackSynthActive: boolean;
  onPlayVinyl: (songId: LanaSongKey) => void;
  onStopVinyl: () => void;
}

export default function LanaVinylUniverse({
  activeSongId,
  isPlaying,
  isFallbackSynthActive,
  onPlayVinyl,
  onStopVinyl,
}: LanaVinylUniverseProps) {
  const addSavedPoetryPostcard = useSanctuaryStore(
    (s) => s.addSavedPoetryPostcard
  );

  const [selectedRecordId, setSelectedRecordId] =
    useState<LanaSongKey>("lana-butterfly");
  // 0° = Kol yuvasında park halinde, 34° = Elmas iğne tam plağın olukları üzerinde!
  const [tonearmAngleDeg, setTonearmAngleDeg] = useState<number>(0);
  const [selectedVerseIdx, setSelectedVerseIdx] = useState<number>(0);
  const [customNoteLine, setCustomNoteLine] = useState<string>("");
  const [savedNotice, setSavedNotice] = useState<boolean>(false);
  const [isExportingCard, setIsExportingCard] = useState<boolean>(false);

  const postcardRef = useRef<HTMLDivElement | null>(null);
  const armDragRef = useRef<{
    isDragging: boolean;
    startX: number;
    startAngle: number;
  }>({
    isDragging: false,
    startX: 0,
    startAngle: 0,
  });

  const currentRecord =
    LANA_VINYL_SHELF.find((r) => r.id === selectedRecordId) ??
    LANA_VINYL_SHELF[0]!;

  const isNeedleOnVinyl =
    isPlaying && activeSongId === selectedRecordId && tonearmAngleDeg >= 25;

  const dropNeedleOnRecord = (recordId: LanaSongKey, targetDeg = 34) => {
    setSelectedRecordId(recordId);
    setTonearmAngleDeg(targetDeg);
    onPlayVinyl(recordId);
  };

  const liftNeedleOffRecord = () => {
    setTonearmAngleDeg(0);
    onStopVinyl();
  };

  // Gramofon kolunu fare veya parmakla plağın üzerine sürükleme
  const handleArmPointerDown = (event: ReactPointerEvent<SVGGElement>) => {
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    armDragRef.current = {
      isDragging: true,
      startX: event.clientX,
      startAngle: tonearmAngleDeg,
    };
  };

  const handleArmPointerMove = (event: ReactPointerEvent<SVGGElement>) => {
    if (!armDragRef.current.isDragging) return;
    // Sola çekildikçe açı büyür (0° -> 44°) ve kol plağın üzerine süzülür
    const dx = armDragRef.current.startX - event.clientX;
    const nextAngle = Math.max(
      0,
      Math.min(44, armDragRef.current.startAngle + dx * 0.35)
    );
    setTonearmAngleDeg(Number(nextAngle.toFixed(1)));
  };

  const handleArmPointerUp = (event: ReactPointerEvent<SVGGElement>) => {
    if (!armDragRef.current.isDragging) return;
    armDragRef.current.isDragging = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (tonearmAngleDeg >= 25) {
      dropNeedleOnRecord(selectedRecordId, Math.max(32, tonearmAngleDeg));
    } else {
      liftNeedleOffRecord();
    }
  };

  const activeVerseText =
    currentRecord.verseOptions[selectedVerseIdx] ??
    currentRecord.verseOptions[0]!;

  const handleSavePostcard = () => {
    addSavedPoetryPostcard({
      id: `postcard-${Date.now()}`,
      songTitle: currentRecord.title,
      verseLines: customNoteLine.trim()
        ? [activeVerseText, customNoteLine.trim()]
        : [activeVerseText],
      createdAtIso: new Date().toISOString(),
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  };

  const handleDownloadPostcardPng = async () => {
    if (!postcardRef.current || isExportingCard) return;
    setIsExportingCard(true);
    try {
      const url = await toPng(postcardRef.current, {
        pixelRatio: 2.5,
        cacheBust: true,
        backgroundColor: "#06110C",
      });
      const anchor = document.createElement("a");
      anchor.download = `gece-yarisi-kartpostal-${selectedRecordId}.png`;
      anchor.href = url;
      anchor.click();
    } catch {
      // Engellenirse sessiz geç
    } finally {
      setIsExportingCard(false);
    }
  };

  const trackMeta = SANCTUARY_SONG_CATALOG[selectedRecordId];

  return (
    <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
      {/* Sol: Zümrüt Plak Rafı & İnteraktif Sürüklenebilir İğneli Gramofon */}
      <div className="space-y-4 lg:col-span-6">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {LANA_VINYL_SHELF.map((rec) => {
            const isSelected = rec.id === selectedRecordId;
            return (
              <button
                key={rec.id}
                type="button"
                onClick={() => {
                  setSelectedRecordId(rec.id);
                  setSelectedVerseIdx(0);
                  if (isNeedleOnVinyl) {
                    dropNeedleOnRecord(rec.id, 34);
                  }
                }}
                className={`cursor-pointer rounded-2xl border p-2.5 text-left transition-all ${
                  isSelected
                    ? "border-champagne-gold/65 bg-emerald-950/55"
                    : "border-white/10 bg-obsidian/70 hover:border-bioluminescent/40"
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <Disc3
                    style={{ color: rec.labelColorHex }}
                    className="h-3.5 w-3.5 shrink-0"
                  />
                  <span className="truncate font-serif text-sm font-medium italic text-lily-ivory">
                    {rec.title}
                  </span>
                </div>
                <span className="mt-1 block truncate font-mono text-[9px] text-moonlight-silver/60">
                  {rec.atmosphereTag}
                </span>
              </button>
            );
          })}
        </div>

        {/* Gramofon Tablası */}
        <div
          className={`relative overflow-hidden rounded-3xl border p-4 transition-all duration-700 ${
            isNeedleOnVinyl
              ? "border-champagne-gold/55 bg-[#0A1610] shadow-[0_0_40px_rgba(212,175,55,0.18)]"
              : "border-bioluminescent/20 bg-[#040B08]"
          }`}
        >
          <div className="relative">
            {/* 8mm Vintage Film Perfore Şeridi (Sadece pikap alanı hizasında, yazılara taşmaz) */}
            {isNeedleOnVinyl && (
              <div className="pointer-events-none absolute inset-y-3 left-1 flex flex-col justify-between opacity-35">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <span
                    key={`sprocket-${idx}`}
                    className="h-2.5 w-1.5 rounded-[2px] border border-amber-200/60 bg-amber-100/20"
                  />
                ))}
              </div>
            )}

            <svg
              viewBox="0 0 360 250"
              className="mx-auto block w-full max-w-[360px] select-none"
              fill="none"
            >
              <defs>
                <linearGradient id="vinylSheenGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#091510" />
                  <stop offset="44%" stopColor="#1B362B" />
                  <stop offset="50%" stopColor="#34D399" stopOpacity="0.38" />
                  <stop offset="56%" stopColor="#183026" />
                  <stop offset="100%" stopColor="#050B08" />
                </linearGradient>

                <linearGradient id="brassArmGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#855D1E" />
                  <stop offset="50%" stopColor="#FDE68A" />
                  <stop offset="100%" stopColor="#6D4B16" />
                </linearGradient>
              </defs>

              {/* Pikap Kasası */}
              <rect
                x="18"
                y="14"
                width="324"
                height="222"
                rx="18"
                fill="#07120D"
                stroke="#1E3F30"
                strokeWidth="1.8"
              />

              {/* Plak Alt Tabla Gölgesi */}
              <circle
                cx="138"
                cy="125"
                r="96"
                fill="#030806"
                stroke="#153024"
                strokeWidth="1.2"
              />

              {/* DÖNEN PLAK: Dış <g> merkezi (138, 125) sabitler; iç <g> tam (0, 0) etrafında kaymasız döner! */}
              <g transform="translate(138, 125)">
                <g>
                  {isNeedleOnVinyl && (
                    <animateTransform
                      attributeName="transform"
                      attributeType="XML"
                      type="rotate"
                      from="0 0 0"
                      to="360 0 0"
                      dur="6.5s"
                      repeatCount="indefinite"
                    />
                  )}

                  <circle
                    cx="0"
                    cy="0"
                    r="92"
                    fill="url(#vinylSheenGrad)"
                    stroke="#294E3D"
                    strokeWidth="1.5"
                  />

                  {/* Ses Olukları */}
                  {[82, 72, 62, 52, 42].map((r) => (
                    <circle
                      key={`groove-${r}`}
                      cx="0"
                      cy="0"
                      r={r}
                      stroke="#A7F3D0"
                      strokeOpacity="0.15"
                      strokeWidth="0.8"
                    />
                  ))}

                  {/* Plak Göbek Etiketi */}
                  <circle
                    cx="0"
                    cy="0"
                    r="30"
                    fill="#0A2117"
                    stroke={currentRecord.labelColorHex}
                    strokeWidth="2"
                  />
                  <path
                    d="M -10 -3 C -4 -11, 4 -11, 10 -3 C 4 5, -4 5, -10 -3 Z"
                    stroke={currentRecord.labelColorHex}
                    strokeWidth="1.2"
                  />
                  {/* Merkez Mil Deliği */}
                  <circle cx="0" cy="0" r="3.8" fill="#FAFDF9" />
                </g>
              </g>

              {/* Sağ Kol Park Klipsi (İğne kapalıyken oturduğu yuva) */}
              <rect
                x="278"
                y="174"
                width="12"
                height="8"
                rx="2"
                fill="#163024"
                stroke="#D4AF37"
                strokeOpacity="0.5"
              />

              {/* Sabit Mafsal Kulesi Tabanı */}
              <circle
                cx="296"
                cy="56"
                r="19"
                fill="#0B1F16"
                stroke="#D4AF37"
                strokeWidth="1.8"
              />

              {/* SÜRÜKLENEBİLİR GRAMOFON KOLU: Saf SVG translate(296, 56) rotate(...) ile sıfır kayma! */}
              <g
                transform={`translate(296, 56) rotate(${tonearmAngleDeg})`}
                onPointerDown={handleArmPointerDown}
                onPointerMove={handleArmPointerMove}
                onPointerUp={handleArmPointerUp}
                onPointerCancel={handleArmPointerUp}
                style={{ touchAction: "none" }}
                className="cursor-grab active:cursor-grabbing"
              >
                {/* Geniş Dokunmatik Yakalama Alanı */}
                <rect x="-42" y="-28" width="68" height="175" fill="transparent" />

                {/* Üst Karşı Ağırlık Silindiri */}
                <rect
                  x="-7"
                  y="-28"
                  width="14"
                  height="16"
                  rx="3"
                  fill="url(#brassArmGrad)"
                />

                {/* Kavisli Pirinç Kol Borusu */}
                <path
                  d="M 0 -12 L 0 22 C 0 58, -4 92, -10 122"
                  stroke="url(#brassArmGrad)"
                  strokeWidth="5"
                  strokeLinecap="round"
                />

                {/* Merkez Mafsal Somunu */}
                <circle
                  cx="0"
                  cy="0"
                  r="7"
                  fill="url(#brassArmGrad)"
                  stroke="#040B08"
                  strokeWidth="1.2"
                />

                {/* İğne Başlığı (Headshell) & Elmas İğne Ucu */}
                <path
                  d="M -5 117 L -16 119 L -18 135 L -7 136 Z"
                  fill="#D4AF37"
                  stroke="#040B08"
                  strokeWidth="1"
                />
                <circle
                  cx="-13"
                  cy="136"
                  r={isNeedleOnVinyl ? 3.2 : 2.5}
                  fill={isNeedleOnVinyl ? "#34D399" : "#E2E8F0"}
                />
              </g>
            </svg>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
            <span className="font-sans text-xs text-moonlight-silver/75">
              {isNeedleOnVinyl
                ? "8mm plak cızırtısı aktif · Kolu sağa çekerek durdurabilirsin."
                : "Gramofon kolunu plağın üstüne sürükle veya butona dokun:"}
            </span>

            <button
              type="button"
              onClick={() =>
                isNeedleOnVinyl
                  ? liftNeedleOffRecord()
                  : dropNeedleOnRecord(selectedRecordId, 34)
              }
              className="cursor-pointer rounded-full border border-champagne-gold/50 bg-champagne-gold/20 px-4 py-1.5 font-mono text-xs text-champagne-gold hover:bg-champagne-gold/30"
            >
              {isNeedleOnVinyl ? "İğneyi Kaldır" : "İğneyi Plağa Bırak"}
            </button>
          </div>

          {isNeedleOnVinyl && isFallbackSynthActive && (
            <p className="mt-2 font-mono text-[10px] text-jade-mist/70">
              ♪ Web Audio rüya ambiyansı çalıyor (Orijinal kayıt için{" "}
              <code>public{trackMeta.expectedPublicPath}</code> eklenebilir).
            </p>
          )}
        </div>
      </div>

      {/* Sağ: Gece Yarısı Şiir Kartpostalı Oluşturucu ve PNG Çıktısı */}
      <div className="space-y-4 lg:col-span-6">
        <div
          ref={postcardRef}
          className="relative overflow-hidden rounded-3xl border border-champagne-gold/40 bg-[#07130E] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <span className="font-mono text-[9px] tracking-[0.26em] text-champagne-gold uppercase">
                8MM GECE YARISI ŞİİR KARTPOSTALI
              </span>
              <h4 className="mt-0.5 font-serif text-2xl italic text-lily-ivory">
                {currentRecord.title}
              </h4>
            </div>

            <div className="flex h-12 w-10 items-center justify-center rounded border border-dashed border-champagne-gold/50 bg-obsidian/70 font-mono text-[9px] text-bioluminescent">
              01·01
            </div>
          </div>

          <blockquote className="my-5 font-serif text-lg italic leading-relaxed text-lily-ivory/95">
            “{activeVerseText}”
          </blockquote>

          {customNoteLine.trim() && (
            <p className="mb-4 border-l-2 border-bioluminescent pl-3 font-serif text-sm italic text-jade-mist">
              {customNoteLine}
            </p>
          )}

          <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[9px] tracking-[0.2em] text-moonlight-silver/55 uppercase">
            <span>GECE ZAMBAĞI PLAK ARŞİVİ</span>
            <span style={{ color: currentRecord.labelColorHex }}>
              {currentRecord.atmosphereTag}
            </span>
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-white/10 bg-obsidian/75 p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-wider text-bioluminescent uppercase">
              İlham Dizesi Değiştir
            </span>
            <button
              type="button"
              onClick={() =>
                setSelectedVerseIdx(
                  (i) => (i + 1) % currentRecord.verseOptions.length
                )
              }
              className="cursor-pointer inline-flex items-center gap-1 font-mono text-[10px] text-champagne-gold hover:underline"
            >
              <Sparkles className="h-3 w-3" />
              Başka Dize Seç
            </button>
          </div>

          <input
            type="text"
            maxLength={95}
            value={customNoteLine}
            onChange={(e) => setCustomNoteLine(e.target.value)}
            placeholder="Kartpostala kendi gece yarısı dizenizi ekleyin..."
            className="w-full rounded-xl border border-white/15 bg-forest-deep/85 px-3.5 py-2 font-sans text-xs text-lily-ivory outline-none focus:border-champagne-gold"
          />

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleSavePostcard}
              className="cursor-pointer flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-bioluminescent/45 bg-bioluminescent/15 px-3.5 py-2.5 font-mono text-xs text-lily-ivory hover:bg-bioluminescent/25"
            >
              <BookmarkCheck className="h-4 w-4 text-bioluminescent" />
              {savedNotice ? "Arşive Kaydedildi ✓" : "Sığınağa Sakla"}
            </button>

            <button
              type="button"
              onClick={handleDownloadPostcardPng}
              disabled={isExportingCard}
              className="cursor-pointer flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-champagne-gold/55 bg-champagne-gold/20 px-3.5 py-2.5 font-mono text-xs text-champagne-gold hover:bg-champagne-gold/30 disabled:opacity-50"
            >
              <Download className="h-4 w-4" />
              PNG Kartpostal İndir
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
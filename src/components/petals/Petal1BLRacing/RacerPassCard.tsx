"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { toPng } from "html-to-image";
import {
  ClipboardPaste,
  Download,
  ImagePlus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { RACER_PASS_MOTTOS, RACER_PASS_ROLES } from "@/data/pitBabeData";
import { useSanctuaryStore } from "@/store/useSanctuaryStore";
import FantaEasterEgg from "@/components/shared/FantaEasterEgg";

const BASE_XHUNTER_LOGO_PATH = "/x-hunter.png";

/**
 * Görselin 4 kenarından içeri doğru Flood-Fill yaparak yalnızca dıştaki beyaz kare arka planı
 * şeffaflaştırır; logonun içindeki kapalı beyaz harflere ("HUNTER" vb.) kesinlikle dokunmaz.
 * Ayrıca localStorage kotasını korumak için boyutu optimize eder.
 */
async function processStickerImageSource(
  imageSrc: string,
  removeOuterWhite: boolean
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";

    img.onload = () => {
      const maxDim = 380;
      const ratio = Math.min(1, maxDim / Math.max(img.width, img.height));
      const width = Math.max(1, Math.round(img.width * ratio));
      const height = Math.max(1, Math.round(img.height * ratio));

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");

      if (!ctx) {
        resolve(imageSrc);
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);

      if (removeOuterWhite) {
        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;
        const totalPixels = width * height;
        const visited = new Uint8Array(totalPixels);
        const queue = new Int32Array(totalPixels);
        let head = 0;
        let tail = 0;

        const isNearWhiteBg = (pixelIdx: number): boolean => {
          const offset = pixelIdx * 4;
          const r = data[offset] ?? 0;
          const g = data[offset + 1] ?? 0;
          const b = data[offset + 2] ?? 0;
          const a = data[offset + 3] ?? 0;
          if (a < 18) return true;
          return r >= 238 && g >= 238 && b >= 238;
        };

        const enqueueIfCandidate = (x: number, y: number) => {
          const idx = y * width + x;
          if (visited[idx] === 0 && isNearWhiteBg(idx)) {
            visited[idx] = 1;
            queue[tail] = idx;
            tail += 1;
          }
        };

        // Yalnızca dış çerçeveden başlat (içerdeki beyaz "HUNTER" yazısı korunur)
        for (let x = 0; x < width; x += 1) {
          enqueueIfCandidate(x, 0);
          enqueueIfCandidate(x, height - 1);
        }
        for (let y = 0; y < height; y += 1) {
          enqueueIfCandidate(0, y);
          enqueueIfCandidate(width - 1, y);
        }

        while (head < tail) {
          const currentIdx = queue[head] ?? 0;
          head += 1;
          data[currentIdx * 4 + 3] = 0;

          const cx = currentIdx % width;
          const cy = Math.floor(currentIdx / width);

          if (cx > 0) enqueueIfCandidate(cx - 1, cy);
          if (cx < width - 1) enqueueIfCandidate(cx + 1, cy);
          if (cy > 0) enqueueIfCandidate(cx, cy - 1);
          if (cy < height - 1) enqueueIfCandidate(cx, cy + 1);
        }

        ctx.putImageData(imageData, 0, 0);
      }

      resolve(canvas.toDataURL("image/png"));
    };

    img.onerror = () => reject(new Error("Görsel yüklenemedi"));
    img.src = imageSrc;
  });
}

export default function RacerPassCard() {
  const racerProfile = useSanctuaryStore((s) => s.racerProfile);
  const updateRacerProfile = useSanctuaryStore((s) => s.updateRacerProfile);

  const passCardElementRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [isExportingPng, setIsExportingPng] = useState<boolean>(false);
  const [renderedStickerSrc, setRenderedStickerSrc] = useState<string | null>(
    null
  );
  const [baseLogoMissing, setBaseLogoMissing] = useState<boolean>(false);
  const [pasteFeedback, setPasteFeedback] = useState<string | null>(null);

  const dragStateRef = useRef<{
    isDragging: boolean;
    startClientX: number;
    startClientY: number;
    initialOffsetX: number;
    initialOffsetY: number;
  }>({
    isDragging: false,
    startClientX: 0,
    startClientY: 0,
    initialOffsetX: 0,
    initialOffsetY: 0,
  });

  const stickerScale = racerProfile.stickerScale ?? 1;
  const stickerRotateDeg = racerProfile.stickerRotateDeg ?? -4;
  const stickerOffsetX = racerProfile.stickerOffsetX ?? 0;
  const stickerOffsetY = racerProfile.stickerOffsetY ?? 0;
  const autoCutoutWhiteBg = racerProfile.autoCutoutWhiteBg ?? true;
  const customStickerDataUrl = racerProfile.customStickerDataUrl ?? null;

  // Aktif kaynak: Dilara özel sticker eklediyse o, eklemediyse public/x-hunter.png
  useEffect(() => {
    let isCancelled = false;
    const activeRawSrc = customStickerDataUrl ?? BASE_XHUNTER_LOGO_PATH;

    processStickerImageSource(activeRawSrc, autoCutoutWhiteBg)
      .then((processedUrl) => {
        if (!isCancelled) {
          setBaseLogoMissing(false);
          setRenderedStickerSrc(processedUrl);
        }
      })
      .catch(() => {
        if (!isCancelled) {
          if (!customStickerDataUrl) {
            setBaseLogoMissing(true);
          }
          setRenderedStickerSrc(null);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [autoCutoutWhiteBg, customStickerDataUrl]);

  const applyNewStickerBlob = useCallback(
    (fileOrBlob: Blob) => {
      const reader = new FileReader();
      reader.onload = async () => {
        const rawDataUrl =
          typeof reader.result === "string" ? reader.result : null;
        if (!rawDataUrl) return;

        try {
          // Ham halini hafif boyutlandırıp kaydet (şeffaf kesim toggle ile her an değiştirilebilir)
          const normalizedDataUrl = await processStickerImageSource(
            rawDataUrl,
            false
          );
          updateRacerProfile({
            customStickerDataUrl: normalizedDataUrl,
            stickerOffsetX: 0,
            stickerOffsetY: 0,
          });
          setPasteFeedback("Yeni sticker karta yapıştırıldı!");
          window.setTimeout(() => setPasteFeedback(null), 2400);
        } catch {
          // Geçersiz görsel dosyası
        }
      };
      reader.readAsDataURL(fileOrBlob);
    },
    [updateRacerProfile]
  );

  // Dosya seçiciden logo/sticker yükleme
  const handleStickerFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const pickedFile = event.target.files?.[0];
    if (pickedFile) {
      applyNewStickerBlob(pickedFile);
    }
    event.target.value = "";
  };

  // Klavyeden Ctrl+V ile doğrudan kopyalanmış görseli/stickerı yapıştırma
  useEffect(() => {
    const handleWindowPaste = (event: ClipboardEvent) => {
      const items = event.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i += 1) {
        const item = items[i];
        if (item && item.type.startsWith("image/")) {
          const blob = item.getAsFile();
          if (blob) {
            event.preventDefault();
            applyNewStickerBlob(blob);
            break;
          }
        }
      }
    };

    window.addEventListener("paste", handleWindowPaste);
    return () => {
      window.removeEventListener("paste", handleWindowPaste);
    };
  }, [applyNewStickerBlob]);

  // "Yapıştır" butonu ile panodaki resmi okuma
  const handlePasteFromClipboardButton = async () => {
    if (!navigator.clipboard?.read) {
      setPasteFeedback("Görseli kopyalayıp Ctrl+V tuşlarına basabilirsin.");
      window.setTimeout(() => setPasteFeedback(null), 2800);
      return;
    }

    try {
      const clipboardItems = await navigator.clipboard.read();
      for (const item of clipboardItems) {
        const imageType = item.types.find((t) => t.startsWith("image/"));
        if (imageType) {
          const blob = await item.getType(imageType);
          applyNewStickerBlob(blob);
          return;
        }
      }
      setPasteFeedback("Panoda kopyalanmış bir görsel bulunamadı.");
      window.setTimeout(() => setPasteFeedback(null), 2500);
    } catch {
      setPasteFeedback("Kopyaladığın görseli Ctrl+V ile yapıştırabilirsin.");
      window.setTimeout(() => setPasteFeedback(null), 2800);
    }
  };

  // Sticker'ı kartın üzerinde parmakla veya fareyle sürükleme
  const handleStickerPointerDown = (
    event: ReactPointerEvent<HTMLDivElement>
  ) => {
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStateRef.current = {
      isDragging: true,
      startClientX: event.clientX,
      startClientY: event.clientY,
      initialOffsetX: stickerOffsetX,
      initialOffsetY: stickerOffsetY,
    };
  };

  const handleStickerPointerMove = (
    event: ReactPointerEvent<HTMLDivElement>
  ) => {
    if (!dragStateRef.current.isDragging) return;
    const dx = event.clientX - dragStateRef.current.startClientX;
    const dy = event.clientY - dragStateRef.current.startClientY;

    const clampedX = Math.max(
      -210,
      Math.min(75, Math.round(dragStateRef.current.initialOffsetX + dx))
    );
    const clampedY = Math.max(
      -65,
      Math.min(135, Math.round(dragStateRef.current.initialOffsetY + dy))
    );

    updateRacerProfile({
      stickerOffsetX: clampedX,
      stickerOffsetY: clampedY,
    });
  };

  const handleStickerPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.isDragging) return;
    dragStateRef.current.isDragging = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleResetToBaseLogo = () => {
    updateRacerProfile({
      customStickerDataUrl: null,
      stickerScale: 1,
      stickerRotateDeg: -4,
      stickerOffsetX: 0,
      stickerOffsetY: 0,
      autoCutoutWhiteBg: true,
    });
  };

  const handleDownloadRacerPass = async () => {
    if (!passCardElementRef.current || isExportingPng) return;
    setIsExportingPng(true);

    try {
      const dataUrl = await toPng(passCardElementRef.current, {
        pixelRatio: 2.5,
        cacheBust: true,
        backgroundColor: "#040C08",
      });

      const sanitizedName = (racerProfile.codename || "x-hunter")
        .toLowerCase()
        .replace(/[^a-z0-9ğüşıöç]/gi, "-");

      const downloadAnchor = document.createElement("a");
      downloadAnchor.download = `x-hunter-racer-pass-${sanitizedName}.png`;
      downloadAnchor.href = dataUrl;
      downloadAnchor.click();
    } catch {
      // İndirme engellenirse sessizce çık
    } finally {
      setIsExportingPng(false);
    }
  };

  return (
    <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
      {/* Sol: Lisans & Sticker Kontrolleri + Garaj Köşesi Fanta Soğutucusu */}
      <div className="space-y-4 rounded-2xl border border-bioluminescent/20 bg-obsidian/70 p-5 lg:col-span-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono text-[10px] tracking-[0.24em] text-bioluminescent uppercase">
              X-Hunter Paddock Kayıt Masası
            </p>
            <h3 className="mt-0.5 font-serif text-2xl italic text-lily-ivory">
              VIP Yarışçı Lisansı Tasarla
            </h3>
          </div>
          <ShieldCheck className="h-5 w-5 text-champagne-gold" />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <label className="col-span-2 block">
            <span className="font-mono text-[10px] tracking-wider text-moonlight-silver/70 uppercase">
              Pilot Kod Adı
            </span>
            <input
              type="text"
              maxLength={18}
              value={racerProfile.codename}
              onChange={(e) =>
                updateRacerProfile({ codename: e.target.value.toUpperCase() })
              }
              placeholder="DILARA"
              className="mt-1 w-full rounded-xl border border-bioluminescent/25 bg-forest-deep/80 px-3.5 py-2 font-mono text-sm text-lily-ivory outline-none focus:border-bioluminescent"
            />
          </label>

          <label className="col-span-1 block">
            <span className="font-mono text-[10px] tracking-wider text-moonlight-silver/70 uppercase">
              Kapı No
            </span>
            <input
              type="text"
              maxLength={3}
              value={racerProfile.driverNumber}
              onChange={(e) =>
                updateRacerProfile({
                  driverNumber: e.target.value.replace(/[^0-9]/g, "") || "01",
                })
              }
              placeholder="01"
              className="mt-1 w-full rounded-xl border border-champagne-gold/30 bg-forest-deep/80 px-3 py-2 text-center font-mono text-sm font-semibold text-champagne-gold outline-none focus:border-champagne-gold"
            />
          </label>
        </div>

        <div>
          <span className="font-mono text-[10px] tracking-wider text-moonlight-silver/70 uppercase">
            Takım Rolü Seçimi
          </span>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {RACER_PASS_ROLES.map((roleOption) => {
              const isRoleSelected = racerProfile.teamRole === roleOption;
              return (
                <button
                  key={roleOption}
                  type="button"
                  onClick={() => updateRacerProfile({ teamRole: roleOption })}
                  className={`cursor-pointer rounded-full px-3 py-1 font-sans text-xs transition-all ${
                    isRoleSelected
                      ? "border border-bioluminescent bg-bioluminescent/20 text-lily-ivory"
                      : "border border-white/10 bg-obsidian/60 text-moonlight-silver/70 hover:border-bioluminescent/40"
                  }`}
                >
                  {roleOption}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <span className="font-mono text-[10px] tracking-wider text-moonlight-silver/70 uppercase">
            Kokpit Mottosu
          </span>
          <select
            value={racerProfile.motto}
            onChange={(e) => updateRacerProfile({ motto: e.target.value })}
            className="mt-1 w-full rounded-xl border border-bioluminescent/25 bg-forest-deep/90 px-3 py-2 font-sans text-xs text-moonlight-silver outline-none focus:border-bioluminescent"
          >
            {RACER_PASS_MOTTOS.map((mottoText) => (
              <option key={mottoText} value={mottoText}>
                {mottoText}
              </option>
            ))}
          </select>
        </div>

        {/* YENİ: Takım Logosu / Özel Sticker Yapıştırma Bölümü */}
        <div className="rounded-2xl border border-bioluminescent/20 bg-forest-deep/55 p-3.5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] tracking-[0.18em] text-jade-mist uppercase">
              Takım Logosu & Sticker Yapıştır
            </span>
            <button
              type="button"
              onClick={() =>
                updateRacerProfile({ autoCutoutWhiteBg: !autoCutoutWhiteBg })
              }
              className={`cursor-pointer inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] transition-all ${
                autoCutoutWhiteBg
                  ? "border border-bioluminescent/45 bg-bioluminescent/15 text-bioluminescent"
                  : "border border-white/15 bg-obsidian/60 text-moonlight-silver/65"
              }`}
            >
              <Sparkles className="h-2.5 w-2.5" />
              Beyaz Kenar Kesimi: {autoCutoutWhiteBg ? "Açık" : "Kapalı"}
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleStickerFileChange}
            className="hidden"
          />

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-bioluminescent/40 bg-bioluminescent/15 px-3 py-1.5 font-mono text-xs text-lily-ivory transition-all hover:bg-bioluminescent/25"
            >
              <ImagePlus className="h-3.5 w-3.5 text-bioluminescent" />
              Logo / Sticker Seç
            </button>

            <button
              type="button"
              onClick={handlePasteFromClipboardButton}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-champagne-gold/35 bg-champagne-gold/10 px-3 py-1.5 font-mono text-xs text-champagne-gold transition-all hover:bg-champagne-gold/20"
            >
              <ClipboardPaste className="h-3.5 w-3.5" />
              Yapıştır (Ctrl+V)
            </button>

            {(customStickerDataUrl !== null ||
              stickerOffsetX !== 0 ||
              stickerOffsetY !== 0 ||
              stickerScale !== 1 ||
              stickerRotateDeg !== -4) && (
              <button
                type="button"
                onClick={handleResetToBaseLogo}
                title="Varsayılan X-Hunter Logosuna Dön"
                className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-white/15 bg-obsidian/70 px-2.5 py-1.5 font-mono text-[11px] text-moonlight-silver/75 hover:text-lily-ivory"
              >
                <RotateCcw className="h-3 w-3" />
                X-Hunter&apos;a Sıfırla
              </button>
            )}
          </div>

          {/* Boyut & Eğim Ayarı */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <label className="block">
              <span className="font-mono text-[9px] tracking-wider text-moonlight-silver/60 uppercase">
                Sticker Boyutu ({Math.round(stickerScale * 100)}%)
              </span>
              <input
                type="range"
                min={0.6}
                max={1.55}
                step={0.05}
                value={stickerScale}
                onChange={(e) =>
                  updateRacerProfile({ stickerScale: Number(e.target.value) })
                }
                className="mt-1 w-full accent-emerald-400"
              />
            </label>

            <label className="block">
              <span className="font-mono text-[9px] tracking-wider text-moonlight-silver/60 uppercase">
                Sticker Eğimi ({stickerRotateDeg}°)
              </span>
              <input
                type="range"
                min={-25}
                max={25}
                step={1}
                value={stickerRotateDeg}
                onChange={(e) =>
                  updateRacerProfile({
                    stickerRotateDeg: Number(e.target.value),
                  })
                }
                className="mt-1 w-full accent-amber-400"
              />
            </label>
          </div>

          {pasteFeedback ? (
            <p className="font-mono text-[10px] text-bioluminescent">
              ✓ {pasteFeedback}
            </p>
          ) : (
            <p className="font-sans text-[10px] text-moonlight-silver/55">
              İpucu: Kartın üzerindeki stickerı parmağınla veya fareyle sürükleyerek istediğin yere yapıştırabilirsin.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-2">
          <FantaEasterEgg locationId="bl-cooler" variant="paddock-cooler" />

          <button
            type="button"
            onClick={handleDownloadRacerPass}
            disabled={isExportingPng}
            className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-champagne-gold/50 bg-champagne-gold/15 px-4 py-2.5 font-mono text-xs font-medium tracking-wider text-champagne-gold transition-all hover:bg-champagne-gold/25 disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            {isExportingPng ? "Hazırlanıyor..." : "PNG Olarak İndir"}
          </button>
        </div>
      </div>

      {/* Sağ: Canlı Önizlemeli & PNG İndirilebilir VIP X-Hunter Racer Pass Kartı */}
      <div className="flex justify-center lg:col-span-6">
        <div
          ref={passCardElementRef}
          className="relative w-full max-w-md overflow-hidden rounded-3xl border border-bioluminescent/40 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
          style={{
            background:
              "radial-gradient(circle at 85% 15%, rgba(52,211,153,0.22) 0%, rgba(14,34,24,0.95) 45%, #040B07 100%)",
          }}
        >
          {/* Arka Plan Yarış Şeritleri & Gümüş Kolye Halkası */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 240"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
            fill="none"
          >
            <path
              d="M 250 -20 L 420 140 M 290 -20 L 420 100"
              stroke="#34D399"
              strokeWidth="1.5"
            />
            <circle
              cx="342"
              cy="132"
              r="22"
              stroke="#E2E8F0"
              strokeWidth="2"
              strokeDasharray="3 2"
            />
            <circle
              cx="342"
              cy="132"
              r="14"
              stroke="#D4AF37"
              strokeWidth="1.2"
            />
          </svg>

          {/* Sürüklenebilir X-Hunter Base Logo veya Dilara'nın Özel Sticker'ı */}
          <div
            onPointerDown={handleStickerPointerDown}
            onPointerMove={handleStickerPointerMove}
            onPointerUp={handleStickerPointerUp}
            onPointerCancel={handleStickerPointerUp}
            title="Sürükleyerek yerini değiştir"
            style={{
              touchAction: "none",
              transform: `translate(${stickerOffsetX}px, ${stickerOffsetY}px) rotate(${stickerRotateDeg}deg) scale(${stickerScale})`,
            }}
            className="absolute top-12 right-4 z-20 cursor-grab select-none active:cursor-grabbing"
          >
            {renderedStickerSrc ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={renderedStickerSrc}
                alt="X-Hunter Yarış Sticker"
                draggable={false}
                className="h-20 w-auto max-w-[148px] object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.75)]"
              />
            ) : (
              /* public/x-hunter.png henüz eklenmediyse zarif geçici vektör amblem */
              <div className="rounded-xl border border-sky-400/40 bg-obsidian/80 px-3 py-1.5 text-center shadow-lg">
                <span className="block font-mono text-sm font-black italic tracking-wider text-sky-300">
                  X-HUNTER
                </span>
                {baseLogoMissing && (
                  <span className="block font-mono text-[8px] text-moonlight-silver/60">
                    public/x-hunter.png
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="relative z-10 flex items-start justify-between">
            <div>
              <span className="inline-block rounded-full border border-bioluminescent/45 bg-obsidian/75 px-3 py-0.5 font-mono text-[10px] tracking-[0.26em] text-bioluminescent uppercase">
                X-HUNTER MOTORSPORT · VIP PASS
              </span>
              <p className="mt-3 font-mono text-[11px] tracking-[0.2em] text-moonlight-silver/65 uppercase">
                Gece Paddock Erişimi · Tam Yetki
              </p>
            </div>

            <div className="text-right">
              <span className="font-mono text-4xl font-bold tracking-tighter text-champagne-gold">
                #{racerProfile.driverNumber || "01"}
              </span>
            </div>
          </div>

          <div className="relative z-10 mt-6 max-w-[65%] border-l-2 border-bioluminescent pl-4">
            <p className="font-mono text-[10px] tracking-[0.22em] text-jade-mist/75 uppercase">
              Lisanslı Pilot
            </p>
            <h4 className="mt-0.5 font-serif text-3xl font-semibold tracking-wide text-lily-ivory">
              {racerProfile.codename || "DILARA"}
            </h4>
            <p className="mt-1 font-mono text-xs text-champagne-gold">
              {racerProfile.teamRole}
            </p>
          </div>

          <p className="relative z-10 mt-5 rounded-xl border border-white/10 bg-obsidian/65 px-3.5 py-2.5 font-serif text-sm italic leading-relaxed text-moonlight-silver/90">
            “{racerProfile.motto}”
          </p>

          <div className="relative z-10 mt-5 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.2em] text-moonlight-silver/55 uppercase">
            <span>FREKANS: 101.4 MHz</span>
            <span className="text-bioluminescent">SEKTÖR: GECE YAĞMURU</span>
          </div>
        </div>
      </div>
    </div>
  );
}
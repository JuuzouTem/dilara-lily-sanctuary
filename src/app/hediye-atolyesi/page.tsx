"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { QRCodeSVG } from "qrcode.react";
import { toPng } from "html-to-image";
import {
  Download,
  Flashlight,
  Gift,
  KeyRound,
  Lock,
  Printer,
  Scissors,
  Sparkles,
} from "lucide-react";
import { PHYGITAL_GIFT_CONFIG } from "@/data/dilaraPersonalData";
import {
  PHYSICAL_CHAOS_CARDS,
  type ChaosCardCode,
} from "@/data/multiplayerLexicon";

// SADECE SİZİN BİLDİĞİNİZ GİZLİ ATÖLYE ŞİFRESİ (Dilediğiniz gibi değiştirebilirsiniz)
const WORKSHOP_SECRET_PIN = "ATOLYE-0101";

const CHAOS_CARD_ORDER: readonly ChaosCardCode[] = [
  "AYNA",
  "HAYALET",
  "DEPREM",
  "KARANLIK",
  "FANTA",
];

export default function GiftWorkshopPage() {
  const [isAuthorized, setIsAuthorized] = useState<boolean>(false);
  const [pinInput, setPinInput] = useState<string>("");
  const [pinError, setPinError] = useState<boolean>(false);

  const [siteBaseUrl, setSiteBaseUrl] = useState<string>(
    "https://dilara-zambak.vercel.app"
  );
  const [isBacklightSimulated, setIsBacklightSimulated] =
    useState<boolean>(false);
  const [exportingSheet, setExportingSheet] = useState<string | null>(null);

  const moonSheetRef = useRef<HTMLDivElement | null>(null);
  const cardsSheetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setSiteBaseUrl(window.location.origin);
    }
  }, []);

  const handlePinSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (pinInput.trim().toUpperCase() === WORKSHOP_SECRET_PIN) {
      setIsAuthorized(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  // Şifre girilmeden sayfa içeriği ve sürpriz kodlar kesinlikle render edilmez
  if (!isAuthorized) {
    return (
      <main className="flex h-dvh w-dvw items-center justify-center bg-obsidian p-6 text-moonlight-silver select-none">
        <form
          onSubmit={handlePinSubmit}
          className="sanctuary-glass w-full max-w-sm space-y-4 rounded-3xl p-7 text-center"
        >
          <Lock className="mx-auto h-8 w-8 text-champagne-gold" />
          <h1 className="font-serif text-2xl italic text-lily-ivory">
            Mühürlü Atölye Alanı
          </h1>
          <p className="font-sans text-xs text-moonlight-silver/70">
            Bu sayfa yalnızca hediyeyi hazırlayan kişiye özeldir.
          </p>

          <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-forest-deep/90 px-3 py-2">
            <KeyRound className="h-4 w-4 text-champagne-gold/75" />
            <input
              type="password"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Atölye Şifresi..."
              className="w-full bg-transparent font-mono text-xs text-lily-ivory outline-none"
            />
          </div>

          {pinError && (
            <p className="font-mono text-[11px] text-rose-300">
              Yetkisiz giriş denemesi.
            </p>
          )}

          <button
            type="submit"
            className="cursor-pointer w-full rounded-xl border border-champagne-gold/55 bg-champagne-gold/20 py-2.5 font-mono text-xs font-semibold text-champagne-gold hover:bg-champagne-gold/30"
          >
            Atölyeyi Aç
          </button>
        </form>
      </main>
    );
  }

  const normalizedBase = siteBaseUrl.replace(/\/+$/, "");
  const songQrUrl = `${normalizedBase}/?bud=song&unlock=${PHYGITAL_GIFT_CONFIG.songQrUnlockParam}`;
  const gameQrUrl = `${normalizedBase}/?bud=game&host=${PHYGITAL_GIFT_CONFIG.gameQrHostParam}`;

  const handleExportElementPng = async (
    element: HTMLDivElement | null,
    filename: string
  ) => {
    if (!element || exportingSheet) return;
    setExportingSheet(filename);
    try {
      const dataUrl = await toPng(element, {
        pixelRatio: 2.5,
        cacheBust: true,
        backgroundColor: "#040B08",
      });
      const anchor = document.createElement("a");
      anchor.download = `${filename}.png`;
      anchor.href = dataUrl;
      anchor.click();
    } catch {
      // Engellenirse yazdırma kullanılabilir
    } finally {
      setExportingSheet(null);
    }
  };

  return (
    <main className="workshop-scroll-root h-dvh w-dvw overflow-y-auto bg-obsidian px-4 py-8 text-moonlight-silver sm:px-8">
      <div className="mx-auto max-w-5xl space-y-8 pb-16">
        <header className="no-print sanctuary-glass rounded-3xl p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.26em] text-champagne-gold uppercase">
                <Gift className="h-3.5 w-3.5 text-bioluminescent" />
                Gizli Hediye Atölyesi · Yalnızca Sizin İçindir
              </span>
              <h1 className="mt-1 font-serif text-3xl italic text-lily-ivory sm:text-4xl">
                Fiziksel El Yapımı Hediye Şablonları & QR Üretici
              </h1>
              <p className="mt-1.5 max-w-2xl font-sans text-xs leading-relaxed text-moonlight-silver/80">
                Siteyi yayına aldığınız nihai alan adını aşağıya girin; el yapımı{" "}
                <strong>Mini Ay Plağı</strong>,{" "}
                <strong>Kazı-Kazan Kurucu Kartı</strong> ve{" "}
                <strong>5 Kaos Joker Kartının</strong> üzerindeki QR kodlar otomatik üretilir.
              </p>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="cursor-pointer inline-flex items-center gap-2 rounded-2xl border border-champagne-gold bg-champagne-gold/20 px-5 py-3 font-mono text-xs font-semibold text-champagne-gold hover:bg-champagne-gold/30"
            >
              <Printer className="h-4 w-4" />
              A4 Yazdır / PDF Kaydet
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 border-t border-white/10 pt-4 md:grid-cols-12">
            <label className="block md:col-span-7">
              <span className="font-mono text-[10px] tracking-wider text-bioluminescent uppercase">
                Canlı Site Adresi (QR Kodların Yönlendireceği Domain)
              </span>
              <input
                type="text"
                value={siteBaseUrl}
                onChange={(e) => setSiteBaseUrl(e.target.value)}
                placeholder="https://dilara-zambak.vercel.app"
                className="mt-1 w-full rounded-xl border border-bioluminescent/35 bg-forest-deep/90 px-3.5 py-2.5 font-mono text-xs text-lily-ivory outline-none focus:border-champagne-gold"
              />
            </label>

            <div className="flex items-end gap-2 md:col-span-5">
              <button
                type="button"
                onClick={() => setIsBacklightSimulated((prev) => !prev)}
                className={`cursor-pointer w-full inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 font-mono text-xs transition-all ${
                  isBacklightSimulated
                    ? "border-champagne-gold bg-champagne-gold/25 text-champagne-gold shadow-[0_0_24px_rgba(212,175,55,0.3)]"
                    : "border-white/15 bg-obsidian/80 text-moonlight-silver/85 hover:border-bioluminescent/45"
                }`}
              >
                <Flashlight className="h-4 w-4" />
                {isBacklightSimulated
                  ? "Flaş Testi: AÇIK (Gizli Katman Görünüyor)"
                  : "Ay Plağına Arkadan Flaş Tut (Test Et)"}
              </button>
            </div>
          </div>
        </header>

        {/* BÖLÜM 1: EL YAPIMI MİNİ AY PLAĞI */}
        <section className="space-y-4">
          <div className="no-print flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-serif text-2xl italic text-lily-ivory">
                1. Fiziksel Hediye: Işığa Tutulunca Sırrını Açan Mini Ay Plağı
              </h2>
              <p className="font-sans text-xs text-moonlight-silver/75">
                Sol daireyi (Üst Katman) kesip saat 10, 02 ve 06 yönündeki 3 küçük hilali maket bıçağıyla oyarak açın; sağ daireyi (İç Gizli Katman) arkasına hizalayıp yapıştırın.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                void handleExportElementPng(
                  moonSheetRef.current,
                  "mini-ay-plagi-sablonu"
                )
              }
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-bioluminescent/45 bg-bioluminescent/15 px-3.5 py-2 font-mono text-xs text-lily-ivory"
            >
              <Download className="h-3.5 w-3.5 text-bioluminescent" />
              PNG Şablon İndir
            </button>
          </div>

          <div
            ref={moonSheetRef}
            className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-bioluminescent/30 bg-[#050E0A] p-6 md:grid-cols-2"
          >
            <div className="flex flex-col items-center space-y-2">
              <span className="flex items-center gap-1 font-mono text-[10px] tracking-wider text-bioluminescent uppercase">
                <Scissors className="h-3 w-3" />
                Katman 1 · Üst Plak Yüzeyi (3 Hilali Kesip Açın)
              </span>

              <div className="relative flex h-72 w-72 items-center justify-center rounded-full border-2 border-dashed border-champagne-gold/60 bg-[#040A07] shadow-2xl">
                <div className="pointer-events-none absolute inset-4 rounded-full border border-emerald-400/15" />
                <div className="pointer-events-none absolute inset-9 rounded-full border border-emerald-400/15" />

                <div className="absolute top-12 left-11 flex h-11 w-11 items-center justify-center rounded-full border border-dashed border-champagne-gold/70 bg-obsidian text-center">
                  <span
                    className={`font-serif text-lg font-bold transition-opacity duration-500 ${
                      isBacklightSimulated
                        ? "text-champagne-gold opacity-100"
                        : "text-moonlight-silver/30 opacity-60"
                    }`}
                  >
                    {isBacklightSimulated ? "A" : "✂ ☾"}
                  </span>
                </div>

                <div className="absolute top-12 right-11 flex h-11 w-11 items-center justify-center rounded-full border border-dashed border-champagne-gold/70 bg-obsidian text-center">
                  <span
                    className={`font-serif text-lg font-bold transition-opacity duration-500 ${
                      isBacklightSimulated
                        ? "text-champagne-gold opacity-100"
                        : "text-moonlight-silver/30 opacity-60"
                    }`}
                  >
                    {isBacklightSimulated ? "Y" : "✂ ☾"}
                  </span>
                </div>

                <div className="absolute bottom-8 left-1/2 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border border-dashed border-champagne-gold/70 bg-obsidian text-center">
                  <span
                    className={`font-serif text-lg font-bold transition-opacity duration-500 ${
                      isBacklightSimulated
                        ? "text-champagne-gold opacity-100"
                        : "text-moonlight-silver/30 opacity-60"
                    }`}
                  >
                    {isBacklightSimulated ? "1" : "✂ ☾"}
                  </span>
                </div>

                <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full border border-bioluminescent/50 bg-[#0A1F16] p-2 text-center">
                  <span className="font-mono text-[8px] tracking-[0.2em] text-champagne-gold uppercase">
                    GECE ZAMBAĞI
                  </span>
                  <span className="mt-1 font-serif text-xs italic text-lily-ivory">
                    “Shed some light on me please”
                  </span>
                  <span className="mt-1.5 h-2.5 w-2.5 rounded-full border border-champagne-gold bg-obsidian" />
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center space-y-2">
              <span className="flex items-center gap-1 font-mono text-[10px] tracking-wider text-champagne-gold uppercase">
                <Scissors className="h-3 w-3" />
                Katman 2 · Arkaya Yapıştırılacak Gizli Işık Katmanı
              </span>

              <div className="relative flex h-72 w-72 items-center justify-center rounded-full border-2 border-dashed border-bioluminescent/55 bg-[#07140E]">
                <div className="absolute top-12 left-11 flex h-11 w-11 items-center justify-center rounded-full border border-champagne-gold/50 bg-obsidian">
                  <span className="font-serif text-2xl font-bold text-champagne-gold">
                    A
                  </span>
                </div>

                <div className="absolute top-12 right-11 flex h-11 w-11 items-center justify-center rounded-full border border-champagne-gold/50 bg-obsidian">
                  <span className="font-serif text-2xl font-bold text-champagne-gold">
                    Y
                  </span>
                </div>

                <div className="absolute bottom-8 left-1/2 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border border-champagne-gold/50 bg-obsidian">
                  <span className="font-serif text-2xl font-bold text-champagne-gold">
                    1
                  </span>
                </div>

                <div className="flex flex-col items-center rounded-2xl bg-white p-2.5 shadow-lg">
                  <QRCodeSVG
                    value={songQrUrl}
                    size={76}
                    bgColor="#FFFFFF"
                    fgColor="#04110B"
                    level="M"
                  />
                  <span className="mt-1 font-mono text-[8px] font-bold text-slate-900">
                    {PHYGITAL_GIFT_CONFIG.songSecretPasscode}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BÖLÜM 2: KAZI-KAZAN KURUCU KARTI + 5 KAOS JOKER KARTI */}
        <section className="space-y-4">
          <div className="no-print flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-serif text-2xl italic text-lily-ivory">
                2. Fiziksel Hediye: Kazı-Kazan Kurucu Kartı & 5 Kaos Joker Destesi
              </h2>
              <p className="font-sans text-xs text-moonlight-silver/75">
                <strong>Evde Kazı-Kazan Tarifi:</strong> Şifre kutusunu şeffaf bantla kaplayın;{" "}
                <strong>2 ölçü akrilik boya + 1 ölçü sıvı bulaşık deterjanı</strong>{" "}
                karışımını bandın üstüne sürüp kurutun.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                void handleExportElementPng(
                  cardsSheetRef.current,
                  "kurucu-ve-kaos-kartlari-sablonu"
                )
              }
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-champagne-gold/50 bg-champagne-gold/20 px-3.5 py-2 font-mono text-xs text-champagne-gold"
            >
              <Download className="h-3.5 w-3.5" />
              PNG Kart Destesini İndir
            </button>
          </div>

          <div
            ref={cardsSheetRef}
            className="grid grid-cols-1 gap-4 rounded-3xl border border-champagne-gold/30 bg-[#050E0A] p-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <div className="flex flex-col justify-between rounded-2xl border-2 border-dashed border-champagne-gold/75 bg-[#071610] p-4">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-[9px] tracking-[0.2em] text-bioluminescent uppercase">
                      ★ ZÜMRÜT LONCA KURUCUSU
                    </span>
                    <h3 className="mt-0.5 font-serif text-xl font-semibold italic text-lily-ivory">
                      OYUNCU 01: DİLARA
                    </h3>
                  </div>

                  <div className="rounded-lg bg-white p-1.5">
                    <QRCodeSVG
                      value={gameQrUrl}
                      size={54}
                      bgColor="#FFFFFF"
                      fgColor="#04110B"
                      level="M"
                    />
                  </div>
                </div>

                <p className="mt-2 font-sans text-[11px] leading-snug text-moonlight-silver/80">
                  Zümrüt Kelebek Tacını, Fandom paketlerini ve 5 Kaos Kartı Konsolunu açmak için aşağıdaki şeridi madeni parayla kazı:
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-dashed border-champagne-gold bg-obsidian px-3 py-2.5 text-center">
                <span className="block font-mono text-[8px] text-moonlight-silver/50 uppercase">
                  [ BU ALANI BANTLAYIP AKRİLİK+DETERJAN İLE BOYAYIN ]
                </span>
                <span className="mt-0.5 block font-mono text-base font-bold tracking-[0.22em] text-champagne-gold">
                  {PHYGITAL_GIFT_CONFIG.gameFounderPasscode}
                </span>
              </div>
            </div>

            {CHAOS_CARD_ORDER.map((code, idx) => {
              const card = PHYSICAL_CHAOS_CARDS[code];
              return (
                <div
                  key={code}
                  style={{ borderColor: `${card.accentHex}88` }}
                  className="flex flex-col justify-between rounded-2xl border-2 border-dashed bg-[#06110C] p-4"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        style={{ color: card.accentHex }}
                        className="font-mono text-[9px] font-bold tracking-[0.2em] uppercase"
                      >
                        KAOS JOKER #{idx + 1}
                      </span>
                      <Sparkles
                        style={{ color: card.accentHex }}
                        className="h-3.5 w-3.5"
                      />
                    </div>

                    <h4 className="mt-1.5 font-serif text-xl italic text-lily-ivory">
                      {card.title}
                    </h4>
                    <p className="mt-1.5 font-sans text-[11px] leading-relaxed text-moonlight-silver/80">
                      {card.shortRule}
                    </p>
                  </div>

                  <div className="mt-4 rounded-xl border border-white/15 bg-obsidian px-3 py-2 text-center">
                    <span className="block font-mono text-[8px] text-moonlight-silver/55 uppercase">
                      Canlı Konsol Kodu
                    </span>
                    <span
                      style={{ color: card.accentHex }}
                      className="font-mono text-lg font-bold tracking-[0.26em]"
                    >
                      {card.code}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
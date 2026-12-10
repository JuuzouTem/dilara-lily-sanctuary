"use client";

import type { RelicSymbolId } from "@/data/animeRelicsData";

export interface RelicIllustrationProps {
  relicId: RelicSymbolId;
  isPrimaryActivated: boolean;
  isSecondaryActivated: boolean;
  onTriggerSecondary?: () => void;
}

/**
 * Ana Su Tapınağı kartlarında gösterilen zarif minyatür emanet sembolleri
 */
export function RelicMiniEmblem({ relicId }: { relicId: RelicSymbolId }) {
  return (
    <svg
      viewBox="0 0 56 56"
      className="h-12 w-12 shrink-0 rounded-2xl border border-white/10 bg-[#040C08] p-2 shadow-inner"
      fill="none"
    >
      {relicId === "relic-dawn-letter" && (
        <g>
          <path
            d="M 16 14 C 20 9, 36 9, 40 14 L 43 21 L 13 21 Z"
            fill="#107C50"
            stroke="#D4AF37"
            strokeWidth="1.3"
          />
          <path d="M 28 21 L 28 31 M 21 31 L 35 31" stroke="#D4AF37" strokeWidth="1.6" />
          <rect x="14" y="33" width="28" height="15" rx="2" fill="#F5EFE6" stroke="#C8B69E" />
          <path d="M 14 34 L 28 42 L 42 34" stroke="#94A3B8" strokeWidth="1.2" />
        </g>
      )}
      {relicId === "relic-horizon-shell" && (
        <g>
          <path
            d="M 8 24 C 18 16, 30 28, 46 19 C 48 23, 44 27, 38 28 C 26 32, 18 24, 9 30 Z"
            fill="#BE123C"
            stroke="#FB7185"
            strokeWidth="1.1"
          />
          <path
            d="M 17 42 C 17 29, 39 29, 39 42 C 33 46, 23 46, 17 42 Z"
            fill="#F8FAFC"
            stroke="#94A3B8"
            strokeWidth="1.2"
          />
          <path d="M 28 44 L 22 33 M 28 44 L 28 31 M 28 44 L 34 33" stroke="#94A3B8" strokeWidth="0.9" />
        </g>
      )}
      {relicId === "relic-twin-popsicle" && (
        <g>
          <rect x="20" y="36" width="4" height="12" rx="2" fill="#D4A373" />
          <rect x="32" y="36" width="4" height="12" rx="2" fill="#D4A373" />
          <path
            d="M 15 17 C 15 11, 27 11, 28 16 C 29 11, 41 11, 41 17 L 41 37 L 15 37 Z"
            fill="#38BDF8"
            stroke="#BAE6FD"
            strokeWidth="1.2"
          />
          <line x1="28" y1="15" x2="28" y2="37" stroke="#0369A1" strokeWidth="1.2" />
        </g>
      )}
      {relicId === "relic-june-talisman" && (
        <g>
          <path
            d="M 20 12 L 29 17 L 29 43 L 11 43 L 11 17 Z"
            fill="#0F3524"
            stroke="#D4AF37"
            strokeWidth="1.3"
          />
          <circle cx="20" cy="18" r="1.8" fill="#F43F5E" />
          <g transform="translate(40, 26)">
            <path d="M 0 -2 C -4 -8, -9 -4, -3 0 C -9 4, -4 8, 0 2 C 4 8, 9 4, 3 0 C 9 -4, 4 -8, 0 -2 Z" fill="#34D399" />
          </g>
        </g>
      )}
    </svg>
  );
}

/**
 * 4 Kutsal Emanetin yüksek detaylı, çok katmanlı ışık-gölge ve doku içeren ana illüstrasyonları
 */
export default function RelicIllustrationCanvas({
  relicId,
  isPrimaryActivated,
  isSecondaryActivated,
  onTriggerSecondary,
}: RelicIllustrationProps) {
  return (
    <svg
      viewBox="0 0 560 320"
      className="block aspect-[560/320] w-full select-none"
      fill="none"
    >
      {/* ======================================================================= */}
      {/* EMANET I: BANKER KÜTÜPHANE LAMBASI + UÇAK BİLETİ + "Dear Ash..." MEKTUBU */}
      {/* ======================================================================= */}
      {relicId === "relic-dawn-letter" && (
        <g>
          <defs>
            <linearGradient id="dawnWindowSky" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={isPrimaryActivated ? "#1E3A5F" : "#07111A"}
              />
              <stop
                offset="65%"
                stopColor={isPrimaryActivated ? "#4A6FA5" : "#0E1E2B"}
              />
              <stop
                offset="100%"
                stopColor={isPrimaryActivated ? "#FDE68A" : "#1B2E38"}
              />
            </linearGradient>

            <linearGradient id="mahoganyDeskGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#261710" />
              <stop offset="45%" stopColor="#1A0F0A" />
              <stop offset="100%" stopColor="#0D0705" />
            </linearGradient>

            <linearGradient id="emeraldLampGlass" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#063B27" />
              <stop offset="48%" stopColor="#0F7A52" />
              <stop offset="88%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#A7F3D0" />
            </linearGradient>

            <linearGradient id="antiqueBrassGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#6B4C1B" />
              <stop offset="35%" stopColor="#FDE68A" />
              <stop offset="65%" stopColor="#C89B3C" />
              <stop offset="100%" stopColor="#4E3510" />
            </linearGradient>

            <radialGradient id="lampConeLight" cx="50%" cy="12%" r="78%">
              <stop
                offset="0%"
                stopColor="#FEF3C7"
                stopOpacity={isPrimaryActivated ? "0.52" : "0.28"}
              />
              <stop
                offset="55%"
                stopColor="#F59E0B"
                stopOpacity={isPrimaryActivated ? "0.18" : "0.08"}
              />
              <stop offset="100%" stopColor="#040B08" stopOpacity="0" />
            </radialGradient>

            <filter id="paperShadow" x="-15%" y="-15%" width="135%" height="140%">
              <feDropShadow
                dx="0"
                dy="6"
                stdDeviation="6"
                floodColor="#000000"
                floodOpacity="0.65"
              />
            </filter>
          </defs>

          {/* Arka Plan: Kütüphane Duvarı ve Kemerli Yüksek Pencereden Süzülen Şafak */}
          <rect width="560" height="212" fill="#060D0B" />
          <g transform="translate(382, 18)">
            <path
              d="M 0 175 L 0 62 C 0 18, 124 18, 124 62 L 124 175 Z"
              fill="url(#dawnWindowSky)"
              stroke="#1E2F29"
              strokeWidth="4"
            />
            {/* Pencere Kayıtları */}
            <line x1="62" y1="22" x2="62" y2="175" stroke="#16241F" strokeWidth="3" />
            <line x1="0" y1="92" x2="124" y2="92" stroke="#16241F" strokeWidth="3" />
            <line x1="0" y1="138" x2="124" y2="138" stroke="#16241F" strokeWidth="3" />

            {/* Şafak Göğünde Yeşim Gözlü Vaşak Yıldız İzi */}
            <g
              opacity={isPrimaryActivated ? 0.95 : 0.25}
              style={{ transition: "opacity 700ms ease" }}
            >
              <circle cx="36" cy="58" r="2.6" fill="#34D399" />
              <circle cx="52" cy="54" r="2.6" fill="#34D399" />
              <circle cx="84" cy="48" r="2" fill="#FDE68A" />
              <circle cx="98" cy="64" r="1.8" fill="#FAFDF9" />
              <path
                d="M 28 50 L 36 58 L 52 54 L 84 48 L 98 64"
                stroke="#A7F3D0"
                strokeWidth="0.8"
                strokeDasharray="2 2"
              />
            </g>
          </g>

          {/* Maun Kütüphane Masası Yüzeyi ve Ahşap Damarları */}
          <rect x="0" y="204" width="560" height="116" fill="url(#mahoganyDeskGrad)" />
          <line x1="0" y1="204" x2="560" y2="204" stroke="#472D1E" strokeWidth="2" />
          <path
            d="M 20 236 Q 180 230, 360 238 M 80 278 Q 290 270, 520 282"
            stroke="#3B2316"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />

          {/* Lambanın Masaya Düşürdüğü Sıcak Işık Konisi */}
          <polygon
            points="132,96 246,96 375,315 24,315"
            fill="url(#lampConeLight)"
          />

          {/* --- GERÇEKÇİ PİRİNÇ & YEŞİL CAM BANKER KÜTÜPHANE LAMBASI --- */}
          <g>
            {/* Kademeli Pirinç Taban */}
            <ellipse cx="148" cy="236" rx="48" ry="11" fill="#0B0604" fillOpacity="0.7" />
            <ellipse cx="148" cy="232" rx="44" ry="9.5" fill="url(#antiqueBrassGrad)" />
            <path
              d="M 114 230 C 118 218, 178 218, 182 230 Z"
              fill="url(#antiqueBrassGrad)"
            />
            <ellipse cx="148" cy="221" rx="22" ry="5" fill="#8C6523" />

            {/* Kıvrımlı Pirinç Boyun Borusu */}
            <path
              d="M 148 220 L 148 136 C 148 92, 152 68, 178 68"
              stroke="url(#antiqueBrassGrad)"
              strokeWidth="7.5"
              strokeLinecap="round"
            />
            <path
              d="M 146 220 L 146 136 C 146 92, 150 66, 178 66"
              stroke="#FEF3C7"
              strokeOpacity="0.55"
              strokeWidth="1.6"
              strokeLinecap="round"
            />

            {/* Çekmeli Pirinç Lamba Zinciri */}
            <line
              x1="216"
              y1="98"
              x2="216"
              y2="136"
              stroke="#D4AF37"
              strokeWidth="1.5"
              strokeDasharray="2 2"
            />
            <path
              d="M 213 136 L 219 136 L 217.5 145 L 214.5 145 Z"
              fill="url(#antiqueBrassGrad)"
            />

            {/* Altından Sıcak Parlayan Ampul */}
            <ellipse
              cx="190"
              cy="97"
              rx="22"
              ry="7"
              fill={isPrimaryActivated ? "#FFFBEB" : "#FDE68A"}
            />

            {/* Bombe Kesimli Zümrüt Cam Abajur Başlığı */}
            <path
              d="M 126 98 C 128 66, 152 56, 190 56 C 228 56, 252 66, 254 98 Z"
              fill="url(#emeraldLampGlass)"
              stroke="#B4882B"
              strokeWidth="2"
            />
            {/* Cam Üzeri Parlak Beyaz Işık Yansıması */}
            <path
              d="M 144 89 C 148 70, 165 63, 192 63"
              stroke="#FFFFFF"
              strokeOpacity="0.55"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* Yan Pirinç Mafsal Vidaları */}
            <circle cx="125" cy="94" r="4.5" fill="url(#antiqueBrassGrad)" />
            <circle cx="255" cy="94" r="4.5" fill="url(#antiqueBrassGrad)" />
          </g>

          {/* --- DETAYLI JAPONYA UÇAK BİLETİ (BOARDING PASS) --- */}
          <g
            filter="url(#paperShadow)"
            transform={
              isPrimaryActivated
                ? "translate(308, 172) rotate(7)"
                : "translate(292, 188) rotate(3)"
            }
            style={{ transition: "transform 750ms cubic-bezier(0.22,1,0.36,1)" }}
          >
            <rect
              x="0"
              y="0"
              width="196"
              height="74"
              rx="6"
              fill="#F8FAFC"
              stroke="#CBD5E1"
              strokeWidth="1.2"
            />
            {/* Bilet Üst Kırmızı/Lacivert Havayolu Şeridi */}
            <path
              d="M 0 6 C 0 2.7, 2.7 0, 6 0 L 190 0 C 193.3 0, 196 2.7, 196 6 L 196 17 L 0 17 Z"
              fill="#991B1B"
            />
            <text
              x="10"
              y="12"
              fill="#FFFFFF"
              fontSize="7.5"
              fontWeight="bold"
              fontFamily="monospace"
              letterSpacing="1.2"
            >
              BOARDING PASS · INTERNATIONAL
            </text>

            {/* Sol Barkod Çizgileri */}
            <g stroke="#1E293B">
              <line x1="10" y1="24" x2="10" y2="64" strokeWidth="2" />
              <line x1="14" y1="24" x2="14" y2="64" strokeWidth="1" />
              <line x1="17" y1="24" x2="17" y2="64" strokeWidth="2.5" />
              <line x1="22" y1="24" x2="22" y2="64" strokeWidth="1" />
              <line x1="25" y1="24" x2="25" y2="64" strokeWidth="1.8" />
            </g>

            {/* Rota Bilgisi: JFK -> TOKYO */}
            <text x="36" y="33" fill="#64748B" fontSize="6.5" fontFamily="monospace">
              FROM / ORIGIN
            </text>
            <text
              x="36"
              y="45"
              fill="#0F172A"
              fontSize="12"
              fontWeight="bold"
              fontFamily="monospace"
            >
              JFK
            </text>
            {/* Mini Uçak İkonu */}
            <path
              d="M 76 41 L 88 41 M 82 36 L 86 41 L 82 46"
              stroke="#991B1B"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="96"
              y="45"
              fill="#0F172A"
              fontSize="12"
              fontWeight="bold"
              fontFamily="monospace"
            >
              NRT · JPN
            </text>
            <text x="36" y="61" fill="#0F7A52" fontSize="7.5" fontWeight="bold" fontFamily="monospace">
              FLIGHT JL005 · SEAT 14A
            </text>

            {/* Sağ Koparma Koçanı (Perforated Stub) */}
            <line
              x1="150"
              y1="17"
              x2="150"
              y2="74"
              stroke="#94A3B8"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <text x="157" y="34" fill="#64748B" fontSize="6.5" fontFamily="monospace">
              GATE
            </text>
            <text
              x="157"
              y="47"
              fill="#991B1B"
              fontSize="11"
              fontWeight="bold"
              fontFamily="monospace"
            >
              B22
            </text>
            <text x="157" y="61" fill="#334155" fontSize="7" fontFamily="monospace">
              14A
            </text>
          </g>

          {/* --- BURUŞMUŞ MEKTUP ZARFI VE AÇILAN EL YAZISI MEKTUP KAĞIDI --- */}
          <g filter="url(#paperShadow)" transform="translate(158, 194)">
            {/* Zarfın Arkasından Yükselen El Yazısı Mektup Sayfası */}
            <g
              transform={
                isPrimaryActivated
                  ? "translate(10, -64) rotate(-3)"
                  : "translate(12, -16) rotate(-1)"
              }
              style={{ transition: "transform 800ms cubic-bezier(0.22,1,0.36,1)" }}
            >
              <rect
                x="0"
                y="0"
                width="166"
                height="96"
                rx="3"
                fill="#FDFBF7"
                stroke="#D6C9B4"
                strokeWidth="1.1"
              />
              {/* Hafif Kağıt Kat İzleri */}
              <line x1="0" y1="34" x2="166" y2="34" stroke="#E5DEC9" strokeWidth="1" />
              <line x1="0" y1="66" x2="166" y2="66" stroke="#E5DEC9" strokeWidth="1" />

              <text
                x="14"
                y="24"
                fill="#1E293B"
                fontSize="14.5"
                fontStyle="italic"
                fontFamily="Georgia, serif"
              >
                Dear Ash,
              </text>
              {/* El yazısı mürekkep satırları */}
              <path
                d="M 14 44 Q 42 41, 72 44 T 138 43 M 14 56 Q 52 53, 92 56 T 148 55"
                stroke="#334155"
                strokeOpacity="0.65"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              <text
                x="14"
                y="76"
                fill="#0F7A52"
                fontSize="9.5"
                fontStyle="italic"
                fontFamily="Georgia, serif"
              >
                My soul is always with you...
              </text>
            </g>

            {/* Airmail Zarf Gövdesi */}
            <rect
              x="0"
              y="10"
              width="192"
              height="92"
              rx="4"
              fill="#F3ECE0"
              stroke="#C9B99F"
              strokeWidth="1.3"
            />
            {/* Zarf Kenarı Klasik Airmail Bordo/Lacivert Tırnak Çizgileri */}
            <path
              d="M 6 14 L 18 14 M 28 14 L 40 14 M 50 14 L 62 14 M 130 14 L 142 14 M 152 14 L 164 14 M 174 14 L 186 14"
              stroke="#991B1B"
              strokeOpacity="0.55"
              strokeWidth="2"
            />
            {/* Sağ Üst Posta Pulu ve Damgası */}
            <rect
              x="154"
              y="22"
              width="24"
              height="28"
              fill="#E2E8F0"
              stroke="#94A3B8"
              strokeDasharray="2 1"
            />
            <circle
              cx="150"
              cy="38"
              r="10"
              stroke="#475569"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
            {/* Zarf İç Katlama Kanatları */}
            <path
              d="M 0 102 L 96 52 L 192 102"
              fill="#EAE0CF"
              stroke="#C9B99F"
              strokeWidth="1.1"
            />
            <path
              d="M 0 10 L 96 60 L 192 10"
              stroke="#BFA98B"
              strokeWidth="1.2"
              fill="none"
            />
          </g>
        </g>
      )}

      {/* ======================================================================= */}
      {/* EMANET II: ÖRGÜ KIZIL ATKI + SEDEFLİ DENİZ KABUĞU + AĞAÇ & KUŞ TÜYLERİ */}
      {/* ======================================================================= */}
      {relicId === "relic-horizon-shell" && (
        <g>
          <defs>
            <linearGradient id="oceanHorizonSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#040B14" />
              <stop
                offset="65%"
                stopColor={isPrimaryActivated ? "#0F2D4A" : "#081826"}
              />
              <stop
                offset="100%"
                stopColor={isPrimaryActivated ? "#38BDF8" : "#15384D"}
              />
            </linearGradient>

            <linearGradient id="deepSeaWater" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={isPrimaryActivated ? "#0E4A6E" : "#072230"}
              />
              <stop offset="55%" stopColor="#061B26" />
              <stop offset="100%" stopColor="#091315" />
            </linearGradient>

            <linearGradient id="crimsonScarfFold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#881337" />
              <stop offset="42%" stopColor="#E11D48" />
              <stop offset="78%" stopColor="#BE123C" />
              <stop offset="100%" stopColor="#4C0519" />
            </linearGradient>

            <linearGradient id="pearlShellGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#E0F2FE" />
              <stop offset="85%" stopColor="#FBCFE8" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>
          </defs>

          {/* Gökyüzü ve Yıldızlar */}
          <rect width="560" height="162" fill="url(#oceanHorizonSky)" />
          <g fill="#F8FAFC">
            <circle cx="74" cy="36" r="1.1" opacity="0.6" />
            <circle cx="198" cy="28" r="1.4" opacity="0.75" />
            <circle cx="332" cy="44" r="1" opacity="0.5" />
            <circle cx="468" cy="30" r="1.5" opacity="0.8" />
            <circle cx="512" cy="68" r="1.1" opacity="0.55" />
          </g>

          {/* Ufukta Güneş/Ay Yansıma Halesi */}
          {isPrimaryActivated && (
            <ellipse
              cx="340"
              cy="162"
              rx="115"
              ry="34"
              fill="#BAE6FD"
              fillOpacity="0.28"
            />
          )}

          {/* Sol Uzaktaki Tepe ve Kökleri-Dallarıyla Gerçek Ağaç Silüeti */}
          <g>
            {/* Tepe Yamacı */}
            <path
              d="M 0 162 C 42 138, 108 138, 168 162 Z"
              fill="#071917"
            />
            {/* Ağaç Gövdesi ve Dalları */}
            <path
              d="M 78 144 C 79 128, 77 112, 78 98 M 78 114 L 63 100 M 78 110 L 94 96 M 78 104 L 72 88 M 78 104 L 85 89"
              stroke="#0D2622"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* Ağaç Yaprak Kubbeleri (Katmanlı Organik Taç) */}
            <path
              d="M 48 104 C 44 88, 60 74, 78 76 C 96 74, 112 88, 106 104 C 114 112, 102 122, 90 119 C 78 123, 64 123, 54 118 C 44 118, 42 110, 48 104 Z"
              fill="#0E3028"
              stroke={isPrimaryActivated ? "#34D399" : "#1B4338"}
              strokeOpacity="0.65"
              strokeWidth="1.2"
            />
          </g>

          {/* Okyanus Suyu, Ufuk Işıltıları ve Kıyı Köpükleri */}
          <rect x="0" y="162" width="560" height="158" fill="url(#deepSeaWater)" />
          <line
            x1="0"
            y1="162"
            x2="560"
            y2="162"
            stroke={isPrimaryActivated ? "#BAE6FD" : "#38BDF8"}
            strokeOpacity="0.75"
            strokeWidth="1.6"
          />

          {/* Su Üzerindeki Ay/Ufuk Yakamoz Çizgileri */}
          <g stroke="#BAE6FD" strokeLinecap="round" opacity={isPrimaryActivated ? 0.7 : 0.3}>
            <line x1="295" y1="170" x2="385" y2="170" strokeWidth="1.8" />
            <line x1="310" y1="178" x2="372" y2="178" strokeWidth="1.4" />
            <line x1="282" y1="188" x2="396" y2="188" strokeWidth="1.2" />
            <line x1="318" y1="198" x2="365" y2="198" strokeWidth="1" />
          </g>

          {/* Islak Kumsal ve Dantel Gibi Kıyı Dalga Köpüğü */}
          <path
            d="M 0 232 C 110 218, 240 242, 380 226 C 455 218, 515 228, 560 222 L 560 320 L 0 320 Z"
            fill="#091114"
          />
          <path
            d="M 0 232 C 110 218, 240 242, 380 226 C 455 218, 515 228, 560 222"
            stroke="#E0F2FE"
            strokeOpacity="0.55"
            strokeWidth="2.5"
          />

          {/* --- RÜZGARDA SAVRULAN PÜSKÜLLÜ & ÖRGÜ DOKULU KIZIL ATKI --- */}
          <g
            transform={
              isPrimaryActivated ? "translate(0, -6)" : "translate(0, 0)"
            }
            style={{ transition: "transform 750ms ease" }}
          >
            {/* Atkının Alt/Arka Katlanma Koyu Kıvrımı */}
            <path
              d="M 102 238 C 148 214, 206 246, 268 226 C 324 208, 378 182, 444 196 C 436 214, 412 220, 384 218 C 324 214, 272 254, 204 256 C 158 258, 126 248, 98 254 Z"
              fill="#58081C"
            />
            {/* Atkının Üst Ana Dalgalanan Kumaşı */}
            <path
              d="M 88 228 C 146 196, 218 238, 294 206 C 354 180, 408 164, 468 182 C 460 202, 434 208, 402 202 C 346 192, 286 246, 212 246 C 156 246, 120 232, 82 246 Z"
              fill="url(#crimsonScarfFold)"
              stroke="#FB7185"
              strokeOpacity="0.65"
              strokeWidth="1.2"
            />
            {/* Örgü / Dokuma Çizgileri */}
            <path
              d="M 106 233 C 156 210, 218 242, 294 214 C 352 192, 404 176, 454 189"
              stroke="#FECDD3"
              strokeOpacity="0.28"
              strokeWidth="1.1"
              strokeDasharray="6 4"
            />
            {/* Uçuşan Atkı Püskülleri (Sol ve Sağ Uçlar) */}
            <g stroke="#E11D48" strokeWidth="1.8" strokeLinecap="round">
              <path d="M 86 230 L 68 226 M 85 236 L 65 235 M 84 242 L 67 245 M 89 246 L 73 252" />
              <path d="M 466 183 L 486 177 M 464 189 L 487 186 M 461 195 L 483 196 M 456 200 L 476 205" />
            </g>
          </g>

          {/* --- SEDEFLİ 9 OLUKLU BEYAZ DENİZ KABUĞU (SCALLOP SHELL) --- */}
          <g transform="translate(278, 274)">
            <ellipse cx="2" cy="14" rx="36" ry="8" fill="#000000" fillOpacity="0.6" />
            {/* Kabuk Taban Kulakçıkları (Auricles) */}
            <path d="M -16 12 L -22 18 L 22 18 L 16 12 Z" fill="#CBD5E1" />
            {/* Kabuk Gövdesi (Taraklı Dalgalı Üst Kenar) */}
            <path
              d="M -34 4 C -36 -8, -28 -18, -18 -22 C -12 -25, -6 -26, 0 -27 C 6 -26, 12 -25, 18 -22 C 28 -18, 36 -8, 34 4 C 24 14, 12 17, 0 17 C -12 17, -24 14, -34 4 Z"
              fill="url(#pearlShellGrad)"
              stroke="#E2E8F0"
              strokeWidth="1.4"
            />
            {/* Gerçekçi 3D Kabuk Oluk Çizgileri */}
            <g stroke="#94A3B8" strokeWidth="1.1" strokeLinecap="round">
              <line x1="0" y1="15" x2="-27" y2="-4" />
              <line x1="0" y1="15" x2="-19" y2="-15" />
              <line x1="0" y1="15" x2="-9" y2="-22" />
              <line x1="0" y1="15" x2="0" y2="-24" />
              <line x1="0" y1="15" x2="9" y2="-22" />
              <line x1="0" y1="15" x2="19" y2="-15" />
              <line x1="0" y1="15" x2="27" y2="-4" />
            </g>
          </g>

          {/* --- DETAYLI BEYAZ KUŞ TÜYLERİ (ŞAFT VE TÜY ÇENTİKLERİYLE) --- */}
          <g
            opacity={isPrimaryActivated ? 1 : 0.45}
            style={{ transition: "opacity 700ms ease" }}
          >
            {/* Tüy 1 (Üst Orta-Sol) */}
            <g transform="translate(205, 86) rotate(-18)">
              <path
                d="M -28 0 C -18 -9, 2 -11, 16 -6 L 12 -2 L 22 -3 C 28 -1, 32 1, 34 2 C 26 7, 10 9, -4 7 L 0 3 L -8 6 C -18 5, -24 3, -28 0 Z"
                fill="#F8FAFC"
                fillOpacity="0.92"
              />
              <path
                d="M -34 1 Q 0 -1, 34 2"
                stroke="#CBD5E1"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </g>

            {/* Tüy 2 (Sağ Gökyüzü) */}
            <g transform="translate(422, 108) rotate(14) scale(0.85)">
              <path
                d="M -28 0 C -18 -9, 2 -11, 16 -6 L 12 -2 L 22 -3 C 28 -1, 32 1, 34 2 C 26 7, 10 9, -4 7 L 0 3 L -8 6 C -18 5, -24 3, -28 0 Z"
                fill="#F8FAFC"
                fillOpacity="0.88"
              />
              <path
                d="M -34 1 Q 0 -1, 34 2"
                stroke="#CBD5E1"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </g>
          </g>
        </g>
      )}

      {/* ======================================================================= */}
      {/* EMANET III: ÇİFT ÇUBUKLU MAVİ BUZLU DONDURMA + TIRTIKLI DAMARLI YAPRAK  */}
      {/* ======================================================================= */}
      {relicId === "relic-twin-popsicle" && (
        <g>
          <defs>
            <linearGradient id="seaSaltIceLeft" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="28%" stopColor="#38BDF8" />
              <stop offset="82%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#0369A1" />
            </linearGradient>

            <linearGradient id="seaSaltIceRight" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0369A1" />
              <stop offset="22%" stopColor="#0EA5E9" />
              <stop offset="76%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#E0F2FE" />
            </linearGradient>

            <linearGradient id="birchWoodStick" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#B08457" />
              <stop offset="45%" stopColor="#ECCCA2" />
              <stop offset="100%" stopColor="#9C6F44" />
            </linearGradient>

            <linearGradient id="sacredLeafGrad" x1="0" y1="0" x2="1" y2="1">
              <stop
                offset="0%"
                stopColor={isSecondaryActivated ? "#FB7185" : "#F59E0B"}
              />
              <stop
                offset="55%"
                stopColor={isSecondaryActivated ? "#E11D48" : "#D97706"}
              />
              <stop offset="100%" stopColor="#7C2D12" />
            </linearGradient>

            <filter id="iceGlow" x="-25%" y="-25%" width="150%" height="150%">
              <feDropShadow
                dx="0"
                dy="8"
                stdDeviation="8"
                floodColor="#0284C7"
                floodOpacity="0.35"
              />
            </filter>
          </defs>

          <rect width="560" height="320" fill="#040B09" />

          {/* Arka Plan Soğuk Yaz Alacakaranlığı Halesi */}
          <circle cx="220" cy="155" r="118" fill="#0EA5E9" fillOpacity="0.08" />

          {/* --- İKONİK ÇİFT ÇUBUKLU DENİZ MAVİSİ BUZLU DONDURMA --- */}
          <g filter="url(#iceGlow)">
            {/* SOL YARI (Başta sağ yarıya bitişik, tıklanınca sola ayrılır) */}
            <g
              transform={
                isPrimaryActivated
                  ? "translate(-26, -4) rotate(-11 200 165)"
                  : "translate(0, 0)"
              }
              style={{ transition: "transform 650ms cubic-bezier(0.22,1,0.36,1)" }}
            >
              {/* Sol Ahşap Çubuk + Damar Çizgisi */}
              <rect
                x="181"
                y="206"
                width="14"
                height="68"
                rx="7"
                fill="url(#birchWoodStick)"
              />
              <rect x="181" y="208" width="14" height="6" fill="#785230" fillOpacity="0.55" />
              <line x1="186" y1="218" x2="186" y2="266" stroke="#9C6F44" strokeWidth="0.9" />

              {/* Sol Buz Gövdesi */}
              <path
                d="M 162 94 C 162 70, 214 70, 216 94 L 216 210 C 216 213, 213 215, 210 215 L 168 215 C 164 215, 162 213, 162 210 Z"
                fill="url(#seaSaltIceLeft)"
                stroke="#BAE6FD"
                strokeWidth="1.2"
              />
              {/* İç Buz Oluk Kabartması ve Soğuk Kırağı Parlaması */}
              <rect
                x="174"
                y="92"
                width="26"
                height="104"
                rx="13"
                fill="#0369A1"
                fillOpacity="0.28"
                stroke="#E0F2FE"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              <path
                d="M 169 96 L 169 196"
                stroke="#FFFFFF"
                strokeOpacity="0.65"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </g>

            {/* SAĞ YARI (Tıklanınca Dilara'ya uzatılır gibi sağa-öne eğilir) */}
            <g
              transform={
                isPrimaryActivated
                  ? "translate(28, 6) rotate(12 242 165) scale(1.04)"
                  : "translate(0, 0)"
              }
              style={{ transition: "transform 650ms cubic-bezier(0.22,1,0.36,1)" }}
            >
              {/* Sağ Ahşap Çubuk */}
              <rect
                x="237"
                y="206"
                width="14"
                height="68"
                rx="7"
                fill="url(#birchWoodStick)"
              />
              <rect x="237" y="208" width="14" height="6" fill="#785230" fillOpacity="0.55" />
              <line x1="245" y1="218" x2="245" y2="266" stroke="#9C6F44" strokeWidth="0.9" />

              {/* Sağ Buz Gövdesi */}
              <path
                d="M 216 94 C 218 70, 270 70, 270 94 L 270 210 C 270 213, 268 215, 264 215 L 222 215 C 219 215, 216 213, 216 210 Z"
                fill="url(#seaSaltIceRight)"
                stroke="#BAE6FD"
                strokeWidth="1.2"
              />
              <rect
                x="232"
                y="92"
                width="26"
                height="104"
                rx="13"
                fill="#0369A1"
                fillOpacity="0.28"
                stroke="#E0F2FE"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              <path
                d="M 262 96 L 262 196"
                stroke="#FFFFFF"
                strokeOpacity="0.55"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </g>

            {/* Henüz kırılmadıysa ortadaki belirgin birleşim oluğu */}
            {!isPrimaryActivated && (
              <line
                x1="216"
                y1="88"
                x2="216"
                y2="214"
                stroke="#075985"
                strokeWidth="2.4"
              />
            )}

            {/* Kırılma anında saçılan buz kristalleri ve sonbahar akçaağaç yaprakları */}
            {isPrimaryActivated && (
              <g>
                <polygon points="216,112 220,118 216,124 212,118" fill="#E0F2FE" />
                <polygon points="212,154 217,158 213,164 209,159" fill="#BAE6FD" />
                <polygon points="222,182 226,187 221,191 218,186" fill="#FFFFFF" />
                {/* Sol yarı etrafında uçuşan altın sonbahar yaprakçıkları */}
                <path
                  d="M 116 118 C 124 112, 132 118, 126 126 C 118 128, 112 124, 116 118 Z"
                  fill="#F59E0B"
                />
                <path
                  d="M 128 192 C 136 186, 144 192, 138 200 C 130 202, 124 198, 128 192 Z"
                  fill="#EA580C"
                />
              </g>
            )}
          </g>

          {/* --- SÜZÜLEN GERÇEKÇİ DAMARLI YAPRAK & ALNA DOKUNUŞ IŞIK HALKASI --- */}
          <g
            onClick={onTriggerSecondary}
            className="cursor-pointer"
            transform="translate(422, 158)"
          >
            {/* Alna Dokunuşu Temsil Eden Sıcak İç İçe Işık Halkaları */}
            {isSecondaryActivated && (
              <g>
                <circle
                  cx="0"
                  cy="0"
                  r="64"
                  fill="#FB7185"
                  fillOpacity="0.1"
                  stroke="#FDE68A"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="46"
                  stroke="#FB7185"
                  strokeOpacity="0.7"
                  strokeWidth="1.5"
                  strokeDasharray="5 4"
                />
              </g>
            )}

            {/* Doğal Tırtıklı ve Kıvrık Uçlu Yaprak Gövdesi */}
            <g transform="rotate(18)">
              <path
                d="M 0 -46 C 14 -34, 28 -18, 29 4 C 30 22, 18 36, 0 44 C -18 36, -30 22, -29 4 C -28 -18, -14 -34, 0 -46 Z"
                fill="url(#sacredLeafGrad)"
                stroke="#FDE68A"
                strokeWidth="1.4"
              />
              {/* Yaprak Sapı (Petiole) ve Ana/Yan Damar Ağı */}
              <path
                d="M 0 -42 C 1 -10, -1 22, 0 58"
                stroke="#FEF3C7"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M 0 -22 L 15 -30 M 0 -8 L 21 -18 M 0 8 L 22 -2 M 0 22 L 16 14 M 0 -16 L -16 -25 M 0 0 L -22 -10 M 0 16 L -20 6"
                stroke="#FEF3C7"
                strokeOpacity="0.72"
                strokeWidth="1.1"
                strokeLinecap="round"
              />
            </g>
          </g>
        </g>
      )}

      {/* ======================================================================= */}
      {/* EMANET IV: 19.06.2003 OMAMORI MUSKA + YARI YARIYA KASE & YONCA KOLYESİ  */}
      {/* ======================================================================= */}
      {relicId === "relic-june-talisman" && (
        <g>
          <defs>
            <linearGradient id="omamoriSilkGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#142921" />
              <stop offset="50%" stopColor="#091510" />
              <stop offset="100%" stopColor="#1A362B" />
            </linearGradient>

            <linearGradient id="cloverLeafMetallic" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#A7F3D0" />
              <stop offset="48%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#065F46" />
            </linearGradient>

            <linearGradient id="ceramicBowlBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="65%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
          </defs>

          <rect width="560" height="320" fill="#040A08" />

          {/* Kış Gecesi Kar Taneleri & Time Leap Halka Yörüngesi */}
          <g fill="#E2E8F0" opacity="0.65">
            <circle cx="56" cy="52" r="2" />
            <circle cx="198" cy="38" r="1.5" />
            <circle cx="294" cy="64" r="2.2" />
            <circle cx="496" cy="58" r="1.8" />
            <circle cx="478" cy="248" r="2" />
            <circle cx="68" cy="242" r="1.6" />
          </g>

          {isPrimaryActivated && (
            <g stroke="#34D399" opacity="0.45">
              <ellipse
                cx="280"
                cy="165"
                rx="225"
                ry="118"
                strokeWidth="1.3"
                strokeDasharray="8 6"
              />
              <ellipse
                cx="280"
                cy="165"
                rx="168"
                ry="86"
                stroke="#D4AF37"
                strokeWidth="1"
              />
            </g>
          )}

          {/* --- 1. İŞLEMELİ 19.06.2003 JAPON OMAMORİ KURUCU MUSKASI --- */}
          <g transform="translate(132, 162)">
            {/* Asma İpi Halkası */}
            <path
              d="M -10 -72 C -14 -96, 14 -96, 10 -72"
              stroke="#E11D48"
              strokeWidth="3.2"
              fill="none"
            />

            {/* İpek Brokar Beşgen Muska Gövdesi */}
            <path
              d="M 0 -76 L 46 -50 L 46 68 C 46 72, 43 75, 39 75 L -39 75 C -43 75, -46 72, -46 68 L -46 -50 Z"
              fill="url(#omamoriSilkGrad)"
              stroke="#D4AF37"
              strokeWidth="2.2"
            />

            {/* Kumaş Üzeri Baklava Desen Dokusu */}
            <g stroke="#D4AF37" strokeOpacity="0.18" strokeWidth="0.9">
              <path d="M -44 -20 L 44 46 M -44 10 L 44 72 M 44 -20 L -44 46 M 44 10 L -44 72" />
            </g>

            {/* Üst Kumaş Katlama Kanatları ve Pirinç Delik Halkası */}
            <path d="M -46 -50 L 0 -28 L 46 -50" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="1.2" />
            <circle cx="0" cy="-54" r="5.5" fill="#040A08" stroke="#D4AF37" strokeWidth="1.8" />

            {/* Geleneksel Kızıl-Altın Agemaki Düğümü */}
            <path
              d="M -16 -46 C -6 -54, 6 -54, 16 -46 M 0 -54 L -14 -32 M 0 -54 L 14 -32"
              stroke="#E11D48"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="0" cy="-47" r="4" fill="#FDE68A" />

            {/* Merkez Altın İşleme Etiketi: 19.06.2003 */}
            <rect
              x="-24"
              y="-20"
              width="48"
              height="74"
              rx="3"
              fill="#07130E"
              stroke="#D4AF37"
              strokeWidth="1.5"
            />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              fill="#FAFDF9"
              fontSize="11"
              fontWeight="bold"
              fontFamily="monospace"
            >
              19.06
            </text>
            <line x1="-14" y1="13" x2="14" y2="13" stroke="#D4AF37" strokeWidth="1" />
            <text
              x="0"
              y="29"
              textAnchor="middle"
              fill="#D4AF37"
              fontSize="12"
              fontWeight="bold"
              fontFamily="monospace"
            >
              2003
            </text>
            <text
              x="0"
              y="44"
              textAnchor="middle"
              fill="#34D399"
              fontSize="7"
              fontFamily="monospace"
            >
              FOUNDERS
            </text>
          </g>

          {/* --- 2. YARI YARIYA PAYLAŞILAN DUMANI TÜTEN ERİŞTE KASESİ + İKİ ÇİFT ÇUBUK --- */}
          <g transform="translate(328, 214)">
            <ellipse cx="0" cy="48" rx="68" ry="12" fill="#000000" fillOpacity="0.65" />

            {/* Kase Arkasından Uzanan 1. Çift Ahşap Çubuk (Sol Ortak İçin) */}
            <g stroke="#DEB887" strokeWidth="3.2" strokeLinecap="round">
              <line x1="-88" y1="-22" x2="-12" y2="-4" />
              <line x1="-86" y1="-12" x2="-10" y2="2" />
            </g>
            {/* 2. Çift Ahşap Çubuk (Sağ Ortak İçin — Yarı Yarıya Paylaşım!) */}
            <g stroke="#E6C29F" strokeWidth="3.2" strokeLinecap="round">
              <line x1="88" y1="-22" x2="12" y2="-4" />
              <line x1="86" y1="-12" x2="10" y2="2" />
            </g>

            {/* 3D Kase Gövdesi */}
            <path
              d="M -68 -6 L 68 -6 C 62 32, 36 48, 0 48 C -36 48, -62 32, -68 -6 Z"
              fill="url(#ceramicBowlBody)"
              stroke="#94A3B8"
              strokeWidth="1.5"
            />
            {/* Kase Dış Altın-Kırmızı Geleneksel Şerit */}
            <path
              d="M -62 10 Q 0 22, 62 10"
              stroke="#D4AF37"
              strokeOpacity="0.7"
              strokeWidth="2.2"
              fill="none"
            />

            {/* Kase Ağzı Elipsi ve İçindeki Sıcak Erişte Dokusu */}
            <ellipse
              cx="0"
              cy="-6"
              rx="68"
              ry="17"
              fill="#1E1B18"
              stroke="#E2E8F0"
              strokeWidth="1.8"
            />
            <ellipse cx="0" cy="-5" rx="60" ry="13" fill="#B45309" fillOpacity="0.78" />
            {/* Kıvrımlı Erişte Çizgileri */}
            <path
              d="M -44 -6 Q -24 -12, -4 -5 T 42 -6 M -38 -1 Q -16 5, 8 -2 T 46 0"
              stroke="#FDE68A"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
            {/* Tam Ortadan "Yarı Yarıya (%50 - %50)" Parlayan Paylaşım Çizgisi */}
            <line
              x1="0"
              y1="-22"
              x2="0"
              y2="12"
              stroke="#34D399"
              strokeWidth="1.8"
              strokeDasharray="3 2"
            />

            {/* Kıvrılarak Yükselen Sıcak Buhar Dalgaları */}
            <g
              stroke="#F8FAFC"
              strokeOpacity={isPrimaryActivated ? "0.78" : "0.45"}
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M -24 -28 C -32 -44, -14 -54, -22 -72" />
              <path d="M 0 -32 C -8 -50, 10 -62, 2 -82" />
              <path d="M 24 -28 C 16 -44, 34 -54, 26 -72" />
            </g>
          </g>

          {/* --- 3. GÜMÜŞ ZİNCİRLİ KALP YAPRAKLI DÖRT YAPRAKLI YONCA KOLYESİ --- */}
          <g transform="translate(454, 92)">
            {/* Üstten Sarkan İnce Gümüş Kolye Zinciri */}
            <path
              d="M -38 -92 Q -12 -38, 0 -22 Q 14 -38, 42 -92"
              stroke="#CBD5E1"
              strokeWidth="1.6"
              strokeDasharray="3 2"
              fill="none"
            />
            {/* Gümüş Askı Halkası (Bail) */}
            <ellipse
              cx="0"
              cy="-21"
              rx="3.5"
              ry="5.5"
              stroke="#E2E8F0"
              strokeWidth="1.8"
              fill="#0F172A"
            />

            {/* 4 Adet Gerçek Kalp Biçimli Yonca Yaprağı */}
            <g stroke="#E2E8F0" strokeWidth="1.1">
              {/* Üst Yaprak */}
              <path
                d="M 0 0 C -6 -8, -15 -16, -7 -21 C -2 -24, 0 -19, 0 -16 C 0 -19, 2 -24, 7 -21 C 15 -16, 6 -8, 0 0 Z"
                fill="url(#cloverLeafMetallic)"
              />
              {/* Sağ Yaprak */}
              <path
                d="M 0 0 C 8 -6, 16 -15, 21 -7 C 24 -2, 19 0, 16 0 C 19 0, 24 2, 21 7 C 16 15, 8 6, 0 0 Z"
                fill="url(#cloverLeafMetallic)"
              />
              {/* Alt Yaprak */}
              <path
                d="M 0 0 C 6 8, 15 16, 7 21 C 2 24, 0 19, 0 16 C 0 19, -2 24, -7 21 C -15 16, -6 8, 0 0 Z"
                fill="url(#cloverLeafMetallic)"
              />
              {/* Sol Yaprak */}
              <path
                d="M 0 0 C -8 6, -16 15, -21 7 C -24 2, -19 0, -16 0 C -19 0, -24 -2, -21 -7 C -16 -15, -8 -6, 0 0 Z"
                fill="url(#cloverLeafMetallic)"
              />
            </g>
            {/* Yonca Sapı ve Merkez Pırlanta Taşı */}
            <path
              d="M 0 4 Q 4 22, 11 29"
              stroke="#E2E8F0"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle cx="0" cy="0" r="3.2" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="1" />
          </g>
        </g>
      )}
    </svg>
  );
}
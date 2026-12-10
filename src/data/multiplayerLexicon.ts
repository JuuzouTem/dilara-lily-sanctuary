export type ChaosCardCode =
  | "AYNA"
  | "HAYALET"
  | "DEPREM"
  | "KARANLIK"
  | "FANTA";

export interface ChaosCardDefinition {
  code: ChaosCardCode;
  title: string;
  shortRule: string;
  accentHex: string;
}

export const PHYSICAL_CHAOS_CARDS: Record<ChaosCardCode, ChaosCardDefinition> =
  {
    AYNA: {
      code: "AYNA",
      title: "Ayna Kaosu",
      shortRule:
        "Bu tur tüm oyuncuların çizim tuvali yatay ve dikey ters çalışır!",
      accentHex: "#38BDF8",
    },
    HAYALET: {
      code: "HAYALET",
      title: "Görünmez Mürekkep",
      shortRule:
        "Çizilen çizgiler 1.5 saniye sonra görünmez olur, yalnızca tur sonunda belirir!",
      accentHex: "#A7F3D0",
    },
    DEPREM: {
      code: "DEPREM",
      title: "Sarsıntılı Fırça",
      shortRule: "Kalem ucu sürekli titreyerek çılgın ve dalgalı çizgiler üretir!",
      accentHex: "#FBBF24",
    },
    KARANLIK: {
      code: "KARANLIK",
      title: "Zifiri Fener",
      shortRule:
        "Tuval zifiri karanlığa gömülür; herkes sadece kendi kalem ucunun etrafını görür!",
      accentHex: "#C084FC",
    },
    FANTA: {
      code: "FANTA",
      title: "Fanta Molası!",
      shortRule:
        "Tüm ekranlarda turuncu-zümrüt köpükler patlar ve bu tur puanlar 2'ye katlanır!",
      accentHex: "#FB923C",
    },
  };

export type WordPackId =
  | "classic"
  | "anime-vip"
  | "bl-racing-vip"
  | "wattpad-vip";

export interface WordPackDefinition {
  id: WordPackId;
  label: string;
  vipOnly: boolean;
  categoryHint: string;
  words: readonly string[];
}

export const MULTIPLAYER_WORD_PACKS: readonly WordPackDefinition[] = [
  {
    id: "classic",
    label: "Gece & Sürreal Parti Paketi",
    vipOnly: false,
    categoryHint: "Nesne & Sahne",
    words: [
      "Gece Zambağı",
      "Deniz Feneri",
      "Buzlu Fanta Kutusu",
      "Kırık Cep Saati",
      "Gramofon İğnesi",
      "Kelebek Serası",
      "Yağmurlu Şemsiye",
      "Maskeli Balo",
      "Teleskop",
      "Uçan Mektup",
      "Korsan Haritası",
      "Kuyruklu Yıldız",
      "Origami Zar",
      "Çatı Katı Atölyesi",
      "Ay Tutulması",
      "Müzik Kutusu",
    ],
  },
  {
    id: "anime-vip",
    label: "★ VIP Anime Efsaneleri Paketi",
    vipOnly: true,
    categoryHint: "Anime & Semboller",
    words: [
      "Çift Çubuklu Mavi Dondurma",
      "Kırmızı Atkı",
      "Keşif Birliği Pelerini",
      "Yeşil Kütüphane Lambası",
      "Uçak Bileti",
      "Dört Yapraklı Yonca Kolyesi",
      "Ramen Kasesi",
      "Kunai ve Kağıt Bomba",
      "Dev Duvar",
      "Tokyo Gece Motosikleti",
      "Akatsuki Bulutu",
      "Beyaz Deniz Kabuğu",
    ],
  },
  {
    id: "bl-racing-vip",
    label: "★ VIP Gece Pisti & BL Paketi",
    vipOnly: true,
    categoryHint: "Yarış & Romantik Gerilim",
    words: [
      "Yağmurlu Pit-Stop",
      "Yarış Kaskı",
      "Gümüş Kolye",
      "Damalı Bayrak",
      "Garaj Soğutucusu",
      "Şifreli Telsiz",
      "Tek Şemsiye Altında İki Rakip",
      "Gece Otobanı",
      "Deri Yarış Eldiveni",
      "Kupa Töreni",
    ],
  },
  {
    id: "wattpad-vip",
    label: "★ VIP Saat 03:14 & Wattpad Klişeleri",
    vipOnly: true,
    categoryHint: "Kurgu & Kaos",
    words: [
      "Saat 03:14 Mesajı",
      "Mavi Tık Bırakmak",
      "Sahte Sevgili Anlaşması",
      "Okulun Çatı Katı",
      "Yanlış Kişiye Giden İtiraf",
      "Yağmurda Sırılsıklam Beklemek",
      "Gizli Günlük Defteri",
      "Kütüphanede Aynı Kitaba Uzanmak",
      "Milyarder CEO Kahvesi",
      "Sır Saklayan Muhafız",
    ],
  },
];

export const STORY_STARTER_SUGGESTIONS: readonly string[] = [
  "Gece saat 03:14'te buzdolabını açtığımda içeride küçük bir...",
  "Yarışın son virajında kask vizörüne konan fosforlu kelebek aniden...",
  "Yanlışlıkla grubun en ciddi kişisine attığım ses kaydında...",
  "Terk edilmiş seranın ortasındaki gramofon kendi kendine çalmaya başlayınca...",
  "Elindeki buzlu Fanta kutusunu masaya koyup hepimize baktı ve sırrını açıkladı:",
];

export interface ExternalChaosRouletteSlice {
  id: string;
  wheelNumber: string;
  sliceColorHex: string;
  platform: "Gartic Phone" | "Skribbl.io" | "Roblox" | "Zümrüt Salon";
  targetUrl?: string;
  challengeTitle: string;
  challengeRule: string;
}

export const EXTERNAL_CHAOS_ROULETTE_SLICES: readonly ExternalChaosRouletteSlice[] =
  [
    {
      id: "r-1",
      wheelNumber: "01",
      sliceColorHex: "#065F46",
      platform: "Gartic Phone",
      targetUrl: "https://garticphone.com/tr",
      challengeTitle: "Ters (Sol/Sağ) El Meydan Okuması!",
      challengeRule:
        "Bu el Gartic Phone'da herkes fareyi veya kalemi baskın olmayan (ters) eliyle tutarak çizmek zorunda!",
    },
    {
      id: "r-2",
      wheelNumber: "02",
      sliceColorHex: "#1E3A5F",
      platform: "Skribbl.io",
      targetUrl: "https://skribbl.io/",
      challengeTitle: "Kalemi Hiç Kaldırmadan Tek Çizgi!",
      challengeRule:
        "Skribbl.io'da özel kelime listesini yapıştırın; çizen kişi elini ekrandan bir kez bile kaldırmadan tek çizgiyle anlatacak!",
    },
    {
      id: "r-3",
      wheelNumber: "03",
      sliceColorHex: "#7C2D12",
      platform: "Roblox",
      targetUrl: "https://www.roblox.com/",
      challengeTitle: "Zümrüt & Turuncu Kombin Şartı!",
      challengeRule:
        "Roblox'ta gireceğiniz oyunda herkes karakterine yeşil veya Fanta turuncusu bir aksesuar takacak; ilk elenen gruba içecek borçlanır!",
    },
    {
      id: "r-4",
      wheelNumber: "04",
      sliceColorHex: "#4C1D95",
      platform: "Gartic Phone",
      targetUrl: "https://garticphone.com/tr",
      challengeTitle: "İlk 10 Saniye Gözler Kapalı!",
      challengeRule:
        "Çizim başladığında ilk 10 saniye herkes gözlerini kapatıp ana gövdeyi çizer, sonra gözünü açıp 15 saniyede toparlamaya çalışır!",
    },
    {
      id: "r-5",
      wheelNumber: "05",
      sliceColorHex: "#115E59",
      platform: "Zümrüt Salon",
      challengeTitle: "Kör Fener + Sahte Ressam Düellosu!",
      challengeRule:
        "Yan sekmeden Zümrüt Salon'da Sahte Ressam açın; Dilara gizlice KARANLIK kartını aktif etsin ve kimse ipucu vermeden sahtekârı bulun!",
    },
    {
      id: "r-6",
      wheelNumber: "06",
      sliceColorHex: "#831843",
      platform: "Skribbl.io",
      targetUrl: "https://skribbl.io/",
      challengeTitle: "Yalnızca 2 Renk & Sıfır Silgi!",
      challengeRule:
        "Bu turda silgi ve geri al tuşu yasak! Herkes yalnızca 2 renk kullanarak ilk çizdiği hatayla devam etmek zorunda.",
    },
    {
      id: "r-7",
      wheelNumber: "07",
      sliceColorHex: "#14532D",
      platform: "Roblox",
      targetUrl: "https://www.roblox.com/",
      challengeTitle: "Sessiz Korku / Obby Tırmanışı!",
      challengeRule:
        "Roblox'ta bir korku veya zorlu Obby haritasına girin; sesli sohbette ilk çığlık atan veya 'düştüm!' diyen cezalı olur!",
    },
    {
      id: "r-8",
      wheelNumber: "08",
      sliceColorHex: "#78350F",
      platform: "Gartic Phone",
      targetUrl: "https://garticphone.com/tr",
      challengeTitle: "Sadece Geometrik Şekiller Yasağı!",
      challengeRule:
        "Serbest kavis çizmek yasak! Bu el her şeyi yalnızca üçgen, kare ve düz çizgiler kullanarak anlatmaya çalışın.",
    },
    {
      id: "r-9",
      wheelNumber: "09",
      sliceColorHex: "#1E293B",
      platform: "Zümrüt Salon",
      challengeTitle: "Ayna Kaoslu Çizim Telefonu!",
      challengeRule:
        "Zümrüt Salon'da Çizim Telefonu başlatın; Dilara AYNA kartını açsın ve ters çalışan tuvalde hikayenin nereye gideceğini izleyin!",
    },
    {
      id: "r-10",
      wheelNumber: "10",
      sliceColorHex: "#0F766E",
      platform: "Skribbl.io",
      targetUrl: "https://skribbl.io/",
      challengeTitle: "Zoom-In Piksel Ressamı!",
      challengeRule:
        "Çizen kişi nesnenin en alakasız küçük detayından çizmeye başlamak zorunda; ana şekli ancak son 15 saniyede çizebilir!",
    },
    {
      id: "r-11",
      wheelNumber: "11",
      sliceColorHex: "#701A75",
      platform: "Roblox",
      targetUrl: "https://www.roblox.com/",
      challengeTitle: "Takım Kaptanı Körü Körüne Yönlendirme!",
      challengeRule:
        "Roblox'ta bir kişi ekranına bakmadan yürür, diğer arkadaşları sesli sohbetten 'sağ, sol, zıpla!' diyerek onu bitişe ulaştırmaya çalışır!",
    },
    {
      id: "r-12",
      wheelNumber: "12",
      sliceColorHex: "#9A3412",
      platform: "Gartic Phone",
      targetUrl: "https://garticphone.com/tr",
      challengeTitle: "Saat 03:14 Absürt Wattpad Kurgusu!",
      challengeRule:
        "İlk turda herkes cümlesini en dramatik gece yarısı klişesi gibi yazmak zorunda; normal cümle kuran elenir!",
    },
  ];
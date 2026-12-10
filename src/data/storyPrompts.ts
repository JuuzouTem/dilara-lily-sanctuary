export type StoryDeckKey = "archetype" | "secret" | "setting" | "trope";

export interface StoryAlchemistCard {
  id: string;
  deck: StoryDeckKey;
  title: string;
  detail: string;
}

export interface StoryDeckMeta {
  key: StoryDeckKey;
  romanNumeral: string;
  label: string;
  subtitle: string;
}

export const STORY_DECK_METADATA: readonly StoryDeckMeta[] = [
  {
    key: "archetype",
    romanNumeral: "I",
    label: "Karakter Arketipi",
    subtitle: "Hikayenin merkezindeki ruh",
  },
  {
    key: "secret",
    romanNumeral: "II",
    label: "Gizli Yara / Sır",
    subtitle: "Kimseye anlatamadığı gölge",
  },
  {
    key: "setting",
    romanNumeral: "III",
    label: "Atmosfer & Mekan",
    subtitle: "Sahnenin nefes aldığı dünya",
  },
  {
    key: "trope",
    romanNumeral: "IV",
    label: "Kader Kırılması",
    subtitle: "Her şeyi değiştiren kıvılcım",
  },
];

export const STORY_ALCHEMIST_DECKS: Record<
  StoryDeckKey,
  readonly StoryAlchemistCard[]
> = {
  archetype: [
    {
      id: "arch-1",
      deck: "archetype",
      title: "Sürgün Sera Bekçisi",
      detail: "Yalnızca gece yarısı açan zehirli ve şifalı çiçeklerin dilini bilir.",
    },
    {
      id: "arch-2",
      deck: "archetype",
      title: "Gümüş Maskeli Eskizci",
      detail: "İnsanların yüzünü değil, sakladıkları anıları karakalemle çizer.",
    },
    {
      id: "arch-3",
      deck: "archetype",
      title: "Uykusuz Saatçi Çırağı",
      detail: "Durmuş cep saatlerini tamir ederken kırık zamanları da duyar.",
    },
    {
      id: "arch-4",
      deck: "archetype",
      title: "Gece Treni Kemancısı",
      detail: "Son seferde hep aynı boş koltuğun karşısında çalar.",
    },
    {
      id: "arch-5",
      deck: "archetype",
      title: "Unutulmuş Hanedanın Son Varisi",
      detail: "Adını gizleyerek alt şehrin yağmurlu sokaklarında yaşar.",
    },
    {
      id: "arch-6",
      deck: "archetype",
      title: "Kayıp Mektuplar Koleksiyoncusu",
      detail: "Sahibine ulaşmamış itirafları sahafların arasından toplar.",
    },
    {
      id: "arch-7",
      deck: "archetype",
      title: "Yeraltı Pisti Mekanikçisi",
      detail: "Motor sesinden sürücünün kalbinin neden kaçtığını anlar.",
    },
    {
      id: "arch-8",
      deck: "archetype",
      title: "Kırık Aynalar Restoratörü",
      detail: "Altın tozlu reçineyle çatlakları onarırken eski yansımaları görür.",
    },
    {
      id: "arch-9",
      deck: "archetype",
      title: "Fırtına Gözlemcisi",
      detail: "Uçurum fenerinde yıldırımların düştüğü koordinatları kaydeder.",
    },
    {
      id: "arch-10",
      deck: "archetype",
      title: "Yeminini Bozmuş Muhafız",
      detail: "Koruması gereken kişiyi kurallara ihanet ederek kaçırmıştır.",
    },
    {
      id: "arch-11",
      deck: "archetype",
      title: "Mürekkep Simyacısı",
      detail: "Yalnızca doğru kişi okuduğunda beliren fosforlu mürekkepler üretir.",
    },
    {
      id: "arch-12",
      deck: "archetype",
      title: "Rüya Arşivcisi",
      detail: "Başkalarının unutmak istediği rüyaları cam şişelerde saklar.",
    },
  ],

  secret: [
    {
      id: "sec-1",
      deck: "secret",
      title: "Üç Gün Sonra Canlanan Çizim",
      detail: "Defterine çizdiği her yabancı, üç gün içinde gerçek hayatta karşısına çıkar.",
    },
    {
      id: "sec-2",
      deck: "secret",
      title: "Tek Kişilik Sessizlik",
      detail: "Herkesin yalanını uğultu gibi duyar; yalnızca tek bir kişinin yanında zihni susar.",
    },
    {
      id: "sec-3",
      deck: "secret",
      title: "Gönderilmemiş Ses Kaydı",
      detail: "Geçmişine dair tek kanıt, kasetçalarda yarım kalmış bir kış gecesi kaydıdır.",
    },
    {
      id: "sec-4",
      deck: "secret",
      title: "Yer Değiştiren Ay İzi",
      detail: "Sol bileğindeki ince iz, yaklaştığı tehlikeye göre şekil değiştirir.",
    },
    {
      id: "sec-5",
      deck: "secret",
      title: "Ödünç Alınmış İsim",
      detail: "Taşıdığı kimlik aslında yıllar önce kaybolan en yakın dostuna aittir.",
    },
    {
      id: "sec-6",
      deck: "secret",
      title: "Ezbere Bilinen Yabancı Şehir",
      detail: "Hiç gitmediği bir kıyı şehrinin tüm ara sokaklarını rüyasından tanır.",
    },
    {
      id: "sec-7",
      deck: "secret",
      title: "Durmayan Gece 03:14",
      detail: "Her gece tam 03:14'te odasındaki gölgeler bir önceki yılın sahnesini oynar.",
    },
    {
      id: "sec-8",
      deck: "secret",
      title: "Mühürlü Çekmece",
      detail: "İçinde rakibinin hayatını kurtaracak ama kendisini yakacak kanıtı saklar.",
    },
    {
      id: "sec-9",
      deck: "secret",
      title: "Solmayan Kış Zambağı",
      detail: "Cebinde taşıdığı çiçek, o kişi hayatta olduğu sürece biyolüminesan ışık verir.",
    },
    {
      id: "sec-10",
      deck: "secret",
      title: "Silinmiş Yılbaşı Gecesi",
      detail: "1 Ocak gecesi yaşanan dört saati gruptaki hiç kimse aynı şekilde hatırlamaz.",
    },
    {
      id: "sec-11",
      deck: "secret",
      title: "Çift Anahtarlı Tılsım",
      detail: "Boynundaki kolyenin diğer yarısı en son görmek istediği kişinin elindedir.",
    },
    {
      id: "sec-12",
      deck: "secret",
      title: "Söylenmemiş Veda",
      detail: "Geri döneceğine söz verdiği istasyona bir yıl geç kalmıştır.",
    },
  ],

  setting: [
    {
      id: "set-1",
      deck: "setting",
      title: "Cam Tavanlı Terk Edilmiş Kış Serası",
      detail: "Dışarıda kar yağarken içeride zümrüt sarmaşıklar ve kırık vitraylar parlar.",
    },
    {
      id: "set-2",
      deck: "setting",
      title: "Buğulu Gece Yarısı Ekspresi",
      detail: "Dağ tünellerinden geçen son vagon; sarı koridor ışıkları ve yağmur izleri.",
    },
    {
      id: "set-3",
      deck: "setting",
      title: "Sular Altında Kalmış Kütüphane Kubbesi",
      detail: "Merdivenlerin yarısı durgun siyah suya gömülü; raflarda fenerler yüzüyor.",
    },
    {
      id: "set-4",
      deck: "setting",
      title: "Yağmurda Beliren Antikacı",
      detail: "Yalnızca sağanak başladığında çıkmaz sokağın sonunda kapısı görünür.",
    },
    {
      id: "set-5",
      deck: "setting",
      title: "Çatı Katı Resim Atölyesi",
      detail: "Şehrin neon yansımaları tavan penceresinden yarım kalmış tuvallere vurur.",
    },
    {
      id: "set-6",
      deck: "setting",
      title: "Sisli Uçurum Deniz Feneri",
      detail: "Kuzey rüzgarı, dalga sesleri ve döner merdivenlerde yankılanan ayak sesleri.",
    },
    {
      id: "set-7",
      deck: "setting",
      title: "Gece Paddock Garajı #07",
      detail: "Islak asfalt kokusu, soğuyan motor çıtırtısı ve titreyen zümrüt floresan.",
    },
    {
      id: "set-8",
      deck: "setting",
      title: "Maskeli Kış Balosu Balkonu",
      detail: "İçeriden boğuk vals müziği gelirken mermer korkuluklara kırağı düşer.",
    },
    {
      id: "set-9",
      deck: "setting",
      title: "Göl Ortasındaki Saat Kulesi",
      detail: "Kayıkla ulaşılan, dişlileri altın sarmaşıklarla kaplı sessiz sığınak.",
    },
    {
      id: "set-10",
      deck: "setting",
      title: "Sahafın Gizli Üst Katı",
      detail: "Eski kağıt kokusu, yeşil abajur ışığı ve kilitli harita dolapları.",
    },
    {
      id: "set-11",
      deck: "setting",
      title: "Kar Altındaki Botanik Labirenti",
      detail: "Merkezde tek bir taş çeşme ve ayak izlerinin karıştığı dar geçitler.",
    },
    {
      id: "set-12",
      deck: "setting",
      title: "Gece Açık Plak Dükkânı",
      detail: "Cızırtılı gramofon sesi ve vitrinde dönen zümrüt ay plağı.",
    },
  ],

  trope: [
    {
      id: "trp-1",
      deck: "trope",
      title: "Tek Şemsiye, İki Eski Rakip",
      detail: "Fırtına yüzünden sabaha kadar aynı çatı altında mahsur kalırlar.",
    },
    {
      id: "trp-2",
      deck: "trope",
      title: "Aynı Defterin Arka Sayfaları",
      detail: "Yüzlerini görmeden kütüphanedeki eskiz defteri üzerinden sırlarını paylaşırlar.",
    },
    {
      id: "trp-3",
      deck: "trope",
      title: "Yanlış Gecede Gelen Mesaj",
      detail: "Yıllar önce silindi sanılan itiraf, en beklenmedik karşılaşma anında ekrana düşer.",
    },
    {
      id: "trp-4",
      deck: "trope",
      title: "Sahte İttifaktan Gerçek Sığınağa",
      detail: "Herkesi kandırmak için kurdukları oyun, ikisinin de tek gerçeği olur.",
    },
    {
      id: "trp-5",
      deck: "trope",
      title: "Aradığı Hayalet Karşısında",
      detail: "Peşine düştüğü gizemli sanatçının, her gün tartıştığı kişi olduğunu fark eder.",
    },
    {
      id: "trp-6",
      deck: "trope",
      title: "Zaman Döngüsündeki Tek Çizim",
      detail: "Sıfırlanan günü hatırlamalarını sağlayan tek ipucu avucuna çizdiği semboldür.",
    },
    {
      id: "trp-7",
      deck: "trope",
      title: "Yaralı Kaçış & Gece Nöbeti",
      detail: "Soru sormadan kapısını açar; sabaha kadar süren sessiz pansuman her şeyi çözer.",
    },
    {
      id: "trp-8",
      deck: "trope",
      title: "Kural Yıkan Kurtarış",
      detail: "Tüm dünyanın karşısında durmak pahasına onun elini bırakmayı reddeder.",
    },
    {
      id: "trp-9",
      deck: "trope",
      title: "Unutulan İsim, Tanıdık Bakış",
      detail: "Hafızası silinse bile kalemi hâlâ aynı kemerli profili ve aynı gözleri çizer.",
    },
    {
      id: "trp-10",
      deck: "trope",
      title: "Son Biletin Paylaşımı",
      detail: "Kaçmak için tek bir bilet vardır ama ikisi de diğerini geride bırakmaz.",
    },
    {
      id: "trp-11",
      deck: "trope",
      title: "Karanlıkta Fener Tutmak",
      detail: "Kendi korkusunu unutup diğerinin karanlıktan çıkması için ışığını feda eder.",
    },
    {
      id: "trp-12",
      deck: "trope",
      title: "Yılbaşı Gece Yarısı Sözü",
      detail: "Saat 00:00'ı vurduğunda yıllardır ertelenen tek cümle nihayet söylenir.",
    },
  ],
};

export interface SynthesizedStorySeed {
  suggestedTitle: string;
  poeticSynopsis: string;
  cardBadges: string[];
}

export function synthesizeStorySeed(
  selectedCards: Record<StoryDeckKey, StoryAlchemistCard>
): SynthesizedStorySeed {
  const { archetype, secret, setting, trope } = selectedCards;

  return {
    suggestedTitle: `${setting.title.split(" ").slice(-2).join(" ")} ve ${archetype.title}`,
    poeticSynopsis: `${setting.title} atmosferinde bir ${archetype.title}; "${secret.title.toLowerCase()}" sırrını taşırken "${trope.title.toLowerCase()}" kırılmasıyla kaderin akışını değiştirir.`,
    cardBadges: [
      archetype.title,
      secret.title,
      setting.title,
      trope.title,
    ],
  };
}
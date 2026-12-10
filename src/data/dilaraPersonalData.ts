/**
 * ============================================================================
 * DİLARA KİŞİSELLEŞTİRME MERKEZİ (KURAL #4)
 * ============================================================================
 * Hediye sahibinin kendi özel cümlelerini, mektuplarını, tarih kilitlerini ve
 * fiziksel hediye şifrelerini kodların arasında kaybolmadan tek bir yerden
 * düzenleyebilmesi için tüm kişisel içerikler bu dosyada toplanmıştır.
 */

export interface PersonalLetterContent {
  badge: string;
  title: string;
  salutation: string;
  paragraphs: readonly string[];
  signature: string;
}

export const ANIME_FIFTH_SECRET_LETTER: PersonalLetterContent = {
  badge: "★ DÖRT RUHUN BİRLEŞİMİ · 5. GİZLİ MEKTUP",
  title: "Mesafelerin ve Zamanın Silemediği Söz",
  salutation: "Canım Dilara,",
  paragraphs: [
    "Az önce dokunduğun dört hatıranın her birinde bambaşka dünyalar vardı ama hepsinin kalbinde tek bir hakikat saklıydı: Bazı bağlar ne okyanuslarla, ne geçen mevsimlerle, ne de başa sarılan zamanla kopar.",
    "Bir uçak biletinin ucunda kalan o 'Ruhum her zaman seninle' fısıltısı da, rüzgara karşı sarılan o kızıl sıcaklık da, ikiye bölünen bir yaz dondurmasının paylaştırdığı çocuksu neşe de, kar altında verilen 'yarı yarıya' ortaklık sözü de bana hep gerçek dostluğun ne demek olduğunu hatırlatıyor.",
    "Hayat bizi hangi yeni şehirlere, hangi yoğun günlere götürürse götürsün; ne zaman başını çevirsen yanında aynı sadakatle duran, sevincini de yükünü de yarı yarıya paylaşmaya hazır bir dostun var.",
  ],
  signature: "Her zaman senin tarafında olan arkadaşın · 1 Ocak",
};

export interface TimeCapsuleCocoonConfig {
  id: string;
  title: string;
  subtitle: string;
  lockType: "date" | "emotion";
  unlockDateIso?: string;
  wingColorHex: string;
  letterSalutation: string;
  letterBody: readonly string[];
  whisperMemory: string;
}

export const BUTTERFLY_TIME_COCOONS: readonly TimeCapsuleCocoonConfig[] = [
  {
    id: "cocoon-newyear-main",
    title: "1 Ocak · Yılbaşı Ana Mektubu",
    subtitle: "Bu sığınağın ilk gecesi için mühürlendi",
    lockType: "date",
    unlockDateIso: "2026-01-01T00:00:00+03:00",
    wingColorHex: "#34D399",
    letterSalutation: "Yeni Yılın Kutlu Olsun Dilara,",
    letterBody: [
      "Bu gece zambağını geçici bir kutlama ekranı olsun diye değil; odanda, bilgisayarında veya tabletinde yıllarca nefes alacak küçük bir sığınak olsun diye hazırladım.",
      "İçindeki her yaprakta senin sevdiğin dünyalardan, çizgilerden, şarkılardan ve birlikte güldüğümüz anlardan bir iz var. Yeni yıl sana kalbinin en çok istediği huzuru, ilhamı ve güzellikleri getirsin.",
    ],
    whisperMemory: "Her yeni 1 Ocak gecesi bu zambak senin için yeniden parlayacak.",
  },
  {
    id: "cocoon-bad-day",
    title: "Moralin Bozuk Olduğunda Aç",
    subtitle: "Duygu kapsülü · İhtiyacın olan her an açık",
    lockType: "emotion",
    wingColorHex: "#A7F3D0",
    letterSalutation: "Derin bir nefes al...",
    letterBody: [
      "Eğer bugün bu kozaya dokunduysan, bir şeyler seni yormuş veya üzmüş demektir. Her zaman güçlü durmak ya da her şeyi tek başına çözmek zorunda değilsin.",
      "Kendine bu akşam biraz şefkat göster, buz gibi bir Fanta aç ya da en sevdiğin şarkıyı başlat. Bu fırtına da geçecek ve sen düşündüğünden çok daha değerlisin.",
    ],
    whisperMemory: "Yorulduğun günlerde bile yalnız olmadığını hatırla.",
  },
  {
    id: "cocoon-art-block",
    title: "Çizim İlhamın Kaçtığında Aç",
    subtitle: "Yaratıcılık kapsülü · Kalemin duraksadığında",
    lockType: "emotion",
    wingColorHex: "#D4AF37",
    letterSalutation: "Sevgili Sanatçı Ruh,",
    letterBody: [
      "Bazen boş bir sayfa insana dünyanın en büyük duvarı gibi görünür. Ama senin zihnindeki o sürreal bakışlar, kemerli profiller ve kurgular hiçbir yere kaybolmadı; sadece biraz dinleniyorlar.",
      "Kusursuz bir çizgi çizmene gerek yok. Sadece kalemi kağıda değdir ve ilk karalamayı yap; gerisini zaten ellerin hatırlayacak.",
    ],
    whisperMemory: "En güzel eskizler, kusursuz olma kaygısını bıraktığın anda doğar.",
  },
  {
    id: "cocoon-birthday",
    title: "23 Nisan · Doğum Günü Kozası",
    subtitle: "23 Nisan 2027 saat 00:00'da açılır",
    lockType: "date",
    unlockDateIso: "2027-04-23T00:00:00+03:00",
    wingColorHex: "#FDE68A",
    letterSalutation: "İyi ki Doğdun, İyi ki Varsın Dilara!",
    letterBody: [
      "23 Nisan sabahında bu mühür yalnız senin için kırıldı! Hayatımıza kattığın tüm kahkahalar, kurgular ve güzel anılar için bir kez daha iyi ki doğdun.",
      "Yeni yaşın, kendi yazdığın en güzel hikayeden bile daha heyecanlı ve ışık dolu olsun!",
    ],
    whisperMemory: "23 Nisan doğum günü kelebeği seraya katıldı.",
  },
  {
    id: "cocoon-newyear-2027",
    title: "1 Ocak 2027 Zaman Kapsülü",
    subtitle: "1 Ocak 2027 gecesi saat 00:00'da açılır",
    lockType: "date",
    unlockDateIso: "2027-01-01T00:00:00+03:00",
    wingColorHex: "#38BDF8",
    letterSalutation: "2027'deki Dilara'ya Merhaba!",
    letterBody: [
      "Yeni bir 1 Ocak gecesinde bu kozayı açtığına göre zaman gerçekten su gibi akmış! Geçtiğimiz günler boyunca neler çizdiğini, hangi yeni hikayelere daldığını çok merak ediyorum.",
      "Bu sığınak hâlâ burada, tıpkı dostluğumuz gibi. Yeni yılın bir öncekinden de parlak geçsin!",
    ],
    whisperMemory: "2027 yılbaşı kelebeği seraya katıldı.",
  },
  {
    id: "cocoon-newyear-2028",
    title: "1 Ocak 2028 Zaman Kapsülü",
    subtitle: "1 Ocak 2028 gecesi saat 00:00'da açılır",
    lockType: "date",
    unlockDateIso: "2028-01-01T00:00:00+03:00",
    wingColorHex: "#C084FC",
    letterSalutation: "Gelecekteki Dilara'ya,",
    letterBody: [
      "Bir yılbaşı gecesi filizlenen bu dijital zambak, 2028 sabahında bile senin için açmaya devam ediyor.",
      "Neredeysen, hangi hayalinin peşinden koşuyorsan bil ki ilk günkü kadar kıymetlisin.",
    ],
    whisperMemory: "Yıllar geçse de solmayan gece zambağı.",
  },
];

export const BUTTERFLY_FINGER_WHISPERS: readonly string[] = [
  "Sabırla beklediğin için teşekkürler... Güzel şeyler hep dinginlikte konar.",
  "Bu zümrüt kanatlarda birlikte güldüğümüz gecelerin izi var.",
  "Bugün kendine güzel bir kahve ya da buz gibi bir Fanta ısmarlamayı unutma.",
  "Çizdiğin her çizgi, kurduğun her dünya seni sen yapan bir parça.",
  "Ne zaman biraz huzura ihtiyacın olsa bu sera seni bekliyor.",
];

export const PHYGITAL_GIFT_CONFIG = {
  songCalibrationCode: "A-Y-1",
  songSecretPasscode: "MOONLIGHT-0101",
  songQrUnlockParam: "moonlight",
  personalVoiceNoteUrl: "/audio/songs/dilara-yilbasi-notu.mp3",
  personalMoonlightMessage:
    "Fiziksel ay plağına ışık tuttuğun anda buradaki mühür de kırıldı! Tıpkı şarkıdaki 'Shed some light on me please' sözü gibi, karanlık gecelerde odanı aydınlatacak Gece Lambası & Müzik Kutusu modun artık kalıcı olarak senin.",

  gameFounderPasscode: "LILY-GUILD-01",
  gameQrHostParam: "ZAMBAK",
} as const;
/**
 * KESİN SANATSAL KURAL (Bölüm 1.4 #5):
 * Bu dosyada ve arayüzde hiçbir anime adı veya logosu AÇIKÇA YAZILMAZ.
 * Yalnızca o dünyaların ruhunu bilenlerin kalbine dokunacak sembolik emanetler yer alır.
 */

export type RelicSymbolId =
  | "relic-dawn-letter"
  | "relic-horizon-shell"
  | "relic-twin-popsicle"
  | "relic-june-talisman";

export interface UnnamedSacredRelic {
  id: RelicSymbolId;
  romanNumeral: string;
  waterPosition: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  symbolicTitle: string;
  floatingHint: string;
  accentHex: string;
  touchActionLabel: string;
  secondaryActionLabel?: string;
  whisperQuote: string;
  secondaryWhisperQuote?: string;
  poeticReflection: string;
}

export const UNNAMED_SACRED_RELICS: readonly UnnamedSacredRelic[] = [
  {
    id: "relic-dawn-letter",
    romanNumeral: "I",
    waterPosition: "top-left",
    symbolicTitle: "Sıcak Masa Lambası & Yarım Bilet",
    floatingHint: "Buruşmuş zarf ve şafak ışığı",
    accentHex: "#FBBF24",
    touchActionLabel: "Zarfı Hışırtıyla Arala",
    whisperQuote:
      "Ruhum her zaman seninle... Bizi ayıran binlerce kilometre ya da o sessiz kütüphane sabahı bile bunu değiştiremez.",
    poeticReflection:
      "Yeşil gözlü yalnız bir vaşağın karların ortasında ilk kez korunduğunu hissettiği o saf, karşılıksız sığınak. Bazı mektuplar okunurken zaman durur ve şafak hiç kararmaz.",
  },
  {
    id: "relic-horizon-shell",
    romanNumeral: "II",
    waterPosition: "top-right",
    symbolicTitle: "Kızıl Dokuma & Beyaz Deniz Kabuğu",
    floatingHint: "Rüzgar, okyanus ufku ve süzülen beyaz tüyler",
    accentHex: "#F43F5E",
    touchActionLabel: "Kabuğa Dokun & Ufka Bak",
    whisperQuote:
      "Duvarların ötesindeki o uçsuz bucaksız suyun kıyısında... Beni her sardığında üşümeyi unuttum. İyi yolculuklar...",
    poeticReflection:
      "Tepedeki tek bir ağacın gölgesinde başlayan ve gökyüzünden süzülen beyaz bir tüyün hafifliğinde sonsuzluğa karışan özgürlük ve veda yemini.",
  },
  {
    id: "relic-twin-popsicle",
    romanNumeral: "III",
    waterPosition: "bottom-left",
    symbolicTitle: "Çift Çubuklu Mavi Buz & Kızıl Yaprak",
    floatingHint: "İkiye bölünen yaz serinliği ve alna dokunuş",
    accentHex: "#38BDF8",
    touchActionLabel: "Buzlu Dondurmayı İkiye Ayır (Çıt!)",
    secondaryActionLabel: "Süzülen Yaprağa Dokun",
    whisperQuote:
      "Al bakalım, yarısı senin... Uzun bir yolculuktan döndüğünde tek ihtiyacın olan şey, merdiven kenarında bunu bölüşecek birinin beklemesidir.",
    secondaryWhisperQuote:
      "Beni affet... Bir dahaki sefere değil; bundan sonra ne yaparsan yap, hangi yolu seçersen seç seni her zaman seveceğim.",
    poeticReflection:
      "Bir yanda altın sonbahar yapraklarına karışan bir ustanın omzundaki sıcaklık, diğer yanda alna dokunan iki parmağın bıraktığı ömürlük koruma mührü.",
  },
  {
    id: "relic-june-talisman",
    romanNumeral: "IV",
    waterPosition: "bottom-right",
    symbolicTitle: "19 Haziran 2003 Tılsımı & Ortak Kase",
    floatingHint: "Kurucu muska, kar taneleri ve dört yapraklı yonca",
    accentHex: "#34D399",
    touchActionLabel: "El Sıkış & Zaman Dalgasını Başlat",
    whisperQuote:
      "Yarı yarıya paylaşacağız, değil mi ortak? Acıyı da, soğuk bir kış gecesindeki tek kaseyi de... Kaç kez başa sararsa sarsın, arkanı kollayacağım.",
    poeticReflection:
      "19 Haziran gecesi mühürlenen bir tılsım, dört yapraklı bir yoncanın umudu ve sevdiği insanları kurtarmak için zamanın akışına meydan okuyan sarsılmaz bir el sıkışma.",
  },
];
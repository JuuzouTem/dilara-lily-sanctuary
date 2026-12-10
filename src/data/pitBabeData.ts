export interface EncryptedRadioTransmission {
  id: string;
  frequencyMhz: string;
  callSign: string;
  speakerTag: string;
  unlockSpeedKmh: number;
  transcript: string;
  sensoryNote: string;
}

export const ENCRYPTED_RADIO_TRANSMISSIONS: readonly EncryptedRadioTransmission[] =
  [
    {
      id: "freq-101-charlie",
      frequencyMhz: "101.4 MHz",
      callSign: "ÇAYLAK #07 -> PİT DUVARI",
      speakerTag: "Garaj Sonu Özel Hat",
      unlockSpeedKmh: 0,
      transcript:
        "Bir gün senin gurur duyacağın, dikiz aynana baktığında bir an bile tereddüt etmeyeceğin bir yarışçı olacağım... O güne kadar arkandaki rüzgarı ve sessizliği bana bırak.",
      sensoryNote:
        "Başlangıç frekansı açık · 1 Numaralı Pilot & Çaylak senkronizasyonu aktif.",
    },
    {
      id: "freq-01-sensory",
      frequencyMhz: "01.0 MHz",
      callSign: "X-HUNTER #01 · İÇ TELEMETRİ",
      speakerTag: "Beş Duyu Dinginlik Kaydı",
      unlockSpeedKmh: 160,
      transcript:
        "Asfaltın yanık kokusu, tribünün uğultusu, yağmurun cama her çarpışı... Aşırı keskin beş duyumun hepsi fırtına gibiydi. Ta ki senin yanındaki o mutlak dinginliği bulana kadar.",
      sensoryNote:
        "160 km/s aşıldı · Aşırı duyu yüklemesi duruldu, gürültü filtresi devrede.",
    },
    {
      id: "freq-silver-pendant",
      frequencyMhz: "88.9 MHz",
      callSign: "GÜMÜŞ KOLYE REZONANSI",
      speakerTag: "Gece Paddock Şifreli Kanal",
      unlockSpeedKmh: 220,
      transcript:
        "Yarış tulumunun yakasında saklı duran o soğuk gümüş halka, ibre sona dayandığında bile kalbinin tam üzerinde ısınır. Bazı sözler kupalara değil, metale mühürlenir.",
      sensoryNote:
        "220 km/s aşıldı · Gümüş tılsım sinyali kilitlendi.",
    },
    {
      id: "freq-midnight-storm",
      frequencyMhz: "280.0 MHz",
      callSign: "ZİRVE HIZ · AĞIR ÇEKİM ANI",
      speakerTag: "Yağmurlu Gece Virajı",
      unlockSpeedKmh: 265,
      transcript:
        "Gece fırtınası koptuğunda herkes frene basar; ama yağmurlu asfalt kimin gerçekten kalbine güvendiğini farların yansımasında belli eder. Zaman yavaşladı... Pist tamamen senin.",
      sensoryNote:
        "ZİRVE HIZ (265+ km/s) · Sinematik ağır çekim ve tam dinginlik modu açıldı!",
    },
  ];

export const RACER_PASS_ROLES: readonly string[] = [
  "X-Hunter Baş Pilotu",
  "Gece Fırtınası Stratejisti",
  "Gümüş Tılsım Koruyucusu",
  "Yağmur Virajı Efsanesi",
];

export const RACER_PASS_MOTTOS: readonly string[] = [
  "Fırtına dindiğinde kokpitte yalnızca tek bir frekans kalır.",
  "Bir gün senin gurur duyacağın bir yarışçı olacağım.",
  "280 km/s hızda bile kalbin bildiği tek güvenli sığınak.",
  "Yağmur başlasın; biz virajı gözümüz kapalı da döneriz.",
];
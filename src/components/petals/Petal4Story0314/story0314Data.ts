export type AuthorMoodTheme =
  | "emerald-chaos"
  | "crimson-tension"
  | "gold-confession";

export interface MarginReaderComment {
  id: string;
  username: string;
  timestamp: string;
  text: string;
  likes: number;
  isFriendSecretNote?: boolean;
}

export interface GhostBackspaceMoment {
  id: string;
  senderName: string;
  timeLabel: string;
  deletedConfession: string;
  actuallySentText: string;
  marginComments: readonly MarginReaderComment[];
}

export interface AuthorGodChoice {
  id: string;
  badge: string;
  label: string;
  moodTheme: AuthorMoodTheme;
  resultingParagraph: string;
  resultingParagraphId: string;
  resultingComments: readonly MarginReaderComment[];
}

export interface Story0314Act {
  actNumber: 1 | 2;
  timeStamp: string;
  openingParagraphId: string;
  openingParagraph: string;
  openingComments: readonly MarginReaderComment[];
  ghostMoment: GhostBackspaceMoment;
  crossroadsPrompt: string;
  choices: readonly AuthorGodChoice[];
}

export const STORY_0314_ACTS: readonly Story0314Act[] = [
  {
    actNumber: 1,
    timeStamp: "03:14 · Çevrimiçi",
    openingParagraphId: "p-act1-open",
    openingParagraph:
      "Odanın camına vuran yağmur durmuştu ama telefonun ekranı karanlıkta bir kez daha sessizce aydınlandı. Üst barda o tanıdık ibare belirdi: Aras yazıyor... Sonra durdu. Tekrar yazıyor...",
    openingComments: [
      {
        id: "c-1",
        username: "@uykusuz_okur34",
        timestamp: "03:14",
        text: "SAAT ÜÇÜ ON DÖRT GEÇİYOR BEYEFENDİ NE YAZIP SİLİYORSUNUZ ACABA 😭😭",
        likes: 418,
      },
      {
        id: "c-2",
        username: "@gece_kahvesi",
        timestamp: "03:15",
        text: "Şu 'yazıyor... çevrimiçi... yazıyor...' gerilimi yüzünden ömrümden 5 yıl gitti yemin ederim.",
        likes: 289,
      },
      {
        id: "c-3",
        username: "★ Hediye Sahibinin Notu",
        timestamp: "Özel Satır Arası",
        text: "Gece yarısı bir kitaba dalıp sabah 4'e kadar 'sadece bir bölüm daha' dediğin tüm gecelere ithafen... Burada kalem senin elinde!",
        likes: 999,
        isFriendSecretNote: true,
      },
    ],
    ghostMoment: {
      id: "ghost-1",
      senderName: "Aras",
      timeLabel: "03:14",
      deletedConfession:
        "Pencereden çekil artık... Aşağıda ıslanırken sadece odanın ışığı hâlâ yanıyor mu diye bakmaya geldim.",
      actuallySentText: "Bu saatte hâlâ uyumamış olman çok saçma.",
      marginComments: [
        {
          id: "c-g1",
          username: "@klise_avcisi",
          timestamp: "03:15",
          text: "SİLDİĞİ CÜMLEYİ GÖRDÜNÜZ MÜ?!?! 'Uyumamış olman saçma' yazdı bir de utanmadan KAFAYI YİYECEĞİM 💀",
          likes: 762,
        },
        {
          id: "c-g2",
          username: "@zambak_okuru",
          timestamp: "03:16",
          text: "Erkeklerin 4 satır destan yazıp hepsini silip tek cümle soğuk yapma sanatı...",
          likes: 531,
        },
      ],
    },
    crossroadsPrompt:
      "Sahne Dondu · Tanrısal Yazar Modu: Mira bu mesaja nasıl karşılık versin?",
    choices: [
      {
        id: "act1-crimson",
        badge: "Dramatik Gerilim",
        label:
          "Perdeyi sonuna kadar açar ve tek cümle yazar: 'Sokağın köşesindeki gölge sensen başın belada.'",
        moodTheme: "crimson-tension",
        resultingParagraphId: "p-act1-res-crimson",
        resultingParagraph:
          "Mira perdeyi tek hamlede kenara çekti. Sokak lambasının altındaki siyah şemsiyesiz silüet bir saniyeliğine donakaldı; elindeki telefonun ışığı yüzüne vuruyordu.",
        resultingComments: [
          {
            id: "c-r1",
            username: "@dram_kralicesi",
            timestamp: "03:17",
            text: "YAKALANDI!! Şemsiyesiz gelmiş bir de, tam zirve gerilim sahnesi 🔥",
            likes: 612,
          },
        ],
      },
      {
        id: "act1-chaos",
        badge: "Klişe Yıkıcı Kaos",
        label:
          "Mavi tık (görüldü) bırakıp mutfağa mısır patlatmaya gider; Aras'ın paniklemesini izler.",
        moodTheme: "emerald-chaos",
        resultingParagraphId: "p-act1-res-chaos",
        resultingParagraph:
          "Mira mesajı okudu, ekranı kilitledi ve hiçbir şey olmamış gibi mutfakta çay suyu koydu. İki dakika geçmeden telefon art arda dört bildirimle titremeye başladı.",
        resultingComments: [
          {
            id: "c-r2",
            username: "@kaos_kulubu",
            timestamp: "03:18",
            text: "İŞTE ARADIĞIM BAŞROL KARAKTERİ HAHAHAH KUDURSUN BİRAZ 🍿👏",
            likes: 894,
          },
        ],
      },
      {
        id: "act1-gold",
        badge: "Sessiz İtiraf",
        label:
          "Mesaja cevap yazmak yerine apartman giriş kapısının kilidini açan düğmeye basar.",
        moodTheme: "gold-confession",
        resultingParagraphId: "p-act1-res-gold",
        resultingParagraph:
          "Mesaj kutusu boş kaldı. Onun yerine gece sessizliğinde apartmanın alt katından gelen o ince metalik 'klik' sesi yankılandı. Koridor ışığı kendiliğinden yandı.",
        resultingComments: [
          {
            id: "c-r3",
            username: "@siirsel_gece",
            timestamp: "03:18",
            text: "Tek kelime yazmadan kapıyı açmak... Kalbim yumuşacık oldu resmen ✨",
            likes: 705,
          },
        ],
      },
    ],
  },
  {
    actNumber: 2,
    timeStamp: "03:21 · Merdiven Sahanlığı",
    openingParagraphId: "p-act2-open",
    openingParagraph:
      "Yağmur kokusu koridora dolduğunda aralarında yalnızca üç basamak vardı. İkisi de ilk konuşanın kaybedeceği o görünmez oyunu oynuyordu.",
    openingComments: [
      {
        id: "c-a2-1",
        username: "@sabah_dersim_var",
        timestamp: "03:21",
        text: "Sabah 8'de sınavım var ama ben üç basamak arasındaki bakışmayı okuyorum, pişman değilim.",
        likes: 540,
      },
    ],
    ghostMoment: {
      id: "ghost-2",
      senderName: "Mira (İç Ses / Taslak)",
      timeLabel: "03:22",
      deletedConfession:
        "Senden uzak durmaya çalıştığım her gün aslında sesinin tonunu bile ezberlemişim.",
      actuallySentText: "Şemsiyeni yine mi arabada unuttun?",
      marginComments: [
        {
          id: "c-g3",
          username: "@duygusal_enkaz",
          timestamp: "03:22",
          text: "İKİNİZ DE AYNI İNATÇI KUMAŞTANSINIZ YETER ARTIK KONUŞUN 😭💚",
          likes: 673,
        },
      ],
    },
    crossroadsPrompt:
      "Final Kırılması · Tanrısal Yazar Modu: Bu gece nasıl mühürlensin?",
    choices: [
      {
        id: "act2-crimson",
        badge: "Yüzleşme Mührü",
        label:
          "Aras gülümseyerek bir basamak çıkar: 'Az önce yazıp sildiğin cümleyi tahmin edeyim mi?'",
        moodTheme: "crimson-tension",
        resultingParagraphId: "p-act2-res-crimson",
        resultingParagraph:
          "Aras bir basamak yukarı çıktı; gözlerinde ilk kez savunmasız bir kıvılcım vardı. 'Yazıyor ibaresi on saniye sürünce insan sadece şemsiye sormuyor Mira,' dedi kısık sesle.",
        resultingComments: [
          {
            id: "c-f1",
            username: "@kalp_ritmi_180",
            timestamp: "03:24",
            text: "SÜREYİ SAYMIŞ!! ON SANİYE YAZDIĞINI SAYMIŞ BÖLÜM SONUNA BAK 🔥",
            likes: 940,
          },
        ],
      },
      {
        id: "act2-chaos",
        badge: "Ters Köşe Mizah",
        label:
          "Tam en duygusal anda üst kattaki kedinin devirdiği saksı sesiyle ikisi de gülme krizine girer.",
        moodTheme: "emerald-chaos",
        resultingParagraphId: "p-act2-res-chaos",
        resultingParagraph:
          "Tam bütün duvarlar yıkılmak üzereyken üst sahanlıktaki turuncu kedi hapşırıp paspasa atladı. Bütün sinematik ciddiyet tuzla buz olurken ikisi de kahkahasını tutmak için elini ağzına kapattı.",
        resultingComments: [
          {
            id: "c-f2",
            username: "@turuncu_kedi_fan",
            timestamp: "03:25",
            text: "Gerilimden sonra birlikte gülmeleri 100 kat daha gerçek ve tatlı oldu 🐈🧡",
            likes: 812,
          },
        ],
      },
      {
        id: "act2-gold",
        badge: "Eskiz Sığınağı",
        label:
          "Ceketinin iç cebinden yağmurdan koruduğu küçük eskiz kağıdını çıkarıp sessizce uzatır.",
        moodTheme: "gold-confession",
        resultingParagraphId: "p-act2-res-gold",
        resultingParagraph:
          "Kelimelere gerek kalmadı. Ceketinin iç cebinden tek bir damla bile değmemiş katlı kağıdı çıkardı; kömür kalemle çizilmiş o tanıdık bakış, söylenmeyen her şeyi anlatıyordu.",
        resultingComments: [
          {
            id: "c-f3",
            username: "★ Hediye Sahibinin Notu",
            timestamp: "Bölüm Sonu",
            text: "En güzel hikayeler kelimeler sustuğunda bile anlaşılanlardır. Şimdi sağdaki sekmeden kendi kitap kapağını indirebilirsin!",
            likes: 1000,
            isFriendSecretNote: true,
          },
        ],
      },
    ],
  },
];
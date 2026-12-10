import { STORY_0314_PART1_NODES } from "./story0314Part1";
import type {
  BranchingStoryNode,
  StoryEndingDefinition,
  StoryEndingId,
  StoryNodeId,
} from "./story0314Types";

export const STORY_0314_PART2_NODES: Record<string, BranchingStoryNode> = {
  // =========================================================================
  // PERDE 4 — DAL A: GECE 03:38 ARAMASI & KORUMA GERİLİMİ (act4-phonecall)
  // =========================================================================
  "act4-phonecall": {
    id: "act4-phonecall",
    actNumber: 4,
    chapterTitle: "Perde IV · Saat 03:38'de Çalan Yanlış İsim",
    timeStamp: "03:38 · Kırılan Sessizlik",
    bridgeByPreviousNode: {
      "act3-nightdrive":
        "Sahil kenarında duran arabanın ön konsolunda yankılanan telefon sesi, torpidodan çıkan kalemin yarattığı bütün yumuşaklığı bir anda gerilime çevirdi.",
      "act3-blackout":
        "Zifiri karanlık odada masanın üzerindeki telefon titreşerek yandığında, ekrandaki isim mum alevinden bile daha keskin bir ışık düşürdü.",
      "act3-sketchbook":
        "Açık kalan eskiz defterinin hemen yanında çalan telefon, iki haftalık küslüğün asıl sebebini bir anda odanın ortasına bıraktı.",
    },
    paragraphs: [
      {
        id: "p4-phn-1",
        text: "Arayan, iki hafta önce sergi gecesinde aralarına yanlış anlaşılma tohumu eken sergi küratörü Bora'ydı. Mira uzanıp telefonu sessize almak istedi ama Aras'ın çenesi çoktan gerilmiş, bakışları koyulaşmıştı.",
        comments: [
          {
            id: "c-401",
            username: "@kiskanclik_alarmi",
            timestamp: "03:38",
            text: "BORA MI?! GECENİN ÜÇ BUÇUĞUNDA BORA NİYE ARIYOR KAVGADA SÖYLENMEZ BU 🔥👀",
            likes: 1340,
          },
        ],
      },
      {
        id: "p4-phn-2",
        text: "'İki hafta boyunca benden bunun için mi kaçtın?' diye sordu Mira, Aras'ın gözlerinin içine dimdik bakarak. Aras başını iki yana salladı: 'Senden kaçmadım Mira. O gece sana güvenmediğimi sanmandan utandığım için kapına gelemedim.'",
        comments: [
          {
            id: "c-402",
            username: "@dugum_cozuldu",
            timestamp: "03:39",
            text: "SONUNDA KONUŞTU!! Utandığı için gelememiş... İletişim kurunca ne güzel çözülüyor bakın 😭👏",
            likes: 985,
          },
        ],
      },
    ],
    caughtConfessionBonus: {
      minCaughtRequired: 2,
      bonusText:
        "★ [Yakalanan İtiraf Etkisi]: Mira telefonun ekranına bakarken gülümsedi; bu gece Aras'ın yazıp sildiği o cümleleri çoktan yakalamıştı. 'Kapıma gelemediğini söylüyorsun ama yirmi dakika aşağıda beklediğini de biliyorum,' dediğinde Aras'ın kulaklarına kadar kızardığını ilk kez gördü.",
    },
    ghostMoment: {
      id: "ghost-act4-phn",
      senderName: "Aras (Aramayı Reddederken İçinden Geçen)",
      timeLabel: "03:40",
      deletedConfession:
        "Bir daha kimsenin aramıza tek bir şüphe cümlesi bile sokmasına izin vermeyeceğim.",
      actuallySentText: "Şu telefonu uçak moduna alalım, bu gece kimse bölmesin.",
      marginComments: [
        {
          id: "c-g401",
          username: "@ucak_modu",
          timestamp: "03:40",
          text: "UÇAK MODUNA ALMAK = BÖLÜMÜN EN KARİZMATİK HAREKETİ ✈️💚",
          likes: 870,
        },
      ],
    },
    crossroadsPrompt:
      "Perde 4 Kararı · Yanlış anlaşılma yıkıldı! Şafak sökmeden önceki 5. Perde nerede yaşansın?",
    choices: [
      {
        id: "c4-phn-rooftop",
        badge: "Çatı Kenarı",
        label:
          "İkisi de telefonlarını uçak moduna alıp binanın en üst terasına, şehrin şafak ufkunu izlemeye çıkarlar.",
        moodTheme: "crimson-tension",
        immediateReactionParagraph:
          "Dünyayla bağlantıyı tek tuşla kestiler ve rüzgarlı çatı terasının demir kapısını araladılar.",
        nextNodeId: "act5-dawn-rooftop",
      },
      {
        id: "c4-phn-highway",
        badge: "Sabaha Karşı Kaçış",
        label:
          "'Uyuyamayacağımız kesin, gel şehrin dışındaki tepeye gün doğumuna yetişelim' diyerek gaza basarlar.",
        moodTheme: "emerald-chaos",
        immediateReactionParagraph:
          "Plansız yapılan her gece yolculuğu gibi bu da ikisinin en unutulmaz suç ortaklığına dönüşmek üzereydi.",
        nextNodeId: "act5-runaway-highway",
      },
      {
        id: "c4-phn-canvas",
        badge: "Ortak Tuval",
        label:
          "Bora'nın sergi meselesini kökünden kapatmak için atölyeye girip sabaha kadar aynı tuvali birlikte boyarlar.",
        moodTheme: "gold-confession",
        immediateReactionParagraph:
          "İki fırça aynı tuvale değdiğinde, kırgınlığın yerini kusursuz bir uyum aldı.",
        nextNodeId: "act5-canvas-promise",
      },
    ],
  },

  // =========================================================================
  // PERDE 4 — DAL B: DOĞRULUK DÜELLOSU & İNEN MASKELER (act4-truthgame)
  // =========================================================================
  "act4-truthgame": {
    id: "act4-truthgame",
    actNumber: 4,
    chapterTitle: "Perde IV · Sıfır Yalan, Üç Tehlikeli Soru",
    timeStamp: "03:38 · Kaçışsız Düello",
    bridgeByPreviousNode: {
      "act3-nightdrive":
        "Kilitli araba kapılarının ardında, sahile vuran dalgalar ikisinin doğruluk oyununa hakemlik ediyordu.",
      "act3-blackout":
        "Karanlık odada mum ışığı ikisinin arasında erirken, yüzlerini gizleyen gölgeler en zor soruları sormalarına cesaret verdi.",
      "act3-sketchbook":
        "Eskiz defteri aralarında açık dururken artık hiçbir sorudan 'sadece pratik yapıyordum' diyerek kaçmak mümkün değildi.",
    },
    paragraphs: [
      {
        id: "p4-trt-1",
        text: "İlk iki soruda birbirlerini yoklamışlardı ama sıra son soruya geldiğinde şaka bitti. Mira dizlerini kendine çekip sordu: 'Bu gece saat tam 03:14'te bana yazmadan önce sildiğin o ilk cümle neydi?'",
        comments: [
          {
            id: "c-411",
            username: "@soruya_bak",
            timestamp: "03:39",
            text: "TAM KALBİNDEN VURDU!! Sildiği mesajı sordu kaçacak yerin yok Aras Bey!! 🎯🔥",
            likes: 1420,
          },
        ],
      },
      {
        id: "p4-trt-2",
        text: "Aras birkaç saniye sessiz kaldı, sonra kaçmak yerine bir adım yaklaştı: 'Sadece ışığın yanıyor mu diye sokağında beklediğimi yazmıştım. Çünkü seninle kavgalıyken bile iyi olduğundan emin olmadan uyuyamıyorum.'",
        comments: [
          {
            id: "c-412",
            username: "@eridim_bittim",
            timestamp: "03:40",
            text: "'Seninle kavgalıyken bile iyi olduğundan emin olmadan uyuyamıyorum...' KİTABI KAPATIP DUVARA BAKACAĞIM ŞİMDİ 🥺",
            likes: 1650,
          },
        ],
      },
    ],
    caughtConfessionBonus: {
      minCaughtRequired: 2,
      bonusText:
        "★ [Yakalanan İtiraf Etkisi]: Mira hafifçe tebessüm etti; Aras'ın tek kelime bile çarpıtmadan, az önce ekranda silinen cümlenin birebir aynısını itiraf etmesi kalbindeki son kilidi de kırmıştı.",
    },
    ghostMoment: {
      id: "ghost-act4-trt",
      senderName: "Mira (Sıra Kendi Cevabına Geldiğinde)",
      timeLabel: "03:41",
      deletedConfession:
        "O ışığı iki haftadır her gece belki sokaktan geçersin diye açık bırakıyordum.",
      actuallySentText: "Benim son sorum da... Aslında cevabımı aldım.",
      marginComments: [
        {
          id: "c-g411",
          username: "@gece_lambasi",
          timestamp: "03:41",
          text: "IŞIĞI ONUN İÇİN AÇIK BIRAKIYORMUŞ 😭 İkiniz birbirinizin ruh ikizisiniz net!",
          likes: 940,
        },
      ],
    },
    crossroadsPrompt:
      "Perde 4 Kararı · Tüm maskeler düştü! 5. Perdeyi hangi atmosferde açalım?",
    choices: [
      {
        id: "c4-trt-highway",
        badge: "Deli Dolu Sabah",
        label:
          "Bu dürüstlüğü kutlamak için gecenin dördünde açık çorbacı/sahil büfesi aramaya yola çıkarlar!",
        moodTheme: "emerald-chaos",
        immediateReactionParagraph:
          "Ağır duygusal gerilim yerini kahkahalara bıraktı; gecenin dördünde şehrin en güzel kaos ikilisi yeniden iş başındaydı.",
        nextNodeId: "act5-runaway-highway",
      },
      {
        id: "c4-trt-rooftop",
        badge: "Şafak Terası",
        label:
          "Gökyüzü lacivertten kızıla dönerken çatı terasına çıkıp yeni bir başlangıç konuşması yaparlar.",
        moodTheme: "crimson-tension",
        immediateReactionParagraph:
          "Sabahın ilk serin rüzgarı yüzlerine vurduğunda çatı terasında ikisinden başka kimse yoktu.",
        nextNodeId: "act5-dawn-rooftop",
      },
      {
        id: "c4-trt-canvas",
        badge: "İmzalı Söz",
        label:
          "Söyledikleri gerçekleri unutmamak için eskiz defterinin arkasına kendi kurallarını yazıp çizmeye otururlar.",
        moodTheme: "gold-confession",
        immediateReactionParagraph:
          "Defterin boş bir sayfası açıldı; bu kez hiçbir satır silinmemek üzere yazılıyordu.",
        nextNodeId: "act5-canvas-promise",
      },
    ],
  },

  // =========================================================================
  // PERDE 4 — DAL C: TEK KULAKLIK & ORTAK ŞARKI (act4-sharedmusic)
  // =========================================================================
  "act4-sharedmusic": {
    id: "act4-sharedmusic",
    actNumber: 4,
    chapterTitle: "Perde IV · Tek Kulaklığın İki Ucundaki Kalp",
    timeStamp: "03:39 · Aynı Melodinin İçinde",
    bridgeByPreviousNode: {
      "act3-nightdrive":
        "Sahil kenarındaki arabada, buğulu camdan süzülen far ışıkları eşliğinde tek kulaklığın kablosu ikisini birbirine bağlamıştı.",
      "act3-blackout":
        "Elektriği kesik karanlık odada, telefonun son şarjıyla çalan şarkı mum ışığından daha sıcak bir sığınak kurmuştu.",
      "act3-sketchbook":
        "Eskiz defterindeki portrenin karşısında, resmi çizerken dinlenen o şarkıyı şimdi yan yana dinliyorlardı.",
    },
    paragraphs: [
      {
        id: "p4-mus-1",
        text: "Kablolu kulaklık kısa olduğu için başları ister istemez birbirine yaslanmıştı. Şarkının sözsüz piyano geçişinde Mira, Aras'ın nefesinin yavaşladığını ve haftalardır ilk kez omuzlarındaki o gerginliğin çözüldüğünü fark etti.",
        comments: [
          {
            id: "c-421",
            username: "@kablolu_kulaklik",
            timestamp: "03:39",
            text: "Bluetooth kulaklıklar çıktığından beri şu kabloyla mecburi yakınlaşma romantizmini özlemiştik be!! 🎧✨",
            likes: 1150,
          },
        ],
      },
      {
        id: "p4-mus-2",
        text: "'Kalabalığın içinde herkes aynı anda konuşuyor gibi geliyor bazen,' dedi Aras çok kısık bir sesle. 'Sadece senin yanındayken kafamın içindeki o uğultu susuyor Mira.'",
        comments: [
          {
            id: "c-422",
            username: "@sessiz_siginak",
            timestamp: "03:41",
            text: "Bütün gürültünün sustuğu tek kişi olmak... Bundan daha büyük bir sevgi tanımı yok.",
            likes: 1310,
          },
        ],
      },
    ],
    caughtConfessionBonus: {
      minCaughtRequired: 2,
      bonusText:
        "★ [Yakalanan İtiraf Etkisi]: Mira elini kaldırıp kulaklığın kablosuna dokundu; bu gece yakaladığı tüm o silinmiş taslakların aslında tek bir cümleye çıktığını artık biliyordu: İkisi de birbirinin eviydi.",
    },
    ghostMoment: {
      id: "ghost-act4-mus",
      senderName: "Aras (Şarkı Biterken Çalma Listesi Başlığı)",
      timeLabel: "03:42",
      deletedConfession: "03:14 — Yalnızca Mira'nın Yanında Uyuyabilenler İçin",
      actuallySentText: "Gece Listesi #4",
      marginComments: [
        {
          id: "c-g421",
          username: "@playlist_avcisi",
          timestamp: "03:42",
          text: "SPOTIFY LİSTE İSMİNİ DEĞİŞTİRİRKEN YAKALANDI HAHAHAH ÇOK TATLI 😭💚",
          likes: 905,
        },
      ],
    },
    crossroadsPrompt:
      "Perde 4 Kararı · Şarkı bitti, gökyüzü ağarmaya başlıyor. Son perdeye nasıl geçilsin?",
    choices: [
      {
        id: "c4-mus-canvas",
        badge: "Şafak Eskizi",
        label:
          "Şarkının bıraktığı hisle defteri açıp aynı sayfaya birlikte bir zambak ve gece göğü çizerler.",
        moodTheme: "gold-confession",
        immediateReactionParagraph:
          "Mira kalemi tuttu, Aras ise zümrüt rengi boyayı seçti; gecenin izi kağıda mühürleniyordu.",
        nextNodeId: "act5-canvas-promise",
      },
      {
        id: "c4-mus-rooftop",
        badge: "İlk Gün Işığı",
        label:
          "Kulaklığı çıkarmadan çatıya çıkıp şehrin uyanışını en yüksek noktadan birlikte izlerler.",
        moodTheme: "crimson-tension",
        immediateReactionParagraph:
          "Merdivenleri yan yana çıktıklarında doğu ufkunda ince altın bir çizgi belirmeye başlamıştı.",
        nextNodeId: "act5-dawn-rooftop",
      },
      {
        id: "c4-mus-highway",
        badge: "Son Sürat Şafak",
        label:
          "'Şarkıyı hoparlöre verip deniz kıyısına kadar sürelim!' diyerek sabah rüzgarına karışırlar.",
        moodTheme: "emerald-chaos",
        immediateReactionParagraph:
          "Camları yarıya kadar indirip müziğin sesini açtıklarında bütün şehir henüz uykudaydı.",
        nextNodeId: "act5-runaway-highway",
      },
    ],
  },

  // =========================================================================
  // PERDE 5 (FİNAL PERDESİ A): ŞAFAK TERASI (act5-dawn-rooftop)
  // =========================================================================
  "act5-dawn-rooftop": {
    id: "act5-dawn-rooftop",
    actNumber: 5,
    chapterTitle: "Perde V · Çatı Kenarında Söylenen Son Söz",
    timeStamp: "03:48 · Şafak Kızıla Dönerken",
    bridgeByPreviousNode: {
      "act4-phonecall":
        "Telefonları uçak modunda ceplerinde unutulmuşken, aralarına girmeye çalışan herkes artık aşağıdaki şehrin gerisinde kalmıştı.",
      "act4-truthgame":
        "Doğruluk oyununda dökülen bütün sırların hafifliğiyle çatı korkuluklarına yaslandılar.",
      "act4-sharedmusic":
        "Paylaştıkları tek kulaklıktaki son nota da sustuğunda, çatıdaki sabah rüzgarı kendi melodisini başlattı.",
    },
    paragraphs: [
      {
        id: "p5-roof-1",
        text: "Islak betonun üzerinden yükselen sabah sisi şehri sarmıştı. Aras cebinden çıkardığı telefonu Mira'ya uzattı; ekranda yeni açılmış boş bir mesaj kutusu vardı. 'Artık silmek yok,' dedi. 'Ne yazacaksak yüz yüze, silmeden bırakacağız.'",
        comments: [
          {
            id: "c-501",
            username: "@final_heyecani",
            timestamp: "03:48",
            text: "'ARTIK SİLMEK YOK' DEDİ!! 1. Perdeden 5. Perdeye karakter gelişimine bak ağlıyorum 😭🔥",
            likes: 1580,
          },
        ],
      },
    ],
    ghostMoment: {
      id: "ghost-act5-roof",
      senderName: "Aras & Mira (Silinmeyen Son Taslak)",
      timeLabel: "03:49",
      deletedConfession:
        "Bundan sonraki her 03:14'te nerede olursan ol, kapını çalacak ilk kişi yine ben olacağım.",
      actuallySentText:
        "Bundan sonraki her 03:14'te nerede olursan ol, yanındayım.",
      marginComments: [
        {
          id: "c-g501",
          username: "@mutlu_son",
          timestamp: "03:50",
          text: "BU SEFER SOĞUK YAPMADI GERÇEĞİNİ GÖNDERDİ KAZANDIK ARKADAŞLAR!! 🏆💚",
          likes: 1890,
        },
      ],
    },
    crossroadsPrompt:
      "5. Perde Büyük Final Kararı · Hikayeyi hangi sonla mühürlüyorsun?",
    choices: [
      {
        id: "c5-roof-end1",
        badge: "Final #1 · Romantik Mühür",
        label:
          "Yağmur yeniden çiselerken tek şemsiyenin altında birbirlerine söz verip şafağı karşılarlar.",
        moodTheme: "crimson-tension",
        immediateReactionParagraph: "Gece yarısı başlayan fırtına, şafak vakti ömürlük bir sığınağa dönüştü.",
        endingId: "ending-crimson-umbrella",
      },
      {
        id: "c5-roof-end5",
        badge: "Final #5 · Komik Yakalanış",
        label:
          "Tam en sinematik anda çatıya çamaşır asmaya çıkan üst kat teyzesine yakalanıp gülerek merdivenlerden kaçarlar!",
        moodTheme: "emerald-chaos",
        immediateReactionParagraph: "Elinde mandal sepetiyle bakan teyzeyi görünce ikisi de kahkahalarını tutamayıp merdivenlere koştu!",
        endingId: "ending-caught-neighbors",
      },
    ],
  },

  // =========================================================================
  // PERDE 5 (FİNAL PERDESİ B): SABAHA KARŞI OTOBAN KAÇAMAĞI (act5-runaway-highway)
  // =========================================================================
  "act5-runaway-highway": {
    id: "act5-runaway-highway",
    actNumber: 5,
    chapterTitle: "Perde V · Şehri Arkada Bırakan 04:00 Virajı",
    timeStamp: "03:52 · Deniz Feneri Yamacı",
    bridgeByPreviousNode: {
      "act4-phonecall":
        "Dış dünyayı uçak moduna alıp gaza bastıklarında hiç kimsenin onları bulamayacağı kıyı tepesine ulaştılar.",
      "act4-truthgame":
        "Doğruluk düellosunun ardından soluğu kıyıdaki yirmi dört saat açık büfede alıp iki buz gibi Fanta açtılar!",
      "act4-sharedmusic":
        "Hoparlörden yükselen şarkı eşliğinde boş otoyolu aşıp deniz fenerinin baktığı yamaca park ettiler.",
    },
    paragraphs: [
      {
        id: "p5-hwy-1",
        text: "Arabanın kaputuna yan yana oturduklarında karşılarında uyanmakta olan uçsuz bucaksız deniz vardı. Uyku sersemliği, gece boyu süren inatlaşma ve tutulan nefesler yerini tarifsiz bir özgürlük hissine bırakmıştı.",
        comments: [
          {
            id: "c-511",
            username: "@yol_hikayesi",
            timestamp: "03:52",
            text: "Araba kaputunda gün doğumu + buz gibi içecek + suç ortaklığı = Hayalimdeki tek senaryo 🌅🚗",
            likes: 1320,
          },
        ],
      },
    ],
    ghostMoment: {
      id: "ghost-act5-hwy",
      senderName: "Mira (Ufuktaki İlk Güneş Işığında)",
      timeLabel: "03:54",
      deletedConfession:
        "Seninle kavga etmek bile başkasıyla sakin bir hayat yaşamaktan bin kat daha güzel.",
      actuallySentText: "Yarın bütün gün uyuyacağız ama her saniyesine değdi.",
      marginComments: [
        {
          id: "c-g511",
          username: "@kaos_cifti",
          timestamp: "03:55",
          text: "Sildiği cümle o kadar doğru ki... En sevdiğim kaos çifti oldunuz resmen!",
          likes: 1105,
        },
      ],
    },
    crossroadsPrompt:
      "5. Perde Büyük Final Kararı · Bu yolculuk nasıl mühürlensin?",
    choices: [
      {
        id: "c5-hwy-end4",
        badge: "Final #4 · Özgürlük Ufku",
        label:
          "Dönüş yoluna girmek yerine haritadan rastgele bir sahil kasabası seçip sabah kahvaltısına oraya sürerler!",
        moodTheme: "crimson-tension",
        immediateReactionParagraph: "Direksiyon geri dönüş kavşağını pas geçti; önlerinde sadece açık yol vardı.",
        endingId: "ending-highway-dawn",
      },
      {
        id: "c5-hwy-end2",
        badge: "Final #2 · Suç Ortakları",
        label:
          "Kaputun üzerinde teneke kutuları tokuşturup 'Bundan sonra küsmek yasak, kaos serbest' anlaşması yaparlar!",
        moodTheme: "emerald-chaos",
        immediateReactionParagraph: "Teneke kutuların 'çın' sesi şafak rüzgarına karıştı; anlaşma resmen yürürlüğe girdi.",
        endingId: "ending-chaos-partners",
      },
    ],
  },

  // =========================================================================
  // PERDE 5 (FİNAL PERDESİ C): ORTAK TUVAL & ESKİZ YEMİNİ (act5-canvas-promise)
  // =========================================================================
  "act5-canvas-promise": {
    id: "act5-canvas-promise",
    actNumber: 5,
    chapterTitle: "Perde V · Silinmeyen Çizgiler ve Ortak İmza",
    timeStamp: "03:50 · Şafak Işığında Atölye",
    bridgeByPreviousNode: {
      "act4-phonecall":
        "Sergi gerginliğini tamamen geride bırakıp ellerine fırçaları aldıklarında, kelimelerden çok daha dürüst bir dil konuşmaya başladılar.",
      "act4-truthgame":
        "Doğruluk oyununda söylenen her cümle, açtıkları yeni eskiz sayfasında birer sembole dönüştü.",
      "act4-sharedmusic":
        "Dinledikleri şarkının ritmi hâlâ kulaklarındayken aynı kağıdın iki ucundan çizmeye başladılar.",
    },
    paragraphs: [
      {
        id: "p5-cnv-1",
        text: "Sabahın ilk altın ışığı pencereden süzülüp kağıdın üzerine düştüğünde çizim tamamlanmıştı: Karanlığın içinden açan zümrüt bir gece zambağı ve kenarında yan yana atılmış iki küçük paraf.",
        comments: [
          {
            id: "c-521",
            username: "@gece_zambagi",
            timestamp: "03:51",
            text: "GECE ZAMBAĞI DETAYI!! Bütün siteyle birbirine bağlandı tüylerim diken diken oldu 💚🌸",
            likes: 1740,
          },
        ],
      },
    ],
    ghostMoment: {
      id: "ghost-act5-cnv",
      senderName: "Sayfanın Arkasına Yazılan Not",
      timeLabel: "03:53",
      deletedConfession:
        "Yıllar geçse de bu defteri her açtığında senin yanında olduğumu hatırla.",
      actuallySentText: "03:14 — Silinmeyen Nüsha #01.",
      marginComments: [
        {
          id: "c-g521",
          username: "@edebi_final",
          timestamp: "03:54",
          text: "'Silinmeyen Nüsha #01'... Şiir gibi bitti yemin ederim.",
          likes: 1490,
        },
      ],
    },
    crossroadsPrompt:
      "5. Perde Büyük Final Kararı · Bu sanatsal geceyi hangi sonla taçlandıralım?",
    choices: [
      {
        id: "c5-cnv-end3",
        badge: "Final #3 · İmzalı Portre",
        label:
          "Tabloyu atölyenin en görünür yerine asıp yorgunluktan omuz omuza uyuyakalırlar.",
        moodTheme: "gold-confession",
        immediateReactionParagraph: "Güneş atölyeyi ısıtırken ikisi de haftalar sonra ilk kez huzurla uykuya daldı.",
        endingId: "ending-gold-portrait",
      },
      {
        id: "c5-cnv-end6",
        badge: "Final #6 · Silinen Mesajlar Arşivi",
        label:
          "Gece boyunca yazıp sildikleri tüm itirafları yüksek sesle birbirlerine okuyup gizli bir zaman kapsülü zarfına mühürlerler.",
        moodTheme: "gold-confession",
        immediateReactionParagraph: "Gönderilmeyen tek bir cümle bile karanlıkta kalmadı; hepsi zarfa mühürlendi.",
        endingId: "ending-unsent-truth",
      },
    ],
  },
};

export const ALL_STORY_0314_NODES: Record<StoryNodeId, BranchingStoryNode> = {
  ...STORY_0314_PART1_NODES,
  ...STORY_0314_PART2_NODES,
} as Record<StoryNodeId, BranchingStoryNode>;

export const STORY_0314_ENDINGS: Record<StoryEndingId, StoryEndingDefinition> =
  {
    "ending-crimson-umbrella": {
      id: "ending-crimson-umbrella",
      endingNumber: 1,
      badge: "FİNAL #1 · YAĞMURLU ŞAFAK YEMİNİ",
      title: "Tek Şemsiyenin Altında Başlayan Sabah",
      moodTheme: "crimson-tension",
      epilogueParagraphs: [
        "Saat 03:14'te tek bir bildirim ışığıyla başlayan gece, çatı terasında yeniden çiseleyen şafak yağmurunun altında tamamlandı. Bu kez ne Mira şemsiyeyi geri çekti ne de Aras 'yoldan geçiyordum' bahanesinin arkasına sığındı.",
        "Telefonlarındaki 'yazıyor...' gerilimi sonsuza dek bitti; çünkü artık söyleyecekleri her cümleyi aralarında tek bir adım bile bırakmadan yüz yüze kuruyorlardı.",
      ],
      coverTitle: "ÇIKMAZ SOKAKTA SAAT 03:14",
      coverSubtitle: "Yirmi dakika yağmurda bekleyenlerin silinmeyen hikayesi.",
      finalFriendComment: {
        id: "end-c1",
        username: "★ Hediye Sahibinin Notu",
        timestamp: "Final #1",
        text: "En romantik ve klasik gece yarısı yüzleşmesi sonuna ulaştın! Şimdi üstten kendi özel kitap kapağını indirebilir veya önceki perdelerdeki seçimlerini değiştirip diğer 5 farklı sonu keşfedebilirsin!",
        likes: 1000,
        isFriendSecretNote: true,
      },
    },
    "ending-chaos-partners": {
      id: "ending-chaos-partners",
      endingNumber: 2,
      badge: "FİNAL #2 · EFSANEVİ SUÇ ORTAKLARI",
      title: "Küsmek Yasak, Gece Kaosu Serbest!",
      moodTheme: "emerald-chaos",
      epilogueParagraphs: [
        "Mavi tık savaşları, atılan sigortalar ve sabaha karşı yapılan kaçamak sürüşün sonunda ikisi de kabul etti: Onlar sakin ve sıradan klişelerin insanı değildi.",
        "Deniz feneri yamacında tokuşturdukları buz gibi kutularla kendi anayasalarını yazdılar: Bir daha ne olursa olsun iki hafta susmak yasaktı — en kötü ihtimalle gecenin üçünde cam tıklatılacaktı!",
      ],
      coverTitle: "MAVİ TIK & GECE KAOSU",
      coverSubtitle: "Saat 03:14'te görüldü atanların sabaha karşı kurduğu ittifak.",
      finalFriendComment: {
        id: "end-c2",
        username: "★ Hediye Sahibinin Notu",
        timestamp: "Final #2",
        text: "Tam senin enerjine yakışan eğlenceli kaos sonunu açtın! Bakalım diğer 5 gizli sonu da bulabilecek misin?",
        likes: 1000,
        isFriendSecretNote: true,
      },
    },
    "ending-gold-portrait": {
      id: "ending-gold-portrait",
      endingNumber: 3,
      badge: "FİNAL #3 · ATÖLYEDEKİ İMZALI PORTRE",
      title: "Çizgilerin Söylediği Hakikat",
      moodTheme: "gold-confession",
      epilogueParagraphs: [
        "Kelimelerin yetersiz kaldığı her yerde kömür kalem ve zümrüt boya konuştu. Atölyenin başköşesine asılan ortak tablo, o gecenin sessiz şahidi oldu.",
        "Haftalar sonra açılan sergide herkes o tablonun önünden ayrılmazken, sağ alt köşedeki '03:14' parafının sırrını yalnızca ikisi biliyordu.",
      ],
      coverTitle: "03:14 · SİLİNMEYEN PORTRE",
      coverSubtitle: "Bir insanı ancak onu ezberleyen biri böyle çizebilirdi.",
      finalFriendComment: {
        id: "end-c3",
        username: "★ Hediye Sahibinin Notu",
        timestamp: "Final #3",
        text: "Sanatçı ruhuna en çok yakışan şiirsel atölye sonuna ulaştın! Kitap kapağın bu sona özel güncellendi.",
        likes: 1000,
        isFriendSecretNote: true,
      },
    },
    "ending-highway-dawn": {
      id: "ending-highway-dawn",
      endingNumber: 4,
      badge: "FİNAL #4 · AÇIK OTOBAN KAÇIŞI",
      title: "Haritasız Sabah Yolculuğu",
      moodTheme: "crimson-tension",
      epilogueParagraphs: [
        "Geri dönüş kavşağını bilerek kaçırdıkları o sabah, şehir arkalarında küçülürken radyoda en sevdikleri şarkı çalıyordu. Torpidodaki o kayıp çizim kalemi nihayet sahibinin elindeydi.",
        "Sabah yedide vardıkları küçük kıyı kasabasında kimse onları tanımıyordu; her şeye sıfırdan başlamak için önlerinde koca bir gün vardı.",
      ],
      coverTitle: "SON KAVŞAKTA GÜN DOĞUMU",
      coverSubtitle: "Saat 04:00 otoyolunda geride bırakılan bütün duvarlar.",
      finalFriendComment: {
        id: "end-c4",
        username: "★ Hediye Sahibinin Notu",
        timestamp: "Final #4",
        text: "Özgürlük dolu yol hikayesi sonunu açtın! İstediğin perdeden seçimi değiştirerek bambaşka rotaları da deneyebilirsin.",
        likes: 1000,
        isFriendSecretNote: true,
      },
    },
    "ending-caught-neighbors": {
      id: "ending-caught-neighbors",
      endingNumber: 5,
      badge: "FİNAL #5 · TERS KÖŞE KOMŞU BASKINI",
      title: "Mandal Sepeti ve Tutulamayan Kahkaha",
      moodTheme: "emerald-chaos",
      epilogueParagraphs: [
        "Dünyanın en dramatik çatı sahnesi yaşanmak üzereyken, sabah beşte halı silkelemeye çıkan üst kat komşusunun 'Sizin bu saatte ne işiniz var bakayım orada?!' sesiyle bütün ciddiyet yerle bir oldu.",
        "Merdivenlerden el ele iki çocuk gibi kaçarken attıkları kahkaha, aralarındaki son kırgınlık kırıntısını bile silip süpürdü.",
      ],
      coverTitle: "ÇATI KATINDA SUÇÜSTÜ",
      coverSubtitle: "En romantik sahneyi bile kahkahaya çevirenlerin hikayesi.",
      finalFriendComment: {
        id: "end-c5",
        username: "★ Hediye Sahibinin Notu",
        timestamp: "Final #5",
        text: "Klişe yıkıcı komedi finalini buldun! Gülerek biten hikayeler her zaman en gerçek olanlardır.",
        likes: 1000,
        isFriendSecretNote: true,
      },
    },
    "ending-unsent-truth": {
      id: "ending-unsent-truth",
      endingNumber: 6,
      badge: "FİNAL #6 · GÖNDERİLMEYEN İTİRAFLAR KAPSÜLÜ",
      title: "Zaman Kapsülüne Mühürlenen Gece",
      moodTheme: "gold-confession",
      epilogueParagraphs: [
        "O gece telefon ekranında harf harf yazılıp korkudan silinen her bir cümleyi kağıda döktüler ve koyu yeşil bir zarfın içine mühürlediler: 'Bir sonraki 1 Ocak gecesi birlikte açılmak üzere.'",
        "Artık saklanan hiçbir taslak, yutulan hiçbir söz kalmamıştı; saat 03:14 onların takviminde yepyeni bir başlangıcın saati oldu.",
      ],
      coverTitle: "SİLİNEN SATIRLAR ARŞİVİ",
      coverSubtitle: "Gönderilmeyen her itiraf, doğru gecede sahibini bulur.",
      finalFriendComment: {
        id: "end-c6",
        username: "★ Hediye Sahibinin Notu",
        timestamp: "Final #6",
        text: "6. Özel Zaman Kapsülü sonuna ulaştın! Tıpkı senin sığınağındaki kozalar gibi ömürlük bir final oldu.",
        likes: 1000,
        isFriendSecretNote: true,
      },
    },
  };
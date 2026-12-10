import type { BranchingStoryNode } from "./story0314Types";

export const STORY_0314_PART1_NODES: Record<string, BranchingStoryNode> = {
  // =========================================================================
  // PERDE 1 (03:14) — BAŞLANGIÇ DÜĞÜMÜ
  // =========================================================================
  "act1-root": {
    id: "act1-root",
    actNumber: 1,
    chapterTitle: "Perde I · Gece Yarısı Çevrimiçi",
    timeStamp: "03:14 · Yağmur Durduktan Hemen Sonra",
    paragraphs: [
      {
        id: "p1-root-1",
        text: "Saat tam 03:14'tü. Masanın üzerindeki soğumuş kupanın yanında duran telefon, iki haftalık inatçı sessizliği bozarak karanlık odayı soluk yeşil bir bildirim ışığıyla aydınlattı. Mira uzanıp ekrana baktığında kalbinin kaburgalarına çarptığını hissetti.",
        comments: [
          {
            id: "c-101",
            username: "@uykusuz_okur34",
            timestamp: "03:14",
            text: "İKİ HAFTA KONUŞMAYIP SAAT 03:14'TE YAZMAK MI?? Kaos kokusu alıyorum hazır mıyız!! 😭🔥",
            likes: 842,
          },
          {
            id: "c-102",
            username: "★ Hediye Sahibinin Notu",
            timestamp: "Özel Satır Arası",
            text: "Buradaki her seçimin hikayeyi bambaşka bir mekana ve sona götürecek. Bakalım 5 perdenin sonunda hangi sonu yazacaksın!",
            likes: 999,
            isFriendSecretNote: true,
          },
        ],
      },
      {
        id: "p1-root-2",
        text: "Sohbet ekranının en üstünde o sinir bozucu küçük kelimeler belirdi: Aras yazıyor... Üç saniye geçti. Durdu. Çevrimiçi. Sonra tekrar yazıyor... Sanki ekranın diğer ucundaki kişi kelimelerle kavga ediyordu.",
        comments: [
          {
            id: "c-103",
            username: "@gece_vardiyasi",
            timestamp: "03:15",
            text: "Şu 'yazıyor... çevrimiçi... yazıyor...' sekansı modern çağın en büyük psikolojik gerilimidir net.",
            likes: 615,
          },
        ],
      },
    ],
    ghostMoment: {
      id: "ghost-act1",
      senderName: "Aras",
      timeLabel: "03:14",
      deletedConfession:
        "Pencerenin önünden çekil artık Mira... Yirmi dakikadır sokağın karşısında ıslanırken sadece odanın ışığı hâlâ yanıyor mu diye bakmaya geldim.",
      actuallySentText: "Bu saatte hâlâ uyumamış olman çok saçma.",
      marginComments: [
        {
          id: "c-g101",
          username: "@klise_avcisi",
          timestamp: "03:15",
          text: "YİRMİ DAKİKADIR AŞAĞIDA BEKLİYORMUŞ BİR DE SİLİP 'UYUMAMIŞ OLMAN SAÇMA' YAZDI KAFAYI YİYECEĞİM 💀",
          likes: 1120,
        },
      ],
    },
    crossroadsPrompt:
      "Perde 1 Kararı · Kalem Sende: Mira bu mesaja nasıl karşılık versin?",
    choices: [
      {
        id: "c1-to-umbrella",
        badge: "Yüzleşme Rotası",
        label:
          "Perdeyi aralayıp Aras'ı sokak lambasının altında yakalar; tek bir siyah şemsiye kapıp aşağı iner.",
        moodTheme: "crimson-tension",
        immediateReactionParagraph:
          "Mira mesaja tek harf bile yazmadı. Perdeyi araladığında sokak lambasının altındaki ıslak silüetle göz göze geldi; kapının yanındaki siyah şemsiyeyi kaptığı gibi merdivenlere yöneldi.",
        nextNodeId: "act2-umbrella",
      },
      {
        id: "c1-to-terrace",
        badge: "Kaos & Mavi Tık Rotası",
        label:
          "Mesaja 'görüldü' (mavi tık) atıp mutfağa sıcak çikolata yapmaya gider; Aras'ın sabrını test eder.",
        moodTheme: "emerald-chaos",
        immediateReactionParagraph:
          "Mira mesajı açtı, mavi tıkın yanmasını izledi ve telefonu yüzüstü kapatıp mutfağa yürüdü. Eğer aşağıdaysa, o gururlu inadıyla kesinlikle bir delilik yapacaktı.",
        nextNodeId: "act2-terrace",
      },
      {
        id: "c1-to-attic",
        badge: "Sessiz Sığınak Rotası",
        label:
          "Cevap yazmak yerine apartmanın dış kapı otomatiğine basar ve çatı katındaki resim atölyesine çıkar.",
        moodTheme: "gold-confession",
        immediateReactionParagraph:
          "Ekran boş kaldı; onun yerine apartman boşluğunda dış kapı kilidinin açıldığını haber veren o tok metalik 'klik' sesi yankılandı. Mira elinde kupasıyla üst kattaki cam tavanlı atölyeye çıktı.",
        nextNodeId: "act2-attic",
      },
    ],
  },

  // =========================================================================
  // PERDE 2 — DAL A: SOKAK LAMBASI & TEK ŞEMSİYE (act2-umbrella)
  // =========================================================================
  "act2-umbrella": {
    id: "act2-umbrella",
    actNumber: 2,
    chapterTitle: "Perde II · Tek Şemsiyenin Altındaki İki İnatçı",
    timeStamp: "03:20 · Islak Kaldırım Kenarı",
    paragraphs: [
      {
        id: "p2-umb-1",
        text: "Apartman kapısı açıldığında rüzgar yeniden çiseleyen yağmuru yüzlerine savurdu. Aras, başının üzerine uzanan siyah şemsiyeyi görünce şaşkınlıkla duraksadı; ıslak saçlarından süzülen bir damla ceketinin yakasına düştü.",
        comments: [
          {
            id: "c-201",
            username: "@yagmur_romantigi",
            timestamp: "03:20",
            text: "Tek şemsiye klişesi mi?? EVET LÜTFEN SONUNA KADAR RAZIYIM ☔🖤",
            likes: 734,
          },
        ],
      },
      {
        id: "p2-umb-2",
        text: "'Yoldan geçiyordum,' dedi Aras, gecenin üçünde çıkmaz bir sokakta sanki çok mantıklı bir açıklamaymış gibi. Mira şemsiyeyi bilerek iki santim kendine doğru çekti: 'Çıkmaz sokaktan mı geçiyordun Aras?'",
        comments: [
          {
            id: "c-202",
            username: "@laf_sokma_sanati",
            timestamp: "03:21",
            text: "ÇIKMAZ SOKAKTAN MI GEÇİYORDUN HAHAHAH Aras.exe çalışmayı durdurdu 💀",
            likes: 912,
          },
        ],
      },
    ],
    ghostMoment: {
      id: "ghost-act2-umb",
      senderName: "Mira (Söylemek Üzereyken Yuttuğu Cümle)",
      timeLabel: "03:21",
      deletedConfession:
        "İki haftadır her gece o pencereden sokağın köşesine bakıyordum zaten, iyi ki geldin.",
      actuallySentText: "Üşümüşsün, ellerin buz gibi olmuş.",
      marginComments: [
        {
          id: "c-g201",
          username: "@kalp_ritmi",
          timestamp: "03:22",
          text: "ELİNİ TUTTU DEMEK Kİ NEREDEN BİLİYORSUN BUZ GİBİ OLDUĞUNU MİRA HANIM 👀",
          likes: 688,
        },
      ],
    },
    crossroadsPrompt:
      "Perde 2 Kararı · Rüzgar şiddetleniyor, şimdi nereye geçsinler?",
    choices: [
      {
        id: "c2-umb-drive",
        badge: "Gece Sürüşü",
        label:
          "Aras'ın sokağın başında bekleyen buğulu arabasına binip kaloriferi açarak sahil yoluna sürerler.",
        moodTheme: "crimson-tension",
        immediateReactionParagraph:
          "Şemsiye rüzgarda ters dönme tehlikesi geçirince Aras arabanın kilidini açtı. İkisi de kendilerini sıcak kabine attığında dışarıdaki dünya buğulu camların ardında kaldı.",
        nextNodeId: "act3-nightdrive",
      },
      {
        id: "c2-umb-blackout",
        badge: "Karanlık Koridor",
        label:
          "Islanmamak için apartmandan içeri girerler ama tam o anda şimşek çakar ve tüm mahallenin elektriği kesilir!",
        moodTheme: "emerald-chaos",
        immediateReactionParagraph:
          "Merdivenlerin ilk basamağına adım attıkları saniye dışarıda gök gürledi ve sokak lambaları dahil bütün mahalle bir anda zifiri karanlığa gömüldü.",
        nextNodeId: "act3-blackout",
      },
      {
        id: "c2-umb-sketch",
        badge: "Düşen Kanıt",
        label:
          "Aras ıslak ceketini silkelerken iç cebinden katlanmış bir eskiz kağıdı kaldırıma düşer; Mira kağıdı alır.",
        moodTheme: "gold-confession",
        immediateReactionParagraph:
          "Aras uzanıp almak istedi ama Mira daha hızlıydı. Kaldırıma düşmeden yakaladığı kalın dokulu kağıdın köşesini gördüğü an nefesini tuttu.",
        nextNodeId: "act3-sketchbook",
      },
    ],
  },

  // =========================================================================
  // PERDE 2 — DAL B: MAVİ TIK & MUTFAK / TERAS KAOSU (act2-terrace)
  // =========================================================================
  "act2-terrace": {
    id: "act2-terrace",
    actNumber: 2,
    chapterTitle: "Perde II · Mavi Tık İntikamı ve Teras Camı",
    timeStamp: "03:21 · Mutfak Tezgâhı",
    paragraphs: [
      {
        id: "p2-ter-1",
        text: "Mira süt cezvesini ocağa koyarken telefon tezgâhın üzerinde art arda dört kez titredi: 'Görüldü mü?', 'Cidden görüldü mü attın?', 'Mira şaka yapma', 'İyi, sen bilirsin.' Mira keyifle gülümseyip kupaya kakao ekledi.",
        comments: [
          {
            id: "c-211",
            username: "@kaos_kralicesi",
            timestamp: "03:21",
            text: "'İyi, sen bilirsin' yazan erkek 45 saniye sonra kapıda biter YAZIN BUNU BİR KENARA 😂🍿",
            likes: 1045,
          },
        ],
      },
      {
        id: "p2-ter-2",
        text: "Tam bir dakika sonra kapı zili değil, mutfağın yangın merdivenine açılan teras camı tıklatıldı! Aras, sırılsıklam ceketiyle korkuluğa tutunmuş, camın arkasından kaşlarını çatarak içerideki sıcak çikolataya bakıyordu.",
        comments: [
          {
            id: "c-212",
            username: "@wattpad_veterani",
            timestamp: "03:22",
            text: "YANGIN MERDİVENİNDEN CAMI TIKLATMAK MI?! Klasiğin şahı geldi aç camı kız düşecek çocuk 😭",
            likes: 876,
          },
        ],
      },
    ],
    ghostMoment: {
      id: "ghost-act2-ter",
      senderName: "Aras (Cam Açılırken Mırıldandığı)",
      timeLabel: "03:22",
      deletedConfession:
        "Beni görmezden gelmene bile razıyım ama tek kelime etmeden uzak kalmana dayanamıyorum.",
      actuallySentText: "O kupanın ikincisi yoksa cidden bozuşuruz.",
      marginComments: [
        {
          id: "c-g211",
          username: "@kakao_canavari",
          timestamp: "03:23",
          text: "Romantik itirafı yutup sıcak çikolata dilenmesi peki hahaha tam bunlar ya!",
          likes: 654,
        },
      ],
    },
    crossroadsPrompt:
      "Perde 2 Kararı · Aras terastan mutfağa girdi, gecenin devamı nereye evrilsin?",
    choices: [
      {
        id: "c2-ter-blackout",
        badge: "Sigorta Kaosu",
        label:
          "İkinci kupa için hem kahve makinesini hem su ısıtıcısını aynı anda çalıştırınca tüm evin sigortasını attırırlar!",
        moodTheme: "emerald-chaos",
        immediateReactionParagraph:
          "Aras 'Ben hallederim' diyerek ikinci fişi prize taktığı an mutfaktan küçük bir 'çat' sesi geldi ve bütün daire zifiri karanlığa gömüldü.",
        nextNodeId: "act3-blackout",
      },
      {
        id: "c2-ter-drive",
        badge: "Gece İddiası",
        label:
          "'Bu saatte açık fırın bulamazsın' iddiasına girip kupaları termoslara doldurarak gece sürüşüne çıkarlar.",
        moodTheme: "crimson-tension",
        immediateReactionParagraph:
          "'Kaybeden bir ay boyunca diğerinin her dediğini çizer,' dedi Aras arabanın anahtarını parmağında çevirerek. İki dakika sonra ıslak otoyoldaydılar.",
        nextNodeId: "act3-nightdrive",
      },
      {
        id: "c2-ter-sketch",
        badge: "Tezgâhtaki Sır",
        label:
          "Aras peçete ararken mutfak masasının kenarında Mira'nın açık unuttuğu karakalem defterini fark eder.",
        moodTheme: "gold-confession",
        immediateReactionParagraph:
          "Mira dolaptan kupa çıkarırken arkasındaki sessizlik fazla uzadı. Döndüğünde Aras'ın elinde açık kalan eskiz defterini gördü.",
        nextNodeId: "act3-sketchbook",
      },
    ],
  },

  // =========================================================================
  // PERDE 2 — DAL C: ÇATI KATI RESİM ATÖLYESİ (act2-attic)
  // =========================================================================
  "act2-attic": {
    id: "act2-attic",
    actNumber: 2,
    chapterTitle: "Perde II · Cam Tavanlı Atölyede Ayak Sesleri",
    timeStamp: "03:21 · Çatı Katı Atölyesi",
    paragraphs: [
      {
        id: "p2-att-1",
        text: "Ahşap merdivenlerin son basamağı gıcırdadığında atölyenin içi terebentin, eski kağıt ve yağmur kokuyordu. Cam tavandan süzülen ay ışığı şövalelerin üzerine gümüş bir tül gibi düşmüştü.",
        comments: [
          {
            id: "c-221",
            username: "@sanat_gecesi",
            timestamp: "03:21",
            text: "Cam tavanlı çatı atölyesi + gece 03:21 + hiç konuşmadan açılan kapı... Atmosfer şaheseri ✨",
            likes: 790,
          },
        ],
      },
      {
        id: "p2-att-2",
        text: "Aras kapı eşiğinde durdu; ne bir bahane uydurdu ne de soğuk bir şaka yaptı. 'Kapıyı açmayacaksın sandım,' dedi sesi atölyenin yüksek tavanında yumuşakça yankılanırken.",
        comments: [
          {
            id: "c-222",
            username: "@duygusal_okur",
            timestamp: "03:22",
            text: "İlk defa gardını tamamen indirmiş halde geldi, sakın bozmayın şu anı 🥺",
            likes: 645,
          },
        ],
      },
    ],
    ghostMoment: {
      id: "ghost-act2-att",
      senderName: "Aras (Telefonunda Açık Kalan Notlar Uygulaması)",
      timeLabel: "03:23",
      deletedConfession:
        "Sensiz geçen on dört günün her akşamında buraya çıkıp seni izlemeden durmanın ne kadar zor olduğunu bilmiyorsun.",
      actuallySentText: "Boya kokusunu bile özlemişim buranın.",
      marginComments: [
        {
          id: "c-g221",
          username: "@notlar_uygulamasi",
          timestamp: "03:23",
          text: "Telefonun Notlar uygulamasına gönderemediği mesajları yazanlar kulübü başkanı Aras...",
          likes: 823,
        },
      ],
    },
    crossroadsPrompt:
      "Perde 2 Kararı · Atölyedeki sessizlik derinleşiyor, sıradaki adım ne olsun?",
    choices: [
      {
        id: "c2-att-sketch",
        badge: "Örtülü Tuval",
        label:
          "Aras köşedeki üzeri bezle örtülü şövaleye yaklaşır ve Mira onu durduramadan örtünün ucunu kaldırır.",
        moodTheme: "gold-confession",
        immediateReactionParagraph:
          "Keten örtü yavaşça yere kaydığında kömür kalemle ve zümrüt boyayla işlenmiş o tanıdık bakış ikisinin de ortasında tüm çıplaklığıyla belirdi.",
        nextNodeId: "act3-sketchbook",
      },
      {
        id: "c2-att-blackout",
        badge: "Fırtına & Mum Işığı",
        label:
          "Cam tavana düşen ani sağanakla birlikte elektrik kesilir; Mira atölyedeki kavanoz mumları yakar.",
        moodTheme: "emerald-chaos",
        immediateReactionParagraph:
          "Şehrin ışıkları bir anda sönünce atölye cam tavanına vuran yağmurla baş başa kaldı; kibritin ucundaki küçük alev ikisinin yüzünü aydınlattı.",
        nextNodeId: "act3-blackout",
      },
      {
        id: "c2-att-drive",
        badge: "Gece Kaçışı",
        label:
          "Atölyedeki gerilim ikisinin de nefesini kesince 'Biraz hava alalım' diyerek gece otoyoluna çıkarlar.",
        moodTheme: "crimson-tension",
        immediateReactionParagraph:
          "İkisi de biraz daha o dar atölyede kalırlarsa sakladıkları her şeyi söyleyeceklerini biliyordu; çözümü gecenin boş yollarına kaçmakta buldular.",
        nextNodeId: "act3-nightdrive",
      },
    ],
  },

  // =========================================================================
  // PERDE 3 — DAL A: BUĞULU GECE SÜRÜŞÜ & TORPİDODAKİ SIR (act3-nightdrive)
  // =========================================================================
  "act3-nightdrive": {
    id: "act3-nightdrive",
    actNumber: 3,
    chapterTitle: "Perde III · Boş Otoban ve Buğulu Camlar",
    timeStamp: "03:29 · Sahil Çevre Yolu",
    bridgeByPreviousNode: {
      "act2-umbrella":
        "Islak şemsiyeyi arka koltuğa bıraktıklarında arabanın içi yağmur ve Aras'ın sedir ağacı kokan parfümüyle doldu.",
      "act2-terrace":
        "Termoslardaki sıcak çikolatanın buharı ön camı buğulandırırken, girdiğiniz 'açık fırın' iddiası çoktan bahane olmaktan çıkmıştı.",
      "act2-attic":
        "Çatı atölyesinin boya kokulu sessizliğinden çıkıp boş sahil yoluna indiklerinde, ikisinin de parmak uçlarında hâlâ tebeşir izleri vardı.",
    },
    paragraphs: [
      {
        id: "p3-drv-1",
        text: "Silecekler ağır bir ritimle çalışıyor, turuncu otoyol ışıkları Aras'ın direksiyonu tutan parmaklarının üzerinden akıp gidiyordu. Mira üşüyen ellerini ısıtmak için torpido gözünden mendil almak üzere kapağı açtı.",
        comments: [
          {
            id: "c-301",
            username: "@gece_surusu",
            timestamp: "03:29",
            text: "TORPİDO GÖZÜ AÇILDIYSA KESİN SAKLANAN BİR ŞEY ÇIKACAK KEMERLERİ BAĞLAYIN 🚨",
            likes: 932,
          },
        ],
      },
      {
        id: "p3-drv-2",
        text: "Torpidonun içinde mendil yoktu; ama geçen kış Mira'nın kaybettiğini sandığı gümüş uçlu çizim kalemi ve katlanmış iki konser bileti orada, özenle saklanmış halde duruyordu. Aras sağa sinyal verip arabayı sahil ceplerinden birine çekti.",
        comments: [
          {
            id: "c-302",
            username: "@dedektif_okur",
            timestamp: "03:30",
            text: "KAYIP ÇİZİM KALEMİNİ AYLARDIR TORPİDODA MI TAŞIYORDUN BEYEFENDİ?! Bittim ben şu an 😭",
            likes: 1180,
          },
        ],
      },
    ],
    ghostMoment: {
      id: "ghost-act3-drv",
      senderName: "Aras (Kontağı Kapatırken Taslak)",
      timeLabel: "03:31",
      deletedConfession:
        "O kalemi geri vermedim çünkü geri verirsem seninle konuşmak için son bahanem de bitecekti.",
      actuallySentText: "Çantamda kalmış, unuttum vermeyi.",
      marginComments: [
        {
          id: "c-g301",
          username: "@yalanci_aras",
          timestamp: "03:31",
          text: "'Unuttum vermeyi' aynen kardeşim iki konser bileti de gökten düştü zaten torpidoya 💀",
          likes: 845,
        },
      ],
    },
    crossroadsPrompt:
      "Perde 3 Kararı · Araba sahil kenarında durdu, şimdi ne yaşanacak?",
    choices: [
      {
        id: "c3-drv-phone",
        badge: "Gece Yarısı Araması",
        label:
          "Tam Mira kalemi soracakken konsoldaki telefon çalar; ekranda ikisinin de gerilmesine sebep olan bir isim vardır.",
        moodTheme: "crimson-tension",
        immediateReactionParagraph:
          "Karanlık kabinin içinde yankılanan zil sesiyle ikisinin de bakışı orta konsoldaki ekrana kilitlendi.",
        nextNodeId: "act4-phonecall",
      },
      {
        id: "c3-drv-truth",
        badge: "Doğruluk Düellosu",
        label:
          "Mira kapıları içeriden kilitler: 'İkimiz de üçer soru soracağız ve bu gece tek bir yalan bile söylenmeyecek.'",
        moodTheme: "emerald-chaos",
        immediateReactionParagraph:
          "Aras kaçacak yeri olmadığını anlayınca başını koltuk başlığına yaslayıp hafifçe gülümsedi: 'Kabul. Ama ilk soruyu ben sorarım.'",
        nextNodeId: "act4-truthgame",
      },
      {
        id: "c3-drv-music",
        badge: "Tek Kulaklık",
        label:
          "Aras cebinden kablolu kulaklığı çıkarıp sağ tekini Mira'ya uzatır; ikisinin şarkısı çalmaya başlar.",
        moodTheme: "gold-confession",
        immediateReactionParagraph:
          "İnce kablo aralarındaki mesafeyi tek karışa indirdiğinde, dışarıdaki dalga seslerinin yerini tanıdık bir piyano melodisi aldı.",
        nextNodeId: "act4-sharedmusic",
      },
    ],
  },

  // =========================================================================
  // PERDE 3 — DAL B: ELEKTRİK KESİNTİSİ & MUM IŞIĞI (act3-blackout)
  // =========================================================================
  "act3-blackout": {
    id: "act3-blackout",
    actNumber: 3,
    chapterTitle: "Perde III · Karanlıkta Kalan Sırlar",
    timeStamp: "03:30 · Zifiri Karanlık ve Tek Alev",
    bridgeByPreviousNode: {
      "act2-umbrella":
        "Dışarıdaki fırtınadan kaçıp içeri girdiklerinde üzerlerinden damlayan yağmur sularıyla karanlıkta birbirlerinin nefes sesini dinlediler.",
      "act2-terrace":
        "Mutfakta attırdıkları sigorta yüzünden kakaolu kupalar ellerinde kalmış, birbirlerine çarpmamak için karanlıkta el yordamıyla kanepeyi bulmuşlardı.",
      "act2-attic":
        "Çatı atölyesinde yaktıkları kavanoz mumunun titrek gölgesi, duvarlardaki eskizleri canlıymış gibi hareket ettiriyordu.",
    },
    paragraphs: [
      {
        id: "p3-blk-1",
        text: "İnsan gündüz gözlerinin içine bakmaya çekindiği kişiye, elektrikler kesildiğinde çok daha cesur yaklaşıyordu. Tek bir mumun kehribar halkası aralarında dururken dışarıdaki şehir tamamen susmuştu.",
        comments: [
          {
            id: "c-311",
            username: "@mum_isigi",
            timestamp: "03:30",
            text: "Elektrik kesintisi sahnesi yazmayan da kendine gece kurgusu yazdım demesin!! Çok iyi gidiyor 🕯️✨",
            likes: 760,
          },
        ],
      },
      {
        id: "p3-blk-2",
        text: "Aras karanlıkta düşürdüğü çakmağı ararken eli Mira'nın bileğine değdi; geri çekmek yerine başparmağıyla Mira'nın bileğindeki ince boya lekesinin üzerinden yavaşça geçti.",
        comments: [
          {
            id: "c-312",
            username: "@kalbim_durdu",
            timestamp: "03:31",
            text: "BİLEĞİNDEKİ BOYA LEKESİNİ SİLMEK Mİ... Ben elendim arkadaşlar siz devam edin 😭💚",
            likes: 1090,
          },
        ],
      },
    ],
    ghostMoment: {
      id: "ghost-act3-blk",
      senderName: "Mira (Karanlıkta Fısıldamaktan Vazgeçtiği)",
      timeLabel: "03:31",
      deletedConfession:
        "Elektrikler sabaha kadar hiç gelmesin istiyorum, çünkü ışık yanınca yine eski mesafene döneceksin.",
      actuallySentText: "Sigorta kutusunun yerini biliyor musun bari?",
      marginComments: [
        {
          id: "c-g311",
          username: "@sabir_tasi",
          timestamp: "03:32",
          text: "Ne sigortası kızım bırak karanlık kalsın işte romantizmi baltalama hahaha!",
          likes: 695,
        },
      ],
    },
    crossroadsPrompt:
      "Perde 3 Kararı · Mum ışığı titriyor, karanlığı hangi olay bölsün?",
    choices: [
      {
        id: "c3-blk-truth",
        badge: "Karanlık Oyunu",
        label:
          "'Yüzümüz tam görünmüyorken dürüst olmak daha kolay' diyerek sırayla birbirlerine en zor soruları sorarlar.",
        moodTheme: "emerald-chaos",
        immediateReactionParagraph:
          "Karanlık ikisi için de görünmez bir kalkan oldu; ilk sorunun ağırlığı odanın ortasına düştü.",
        nextNodeId: "act4-truthgame",
      },
      {
        id: "c3-blk-phone",
        badge: "Karanlıkta Çalan Ekran",
        label:
          "Masanın üzerindeki telefon beklenmedik bir aramayla tüm karanlık odayı aydınlatır.",
        moodTheme: "crimson-tension",
        immediateReactionParagraph:
          "Zifiri karanlığı yaran arayan ekranı, saklanan bambaşka bir gerçeği ikisinin de önüne serdi.",
        nextNodeId: "act4-phonecall",
      },
      {
        id: "c3-blk-music",
        badge: "Şarjı Bitene Kadar",
        label:
          "Şarjı azalan telefondan en sevdikleri gece şarkısını açıp tek kulaklığı paylaşarak omuz omuza otururlar.",
        moodTheme: "gold-confession",
        immediateReactionParagraph:
          "Mum alevi küçülürken kulağındaki tek kulaklıktan süzülen melodi aralarındaki son buzları da eritti.",
        nextNodeId: "act4-sharedmusic",
      },
    ],
  },

  // =========================================================================
  // PERDE 3 — DAL C: YASAKLI ESKİZ DEFTERİ & KANIT (act3-sketchbook)
  // =========================================================================
  "act3-sketchbook": {
    id: "act3-sketchbook",
    actNumber: 3,
    chapterTitle: "Perde III · Sayfaların Arasındaki İtiraf",
    timeStamp: "03:30 · Çizgilerin Yalan Söylemediği An",
    bridgeByPreviousNode: {
      "act2-umbrella":
        "Sokak lambasının altında Aras'ın cebinden düşen o katlı kağıdı apartman girişinin sarı ışığında açtıklarında ikisi de sustu.",
      "act2-terrace":
        "Mutfak masasında açık unutulan eskiz defterinin sayfaları, sıcak çikolata buharının yanında bütün sırları ele vermişti.",
      "act2-attic":
        "Atölyedeki şövalenin üzerinden kayan keten örtü, haftalardır uykusuz kalınarak çizilmiş o portreyi gizleyememişti.",
    },
    paragraphs: [
      {
        id: "p3-skt-1",
        text: "Kelimelerle aylarca inatlaşabilir, mesajları yazıp silebilirlerdi; ama kömür kalemin kağıda bıraktığı o yüzlerce ince çizgi inkâr edilemezdi. Bir insanı ancak onu saatlerce ezberleyen biri bu kadar detaylı çizebilirdi.",
        comments: [
          {
            id: "c-321",
            username: "@cizer_kalbi",
            timestamp: "03:30",
            text: "'Bir insanı ancak onu ezberleyen biri böyle çizer...' Şu cümleyi çerçeveletip odama asacağım 🥺🎨",
            likes: 1250,
          },
        ],
      },
      {
        id: "p3-skt-2",
        text: "Sayfanın sağ alt köşesinde silgiyle defalarca silinmeye çalışılmış ama kağıtta izi kalmış küçük bir tarih notu vardı: Konuşmayı bıraktıkları o ilk günün tarihi.",
        comments: [
          {
            id: "c-322",
            username: "@gozyasi_seli",
            timestamp: "03:31",
            text: "KONUŞMADIKLARI İLK GÜN ÇİZMEYE BAŞLAMIŞ... İkiniz de deli gibi özlüyormuşsunuz işte!!",
            likes: 980,
          },
        ],
      },
    ],
    ghostMoment: {
      id: "ghost-act3-skt",
      senderName: "Mira (Sayfayı Kapatmaya Çalışırken)",
      timeLabel: "03:32",
      deletedConfession:
        "Seni çizerken bile bana kırgın olduğun o son bakışını değiştirmeye kıyamadım.",
      actuallySentText: "Sadece ışık-gölge pratiği yapıyordum, abartma.",
      marginComments: [
        {
          id: "c-g321",
          username: "@anatomi_bahanesi",
          timestamp: "03:32",
          text: "'Işık gölge pratiği yapıyordum' Yılın en büyük sanatçı yalanı ödülü Mira'ya gidiyor 🏆😂",
          likes: 890,
        },
      ],
    },
    crossroadsPrompt:
      "Perde 3 Kararı · Kanıt ortada! Bu yakalanış nereye bağlansın?",
    choices: [
      {
        id: "c3-skt-music",
        badge: "Şarkılı İtiraf",
        label:
          "Aras çizime bakarken 'Bu resmi çizerken ne dinlediğini biliyorum' deyip tek kulaklığı Mira'nın kulağına takar.",
        moodTheme: "gold-confession",
        immediateReactionParagraph:
          "Tahmini tam on ikiden vurmuştu; aynı şarkı şimdi ikisinin arasında yeniden yankılanıyordu.",
        nextNodeId: "act4-sharedmusic",
      },
      {
        id: "c3-skt-truth",
        badge: "Kaçışsız Sorgu",
        label:
          "Aras defteri kapatmaz: 'Madem pratik yapıyordun, şimdi her sayfanın hikayesini tek tek anlatacaksın.'",
        moodTheme: "emerald-chaos",
        immediateReactionParagraph:
          "Kaçacak tek bir bahane bile kalmamıştı; gece yarısı sorgusu resmen başladı.",
        nextNodeId: "act4-truthgame",
      },
      {
        id: "c3-skt-phone",
        badge: "Bölünen An",
        label:
          "Tam Aras elini Mira'nın yanağına uzatacakken gelen beklenmedik bir telefon araması ortalığı karıştırır!",
        moodTheme: "crimson-tension",
        immediateReactionParagraph:
          "En savunmasız saniyeyi bölen o telefon titreşimi, odadaki havayı bir anda bıçak gibi kesti.",
        nextNodeId: "act4-phonecall",
      },
    ],
  },
};
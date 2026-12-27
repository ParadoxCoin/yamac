export interface LandingPageSection {
  h2: string;
  content: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface LandingPage {
  slug: string;
  locale: 'tr' | 'en';
  title: string;
  description: string;
  h1: string;
  heroSubtitle: string;
  introText: string;
  sections: LandingPageSection[];
  faqs: FAQ[];
  canonical: string;
  keywords: string[];
}

export const landingPages: Record<string, LandingPage> = {
  'antalya-yamac-parasutu': {
    slug: 'antalya-yamac-parasutu',
    locale: 'tr',
    title: 'Yamaç Paraşütü Antalya | Konyaaltı Varyant Tandem Uçuş & 4K Video',
    description:
      'Antalya yamaç paraşütü uçuşları Konyaaltı Varyant ve Falezler üzerinde, 23 yıllık THSF & FAI T2 lisanslı pilot Mehmet Bayraktar eşliğinde. Fotoğraf ve 4K video dahil.',
    h1: 'Antalya Yamaç Paraşütü Deneyimi',
    heroSubtitle: "Konyaaltı Varyant ve Falezler Üzerinde Akdeniz'e Kuş Bakışı",
    introText:
      "Antalya şehir merkezinde, Konyaaltı Varyant Büyük Seyir Terası'ndan kalkış yaparak masmavi Akdeniz, falezler ve Toros Dağları manzarası eşliğinde güvenli tandem yamaç paraşütü deneyimi yaşayın.",
    sections: [
      {
        h2: "Neden Antalya Merkezde Yamaç Paraşütü?",
        content:
          "Şehir dışına saatlerce yol gitmeye gerek kalmadan Antalya'nın kalbinde uçabilirsiniz. Konyaaltı Varyant kalkış noktamızdan havalandıktan sonra Konyaaltı Plajı'nı, tarihi Kaleiçi hattını ve falezleri gökyüzünden izler, 23 yıllık deneyimli pilot Mehmet Bayraktar ile emniyetli bir uçuş yaparsınız."
      },
      {
        h2: 'Kimler Uçabilir ve Neler Dahildir?',
        content:
          '5 ile 90 yaş arası sağlıklı herkes hiçbir ön tecrübe gerekmeden tandem (iki kişilik) uçuş yapabilir. Standart kilo limitimiz 100 kg (uygun rüzgarda 105 kg) olup, uçuş sırasında çekilen profesyonel fotoğraf ve 4K video kayıtları paketimize dahildir.'
      }
    ],
    faqs: [
      {
        question: 'Antalya yamaç paraşütü uçuşu ne kadar sürüyor?',
        answer:
          'Hava ve rüzgar şartlarına bağlı olarak ortalama 15-20 dakika havada kalıyoruz. Brifing ve hazırlıkla birlikte toplam aktivite süresi yaklaşık 1 saattir.'
      },
      {
        question: 'Fotoğraf ve 4K video çekimi fiyata dahil mi?',
        answer:
          'Evet. Aksiyon kamerası ile uçuş boyunca çekilen yüksek çözünürlüklü fotoğraf ve 4K video kayıtları paket ücretine dahildir.'
      }
    ],
    canonical: 'https://yamacparasutuantalya.com/tr/antalya-yamac-parasutu',
    keywords: [
      'yamaç paraşütü antalya',
      'antalya yamaç paraşütü',
      'antalya tandem yamaç paraşütü',
      'konyaaltı yamaç paraşütü',
      'varyant yamaç paraşütü'
    ]
  },
  'antalya-tandem-yamac-parasutu': {
    slug: 'antalya-tandem-yamac-parasutu',
    locale: 'tr',
    title: 'Antalya Tandem Yamaç Paraşütü | İki Kişilik Güvenli Uçuş',
    description:
      'Antalya tandem yamaç paraşütü deneyimi: THSF & FAI T2 lisanslı pilot Mehmet Bayraktar ile eğitim gerektirmeden iki kişilik güvenli uçuş ve 4K video dahil.',
    h1: 'Antalya Tandem Yamaç Paraşütü',
    heroSubtitle: '23 Yıllık Lisanslı Pilot ile İki Kişilik Güvenli Uçuş',
    introText:
      'Tandem yamaç paraşütü, hiçbir eğitim almadan profesyonel pilot Mehmet Bayraktar (10.000+ uçuş) eşliğinde yapılan iki kişilik uçuşlardır. Konyaaltı Varyant Seyir Terasından kalkışla Akdeniz semalarında süzülün.',
    sections: [
      {
        h2: 'Tandem Uçuş Nasıl Yapılır?',
        content:
          'Tandem yamaç paraşütünde pilot arkada, misafirimiz önde konforlu harnes içinde oturur. Kalkışta yalnızca birkaç adım yürümeniz yeterlidir; ardından arkanıza yaslanıp falezler ve Konyaaltı sahili manzarasının tadını çıkarırsınız.'
      },
      {
        h2: 'Güvenlik ve Sertifikasyon',
        content:
          'Uçuşlar THSF ve FAI T2 Ticari Tandem Pilot lisansına (Lisans No: 1019) sahip pilotumuz tarafından, uluslararası EN/LTF test raporlu kanatlar ve yedek paraşüt sistemleriyle gerçekleştirilir.'
      }
    ],
    faqs: [
      {
        question: 'Tandem uçuşta kilo ve yaş sınırı nedir?',
        answer:
          '5 ile 90 yaş arası sağlıklı herkes uçabilir. Üst kilo sınırı standart 100 kg olup uygun rüzgar koşullarında 105 kg’a kadar çıkabilmektedir.'
      },
      {
        question: 'Uçuş için nasıl giyinmeliyim?',
        answer:
          'Rahat spor kıyafetler, spor ayakkabı (terlik veya sandalet hariç) ve rüzgar/güneş için güneş gözlüğü tavsiye edilir.'
      }
    ],
    canonical: 'https://yamacparasutuantalya.com/tr/antalya-tandem-yamac-parasutu',
    keywords: [
      'antalya tandem yamaç paraşütü',
      'iki kişilik yamaç paraşütü antalya',
      'tandem uçuş antalya',
      'antalya yamaç paraşütü pilot'
    ]
  },
  'antalya-paragliding': {
    slug: 'antalya-paragliding',
    locale: 'en',
    title: 'Antalya Paragliding | Tandem Flight Over Konyaaltı & Falezler Cliffs',
    description:
      'Experience tandem paragliding in Antalya over Varyant & Falezler cliffs with 23-year THSF/FAI certified pilot Mehmet Bayraktar. HD photos & 4K video included.',
    h1: 'Antalya Paragliding Experience',
    heroSubtitle: 'Soar Over the Turquoise Coastline of Antalya & Konyaaltı Beach',
    introText:
      'Fly right from the heart of Antalya at Konyaaltı Varyant Panoramic Viewpoint Terrace. Glide over the iconic Falezler cliffs and Mediterranean Sea with 23-year licensed tandem pilot Mehmet Bayraktar (10,000+ flights).',
    sections: [
      {
        h2: 'Why Choose Antalya Varyant for Paragliding?',
        content:
          'Unlike remote sites requiring hours of driving, our Varyant launch site is right in central Antalya. You enjoy panoramic views of Konyaaltı Beach, the Taurus Mountains, and the dramatic Mediterranean cliffs during a smooth 15–20 minute flight.'
      },
      {
        h2: 'No Experience Needed – Photos & 4K Video Included',
        content:
          'Tandem paragliding is open to everyone aged 5 to 90 (up to 100–105 kg depending on wind). Just take a few running steps on takeoff and relax while our pilot captures HD photos and 4K video included in your package.'
      }
    ],
    faqs: [
      {
        question: 'Is paragliding in Antalya safe?',
        answer:
          'Yes. Your flight is conducted by THSF & FAI T2 Commercial Tandem Pilot Mehmet Bayraktar (License No: 1019) using certified EN/LTF wings and reserve parachutes, only in safe wind conditions.'
      },
      {
        question: 'How long does the flight last?',
        answer:
          'Flight duration averages 15–20 minutes depending on wind conditions, and HD photos plus 4K video are included.'
      }
    ],
    canonical: 'https://yamacparasutuantalya.com/en/antalya-paragliding',
    keywords: [
      'antalya paragliding',
      'paragliding antalya',
      'tandem paragliding antalya',
      'paragliding turkey antalya',
      'konyaalti paragliding'
    ]
  },
  'antalya-paragliding-price': {
    slug: 'antalya-paragliding-price',
    locale: 'en',
    title: 'Antalya Paragliding Price | Tandem Flight & 4K Video Package',
    description:
      'Check current Antalya paragliding prices and package details. Tandem flight from Varyant with THSF/FAI pilot Mehmet Bayraktar, HD photos & 4K video included.',
    h1: 'Antalya Paragliding Prices & Package',
    heroSubtitle: 'All-Inclusive Tandem Flight with HD Photos & 4K Video',
    introText:
      'Get transparent seasonal pricing for tandem paragliding in Antalya. Every flight includes full safety briefing, certified equipment, and action camera HD photos & 4K video footage.',
    sections: [
      {
        h2: 'What Is Included in Your Flight Package?',
        content:
          'Your package includes a 15–20 minute tandem paragliding flight from Konyaaltı Varyant Panoramic Terrace with 23-year pilot Mehmet Bayraktar, certified safety gear, and professional photos plus 4K video.'
      },
      {
        h2: 'Instant Season Price & Booking via WhatsApp',
        content:
          'Flight slots operate daily between 12:00 and 18:00 depending on wind conditions. Message us directly on WhatsApp to confirm today’s seasonal rate and reserve your preferred time.'
      }
    ],
    faqs: [
      {
        question: 'Are photos and 4K videos really included in the price?',
        answer:
          'Yes, action camera photos and 4K video recordings of your flight are included in the package with no hidden extra fees.'
      },
      {
        question: 'Do I need to book in advance?',
        answer:
          'Yes, we recommend contacting us via WhatsApp in advance so we can check real-time wind conditions and reserve your flight window.'
      }
    ],
    canonical: 'https://yamacparasutuantalya.com/en/antalya-paragliding-price',
    keywords: [
      'antalya paragliding price',
      'how much is paragliding in antalya',
      'tandem paragliding antalya cost',
      'antalya paragliding booking'
    ]
  },
  'antalya-varyant-yamac-parasutu': {
    slug: 'antalya-varyant-yamac-parasutu',
    locale: 'tr',
    title: 'Antalya Varyant Yamaç Paraşütü | Seyir Terasından Kalkış',
    description:
      'Konyaaltı Varyant Büyük Seyir Terasından yamaç paraşütü uçuşu. Antalya merkezde kolay ulaşım, falezler ve plaj manzarası, fotoğraf ve 4K video dahil.',
    h1: 'Antalya Varyant Yamaç Paraşütü',
    heroSubtitle: 'Konyaaltı Varyant Büyük Seyir Terasından Gökyüzüne',
    introText:
      'Antalya Varyant Seyir Terası, şehir merkezinde kolay ulaşılabilen eşsiz kalkış noktalarından biridir. Kalkışın hemen ardından Konyaaltı Plajı ve falezlerin panoramik manzarası ayaklarınızın altına serilir.',
    sections: [
      {
        h2: 'Varyant Kalkış Noktası Özellikleri',
        content:
          'Muratpaşa ve Konyaaltı sınırındaki Varyant Panoramik Seyir Terası, uygun deniz meltemiyle güvenli kalkış imkanı sağlar. Rüzgar durumuna göre kalkış terasına veya Konyaaltı Plajına yumuşak iniş yapılır.'
      }
    ],
    faqs: [
      {
        question: 'Varyant yamaç paraşütü uçuşu kaç dakika sürer?',
        answer: 'Rüzgar ve termik koşullara göre ortalama 15-20 dakika sürmektedir.' }
    ],
    canonical: 'https://yamacparasutuantalya.com/tr/antalya-varyant-yamac-parasutu',
    keywords: ['varyant yamaç paraşütü', 'antalya varyant yamaç paraşütü', 'konyaaltı seyir terası yamaç paraşütü']
  },
  'antalya-falezler-yamac-parasutu': {
    slug: 'antalya-falezler-yamac-parasutu',
    locale: 'tr',
    title: 'Antalya Falezler Yamaç Paraşütü | Akdeniz Manzaralı Uçuş',
    description:
      'Antalya Falezler üzerinde yamaç paraşütü deneyimi. Turkuaz Akdeniz suları ve tarihi falezler boyunca tandem uçuş ve 4K video çekimi.',
    h1: 'Falezler Üzerinde Yamaç Paraşütü',
    heroSubtitle: "Antalya'nın Ünlü Falezleri Boyunca Özgürce Süzülün",
    introText:
      'Antalya Falezleri, Akdeniz’in berrak sularıyla buluşan benzersiz bir doğa harikasıdır. Varyant kalkış noktamızdan falezler hattı boyunca süzülerek unutulmaz kareler yakalayabilirsiniz.',
    sections: [
      {
        h2: 'Falezler Rotası ve Manzara',
        content:
          'Uçuş sırasında dik falez kayalıklarını, Akdeniz’in derin turkuaz tonlarını ve Beydağları silüetini aynı anda görebilirsiniz. Uçuş boyunca 4K aksiyon kamerasıyla çekilen görüntüler size teslim edilir.'
      }
    ],
    faqs: [
      {
        question: 'Falezler uçuşu için nereden kalkış yapılıyor?',
        answer: 'Kalkışlar Konyaaltı Varyant Büyük Seyir Terasından güvenli rüzgar penceresinde yapılmaktadır.'
      }
    ],
    canonical: 'https://yamacparasutuantalya.com/tr/antalya-falezler-yamac-parasutu',
    keywords: ['falezler yamaç paraşütü', 'antalya falez yamaç paraşütü', 'antalya falezler uçuş']
  },
  'antalya-konyaalti-yamac-parasutu': {
    slug: 'antalya-konyaalti-yamac-parasutu',
    locale: 'tr',
    title: 'Konyaaltı Yamaç Paraşütü | Konyaaltı Plajı Üzerinde Uçuş',
    description:
      'Konyaaltı yamaç paraşütü ile Konyaaltı Plajı ve Varyant üzerinde tandem uçuş! Her gün 12:00 - 18:00 arası uçuş, 4K video dahil, WhatsApp ile hızlı randevu.',
    h1: 'Konyaaltı Yamaç Paraşütü',
    heroSubtitle: 'Konyaaltı Plajı ve Akdeniz’e Havadan Bakış',
    introText:
      'Dünyaca ünlü Konyaaltı Plajını gökyüzünden izlemek ister misiniz? Varyant seyir terasından kalkış yaparak Konyaaltı sahili ve falezler üzerinde güvenli tandem uçuş yapabilirsiniz.',
    sections: [
      {
        h2: 'Konyaaltı Kalkış ve İniş Bilgileri',
        content:
          'Uçuşlarımız her gün 12:00 - 18:00 saatleri arasında hava durumuna bağlı olarak gerçekleştirilir. Rüzgar yönüne göre kalkış terasına veya Konyaaltı Plajına güvenli iniş yapılır.'
      }
    ],
    faqs: [
      {
        question: 'Konyaaltı yamaç paraşütü hangi saatlerde yapılır?',
        answer: 'Rüzgar koşulları elverişli olduğunda her gün 12:00 - 18:00 saatleri arasında uçuş yapılmaktadır.'
      }
    ],
    canonical: 'https://yamacparasutuantalya.com/tr/antalya-konyaalti-yamac-parasutu',
    keywords: ['konyaaltı yamaç paraşütü', 'konyaaltı plajı yamaç paraşütü', 'antalya konyaaltı tandem uçuş']
  },
  'antalya-muratpasa-yamac-parasutu': {
    slug: 'antalya-muratpasa-yamac-parasutu',
    locale: 'tr',
    title: 'Muratpaşa Yamaç Paraşütü | Antalya Merkezden Uçuş',
    description:
      'Antalya Muratpaşa merkezden yamaç paraşütü keyfi. Kaleiçi, Yat Limanı, falezler ve Konyaaltı manzaralı tandem uçuşlar.',
    h1: 'Muratpaşa Yamaç Paraşütü Uçuşları',
    heroSubtitle: 'Antalya Şehir Merkezinden Gökyüzüne Yükselin',
    introText:
      'Muratpaşa ve Konyaaltı aksında yer alan kalkış noktamız sayesinde şehir dışına çıkmadan Antalya merkezde tandem yamaç paraşütü yapabilirsiniz.',
    sections: [
      {
        h2: 'Şehir, Deniz ve Dağ Manzarası Bir Arada',
        content:
          'Muratpaşa falezleri, Kaleiçi kıyı şeridi ve Toros Dağlarını aynı karede göreceğiniz uçuşlar, hem yerli misafirler hem de Antalya’yı ziyaret eden tatilciler için idealdir.'
      }
    ],
    faqs: [
      {
        question: 'Hangi aylarda uçuş yapılıyor?',
        answer: 'Antalya’nın ılıman iklimi sayesinde rüzgar ve hava şartlarının uygun olduğu yılın her döneminde uçuş yapılmaktadır.'
      }
    ],
    canonical: 'https://yamacparasutuantalya.com/tr/antalya-muratpasa-yamac-parasutu',
    keywords: ['muratpaşa yamaç paraşütü', 'antalya merkez yamaç paraşütü', 'antalya şehir içi yamaç paraşütü']
  },
  'antalya-yamac-parasutu-fiyatlari': {
    slug: 'antalya-yamac-parasutu-fiyatlari',
    locale: 'tr',
    title: 'Antalya Yamaç Paraşütü Fiyatları | Güncel Ücret & 4K Video Dahil',
    description:
      'Güncel Antalya yamaç paraşütü fiyatları ve paket içeriği: Konyaaltı Varyant tandem uçuş, 23 yıllık lisanslı pilot, fotoğraf ve 4K video dahil. WhatsApp ile hemen fiyat alın.',
    h1: 'Antalya Yamaç Paraşütü Fiyatları',
    heroSubtitle: 'Fotoğraf ve 4K Video Çekimi Dahil Şeffaf Paket',
    introText:
      'Antalya’da yamaç paraşütü fiyatlarını araştırıyorsanız, tüm uçuşlarımızda fotoğraf ve 4K video çekiminin paket ücretine dahil olduğunu bilmelisiniz. Güncel sezon fiyatını WhatsApp üzerinden saniyeler içinde öğrenebilirsiniz.',
    sections: [
      {
        h2: 'Uçuş Fiyatına Neler Dahildir?',
        content:
          'Paketimize THSF & FAI T2 lisanslı pilot Mehmet Bayraktar eşliğinde 15-20 dakikalık tandem uçuş, kask ve harnes gibi tüm güvenlik ekipmanları ile aksiyon kamerası fotoğraf ve 4K video çekimleri dahildir.'
      },
      {
        h2: 'Güncel Fiyat ve Grup Bilgisi',
        content:
          'Fiyatlar sezona ve rezervasyon talebine göre güncellenmektedir. Çiftler, aileler ve arkadaş grupları için anlık müsaitlik ve güncel fiyat bilgisini WhatsApp veya telefon hattımızdan öğrenebilirsiniz.'
      }
    ],
    faqs: [
      {
        question: 'Fotoğraf ve 4K video için ekstra ücret ödeniyor mu?',
        answer: 'Hayır, profesyonel aksiyon kamerası ile yapılan fotoğraf ve 4K video çekimleri standart paket fiyatına dahildir.'
      },
      {
        question: 'Uçuş iptal olursa ücret iadesi veya erteleme oluyor mu?',
        answer: 'Rüzgar veya hava şartları uçuşa uygun olmadığında güvenliğiniz için uçuş en uygun saate/güne ertelenir veya iptal edilir.'
      }
    ],
    canonical: 'https://yamacparasutuantalya.com/tr/antalya-yamac-parasutu-fiyatlari',
    keywords: [
      'antalya yamaç paraşütü fiyatları',
      'yamaç paraşütü antalya fiyat',
      'konyaaltı yamaç paraşütü fiyatları',
      'antalya tandem uçuş ücreti'
    ]
  },
  'antalya-yamac-parasutu-randevu': {
    slug: 'antalya-yamac-parasutu-randevu',
    locale: 'tr',
    title: 'Antalya Yamaç Paraşütü Randevu | Hızlı WhatsApp Rezervasyon',
    description:
      'Antalya yamaç paraşütü randevu ve rezervasyon: WhatsApp üzerinden anlık rüzgar durumu ve saat müsaitliği öğrenin, uçuşunuzu dakikalar içinde planlayın.',
    h1: 'Antalya Yamaç Paraşütü Randevu & Rezervasyon',
    heroSubtitle: 'Anlık Hava Durumuna Göre Hızlı WhatsApp Randevusu',
    introText:
      'Antalya Varyant yamaç paraşütü uçuşu için randevu almak çok kolay. Uçmak istediğiniz tarihi, kişi sayısını ve yaklaşık kilonuzu WhatsApp üzerinden iletin, uygun rüzgar penceresini hemen planlayalım.',
    sections: [
      {
        h2: 'Nasıl Randevu Oluşturulur?',
        content:
          'Her gün 12:00 - 18:00 arasında uçuş yapıyoruz. WhatsApp butonundan ad soyad, kişi sayısı, tarih ve kilo bilgilerinizi paylaşmanız yeterlidir; ekibimiz rüzgar raporunu kontrol ederek size dönüş yapar.'
      }
    ],
    faqs: [
      {
        question: 'Ne kadar önceden randevu almalıyım?',
        answer: 'Özellikle hafta sonları ve yaz sezonunda yer bulabilmek için en az 1-2 gün önceden WhatsApp üzerinden bilgi almanız önerilir.'
      }
    ],
    canonical: 'https://yamacparasutuantalya.com/tr/antalya-yamac-parasutu-randevu',
    keywords: ['antalya yamaç paraşütü randevu', 'antalya yamaç paraşütü rezervasyon', 'varyant yamaç paraşütü iletişim']
  },
  'antalya-yamac-parasutu-nasil-yapilir': {
    slug: 'antalya-yamac-parasutu-nasil-yapilir',
    locale: 'tr',
    title: 'Yamaç Paraşütü Nasıl Yapılır? | Antalya Adım Adım Uçuş Rehberi',
    description:
      'Antalya yamaç paraşütü nasıl yapılır? Buluşma, brifing, kalkış adımları, havada 4K çekim ve iniş dahil tüm uçuş sürecini öğrenin.',
    h1: 'Yamaç Paraşütü Nasıl Yapılır?',
    heroSubtitle: 'Hazırlıktan İnişe Adım Adım Tandem Uçuş Süreci',
    introText:
      'İlk kez uçacak misafirlerimiz için süreç son derece rahat ve basittir. Tandem uçuşta tüm kontrol pilotunuzdadır; size yalnızca kalkışta birkaç adım atmak ve manzaranın tadını çıkarmak kalır.',
    sections: [
      {
        h2: 'Kalkış Aşaması',
        content:
          'Pilotunuz boy ve kilonuza göre harnesi ayarlar ve emniyet kilitlerini kontrol eder. Rüzgar kanadı doldurduğunda pilotun komutuyla birkaç adım yürümeniz veya hafifçe koşmanız yeterlidir; uçurumdan atlama kesinlikle yoktur.'
      },
      {
        h2: 'Uçuş ve İniş',
        content:
          'Ayaklarınız yerden kesildiğinde rahat bir koltukta oturur gibi havada süzülürsünüz. 15-20 dakikalık uçuş sonunda pilotunuzun yönlendirmesiyle kalkış terasına veya Konyaaltı Plajına yumuşak iniş yapılır.'
      }
    ],
    faqs: [
      {
        question: 'Uçuş öncesi eğitim almak gerekiyor mu?',
        answer: 'Hayır, kalkış öncesi pilotunuzun verdiği 5 dakikalık kısa brifing yeterlidir.'
      }
    ],
    canonical: 'https://yamacparasutuantalya.com/tr/antalya-yamac-parasutu-nasil-yapilir',
    keywords: ['yamaç paraşütü nasıl yapılır', 'antalya yamaç paraşütü nasıl yapılır', 'tandem yamaç paraşütü aşamaları']
  },
  'antalya-yamac-parasutu-guvenli-mi': {
    slug: 'antalya-yamac-parasutu-guvenli-mi',
    locale: 'tr',
    title: 'Yamaç Paraşütü Güvenli mi? | Antalya Pilot Lisansı & Ekipman',
    description:
      'Antalya yamaç paraşütü güvenli mi? 23 yıllık THSF & FAI T2 lisanslı pilot Mehmet Bayraktar, yedek paraşüt sistemi ve rüzgar kontrolü hakkında bilgiler.',
    h1: 'Yamaç Paraşütü Güvenli Mi?',
    heroSubtitle: '23 Yıllık Deneyim, 10.000+ Uçuş ve Resmi Sertifikasyon',
    introText:
      'Doğru rüzgar koşullarında, yetkili pilot ve test raporlu ekipmanlarla yapıldığında tandem yamaç paraşütü son derece güvenli bir hava sporudur.',
    sections: [
      {
        h2: 'Lisanslı Pilot ve Çift Kontrol',
        content:
          'Uçuşlarımız THSF ve FAI T2 Ticari Tandem Pilot Lisansı (No: 1019) sahibi Mehmet Bayraktar tarafından gerçekleştirilir. Tüm kanatlar ve yedek paraşütler periyodik bakımdan geçirilir; rüzgar limit dışındaysa uçuş kesinlikle yapılmaz.'
      }
    ],
    faqs: [
      {
        question: 'Yükseklik korkum var, uçabilir miyim?',
        answer:
          'Ayaklarınız yere temas etmediği için klasik yükseklik korkusu hissi çoğu kişide oluşmaz; yine de kendinizi rahat hissettiğiniz ölçüde sakin bir uçuş planlanır.'
      }
    ],
    canonical: 'https://yamacparasutuantalya.com/tr/antalya-yamac-parasutu-guvenli-mi',
    keywords: ['yamaç paraşütü güvenli mi', 'antalya yamaç paraşütü güvenlik', 'thsf lisanslı pilot antalya']
  },
  'antalya-yamac-parasutu-hakkinda': {
    slug: 'antalya-yamac-parasutu-hakkinda',
    locale: 'tr',
    title: 'Hakkımızda | Antalya Yamaç Paraşütü - Mehmet Bayraktar',
    description:
      '23 yıllık deneyim ve 10.000+ tandem uçuşla Antalya Konyaaltı Varyant Seyir Terasında hizmet veren THSF & FAI lisanslı pilot Mehmet Bayraktar hakkında bilgi alın.',
    h1: 'Antalya Yamaç Paraşütü Hakkında',
    heroSubtitle: '23 Yıllık Deneyimli Ölüdeniz Pilotu Mehmet Bayraktar',
    introText:
      'Antalya Yamaç Paraşütü olarak önceliğimiz, misafirlerimize Akdeniz falezleri üzerinde en yüksek emniyet standartlarında, samimi ve unutulmaz bir tandem uçuş deneyimi sunmaktır.',
    sections: [
      {
        h2: 'Deneyim ve Resmi Yetkinlik',
        content:
          '10.000’in üzerinde tandem uçuş tecrübesine sahip pilotumuz Mehmet Bayraktar, T.C. Gençlik ve Spor Bakanlığı, THSF ve FAI T2 Commercial Tandem Pilot (Lisans No: 1019) belgelerine sahiptir.'
      }
    ],
    faqs: [
      {
        question: 'Kalkış ve buluşma noktanız nerededir?',
        answer: 'Muratpaşa / Konyaaltı Varyant Büyük Seyir Terası (Panoramik Seyir Terası) noktasında buluşuyoruz.'
      }
    ],
    canonical: 'https://yamacparasutuantalya.com/tr/antalya-yamac-parasutu-hakkinda',
    keywords: ['antalya yamaç paraşütü mehmet bayraktar', 'antalya yamaç paraşütü hakkında', 'antalya yamaç paraşütü firmaları']
  },
  'antalya-yamac-parasutu-sss': {
    slug: 'antalya-yamac-parasutu-sss',
    locale: 'tr',
    title: 'Sıkça Sorulan Sorular | Antalya Yamaç Paraşütü',
    description:
      'Antalya yamaç paraşütü yaş sınırı, kilo limiti, iniş noktası, 4K video çekimi ve uçuş saatleri hakkında sık sorulan soruların cevapları.',
    h1: 'Antalya Yamaç Paraşütü Sıkça Sorulan Sorular',
    heroSubtitle: 'Uçuş Öncesi Merak Edilen Tüm Detaylar',
    introText:
      'Konyaaltı Varyant yamaç paraşütü uçuşları hakkında yaş, kilo, saat, kıyafet ve fotoğraf/video çekimi konularında en çok sorulan soruları derledik.',
    sections: [
      {
        h2: 'Temel Katılım Koşulları',
        content:
          '5 ile 90 yaş arası sağlıklı herkes uçabilir. Standart kilo sınırımız 100 kg (uygun rüzgarda 105 kg) olup kalp rahatsızlığı, epilepsi veya hamilelik gibi durumlarda uçuş önerilmez.'
      }
    ],
    faqs: [
      {
        question: 'Yaş ve kilo sınırı nedir?',
        answer: '5-90 yaş arası ve 100 kg’a kadar (rüzgar uygunsa 105 kg) herkes uçabilir.'
      },
      {
        question: 'Yanıma ne almalıyım?',
        answer: 'Spor ayakkabı giymeniz ve rüzgar/güneş için güneş gözlüğü getirmeniz önerilir.'
      }
    ],
    canonical: 'https://yamacparasutuantalya.com/tr/antalya-yamac-parasutu-sss',
    keywords: ['yamaç paraşütü sıkça sorulan sorular', 'antalya yamaç paraşütü yaş sınırı', 'yamaç paraşütü kilo sınırı']
  },
  'antalya-yamac-parasutu-guvenlik': {
    slug: 'antalya-yamac-parasutu-guvenlik',
    locale: 'tr',
    title: 'Güvenlik Standartlarımız | Antalya Yamaç Paraşütü',
    description:
      'Antalya Yamaç Paraşütü güvenlik prosedürleri: meteorolojik rüzgar takibi, EN/LTF sertifikalı kanatlar, yedek paraşüt ve lisanslı pilot kontrolü.',
    h1: 'Güvenlik Standartlarımız',
    heroSubtitle: 'Havacılık Kurallarına Tam Uyum ve Sürekli Rüzgar Takibi',
    introText:
      'Güvenliğiniz her şeyden önce gelir. Kalkış öncesi anlık rüzgar hızı, rüzgar yönü ve görüş mesafesi ölçülür; ekipmanlarımız düzenli test ve bakımlardan geçirilir.',
    sections: [
      {
        h2: 'Hava Durumu ve Ekipman Kontrolü',
        content:
          'Rüzgarın güvenli limitlerin dışında olduğu durumlarda kesinlikle kalkış yapılmaz ve uçuş uygun zamana ertelenir. Her tandem takımda test raporlu yedek paraşüt bulunur.'
      }
    ],
    faqs: [
      {
        question: 'Hava uygun değilse ne olur?',
        answer: 'Pilot değerlendirmesiyle uçuş en uygun saate veya başka bir güne güvenle ertelenir.'
      }
    ],
    canonical: 'https://yamacparasutuantalya.com/tr/antalya-yamac-parasutu-guvenlik',
    keywords: ['antalya yamaç paraşütü güvenlik', 'yamaç paraşütü güvenlik standartları', 'thsf fai tandem pilot']
  },
  'antalya-tandem-paragliding': {
    slug: 'antalya-tandem-paragliding',
    locale: 'en',
    title: 'Antalya Tandem Paragliding | Safe 2-Person Flights Over Falezler',
    description:
      'Fly tandem paragliding in Antalya with 23-year THSF/FAI licensed pilot Mehmet Bayraktar. No experience needed, HD photos & 4K video included.',
    h1: 'Tandem Paragliding in Antalya',
    heroSubtitle: 'Fly Safely with a 23-Year Licensed Pilot – Zero Experience Needed',
    introText:
      'Tandem paragliding is the safest and easiest way to fly in Antalya. Seated comfortably in front of pilot Mehmet Bayraktar, you take off from Konyaaltı Varyant Terrace and enjoy breathtaking Mediterranean views.',
    sections: [
      {
        h2: 'How Tandem Paragliding Works',
        content:
          'After a short pre-flight briefing, a few easy steps bring you smoothly into the sky. Flights last 15–20 minutes over the Varyant cliffs and Konyaaltı coastline, with HD photos and 4K video included.'
      }
    ],
    faqs: [
      {
        question: 'What are the age and weight limits?',
        answer: 'Anyone aged 5 to 90 can fly; the weight limit is 100 kg (up to 105 kg in good wind conditions).'
      },
      {
        question: 'What should I wear?',
        answer: 'Comfortable clothes, sneakers/trainers, and sunglasses are recommended.'
      }
    ],
    canonical: 'https://yamacparasutuantalya.com/en/antalya-tandem-paragliding',
    keywords: ['tandem paragliding antalya', '2 person paragliding turkey', 'antalya tandem flight']
  }
};

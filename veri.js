// Colab analiz.json verisinin çevrimdışı kullanım için kopyası.
const analiz = {
  "kaynak": "https://raw.githubusercontent.com/Elifunn/elifunprogramlamayagairis/main/index.html",
  "masallar": [
    {
      "Masal": "Keloğlan ve Altın Bülbül",
      "Uzunluk": 106,
      "Farklı sözcük": 93,
      "Anahtarlar": [
        "bulmuş",
        "bülbül",
        "kuşu",
        "küçük",
        "padişah"
      ]
    },
    {
      "Masal": "Ali Cengiz Oyunu",
      "Uzunluk": 114,
      "Farklı sözcük": 96,
      "Anahtarlar": [
        "genç",
        "ali",
        "cengiz",
        "onunla",
        "ustası"
      ]
    },
    {
      "Masal": "Nardaniye Hanım",
      "Uzunluk": 107,
      "Farklı sözcük": 91,
      "Anahtarlar": [
        "nardaniye",
        "üvey",
        "sakızı",
        "zehirli",
        "babası"
      ]
    },
    {
      "Masal": "Tuz Kadar Sevgi",
      "Uzunluk": 116,
      "Farklı sözcük": 94,
      "Anahtarlar": [
        "genç",
        "padişah",
        "tekrar",
        "ülkesini",
        "kuş"
      ]
    },
    {
      "Masal": "Üç Turunçlar",
      "Uzunluk": 115,
      "Farklı sözcük": 99,
      "Anahtarlar": [
        "kadının",
        "şehzade",
        "kızı",
        "çıkan",
        "yaşlı"
      ]
    },
    {
      "Masal": "Kırkıncı Oda",
      "Uzunluk": 116,
      "Farklı sözcük": 97,
      "Anahtarlar": [
        "bilge",
        "kaplan",
        "şehzadeyle",
        "kaçıran",
        "adam"
      ]
    },
    {
      "Masal": "Korkak Adam ve Devler",
      "Uzunluk": 106,
      "Farklı sözcük": 96,
      "Anahtarlar": [
        "devler",
        "adam",
        "gece",
        "yarışında",
        "anlamaya"
      ]
    },
    {
      "Masal": "Değirmenci ile Tilki",
      "Uzunluk": 110,
      "Farklı sözcük": 87,
      "Anahtarlar": [
        "tilki",
        "değirmenci",
        "attırmış",
        "değirmenciyi",
        "dışarı"
      ]
    }
  ],
  "siklik": [
    [
      "genç",
      12
    ],
    [
      "adam",
      9
    ],
    [
      "yardım",
      7
    ],
    [
      "padişah",
      6
    ],
    [
      "söylemiş",
      6
    ],
    [
      "padişahın",
      6
    ],
    [
      "şehzade",
      6
    ],
    [
      "adamın",
      6
    ],
    [
      "yaşlı",
      5
    ],
    [
      "sonunda",
      5
    ],
    [
      "etmiş",
      5
    ],
    [
      "olduğunu",
      5
    ]
  ],
  "benzerlik": [
    [
      1,
      0.081,
      0.067,
      0.1467,
      0.1241,
      0.0615,
      0.0624,
      0.0476
    ],
    [
      0.081,
      1,
      0.0242,
      0.1411,
      0.0769,
      0.0352,
      0.0309,
      0.0544
    ],
    [
      0.067,
      0.0242,
      1,
      0.0342,
      0.0591,
      0.0667,
      0.0339,
      0.0083
    ],
    [
      0.1467,
      0.1411,
      0.0342,
      1,
      0.0594,
      0.0616,
      0.0356,
      0.0203
    ],
    [
      0.1241,
      0.0769,
      0.0591,
      0.0594,
      1,
      0.0199,
      0.0305,
      0.0599
    ],
    [
      0.0615,
      0.0352,
      0.0667,
      0.0616,
      0.0199,
      1,
      0.0715,
      0.0544
    ],
    [
      0.0624,
      0.0309,
      0.0339,
      0.0356,
      0.0305,
      0.0715,
      1,
      0.0772
    ],
    [
      0.0476,
      0.0544,
      0.0083,
      0.0203,
      0.0599,
      0.0544,
      0.0772,
      1
    ]
  ],
  "yorum": "### Sekiz masalın sözcükleri\n\n**Uzunluk.** Sitedeki kısaltılmış anlatımlarda toplam 890 sözcük var.\nKeloğlan ve Altın Bülbül ve Korkak Adam ve Devler 106 sözcükle en kısa, Tuz Kadar Sevgi ve Kırkıncı Oda ise 116 sözcükle en uzun metinler.\nAradaki 10 sözcüklük fark küçük. Okur seçim yaparken başlığa ve anahtar kelimelere de bakabilir.\n\n**Sıklık ve dağılım.** Elemeden önce “bir” 34 kez geçiyor. Elemeden sonra “genç” 12 kullanımla ilk sırada.\nBunların 6 tanesi *Ali Cengiz Oyunu* masalında. Bu yüzden kelime bulutunda büyük görünen bir sözcüğün her masalda aynı ölçüde öne çıktığını varsayamayız.\n\n**Karşılaştırma.** 28 çift içinde *Keloğlan ve Altın Bülbül* ile *Tuz Kadar Sevgi* en yüksek puanı aldı (0,147).\nOrtak sözcükler arasında padişah, genç, kuş, küçük, yaşlı var. Ölçekte 0 ortak sözcük bulunmadığını, 1 sözcük ağırlıklarının aynı oranda olduğunu gösterir.\nBu seçkinin en yüksek puanı bile sıfıra yakın. Yalnızca bu puandan iki masalın aynı olay örgüsüne sahip olduğu sonucunu çıkaramayız.\n\n**Sınırlar.** Kök bulma uygulanmadığı için “padişah” ve “padişahın” ayrı sayıldı. Sonuçlar yalnızca sitedeki sekiz kısa anlatım için geçerli.\n"
};

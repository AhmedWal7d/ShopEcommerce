// كتالوج المتجر — بيانات المنتجات (تُحمّل محليًا مع صور محلية)
export type Product = {
  id: string
  slug: string
  name: string
  short: string
  cat: 'women' | 'men'
  sub: string
  price: number
  brand: string
  rating: number
  ratingCount: number
  sold: number
  stock: number
  createdAt: string
  images: string[]
  colors: { name: string; hex: string }[]
  sizes: string[]
  desc: string
  specs: [string, string][]
}

export const products: Product[] = [
  {
    "slug": "printed-shawl",
    "name": "شال نسائي بطبعات",
    "short": "شال خفيف بطبعات نباتية",
    "cat": "women",
    "sub": "شالات",
    "colors": [
      {
        "name": "ألوان متعددة",
        "hex": "#C9A7B4"
      }
    ],
    "sizes": [
      "مقاس واحد"
    ],
    "desc": "شال خفيف من مزيج البوليستر بطبعات نباتية هادئة، يناسب الصيف ويمكن ربطه على الرقبة أو على الرأس. القماش ناعم ولا يحتاج كيًا كثيرًا.",
    "specs": [
      [
        "المادة",
        "مزيج بوليستر"
      ],
      [
        "المقاس",
        "مقاس واحد"
      ],
      [
        "العناية",
        "غسيل بارد، لا يحتاج تجفيف حراري"
      ]
    ],
    "images": [
      "/products/6428ebc6dc1175abc65ca0b9-1.webp",
      "/products/6428ebc6dc1175abc65ca0b9-2.webp",
      "/products/6428ebc6dc1175abc65ca0b9-3.webp",
      "/products/6428ebc6dc1175abc65ca0b9-4.webp"
    ],
    "id": "6428ebc6dc1175abc65ca0b9",
    "price": 149,
    "rating": 4.2,
    "ratingCount": 75,
    "sold": 4867,
    "stock": 220,
    "brand": "DeFacto",
    "createdAt": "2023-04-02T02:43:18.400Z"
  },
  {
    "slug": "beige-shawl",
    "name": "شال نسائي بيج",
    "short": "شال سادة بلون بيج دافئ",
    "cat": "women",
    "sub": "شالات",
    "colors": [
      {
        "name": "بيج",
        "hex": "#D9C7A7"
      }
    ],
    "sizes": [
      "مقاس واحد"
    ],
    "desc": "شال سادة بلون بيج دافئ من مزيج البوليستر، سهل التنسيق مع الملابس اليومية وخفيف في الوزن.",
    "specs": [
      [
        "المادة",
        "مزيج بوليستر"
      ],
      [
        "اللون",
        "بيج"
      ],
      [
        "المقاس",
        "مقاس واحد"
      ]
    ],
    "id": "6428e884dc1175abc65ca096",
    "price": 349,
    "rating": 4.7,
    "ratingCount": 17,
    "sold": 1957,
    "stock": 228,
    "brand": "DeFacto",
    "createdAt": "2023-04-02T02:29:24.696Z",
    "images": [
      "/products/6428e884dc1175abc65ca096-1.webp",
      "/products/6428e884dc1175abc65ca096-2.webp",
      "/products/6428e884dc1175abc65ca096-3.webp",
      "/products/6428e884dc1175abc65ca096-4.webp"
    ]
  },
  {
    "slug": "bordeaux-blouse",
    "name": "بلوزة بأكمام طويلة",
    "short": "بلوزة قطنية بلون بورجوندي",
    "cat": "women",
    "sub": "بلوزات",
    "colors": [
      {
        "name": "بورجوندي",
        "hex": "#6B1F2A"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "desc": "بلوزة بأكمام طويلة من قطن ٦٥٪ وبوليستر ٣٥٪، قصّة مستقيمة مريحة تناسب العمل والخروج اليومي.",
    "specs": [
      [
        "المادة",
        "قطن ٦٥٪ — بوليستر ٣٥٪"
      ],
      [
        "القصّة",
        "مستقيمة"
      ],
      [
        "الأكمام",
        "طويلة"
      ],
      [
        "العناية",
        "غسيل على ٣٠ درجة"
      ]
    ],
    "id": "6428e7ecdc1175abc65ca090",
    "price": 499,
    "rating": 4.3,
    "ratingCount": 22,
    "sold": 1731,
    "stock": 228,
    "brand": "DeFacto",
    "createdAt": "2023-04-02T02:26:52.509Z",
    "images": [
      "/products/6428e7ecdc1175abc65ca090-1.webp",
      "/products/6428e7ecdc1175abc65ca090-2.webp",
      "/products/6428e7ecdc1175abc65ca090-3.webp",
      "/products/6428e7ecdc1175abc65ca090-4.webp"
    ]
  },
  {
    "slug": "camel-tunic",
    "name": "تونيك كاروهات بأكمام طويلة",
    "short": "تونيك كاميل بنقشة كاروهات",
    "cat": "women",
    "sub": "بلوزات",
    "colors": [
      {
        "name": "كاميل",
        "hex": "#C19A6B"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "desc": "تونيك بلون كاميل بنقشة كاروهات خفيفة وأكمام طويلة من مزيج القطن، طويل قليلًا عن الوسط ويمكن لبسه مع بنطلون أو ليجن.",
    "specs": [
      [
        "المادة",
        "قطن ٦٥٪ — بوليستر ٣٥٪"
      ],
      [
        "القصّة",
        "طويلة"
      ],
      [
        "العناية",
        "غسيل على ٣٠ درجة"
      ]
    ],
    "id": "6428e778dc1175abc65ca08a",
    "price": 499,
    "rating": 4,
    "ratingCount": 27,
    "sold": 1583,
    "stock": 229,
    "brand": "DeFacto",
    "createdAt": "2023-04-02T02:24:56.975Z",
    "images": [
      "/products/6428e778dc1175abc65ca08a-1.webp",
      "/products/6428e778dc1175abc65ca08a-2.webp",
      "/products/6428e778dc1175abc65ca08a-3.webp",
      "/products/6428e778dc1175abc65ca08a-4.webp"
    ]
  },
  {
    "slug": "knitted-cardigan",
    "name": "كارديجان تريكو",
    "short": "كارديجان بيج بقصّة عادية",
    "cat": "women",
    "sub": "تريكو",
    "colors": [
      {
        "name": "بيج",
        "hex": "#D8CBB6"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "desc": "كارديجان تريكو بقصّة عادية ولون بيج محايد، يُلبس مفتوحًا أو مغلقًا فوق تيشيرت أو بلوزة.",
    "specs": [
      [
        "المادة",
        "مزيج بوليستر"
      ],
      [
        "القصّة",
        "Regular fit"
      ],
      [
        "العناية",
        "غسيل يدوي أو برنامج لطيف"
      ]
    ],
    "id": "6428e5e6dc1175abc65ca084",
    "price": 499,
    "rating": 4.4,
    "ratingCount": 24,
    "sold": 1707,
    "stock": 222,
    "brand": "DeFacto",
    "createdAt": "2023-04-02T02:18:14.346Z",
    "images": [
      "/products/6428e5e6dc1175abc65ca084-1.webp",
      "/products/6428e5e6dc1175abc65ca084-2.webp",
      "/products/6428e5e6dc1175abc65ca084-3.webp",
      "/products/6428e5e6dc1175abc65ca084-4.webp"
    ]
  },
  {
    "slug": "lilac-joggers",
    "name": "بنطلون جوجر تريكو",
    "short": "جوجر ليلك بقصّة مريحة",
    "cat": "women",
    "sub": "بناطيل",
    "colors": [
      {
        "name": "ليلك",
        "hex": "#C7B6D6"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "desc": "بنطلون جوجر من التريكو بلون ليلك وقصّة مريحة، بحزام مطاطي يناسب البيت والخروج الكاجوال.",
    "specs": [
      [
        "المادة",
        "مزيج بوليستر"
      ],
      [
        "القصّة",
        "Relaxed fit"
      ],
      [
        "الحزام",
        "مطاط"
      ]
    ],
    "id": "6428e509dc1175abc65ca07e",
    "price": 499,
    "rating": 4,
    "ratingCount": 12,
    "sold": 1289,
    "stock": 222,
    "brand": "DeFacto",
    "createdAt": "2023-04-02T02:14:33.277Z",
    "images": [
      "/products/6428e509dc1175abc65ca07e-1.webp",
      "/products/6428e509dc1175abc65ca07e-2.webp",
      "/products/6428e509dc1175abc65ca07e-3.webp",
      "/products/6428e509dc1175abc65ca07e-4.webp"
    ]
  },
  {
    "slug": "women-socks",
    "name": "جوارب نسائية من الفرو",
    "short": "جوارب فرو ناعمة بلون وردي",
    "cat": "women",
    "sub": "جوارب",
    "colors": [
      {
        "name": "وردي",
        "hex": "#E4A6B0"
      }
    ],
    "sizes": [
      "مقاس واحد"
    ],
    "desc": "جوارب من الفرو الناعم بلون وردي، دافئة ومريحة للبيت وأيام الشتاء.",
    "specs": [
      [
        "المادة",
        "مزيج قطن"
      ],
      [
        "المقاس",
        "٣٦ — ٤٠"
      ]
    ],
    "id": "6428e479dc1175abc65ca078",
    "price": 199,
    "rating": 4.2,
    "ratingCount": 15,
    "sold": 1055,
    "stock": 117,
    "brand": "DeFacto",
    "createdAt": "2023-04-02T02:12:09.566Z",
    "images": [
      "/products/6428e479dc1175abc65ca078-1.webp",
      "/products/6428e479dc1175abc65ca078-2.webp",
      "/products/6428e479dc1175abc65ca078-3.webp"
    ]
  },
  {
    "slug": "karma-socks",
    "name": "جوارب كوتون بطبعات",
    "short": "جوارب قطنية متعددة الألوان",
    "cat": "women",
    "sub": "جوارب",
    "colors": [
      {
        "name": "متعدد الألوان",
        "hex": "#C58F5B"
      }
    ],
    "sizes": [
      "مقاس واحد"
    ],
    "desc": "جوارب من القطن الناعم بألوان متعددة، برقبة قصيرة وملمس مريح طول اليوم.",
    "specs": [
      [
        "المادة",
        "قطن"
      ],
      [
        "المقاس",
        "٣٦ — ٤٠"
      ],
      [
        "العناية",
        "غسيل على ٣٠ درجة"
      ]
    ],
    "id": "6428e319dc1175abc65ca06d",
    "price": 199,
    "rating": 3.5,
    "ratingCount": 12,
    "sold": 700,
    "stock": 117,
    "brand": "DeFacto",
    "createdAt": "2023-04-02T02:06:17.489Z",
    "images": [
      "/products/6428e319dc1175abc65ca06d-1.webp",
      "/products/6428e319dc1175abc65ca06d-2.webp",
      "/products/6428e319dc1175abc65ca06d-3.webp",
      "/products/6428e319dc1175abc65ca06d-4.webp"
    ]
  },
  {
    "slug": "logo-tshirt-green",
    "name": "تيشيرت بشعار",
    "short": "تيشيرت قطني بلون أخضر",
    "cat": "men",
    "sub": "تيشيرتات",
    "colors": [
      {
        "name": "أخضر",
        "hex": "#2F5D3A"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "desc": "تيشيرت من القطن الناعم بلون أخضر، برقبة دائرية وأكمام قصيرة وقصّة عادية مريحة.",
    "specs": [
      [
        "المادة",
        "قطن"
      ],
      [
        "القصّة",
        "Regular fit"
      ],
      [
        "الرقبة",
        "دائرية"
      ],
      [
        "العناية",
        "غسيل حسب الملصق"
      ]
    ],
    "id": "6428dfa0dc1175abc65ca067",
    "price": 744,
    "rating": 3.7,
    "ratingCount": 22,
    "sold": 1187,
    "stock": 111,
    "brand": "Jack & Jones",
    "createdAt": "2023-04-02T01:51:28.886Z",
    "images": [
      "/products/6428dfa0dc1175abc65ca067-1.webp",
      "/products/6428dfa0dc1175abc65ca067-2.webp",
      "/products/6428dfa0dc1175abc65ca067-3.webp",
      "/products/6428dfa0dc1175abc65ca067-4.webp"
    ]
  },
  {
    "slug": "orca-leather-boots",
    "name": "بوت جلد",
    "short": "بوت جلد طبيعي بلون أنثراسيت",
    "cat": "men",
    "sub": "أحذية",
    "colors": [
      {
        "name": "أنثراسيت",
        "hex": "#3A3A3A"
      }
    ],
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "desc": "بوت من الجلد الطبيعي الأملس بلون أنثراسيت، برباط أمامي وسحّاب جانبي ونعل سميك مبطّن قليلًا للراحة.",
    "specs": [
      [
        "الخامة",
        "جلد طبيعي"
      ],
      [
        "الإغلاق",
        "رباط وسحّاب"
      ],
      [
        "النعل",
        "مطاط سميك"
      ]
    ],
    "id": "6428def9dc1175abc65ca061",
    "price": 4829,
    "rating": 4.2,
    "ratingCount": 20,
    "sold": 1026,
    "stock": 273,
    "brand": "Jack & Jones",
    "createdAt": "2023-04-02T01:48:41.533Z",
    "images": [
      "/products/6428def9dc1175abc65ca061-1.webp",
      "/products/6428def9dc1175abc65ca061-2.webp",
      "/products/6428def9dc1175abc65ca061-3.webp",
      "/products/6428def9dc1175abc65ca061-4.webp"
    ]
  },
  {
    "slug": "softride-enzo",
    "name": "حذاء رياضي Softride Enzo NXT",
    "short": "حذاء جري بنعل مرن",
    "cat": "men",
    "sub": "أحذية رياضية",
    "colors": [
      {
        "name": "رمادي/أحمر",
        "hex": "#8A8A8A"
      }
    ],
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "desc": "حذاء رياضي من PUMA بنعل مطاطي مرن ووسادة Softride، مناسب للمشي والجري الخفيف.",
    "specs": [
      [
        "الماركة",
        "PUMA"
      ],
      [
        "النعل",
        "مطاط"
      ],
      [
        "الاستخدام",
        "مشي وجري خفيف"
      ]
    ],
    "id": "6428de2adc1175abc65ca05b",
    "price": 2999,
    "rating": 4.1,
    "ratingCount": 17,
    "sold": 772,
    "stock": 173,
    "brand": "Puma",
    "createdAt": "2023-04-02T01:45:14.676Z",
    "images": [
      "/products/6428de2adc1175abc65ca05b-1.webp",
      "/products/6428de2adc1175abc65ca05b-2.webp",
      "/products/6428de2adc1175abc65ca05b-3.webp",
      "/products/6428de2adc1175abc65ca05b-4.webp"
    ]
  },
  {
    "slug": "puma-hoodie-black",
    "name": "هودي بشعار كبير",
    "short": "هودي PUMA أسود",
    "cat": "men",
    "sub": "هوديز",
    "colors": [
      {
        "name": "أسود",
        "hex": "#1B1B1B"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "desc": "هودي من مزيج الأقطان بلون أسود وشعار كبير على الصدر، بجيوب أمامية وغطاء رأس.",
    "specs": [
      [
        "الماركة",
        "PUMA"
      ],
      [
        "المادة",
        "مزيج قطني"
      ],
      [
        "القصّة",
        "Regular fit"
      ]
    ],
    "id": "6428dd2edc1175abc65ca055",
    "price": 2649,
    "rating": 4.3,
    "ratingCount": 12,
    "sold": 612,
    "stock": 200,
    "brand": "Puma",
    "createdAt": "2023-04-02T01:41:02.053Z",
    "images": [
      "/products/6428dd2edc1175abc65ca055-1.webp",
      "/products/6428dd2edc1175abc65ca055-2.webp",
      "/products/6428dd2edc1175abc65ca055-3.webp",
      "/products/6428dd2edc1175abc65ca055-4.webp"
    ]
  },
  {
    "slug": "club-graphic-hoodie",
    "name": "هودي Sportswear Club",
    "short": "هودي قطني بلون أزرق",
    "cat": "men",
    "sub": "هوديز",
    "colors": [
      {
        "name": "أزرق",
        "hex": "#2C4C7C"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "desc": "هودي من قماش تريكو خفيف بلون أزرق مع جيب كنغر أمامي وطبعة على الصدر.",
    "specs": [
      [
        "المادة",
        "تريكو قطني"
      ],
      [
        "الجيوب",
        "جيب كنغر"
      ],
      [
        "العناية",
        "غسيل حسب الملصق"
      ]
    ],
    "id": "6428d132dc1175abc65ca04f",
    "price": 2449,
    "rating": 4.2,
    "ratingCount": 5,
    "sold": 339,
    "stock": 158,
    "brand": "Adidas",
    "createdAt": "2023-04-02T00:49:54.825Z",
    "images": [
      "/products/6428d132dc1175abc65ca04f-1.webp",
      "/products/6428d132dc1175abc65ca04f-2.webp",
      "/products/6428d132dc1175abc65ca04f-3.webp",
      "/products/6428d132dc1175abc65ca04f-4.webp"
    ]
  },
  {
    "slug": "no-show-socks-3",
    "name": "جوارب قصيرة (٣ أزواج)",
    "short": "جوارب رياضية قصيرة",
    "cat": "men",
    "sub": "جوارب",
    "colors": [
      {
        "name": "أبيض/أسود",
        "hex": "#E8E8E8"
      }
    ],
    "sizes": [
      "مقاس واحد"
    ],
    "desc": "ثلاثة أزواج من الجوارب القصيرة المطاطية التي تمتص العرق، بحزام مطاطي يثبتها عند الحركة.",
    "specs": [
      [
        "العدد",
        "٣ أزواج"
      ],
      [
        "المادة",
        "مزيج قطني مطاطي"
      ],
      [
        "المقاس",
        "٣٩ — ٤٤"
      ]
    ],
    "id": "6428cf07dc1175abc65ca049",
    "price": 1079,
    "rating": 4.1,
    "ratingCount": 8,
    "sold": 522,
    "stock": 150,
    "brand": "Adidas",
    "createdAt": "2023-04-02T00:40:39.312Z",
    "images": [
      "/products/6428cf07dc1175abc65ca049-1.webp",
      "/products/6428cf07dc1175abc65ca049-2.webp",
      "/products/6428cf07dc1175abc65ca049-3.webp",
      "/products/6428cf07dc1175abc65ca049-4.webp"
    ]
  },
  {
    "slug": "court-track-pants",
    "name": "بنطلون رياضي Court Tennis",
    "short": "بنطلون تدريب أسود",
    "cat": "men",
    "sub": "بناطيل رياضية",
    "colors": [
      {
        "name": "أسود",
        "hex": "#1B1B1B"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "desc": "بنطلون رياضي من البوليستر المستدام بحزام مطاطي وجيوب جانبية، مناسب للملعب والاستخدام اليومي.",
    "specs": [
      [
        "المادة",
        "بوليستر"
      ],
      [
        "الحزام",
        "مطاط"
      ],
      [
        "الجيوب",
        "جانبية"
      ]
    ],
    "id": "6428ce55dc1175abc65ca043",
    "price": 3159,
    "rating": 4.3,
    "ratingCount": 7,
    "sold": 471,
    "stock": 170,
    "brand": "Adidas",
    "createdAt": "2023-04-02T00:37:41.008Z",
    "images": [
      "/products/6428ce55dc1175abc65ca043-1.webp",
      "/products/6428ce55dc1175abc65ca043-2.webp",
      "/products/6428ce55dc1175abc65ca043-3.webp",
      "/products/6428ce55dc1175abc65ca043-4.webp"
    ]
  },
  {
    "slug": "react-live-sneakers",
    "name": "سنيكرز React Live",
    "short": "سنيكرز بلون أسود وأبيض",
    "cat": "men",
    "sub": "أحذية رياضية",
    "colors": [
      {
        "name": "أسود/أبيض",
        "hex": "#1F1F1F"
      }
    ],
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "desc": "سنيكرز بنعل React الرخو وطبقة علوية من القماش، بلون أسود وأبيض يناسب اللبس اليومي.",
    "specs": [
      [
        "الماركة",
        "adidas"
      ],
      [
        "النعل",
        "React foam"
      ],
      [
        "الإغلاق",
        "رباط"
      ]
    ],
    "id": "6428cd70dc1175abc65ca03d",
    "price": 4639,
    "rating": 4.1,
    "ratingCount": 11,
    "sold": 479,
    "stock": 120,
    "brand": "Adidas",
    "createdAt": "2023-04-02T00:33:52.861Z",
    "images": [
      "/products/6428cd70dc1175abc65ca03d-1.webp",
      "/products/6428cd70dc1175abc65ca03d-2.webp",
      "/products/6428cd70dc1175abc65ca03d-3.webp",
      "/products/6428cd70dc1175abc65ca03d-4.webp"
    ]
  },
  {
    "slug": "essentials-logo-tee",
    "name": "تيشيرت بشعار مطرز",
    "short": "تيشيرت كحلي بشعار خطي",
    "cat": "men",
    "sub": "تيشيرتات",
    "colors": [
      {
        "name": "كحلي",
        "hex": "#22304A"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "desc": "تيشيرت من مزيج القطن بلون كحلي، برقبة مضلعة وشعار مطرز على الصدر.",
    "specs": [
      [
        "المادة",
        "مزيج قطن"
      ],
      [
        "الرقبة",
        "مضلعة"
      ],
      [
        "القصّة",
        "Regular fit"
      ]
    ],
    "id": "6428cbd5dc1175abc65ca037",
    "price": 749,
    "rating": 4.1,
    "ratingCount": 7,
    "sold": 266,
    "stock": 118,
    "brand": "Adidas",
    "createdAt": "2023-04-02T00:27:01.864Z",
    "images": [
      "/products/6428cbd5dc1175abc65ca037-1.webp",
      "/products/6428cbd5dc1175abc65ca037-2.webp",
      "/products/6428cbd5dc1175abc65ca037-3.webp",
      "/products/6428cbd5dc1175abc65ca037-4.webp"
    ]
  },
  {
    "slug": "salah-track-top",
    "name": "جاكيت رياضي Salah Track",
    "short": "جاكيت تدريب بلون نيلي",
    "cat": "men",
    "sub": "جاكيتات",
    "colors": [
      {
        "name": "أسود/أحمر",
        "hex": "#1B1B1B"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "desc": "جاكيت رياضي بسحّاب كامل من مزيج القطن بلون نيلي غامق، مع خطوط على الأكمام.",
    "specs": [
      [
        "المادة",
        "مزيج قطن"
      ],
      [
        "الإغلاق",
        "سحّاب"
      ],
      [
        "القصّة",
        "Regular fit"
      ]
    ],
    "id": "6428cb19dc1175abc65ca031",
    "price": 1749,
    "rating": 5,
    "ratingCount": 4,
    "sold": 281,
    "stock": 110,
    "brand": "Adidas",
    "createdAt": "2023-04-02T00:23:53.765Z",
    "images": [
      "/products/6428cb19dc1175abc65ca031-1.webp",
      "/products/6428cb19dc1175abc65ca031-2.webp",
      "/products/6428cb19dc1175abc65ca031-3.webp",
      "/products/6428cb19dc1175abc65ca031-4.webp"
    ]
  },
  {
    "slug": "beckenbauer-track-top",
    "name": "جاكيت Adicolor Classics Beckenbauer",
    "short": "جاكيت تدريب كلاسيك",
    "cat": "men",
    "sub": "جاكيتات",
    "colors": [
      {
        "name": "نيلي",
        "hex": "#2B3A55"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "desc": "جاكيت من مجموعة Adicolor Classics بخطوط الثلاث أشرطة على الأكمام، من قطن Primeblue المعاد تدويره.",
    "specs": [
      [
        "المادة",
        "قطن معاد تدويره"
      ],
      [
        "الإغلاق",
        "سحّاب"
      ],
      [
        "الماركة",
        "adidas"
      ]
    ],
    "id": "6428ca68dc1175abc65ca02b",
    "price": 2379,
    "rating": 4.2,
    "ratingCount": 5,
    "sold": 292,
    "stock": 120,
    "brand": "Adidas",
    "createdAt": "2023-04-02T00:20:56.323Z",
    "images": [
      "/products/6428ca68dc1175abc65ca02b-1.webp",
      "/products/6428ca68dc1175abc65ca02b-2.webp",
      "/products/6428ca68dc1175abc65ca02b-3.webp",
      "/products/6428ca68dc1175abc65ca02b-4.webp"
    ]
  },
  {
    "slug": "duramo-10",
    "name": "حذاء جري Duramo 10",
    "short": "حذاء جري خفيف",
    "cat": "men",
    "sub": "أحذية رياضية",
    "colors": [
      {
        "name": "رمادي",
        "hex": "#9A9A9A"
      }
    ],
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "desc": "حذاء جري خفيف بنعل متوسط النعومة وطبقة علوية شبكية تسمح بتهوية القدم.",
    "specs": [
      [
        "الماركة",
        "adidas"
      ],
      [
        "الاستخدام",
        "جري"
      ],
      [
        "النعل",
        "EVA"
      ]
    ],
    "id": "6428c962dc1175abc65ca025",
    "price": 1999,
    "rating": 3.7,
    "ratingCount": 7,
    "sold": 339,
    "stock": 150,
    "brand": "Adidas",
    "createdAt": "2023-04-02T00:16:34.330Z",
    "images": [
      "/products/6428c962dc1175abc65ca025-1.webp",
      "/products/6428c962dc1175abc65ca025-2.webp",
      "/products/6428c962dc1175abc65ca025-3.webp",
      "/products/6428c962dc1175abc65ca025-4.webp"
    ]
  },
  {
    "slug": "hoops-3-low",
    "name": "سنيكرز Hoops 3.0 Low",
    "short": "سنيكرز كلاسيك برقبة منخفضة",
    "cat": "men",
    "sub": "أحذية رياضية",
    "colors": [
      {
        "name": "أسود/أبيض",
        "hex": "#1F1F1F"
      }
    ],
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "desc": "سنيكرز كلاسيك برقبة منخفضة وتصميم بسيط بثلاثة أشرطة، يناسب الجينز والبنطلون القماش.",
    "specs": [
      [
        "الماركة",
        "adidas"
      ],
      [
        "الشكل",
        "Low top"
      ],
      [
        "الإغلاق",
        "رباط"
      ]
    ],
    "id": "6428c6a9dc1175abc65ca01f",
    "price": 1629,
    "rating": 4.5,
    "ratingCount": 4,
    "sold": 230,
    "stock": 70,
    "brand": "Adidas",
    "createdAt": "2023-04-02T00:04:57.368Z",
    "images": [
      "/products/6428c6a9dc1175abc65ca01f-1.webp",
      "/products/6428c6a9dc1175abc65ca01f-2.webp",
      "/products/6428c6a9dc1175abc65ca01f-3.webp",
      "/products/6428c6a9dc1175abc65ca01f-4.webp"
    ]
  },
  {
    "slug": "galaxy-6",
    "name": "حذاء جري Galaxy 6",
    "short": "حذاء جري بلون أزرق",
    "cat": "men",
    "sub": "أحذية رياضية",
    "colors": [
      {
        "name": "أزرق",
        "hex": "#3A5A8C"
      }
    ],
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "desc": "حذاء جري بنعل مرن وطبقة علوية من القماش، خفيف ومناسب للتمرين اليومي.",
    "specs": [
      [
        "الماركة",
        "adidas"
      ],
      [
        "الاستخدام",
        "جري"
      ],
      [
        "المادة",
        "قماش"
      ]
    ],
    "id": "6428c5b7dc1175abc65ca019",
    "price": 1629,
    "rating": 0,
    "ratingCount": 0,
    "sold": 154,
    "stock": 60,
    "brand": "Adidas",
    "createdAt": "2023-04-02T00:00:55.928Z",
    "images": [
      "/products/6428c5b7dc1175abc65ca019-1.webp",
      "/products/6428c5b7dc1175abc65ca019-2.webp",
      "/products/6428c5b7dc1175abc65ca019-3.webp",
      "/products/6428c5b7dc1175abc65ca019-4.webp"
    ]
  },
  {
    "slug": "dobby-shirt",
    "name": "قميص Dobby بأكمام طويلة",
    "short": "قميص رجالي أزرق بقصّة ضيقة",
    "cat": "men",
    "sub": "قمصان",
    "colors": [
      {
        "name": "أزرق",
        "hex": "#5A7A9A"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "desc": "قميص رجالي بقصّة ضيقة من قماش Dobby بمزيج قطن وبوليستر، يناسب العمل والمناسبات الخفيفة.",
    "specs": [
      [
        "المادة",
        "قطن ٦٤٪ — بوليستر ٣٦٪"
      ],
      [
        "القصّة",
        "Slim fit"
      ],
      [
        "الياقة",
        "عادية"
      ]
    ],
    "id": "6428c3b8dc1175abc65ca00e",
    "price": 549,
    "rating": 4,
    "ratingCount": 7,
    "sold": 181,
    "stock": 60,
    "brand": "LC Waikiki",
    "createdAt": "2023-04-01T23:52:24.326Z",
    "images": [
      "/products/6428c3b8dc1175abc65ca00e-1.webp",
      "/products/6428c3b8dc1175abc65ca00e-2.webp",
      "/products/6428c3b8dc1175abc65ca00e-3.webp",
      "/products/6428c3b8dc1175abc65ca00e-4.webp"
    ]
  },
  {
    "slug": "navy-knit-sweater",
    "name": "بلوفر برقبة دائرية",
    "short": "بلوفر كحلي من القطن",
    "cat": "men",
    "sub": "تريكو",
    "colors": [
      {
        "name": "كحلي",
        "hex": "#22304A"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "desc": "بلوفر من القطن ١٠٠٪ برقبة دائرية وأكمام طويلة، دافئ وخفيف ويسهل تنسيقه.",
    "specs": [
      [
        "المادة",
        "قطن ١٠٠٪"
      ],
      [
        "الرقبة",
        "دائرية"
      ],
      [
        "العناية",
        "غسيل على ٣٠ درجة"
      ]
    ],
    "id": "6428c320dc1175abc65ca008",
    "price": 449,
    "rating": 4.3,
    "ratingCount": 3,
    "sold": 185,
    "stock": 50,
    "brand": "LC Waikiki",
    "createdAt": "2023-04-01T23:49:52.387Z",
    "images": [
      "/products/6428c320dc1175abc65ca008-1.webp",
      "/products/6428c320dc1175abc65ca008-2.webp",
      "/products/6428c320dc1175abc65ca008-3.webp",
      "/products/6428c320dc1175abc65ca008-4.webp"
    ]
  },
  {
    "slug": "striped-tricot-sweater",
    "name": "بلوفر تريكو مخطط",
    "short": "بلوفر مخطط بأكمام طويلة",
    "cat": "men",
    "sub": "تريكو",
    "colors": [
      {
        "name": "مخطط",
        "hex": "#4A5A6A"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "desc": "بلوفر تريكو بخطوط رأسية وأساور مضلعة عند الأكمام والأسفل، من قماش تريكو ناعم.",
    "specs": [
      [
        "المادة",
        "تريكو"
      ],
      [
        "القصّة",
        "Regular fit"
      ],
      [
        "العناية",
        "غسيل لطيف"
      ]
    ],
    "id": "6428c0fedc1175abc65c9ffd",
    "price": 599,
    "rating": 4.5,
    "ratingCount": 2,
    "sold": 180,
    "stock": 100,
    "brand": "LC Waikiki",
    "createdAt": "2023-04-01T23:40:46.486Z",
    "images": [
      "/products/6428c0fedc1175abc65c9ffd-1.webp",
      "/products/6428c0fedc1175abc65c9ffd-2.webp",
      "/products/6428c0fedc1175abc65c9ffd-3.webp",
      "/products/6428c0fedc1175abc65c9ffd-4.webp"
    ]
  },
  {
    "slug": "colorblock-sweater",
    "name": "بلوفر تريكو بلوك ألوان",
    "short": "بلوفر بكتل لونية",
    "cat": "men",
    "sub": "تريكو",
    "colors": [
      {
        "name": "متعدد",
        "hex": "#7A6A55"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "desc": "بلوفر تريكو بكتل لونية على الصدر وأساور مضلعة، يعطي شكلًا مختلفًا عن البلوفers السادة.",
    "specs": [
      [
        "المادة",
        "تريكو"
      ],
      [
        "القصّة",
        "Regular fit"
      ],
      [
        "العناية",
        "غسيل لطيف"
      ]
    ],
    "id": "6428c042dc1175abc65c9ff7",
    "price": 549,
    "rating": 5,
    "ratingCount": 2,
    "sold": 259,
    "stock": 500,
    "brand": "LC Waikiki",
    "createdAt": "2023-04-01T23:37:38.808Z",
    "images": [
      "/products/6428c042dc1175abc65c9ff7-1.webp",
      "/products/6428c042dc1175abc65c9ff7-2.webp",
      "/products/6428c042dc1175abc65c9ff7-3.webp",
      "/products/6428c042dc1175abc65c9ff7-4.webp"
    ]
  },
  {
    "slug": "polo-knit-sweater",
    "name": "بلوفر بياقة بولو",
    "short": "بلوفر قطن بياقة بولو",
    "cat": "men",
    "sub": "تريكو",
    "colors": [
      {
        "name": "متعدد",
        "hex": "#6E7C6A"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "desc": "بلوفر من القطن ١٠٠٪ بياقة بولو وأكمام قصيرة، خفيف ويناسب الجو المعتدل.",
    "specs": [
      [
        "المادة",
        "قطن ١٠٠٪"
      ],
      [
        "الياقة",
        "بولو"
      ],
      [
        "الأكمام",
        "قصيرة"
      ]
    ],
    "id": "6428bf40dc1175abc65c9ff1",
    "price": 349,
    "rating": 3,
    "ratingCount": 2,
    "sold": 208,
    "stock": 360,
    "brand": "LC Waikiki",
    "createdAt": "2023-04-01T23:33:20.197Z",
    "images": [
      "/products/6428bf40dc1175abc65c9ff1-1.webp",
      "/products/6428bf40dc1175abc65c9ff1-2.webp",
      "/products/6428bf40dc1175abc65c9ff1-3.webp",
      "/products/6428bf40dc1175abc65c9ff1-4.webp"
    ]
  },
  {
    "slug": "blue-striped-sweater",
    "name": "بلوفر تريكو مخطط أزرق",
    "short": "بلوفر مخطط بلون أزرق",
    "cat": "men",
    "sub": "تريكو",
    "colors": [
      {
        "name": "أزرق",
        "hex": "#3F5E86"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "desc": "بلوفر تريكو بلون أزرق بخطوط أفقية، من قطن ١٠٠٪ مع بطانة قطنية خفيفة.",
    "specs": [
      [
        "المادة",
        "قطن ١٠٠٪"
      ],
      [
        "اللون",
        "أزرق"
      ],
      [
        "القصّة",
        "Regular fit"
      ]
    ],
    "id": "6428be2bdc1175abc65c9fe6",
    "price": 549,
    "rating": 4,
    "ratingCount": 1,
    "sold": 164,
    "stock": 300,
    "brand": "LC Waikiki",
    "createdAt": "2023-04-01T23:28:43.578Z",
    "images": [
      "/products/6428be2bdc1175abc65c9fe6-1.webp",
      "/products/6428be2bdc1175abc65c9fe6-2.webp",
      "/products/6428be2bdc1175abc65c9fe6-3.webp",
      "/products/6428be2bdc1175abc65c9fe6-4.webp"
    ]
  },
  {
    "slug": "plaid-pajama-set",
    "name": "طقم بيجامة بلايد",
    "short": "بيجامة رجالية بلايد",
    "cat": "men",
    "sub": "بيجامات",
    "colors": [
      {
        "name": "بلايد",
        "hex": "#8A5A4A"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "desc": "طقم بيجامة من الفليس بلون بلايد، قطعتان (قميص وبنطلون) دافئتان للبيت والشتاء.",
    "specs": [
      [
        "المادة",
        "بوليستر فليس"
      ],
      [
        "القطع",
        "قميص وبنطلون"
      ],
      [
        "العناية",
        "غسيل على ٣٠ درجة"
      ]
    ],
    "id": "6428bd0bdc1175abc65c9fdb",
    "price": 699,
    "rating": 4.5,
    "ratingCount": 2,
    "sold": 154,
    "stock": 200,
    "brand": "LC Waikiki",
    "createdAt": "2023-04-01T23:23:55.488Z",
    "images": [
      "/products/6428bd0bdc1175abc65c9fdb-1.webp",
      "/products/6428bd0bdc1175abc65c9fdb-2.webp",
      "/products/6428bd0bdc1175abc65c9fdb-3.webp",
      "/products/6428bd0bdc1175abc65c9fdb-4.webp"
    ]
  },
  {
    "slug": "leather-look-coat",
    "name": "جاكيت جلد صناعي",
    "short": "جاكيت بياقة واقفة",
    "cat": "men",
    "sub": "جاكيتات",
    "colors": [
      {
        "name": "أسود",
        "hex": "#141414"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "desc": "جاكيت بشبه الجلد الطبيعي بلون أسود، بقصّة ضيقة وياقة واقفة وسحّاب أمامي.",
    "specs": [
      [
        "الخامة",
        "جلد صناعي"
      ],
      [
        "القصّة",
        "Slim fit"
      ],
      [
        "الياقة",
        "واقفة"
      ]
    ],
    "id": "6428bbdedc1175abc65c9fce",
    "price": 1499,
    "rating": 3.7,
    "ratingCount": 7,
    "sold": 226,
    "stock": 200,
    "brand": "LC Waikiki",
    "createdAt": "2023-04-01T23:18:54.840Z",
    "images": [
      "/products/6428bbdedc1175abc65c9fce-1.webp",
      "/products/6428bbdedc1175abc65c9fce-2.webp",
      "/products/6428bbdedc1175abc65c9fce-3.webp",
      "/products/6428bbdedc1175abc65c9fce-4.webp"
    ]
  }
]

export const categories = [
  { id: 'all', name: 'كل المنتجات' },
  { id: 'women', name: 'نسائي' },
  { id: 'men', name: 'رجالي' },
] as const

export const subs = Array.from(new Set(products.map(p => p.sub)))

export function getProduct(slug: string) {
  return products.find(p => p.slug === slug)
}

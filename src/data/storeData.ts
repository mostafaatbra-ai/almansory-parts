export type PageRoute = 'home' | 'product' | 'about' | 'branches' | 'contact';

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface Product {
  id: string;
  oem: string;
  oemAlt?: string;
  name: string;
  shortName: string;
  category: string;
  categoryShort: string;
  originTag: string;
  origin: string;
  saleType: string;
  shipping: string;
  price: number;
  priceFormatted: string;
  badgeText: string;
  badgeVariant: 'success' | 'new';
  section: 'featured' | 'latest';
  description: string;
  compatibleModels: string[];
  modelEras: string[];
  image: string;
  imageAlt: string;
  gallery: GalleryImage[];
}

export interface HiluxModelEra {
  id: string;
  years: string;
  title: string;
  description: string;
}

export interface Branch {
  id: string;
  name: string;
  badge: string;
  badgePrimary?: boolean;
  address: string;
  phones: string[];
  hours: string;
  managerName: string;
  managerImage?: string;
  image: string;
  imageAlt: string;
  whatsappNumber: string;
}

export const STORE_INFO = {
  nameAr: 'المنصوري عون الله',
  nameEn: 'Al Mansory Awn Allah',
  tagline: 'قطع غيار تويوتا هايلوكس',
  address: 'عطبرة – المنطقة الصناعية الجديدة – شارع السلاح الطبي',
  shippingText: 'شحن لجميع ولايات السودان',
  primaryPhone: '0119025600',
  secondaryPhone: '0123015758',
  whatsappPrimary: '249119025600',
  whatsappSecondary: '249123015758',
  hours: 'السبت – الخميس: 8:00 صباحاً – 6:00 مساءً',
};

export const STORE_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrCYGTziYNIhe3sM3HL9L1mzAq-PAOrjTwD_8D-lllJ6c2LfkD4X5wHikLopBUfpDvjswUNbFgVZz4FtrARoHaR2x0umeGs7wDHosiTDqH26pS7bK4weBkIlNCnKaG5_ZGzYhTJGEuSwI2xEpldi2EGlXSLndcshYq69rNlKNE2uwx6nDqrQbsvqzFv3Afa8ThOQscG_spBt6FtLZSzICGRuuBhMG4NBOiZzct00Zmjdg7zJXJZoQSqNXw',
  heroHilux: 'https://lh3.googleusercontent.com/aida/ALJJyrAAuxpg-TUdy1twelffDwB-ryScf9AMKyd-Ax9LmhE1YC_fZOk-bTZhgoQrBU-IFcWCbIZmmaG0nY1XJkBpU11NT5CJoA21Oh9syUj0rg5VIyYyT3TPsGInqbjY9P5nKmF_JP9l6sujwDOqbu2Bp1Sye2chUZ8sgvhYesH5lDUkqM4AvCRqt62bZbH9Pccj8ER9ro_tBft7OXAujnekViwmnx0YEA5F4VutUK0uHVrzNdUFng',
  storeFrontAtbara: 'https://lh3.googleusercontent.com/aida/ALJJyrCThihb_Q9jBXoS6eARHiEYmqIC5Hwjm-eIh3xQKi4DPdc8EnFx6Whj_6V1L57z6BTFWUtQw7_waocjlL2n28TwERh-FLtc1jyEhiOB4KWkxo4yWsmUG7IR6kJstyXWg0HckfzIGhiJPTV8x-ki1HmDX6trb022So6WCkQ1MJl_v12F1SIEuF0dg2g9aIB21BXAkI2rJNbBxg3LUBTs33RYdQli0Rh6bXEL_z_GJfEaE3COAHeavPeMsg7I_Q',
  warehouseShelves: 'https://lh3.googleusercontent.com/aida/ALJJyrDj8ugmc9HlMUObs7SpmX8kNI_V60vVmqYrfq0tIEx9WgID-gMjIsvc5GOAKaKPi0IBydhut6HBcf4iSY0z-7EovaFMx0tgGQ2aiOvfpa0KYrGh7TN4hUqWUjS2Dzgoi8s2Otk7X7nPr5I8DCgKEsfZg9yQgCqNBatxHAmDxC99uEt8_Sh6EptZv_zgSzMvjeC15sC3O6u8xXOG6edrzdrdN03_6Ho7hzdQ9PHmZXCU5UDZInqidGw393XaWKjmRVye',
  brakePadsBox: 'https://lh3.googleusercontent.com/aida/ALJJyrCe-kwyfAICPyomXTpnKFIpnOf1NadM5OivMAEyWi8aGfHQuXFlSx-FRJHNf4ABL2rizS2Mebi2GXtEyNAyzl4hRSy8DEg38-AkmyB34DYUDLOUOjfNJU1WjYfLg1FXXtCatmnSB3Gg0WLqnSuwz6-LTYQVXozcmO5w1yaEXzIRqP_l_0gHMASaw_GU_5M_8SASn9j8uLnk37pTvAu7pNgLCDgVEYvD02lO3IBEf2Npg6fHPFgRnczHTTDXoyo',
  brakePadsAngle2: 'https://lh3.googleusercontent.com/aida/ALJJyrBvIfLUJKTF3CnEMC3z1X4kzy_jawzGhBDc5x2ykpoKRsou6LmTHTyXBUvYsOcTnVdPhIfPInBujO5XpVsAT4VaQ7DC1SKK78WA21_ByZbpZPORsBH4Ak-Jc6sPUn5wOKJZYUsvL7OtX2WdUuRW_DxKIOLgyUm5239zfrKXM2OzhgtY6zehGoCpdWooQ7AnlVjSqiZvXqhVA9pcauJxI7d1Awujh_cr1ShIEzAkRDvvaftz7zW2jwyrgdW-bOZENhA',
  brakePadsAngle3: 'https://lh3.googleusercontent.com/aida/ALJJyrCt7K449nx8x0rfJORFgoV7ZwNyVmD_ZLTQ3kAH5y97A7RoLLYXRwQro99DG1O1fnV7OffkDxdWBl5vSMINhymj1Ojbd1YbkZVxNWM1EXLgNq3jEdf9c_MHZVxhHCpEp3iNAfeZhnNlg3RQQQ-cisfFuc3GX8AqhgMXF41g9143La2zxVozjCJAWlgCmQSjCKqk3uWhP2GmOObrmUyfnsE32WwhkInf7JOLnyZb0KoEY4wMB9K4sTDqzwkZGWqTrK0',
  brakePads: 'https://lh3.googleusercontent.com/aida/ALJJyrCEv4P6j7ctnavg_4td_MXy7Umzx8nu9EnhSZPLteSnLiNjZibDFMMi3P7cn3E7nPCiQuhar2DJUvxf7GzUKxT4GuZItit3V8yhYLhilqc-PTbm0uwJ0bVqG09_DkBgqF7N2Cq1IJH9mPZboVLTWHvnRRbj3Zf7ONTxZhifYqIwHQn6HzWE5fvTjDV26ReJCEr1_W0M9Ldl2cQDcd96BGcwSsPIWu5wxcDAkUO9k_vy-JDwtbL863Df7g',
  shockAbsorber: 'https://lh3.googleusercontent.com/aida/ALJJyrBxZ4BlRIgwvPggjehxzgzoqMHcWTPN5JNFBLjw9q1qB4oMBgB-sLvfmUg8aN7j1pRFdGgR87S-vQGECIEpajZ7Tbj749a9_JZ9er5VNKInkEyjpUyaO_pw-E2MmuRGlriuZqjPRoiJWDVX7I24O-IgVVC6HrzM0317zcUE-zZk9Ts-VQbCDxQpiZpQ8zERjOv17eYGFg9vc0Wv8_3NFEI9tPdFNsC2dqU5Qxr0thUdAjENtX8nkriAFK6osYo',
  headlight: 'https://lh3.googleusercontent.com/aida/ALJJyrBoUC3-Lk3bmPvhSswGhbSzpPuW9PL4JnpGaIRMmwqr6UzQU37bs7Ox9pIgzXiwmPAdF6sigvOvj_xA3ZSvRNyGt3OFooVg7DPfk7UFivxERemql5hIRIjvEdAbcHfwyJNOqmq84TnukgKpQT0FmfjeEI46n1h8uiKjEtx-DqfAveaKxzkyRgJ5gjeEIMqYl_Ls_Ql6Meh8qNLEYdcZeFYqaTNrLMkXWCoCYSmaU2qUs5cBkhzPf7KR',
  clutchKit: 'https://lh3.googleusercontent.com/aida/ALJJyrDHS-iJoHIpEzYwTKEQu2fNU1SVlqTkzPDKXMAESgi-mZd96U1uIjQhXETgJD00ziKBj46v5Z3HJilHQD8dkj9AgFBv8UXA35n3xBjTTyIf5PgqZ0yOdVl3FTDXWG45385UPptcGqgmesU0eTHqjarM90efrxAkysYkxsy4z0GavXEFwhPGo3-Pj-O9m0nLhY9Ft35gi-OZYi3U8FRgzApJVAfXT1627T4L3d72IP7Dq7ORtNhRP8s61Q',
  oilFilter: 'https://lh3.googleusercontent.com/aida/ALJJyrAZA-OgZ_e-78qVgg0G94_tGr0bO7etR0vzk0o1X2LhjYoWBng68tGbaWTNTbHqdVtTExu_CMD5mQI-9Ecxl9UVKaYkOAXBHW_fNxn9Cy9GggBMqo6_YvMsC5ZTeltAI4zesDlp_0oxKn_qGYgn468bG-AohajwECF7Ywn-nmtcsicsbEwgDJi69AUAD4Sojxs7Ko-HlRCKbjhJI_NDNHBOyN3ns0ei0TzbEowB9KpsNfNw2eNIYRdhWw',
  alternator: 'https://lh3.googleusercontent.com/aida/ALJJyrDXSdIADjtjoyXu-CRMdjVtDz9TqJKzQDhl6t7ixUjwe7QFOBjkghl--v4z8bmxVIB2TOHWIru9LPz55pURSfCZvUee7UjkaDWp9-Pm_xWmQoV-lQWHMU5qUnTDNKr3aMz9ZRxWBiYQrT1SrKXzY8XibMjtGLIUi1JfRrry1puzAy9nhQqy_O10HF10Gip-BRcaypOKJLGs9O6-5VvTIPWZtSwalkCjK49LRU_o56ZbxkQGiC-e6K9RvA',
  branchPortSudan: 'https://lh3.googleusercontent.com/aida/ALJJyrDbLlxb19n356URhiH1Y910UhozQR_JCZl6mgayoSUSKEdb3apb2YJqhu4VzNPrLS8WFRHmArVcGusxYnYPkho-d546pVD8IczS-RorGFWXgPIrOLDqF73KPfd3Z3RLA5TjzMaFC9tVAfIrXMgjB49Hay0VZsvU_swnVdNlaDmeHx3612G7IQHQr-l-jqrhGkOdKc6tZtwEAM9YPShzzdEabmAU5QSk8BixjVHoHDVUrMCUGwVCoiVpGYU',
  branchKhartoum: 'https://lh3.googleusercontent.com/aida/ALJJyrA8kE3nxiZO7x9t3Oh7a2KVa47FMwdAMkD4Y6Quf6lii88GfVSCxpHbE-rIlvUx2fIhk9hanB6yHiAHMqfPVTgimBDp9RmKRqRXfDMwfw36I9HqHiIPoHfp-5PUjb4f_GdfFgufAgmdf0MaakPnjiHVEXckB5mJbxZhd7ZXDREr-JUBpNscaF0tGTtuYuTigG3-cmfUdh7e43JR5BtxIWjQSLSvtbKaOB4s7k7Gaz-Jc68x0mpjsLCEqg',
  manager1: 'https://lh3.googleusercontent.com/aida/ALJJyrAafXgJSG4o3ymfKSJSKiTgmMVMT3LFba5xLpmLtD9hYHh3NQzrbbSWi0HhN1S1DZ29iKR83aBBm9OYbfqXJL0CtALEyFgR8Fmg4mJIBsCvMYjAosudOuhAhZsL5_x8DHAGDidNnD125DDSZeg21E4P0bBADJDJy8Cs1Tzm9rJaspf0-iOu2CGcfEbeZTvsuTGaO00Y0RbTVr8HS4bUVEBhFw6Djg41qiGu2Pkb4MiivCZ4',
  manager2: 'https://lh3.googleusercontent.com/aida/ALJJyrAUoWRG7oxnnvpBbMkwbxDUxZzB1sbttxGflQ4aMpZwzcun493HW3oYSheqoVums-6iGfQ6_T_pVToTJRjzwThBIDbMl2wmMAGiWhLVZsoa4RDVgF-1iXWI-tkQi0o7VXLx3ddo-7jpBmjb2KLhgYSeT1y1hO-S2XlCd5eISCvac-JeOPclDeu2yXbJq03q3cd8owv183WyMz3eobqQvLSs9nI4rF_HImHf4WKoJeqgn_fP',
};

export const PRODUCTS: Product[] = [
  {
    id: 'brake-pads-front',
    oem: '04465-0K240',
    oemAlt: '04465-0K240 / 04465-0K360',
    name: 'طقم فحمات فرامل أمامية هايلوكس 2016–2024',
    shortName: 'طقم فحمات فرامل أمامية هايلوكس',
    category: 'قسم الفرامل • أصلي ياباني',
    categoryShort: 'قسم الفرامل',
    originTag: 'قسم الفرامل • أصلي ياباني (Toyota Genuine)',
    origin: 'اليابان (Toyota Motor Corp)',
    saleType: 'جملة وقطاعي',
    shipping: 'شحن يومي لجميع ولايات السودان',
    price: 48500,
    priceFormatted: '48,500 ج.س',
    badgeText: 'متوفر',
    badgeVariant: 'success',
    section: 'featured',
    description:
      'طقم فحمات فرامل أمامية (4 قطع) مصمم خصيصاً لتحمل الحرارة العالية والطرق الوعرة في السودان. يوفر قوة كبح فورية وثابتة مع عمر افتراضي طويل وبدون إصدار أصوات أو غبار زائد على الهوبات.',
    compatibleModels: [
      'تويوتا هايلوكس ريفو (2016 – 2024)',
      'تويوتا هايلوكس روكو (2020 – 2024)',
      'دفع رباعي (4WD) ودفع خلفي (2WD)',
      'محركات الديزل (1GD / 2GD) والبنزين (2TR)',
    ],
    modelEras: ['revo'],
    image: STORE_IMAGES.brakePads,
    imageAlt: 'طقم فحمات فرامل أمامية هايلوكس',
    gallery: [
      { src: STORE_IMAGES.brakePads, alt: 'طقم فحمات فرامل أمامية تويوتا هايلوكس' },
      { src: STORE_IMAGES.brakePadsAngle2, alt: 'تفاصيل سطح الاحتكاك السيراميكي' },
      { src: STORE_IMAGES.brakePadsAngle3, alt: 'اللوح الخلفي المختوم برقم OEM' },
      { src: STORE_IMAGES.brakePadsBox, alt: 'عبوة تويوتا الأصلية مع الفحمات' },
    ],
  },
  {
    id: 'shock-absorber-front',
    oem: '48510-09Z80',
    name: 'طقم مساعدات أمامية للخدمة الشاقة هايلوكس',
    shortName: 'طقم مساعدات أمامية للخدمة الشاقة',
    category: 'قسم التعليق والعفشة • 2005–2023',
    categoryShort: 'قسم التعليق والعفشة',
    originTag: 'قسم التعليق والعفشة • أصلي معتمد',
    origin: 'اليابان / تايلاند (Toyota Genuine)',
    saleType: 'جملة وقطاعي',
    shipping: 'شحن يومي لجميع ولايات السودان',
    price: 135000,
    priceFormatted: '135,000 ج.س',
    badgeText: 'متوفر',
    badgeVariant: 'success',
    section: 'featured',
    description:
      'مساعدات أمامية مزدوجة الفعل للخدمة الشاقة، مصممة لامتصاص الصدمات والحفاظ على ثبات سيارة الهايلوكس في الطرق الترابية والأسفار الطويلة مع الحمولات العالية.',
    compatibleModels: [
      'تويوتا هايلوكس فيقو (2005 – 2015)',
      'تويوتا هايلوكس ريفو (2016 – 2023)',
      'مناسب للدفع الرباعي (4WD) والعادي',
      'يتحمل درجات الحرارة العالية والطرق الوعرة',
    ],
    modelEras: ['vigo', 'revo'],
    image: STORE_IMAGES.shockAbsorber,
    imageAlt: 'طقم مساعدات أمامية هايلوكس',
    gallery: [
      { src: STORE_IMAGES.shockAbsorber, alt: 'طقم مساعدات أمامية للخدمة الشاقة هايلوكس' },
      { src: STORE_IMAGES.warehouseShelves, alt: 'مخزون قطع غيار تويوتا هايلوكس في المنصوري عون الله' },
    ],
  },
  {
    id: 'headlight-led-revo',
    oem: '81110-0K691',
    name: 'فانوس إضاءة أمامي LED هايلوكس ريفو',
    shortName: 'فانوس إضاءة أمامي LED هايلوكس ريفو',
    category: 'قسم البودي والإضاءة • 2016–2024',
    categoryShort: 'قسم البودي والإضاءة',
    originTag: 'قسم البودي والإضاءة • مطابقة وكالة',
    origin: 'تايلاند (Toyota OEM)',
    saleType: 'جملة وقطاعي',
    shipping: 'تغليف خاص وشحن لجميع ولايات السودان',
    price: 240000,
    priceFormatted: '240,000 ج.س',
    badgeText: 'متوفر',
    badgeVariant: 'success',
    section: 'featured',
    description:
      'فانوس إضاءة أمامي بتقنية LED عالية السطوع مع عدسة نقية مقاومة للاصفرار والغبار، يمنح رؤية ليلية واضحة ومطابقة كاملة لأبعاد وفيش الوكالة.',
    compatibleModels: [
      'تويوتا هايلوكس ريفو (2016 – 2024)',
      'تويوتا هايلوكس روكو (2020 – 2024)',
      'متوفر جهة اليمين واليسار',
      'تركيب مباشر بدون تعديل أسلاك',
    ],
    modelEras: ['revo'],
    image: STORE_IMAGES.headlight,
    imageAlt: 'شمعة إضاءة أمامية LED هايلوكس ريفو',
    gallery: [
      { src: STORE_IMAGES.headlight, alt: 'فانوس إضاءة أمامي LED هايلوكس ريفو' },
      { src: STORE_IMAGES.heroHilux, alt: 'سيارة تويوتا هايلوكس على الطريق' },
    ],
  },
  {
    id: 'clutch-kit-2kd',
    oem: '31250-0K204',
    name: 'طقم كلتش (صحن وديسك) هايلوكس ديزل 2KD',
    shortName: 'طقم كلتش (صحن وديسك) هايلوكس 2KD',
    category: 'قسم ناقل الحركة • 2005–2015',
    categoryShort: 'قسم ناقل الحركة',
    originTag: 'قسم ناقل الحركة • أصلي ياباني',
    origin: 'اليابان (AISIN / Toyota Genuine)',
    saleType: 'جملة وقطاعي',
    shipping: 'شحن يومي لجميع ولايات السودان',
    price: 185000,
    priceFormatted: '185,000 ج.س',
    badgeText: 'متوفر',
    badgeVariant: 'success',
    section: 'featured',
    description:
      'طقم كلتش متكامل يشمل الصحن والديسك لتحمل عزم محركات الديزل 2KD في ظروف العمل الشاق والسحب، بنعومة عالية عند التعشيق وعمر خدمة طويل.',
    compatibleModels: [
      'تويوتا هايلوكس فيقو (2005 – 2015)',
      'محرك ديزل 2KD-FTV سعة 2.5 لتر',
      'دبل كابينة وسنجل كابينة',
      'ناقل حركة يدوي (قير عادي)',
    ],
    modelEras: ['vigo'],
    image: STORE_IMAGES.clutchKit,
    imageAlt: 'طقم دبرياج كلتش كامل هايلوكس',
    gallery: [
      { src: STORE_IMAGES.clutchKit, alt: 'طقم كلتش (صحن وديسك) هايلوكس ديزل 2KD' },
      { src: STORE_IMAGES.warehouseShelves, alt: 'تنظيم وتخزين الأصناف الأصلية' },
    ],
  },
  {
    id: 'oil-air-filter-kit',
    oem: '90915-YZZD2',
    name: 'طقم فلتر زيت وهواء تويوتا هايلوكس',
    shortName: 'طقم فلتر زيت وهواء تويوتا هايلوكس',
    category: 'قسم الفلاتر والصيانة • جميع الموديلات',
    categoryShort: 'قسم الفلاتر والصيانة',
    originTag: 'قسم الفلاتر والصيانة • صيانة دورية أصلية',
    origin: 'تايلاند / اليابان (Toyota Genuine)',
    saleType: 'جملة وقطاعي',
    shipping: 'شحن يومي لجميع ولايات السودان',
    price: 22000,
    priceFormatted: '22,000 ج.س',
    badgeText: 'وصل حديثاً',
    badgeVariant: 'new',
    section: 'latest',
    description:
      'طقم صيانة دورية يتضمن فلتر زيت وفلتر هواء عالي الكفاءة لالتقاط الشوائب والأتربة الدقيقة وحماية المحرك وإطالة عمره التشغيلي.',
    compatibleModels: [
      'هايلوكس ريفو / روكو (2016 – 2024)',
      'هايلوكس فيقو (2005 – 2015)',
      'هايلوكس الجيل السادس (1998 – 2004)',
      'الموديلات الكلاسيكية (1989 – 1997)',
    ],
    modelEras: ['revo', 'vigo', 'gen6', 'classic'],
    image: STORE_IMAGES.oilFilter,
    imageAlt: 'طقم فلاتر زيت وهواء هايلوكس',
    gallery: [
      { src: STORE_IMAGES.oilFilter, alt: 'طقم فلتر زيت وهواء تويوتا هايلوكس' },
      { src: STORE_IMAGES.brakePadsBox, alt: 'عبوات تويوتا الأصلية المعتمدة' },
    ],
  },
  {
    id: 'alternator-diesel',
    oem: '27060-0L022',
    name: 'دينمو شحن أصلي هايلوكس ديزل 1GD/2KD',
    shortName: 'دينمو شحن أصلي هايلوكس ديزل',
    category: 'قسم الكهرباء • 2008–2024',
    categoryShort: 'قسم الكهرباء',
    originTag: 'قسم الكهرباء • أصلي DENSO',
    origin: 'اليابان (DENSO / Toyota Genuine)',
    saleType: 'جملة وقطاعي',
    shipping: 'شحن يومي لجميع ولايات السودان',
    price: 295000,
    priceFormatted: '295,000 ج.س',
    badgeText: 'وصل حديثاً',
    badgeVariant: 'new',
    section: 'latest',
    description:
      'دينمو شحن كهرباء أصلي بقوة خرج ثابتة لضمان شحن البطارية وكفاءة تشغيل كافة الأنظمة الكهربائية والتكييف والإضاءة حتى في الظروف الحارة.',
    compatibleModels: [
      'هايلوكس ريفو / روكو (2016 – 2024)',
      'هايلوكس فيقو (2008 – 2015)',
      'محركات الديزل 1GD / 2GD / 2KD',
      'مطابقة كاملة للفيش والقواعد الأصلية',
    ],
    modelEras: ['revo', 'vigo'],
    image: STORE_IMAGES.alternator,
    imageAlt: 'دينمو شحن كهرباء هايلوكس',
    gallery: [
      { src: STORE_IMAGES.alternator, alt: 'دينمو شحن أصلي هايلوكس ديزل 1GD/2KD' },
      { src: STORE_IMAGES.warehouseShelves, alt: 'مخزون قطع غيار تويوتا هايلوكس' },
    ],
  },
  {
    id: 'rear-brake-shoes-vigo',
    oem: '04495-0K120',
    name: 'قماش فرامل خلفي هايلوكس فيقو',
    shortName: 'قماش فرامل خلفي هايلوكس فيقو',
    category: 'قسم الفرامل • 2005–2015',
    categoryShort: 'قسم الفرامل',
    originTag: 'قسم الفرامل • أصلي ياباني',
    origin: 'اليابان (Toyota Genuine)',
    saleType: 'جملة وقطاعي',
    shipping: 'شحن يومي لجميع ولايات السودان',
    price: 41000,
    priceFormatted: '41,000 ج.س',
    badgeText: 'متوفر',
    badgeVariant: 'success',
    section: 'latest',
    description:
      'طقم قماش فرامل خلفي (درامات) عالي التحمل يوفر ثباتاً ممتازاً عند الكبح والوقوف على المنحدرات مع الحمولات المختلفة.',
    compatibleModels: [
      'تويوتا هايلوكس فيقو (2005 – 2015)',
      'دفع رباعي (4WD) ودفع خلفي (2WD)',
      'محركات 2KD و 5L و 2TR',
      'يشمل كامل طقم المحور الخلفي',
    ],
    modelEras: ['vigo'],
    image: STORE_IMAGES.brakePads,
    imageAlt: 'فحمات فرامل خلفية هايلوكس 2005-2015',
    gallery: [
      { src: STORE_IMAGES.brakePads, alt: 'قماش فرامل خلفي هايلوكس فيقو' },
      { src: STORE_IMAGES.brakePadsBox, alt: 'عبوة تويوتا الأصلية' },
    ],
  },
  {
    id: 'rear-shock-98-04',
    oem: '48531-09430',
    name: 'مساعدات خلفية هايلوكس موديلات 98–2004',
    shortName: 'مساعدات خلفية هايلوكس 98–2004',
    category: 'قسم التعليق • جملة وقطاعي',
    categoryShort: 'قسم التعليق والعفشة',
    originTag: 'قسم التعليق • خدمة شاقة',
    origin: 'اليابان (KYB / Toyota OEM)',
    saleType: 'جملة وقطاعي',
    shipping: 'شحن يومي لجميع ولايات السودان',
    price: 98000,
    priceFormatted: '98,000 ج.س',
    badgeText: 'متوفر',
    badgeVariant: 'success',
    section: 'latest',
    description:
      'مساعدات خلفية مخصصة لأجيال الهايلوكس 1998–2004 والكلاسيكية، تعزز توازن السست وتمنع الاهتزازات في الطرق الوعرة مع تحميل البضائع.',
    compatibleModels: [
      'هايلوكس الجيل السادس (1998 – 2004)',
      'الموديلات الكلاسيكية (1989 – 1997)',
      'محركات 3L و 5L و 3RZ و 2L',
      'متوفرة للقطاعي والجملة',
    ],
    modelEras: ['gen6', 'classic'],
    image: STORE_IMAGES.shockAbsorber,
    imageAlt: 'مساعدات خلفية هايلوكس 1998-2004',
    gallery: [
      { src: STORE_IMAGES.shockAbsorber, alt: 'مساعدات خلفية هايلوكس موديلات 98–2004' },
      { src: STORE_IMAGES.warehouseShelves, alt: 'مخزون قطع غيار تويوتا هايلوكس' },
    ],
  },
];

export const HILUX_MODELS: HiluxModelEra[] = [
  {
    id: 'revo',
    years: '2016 – 2024',
    title: 'هايلوكس ريفو / روكو',
    description: 'محركات 1GD و 2GD و 2TR، قطع البودي، الحساسات، والفوانيس الحديثة.',
  },
  {
    id: 'vigo',
    years: '2005 – 2015',
    title: 'هايلوكس فيقو (Vigo)',
    description: 'الأكثر انتشاراً في السودان: محركات 2KD و 5L و 2TR وكافة قطع العفشة.',
  },
  {
    id: 'gen6',
    years: '1998 – 2004',
    title: 'هايلوكس الجيل السادس',
    description: 'قطع محركات 3L و 5L و 3RZ، الجيربوكس، الدفرنس، وأنظمة التبريد.',
  },
  {
    id: 'classic',
    years: '1989 – 1997',
    title: 'الموديلات الكلاسيكية',
    description: 'قطع غيار نادرة وأصلية لموديلات التسعينات (2L، 3Y، والهيكل الخارجي).',
  },
];

export const BRANCHES: Branch[] = [
  {
    id: 'atbara',
    name: 'فرع عطبرة (المركز الرئيسي)',
    badge: 'الفرع الرئيسي',
    badgePrimary: false,
    address: 'عطبرة – المنطقة الصناعية الجديدة – شارع السلاح الطبي',
    phones: ['0119025600', '0123015758'],
    hours: 'السبت – الخميس (8 ص – 6 م)',
    managerName: 'أ. المنصوري عون الله',
    managerImage: STORE_IMAGES.manager1,
    image: STORE_IMAGES.storeFrontAtbara,
    imageAlt: 'الفرع الرئيسي المنصوري عون الله عطبرة',
    whatsappNumber: '249119025600',
  },
  {
    id: 'portsudan',
    name: 'فرع بورتسودان',
    badge: 'فرع الجملة والقطاعي',
    badgePrimary: true,
    address: 'بورتسودان – المنطقة الصناعية – جوار سوق قطع الغيار',
    phones: ['0123015758'],
    hours: 'السبت – الخميس (8:30 ص – 5:30 م)',
    managerName: 'أ. طارق عثمان',
    managerImage: STORE_IMAGES.manager2,
    image: STORE_IMAGES.branchPortSudan,
    imageAlt: 'فرع بورتسودان المنصوري عون الله',
    whatsappNumber: '249123015758',
  },
  {
    id: 'khartoum',
    name: 'نقطة خدمة الخرطوم',
    badge: 'مركز التوزيع والاستلام',
    badgePrimary: true,
    address: 'الخرطوم – المنطقة الصناعية – امتداد شارع الحرية',
    phones: ['0119025600'],
    hours: 'السبت – الخميس (9 ص – 5 م)',
    managerName: 'أ. خالد عبد الله',
    image: STORE_IMAGES.branchKhartoum,
    imageAlt: 'فرع الخرطوم المنصوري عون الله',
    whatsappNumber: '249119025600',
  },
];

export const SUDAN_STATES = [
  'عطبرة / نهر النيل',
  'الخرطوم',
  'بورتسودان / البحر الأحمر',
  'ود مدني / الجزيرة',
  'دنقلا / الشمالية',
  'كسلا / القضارف',
  'الأبيض / كردفان',
  'ولاية أخرى',
];

export const HILUX_FORM_MODELS = [
  'هايلوكس ريفو / روكو (2016 - 2024)',
  'هايلوكس فيقو (2005 - 2015)',
  'هايلوكس (1998 - 2004)',
  'هايلوكس كلاسيك (1989 - 1997)',
];

export function buildWhatsAppUrl(phone: string, text?: string): string {
  const base = `https://wa.me/${phone}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
}

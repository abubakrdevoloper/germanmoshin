/* ==========================================================
   DEUTSCHE AUTO — Vanilla JavaScript Application
   46 Verified German Car Models + Search, Filter, Sort,
   Modal, Favorites (LocalStorage), Statistics & Comparator
   ========================================================== */

"use strict";

const BRAND_INFO = [
  {
    name: "Mercedes-Benz",
    code: "MB",
    city: "Shtutgart • 1926",
    motto: "Hashamat, innovatsion xavfsizlik va AMG quvvati uyg'unligi."
  },
  {
    name: "BMW",
    code: "BMW",
    city: "Myunxen • 1916",
    motto: "Freude am Fahren — mukammal boshqaruv va M-seriya dinamikasi."
  },
  {
    name: "Audi",
    code: "AUDI",
    city: "Ingolshtadt • 1909",
    motto: "Vorsprung durch Technik — quattro tizimi va RS sport ruhiyati."
  },
  {
    name: "Porsche",
    code: "POR",
    city: "Shtutgart-Tsuffenxauzen • 1931",
    motto: "Afsonaviy 911 muhandisligi va trek uchun yaratilgan aniqlik."
  },
  {
    name: "Volkswagen",
    code: "VW",
    city: "Volfsburg • 1937",
    motto: "Xalqona ishonchlilik, R-seriya quvvati va ID elektr texnologiyasi."
  },
  {
    name: "Maybach",
    code: "MAY",
    city: "Shtutgart • 1909",
    motto: "Oliy toifadagi shohona qulaylik va V12 sukunatli qudrat."
  },
  {
    name: "Opel",
    code: "OPEL",
    city: "Ryusselsxaym • 1862",
    motto: "Amaliy nemis muhandisligi va zamonaviy GSe dinamikasi."
  }
];

const GERMAN_CARS = [
  {
    id: 1,
    name: "Mercedes-Benz S-Class (W223)",
    brand: "Mercedes-Benz",
    year: 2024,
    hp: 496,
    accel: 4.4,
    topSpeed: 250,
    price: 128000,
    engine: "4.0L V8 Biturbo Mild-Hybrid",
    drivetrain: "4MATIC AWD",
    transmission: "9G-TRONIC Avtomat",
    category: "Sedan",
    description: "Zamonaviy hashamat etaloni: MBUX 3D kokpit, faol E-ACTIVE BODY CONTROL osma tizimi va shovqinsiz salon.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Mercedes-AMG_S_63_%28W223%29_IMG_8215.jpg/960px-Mercedes-AMG_S_63_%28W223%29_IMG_8215.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 2,
    name: "Mercedes-AMG G 63 (G-Wagon)",
    brand: "Mercedes-Benz",
    year: 2024,
    hp: 577,
    accel: 4.5,
    topSpeed: 220,
    price: 186000,
    engine: "4.0L V8 Biturbo AMG",
    drivetrain: "4MATIC AWD",
    transmission: "AMG SPEEDSHIFT TCT 9G",
    category: "SUV",
    description: "Afsonaviy Geländewagen silueti, uchta differensial blokirovkasi va qo'lda yig'ilgan AMG V8 quvvati.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Mercedes-Benz_G-Klasse_%28W463%29_G_63_AMG_%282018%29_%2852573454474%29.jpg/960px-Mercedes-Benz_G-Klasse_%28W463%29_G_63_AMG_%282018%29_%2852573454474%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 3,
    name: "Mercedes-AMG GT 63 S",
    brand: "Mercedes-Benz",
    year: 2024,
    hp: 630,
    accel: 3.1,
    topSpeed: 315,
    price: 195000,
    engine: "4.0L V8 Biturbo",
    drivetrain: "4MATIC+ AWD",
    transmission: "AMG SPEEDSHIFT MCT 9G",
    category: "Coupe",
    description: "Affalterbaxning flagman sport kupesi: faol aerodinamika va superkar darajasidagi dinamik boshqaruv.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Mercedes-AMG_C192_1X7A0832.jpg/960px-Mercedes-AMG_C192_1X7A0832.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 4,
    name: "Mercedes-Benz E-Class (W214)",
    brand: "Mercedes-Benz",
    year: 2024,
    hp: 375,
    accel: 4.5,
    topSpeed: 250,
    price: 72000,
    engine: "3.0L I6 Turbo Mild-Hybrid",
    drivetrain: "4MATIC AWD",
    transmission: "9G-TRONIC Avtomat",
    category: "Sedan",
    description: "Yangi avlod biznes-sedani: Superscreen raqamli panel, intellektual yordamchilar va yuqori tejamkorlik.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Mercedes-Benz_W214_1X7A0885.jpg/960px-Mercedes-Benz_W214_1X7A0885.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 5,
    name: "Mercedes-AMG C 63 S",
    brand: "Mercedes-Benz",
    year: 2024,
    hp: 671,
    accel: 3.4,
    topSpeed: 280,
    price: 94000,
    engine: "2.0L Turbo + E-Performance Hybrid",
    drivetrain: "4MATIC+ AWD",
    transmission: "AMG SPEEDSHIFT MCT 9G",
    category: "Sedan",
    description: "Formula-1 texnologiyasiga asoslangan elektr turbinali gibrid sport sedani va Drift rejimi.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Mercedes-AMG_C_63_%28W206%29_DSC_8956.jpg/960px-Mercedes-AMG_C_63_%28W206%29_DSC_8956.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 6,
    name: "Mercedes-Benz EQE 500",
    brand: "Mercedes-Benz",
    year: 2024,
    hp: 402,
    accel: 4.7,
    topSpeed: 210,
    price: 86000,
    engine: "Dual Electric Motor (90.6 kWh)",
    drivetrain: "4MATIC AWD",
    transmission: "1-Pog'onali Reduktor",
    category: "Electro",
    description: "Aerodinamik One-Bow dizayni, 550+ km yurish zaxirasi va AIRMATIC pnevmo-osmasi.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Mercedes-AMG_EQE_43_%28V295%29_1X7A5782.jpg/960px-Mercedes-AMG_EQE_43_%28V295%29_1X7A5782.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 7,
    name: "Mercedes-Benz CLS 53 AMG",
    brand: "Mercedes-Benz",
    year: 2023,
    hp: 429,
    accel: 4.5,
    topSpeed: 250,
    price: 89000,
    engine: "3.0L I6 Turbo + EQ Boost",
    drivetrain: "4MATIC+ AWD",
    transmission: "AMG SPEEDSHIFT TCT 9G",
    category: "Coupe",
    description: "To'rt eshikli nafis kupe: agressiv Panamericana panjarasi va silliq 6-silindrli tortish kuchi.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/MERCEDES-BENZ_CLS-CLASS_%28C257%29_China.jpg/960px-MERCEDES-BENZ_CLS-CLASS_%28C257%29_China.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 8,
    name: "Mercedes-AMG SL 63",
    brand: "Mercedes-Benz",
    year: 2024,
    hp: 577,
    accel: 3.6,
    topSpeed: 315,
    price: 183000,
    engine: "4.0L V8 Biturbo",
    drivetrain: "4MATIC+ AWD",
    transmission: "AMG SPEEDSHIFT MCT 9G",
    category: "Roadster",
    description: "2+2 o'rindiqli afsonaviy ochiq tomli rodster: AMG tomonidan noldan loyihalangan alyuminiy shassi.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Mercedes-AMG_SL_63_%28R232%29_1X7A7444.jpg/960px-Mercedes-AMG_SL_63_%28R232%29_1X7A7444.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 9,
    name: "Mercedes-AMG GLE 63 S",
    brand: "Mercedes-Benz",
    year: 2024,
    hp: 603,
    accel: 3.7,
    topSpeed: 280,
    price: 132000,
    engine: "4.0L V8 Biturbo EQ Boost",
    drivetrain: "4MATIC+ AWD",
    transmission: "AMG SPEEDSHIFT TCT 9G",
    category: "SUV",
    description: "Oilaviy kenglik va sport avtomobili dinamikasini birlashtirgan qudratli krossover.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/2023_Mercedes-AMG_GLE_63_S_4MATIC_DSC_8921.jpg/960px-2023_Mercedes-AMG_GLE_63_S_4MATIC_DSC_8921.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 10,
    name: "Mercedes-AMG A 45 S",
    brand: "Mercedes-Benz",
    year: 2024,
    hp: 416,
    accel: 3.9,
    topSpeed: 270,
    price: 68000,
    engine: "2.0L I4 Turbo (M139)",
    drivetrain: "4MATIC+ Torque Control",
    transmission: "AMG SPEEDSHIFT DCT 8G",
    category: "Hatchback",
    description: "Dunyodagi eng kuchli seriyali 4-silindrli xetchbek — shahar ko'chalari uchun haqiqiy raketa.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Mercedes-AMG_A_45_S_4MATIC%2B_%28W177%29_1X7A0310.jpg/960px-Mercedes-AMG_A_45_S_4MATIC%2B_%28W177%29_1X7A0310.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },

  // BMW (10)
  {
    id: 11,
    name: "BMW M5 CS",
    brand: "BMW",
    year: 2022,
    hp: 627,
    accel: 3.0,
    topSpeed: 305,
    price: 148000,
    engine: "4.4L V8 TwinPower Turbo",
    drivetrain: "M xDrive AWD",
    transmission: "8-Pog'onali M Steptronic",
    category: "Sedan",
    description: "Cheklangan seriyadagi eng yengil va eng tezkor M5: karbonli kovsh o'rindiqlar va oltin bronza aksentlar.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/2021_BMW_M5_CS_F90.jpg/960px-2021_BMW_M5_CS_F90.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 12,
    name: "BMW M3 Competition",
    brand: "BMW",
    year: 2024,
    hp: 503,
    accel: 3.5,
    topSpeed: 290,
    price: 86000,
    engine: "3.0L I6 Twin-Turbo (S58)",
    drivetrain: "M xDrive AWD",
    transmission: "8-Pog'onali M Steptronic",
    category: "Sedan",
    description: "Nyurburgringda toblangan G80 shassisi, keng qanotlar va benuqson trek aniqligi.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/BMW_M3_%28G80%29_Miami_Metro_Area%2C_USA.jpg/960px-BMW_M3_%28G80%29_Miami_Metro_Area%2C_USA.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 13,
    name: "BMW M4 Competition",
    brand: "BMW",
    year: 2024,
    hp: 523,
    accel: 3.4,
    topSpeed: 290,
    price: 89500,
    engine: "3.0L I6 Twin-Turbo (S58)",
    drivetrain: "M xDrive AWD",
    transmission: "8-Pog'onali M Steptronic",
    category: "Coupe",
    description: "Uglerod tolali tom, agressiv kupe proporsiyalari va M Drift Analyzer telemetriyasi.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/BMW_M4_%28G82%29_1X7A0155.jpg/960px-BMW_M4_%28G82%29_1X7A0155.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 14,
    name: "BMW X5 M Competition",
    brand: "BMW",
    year: 2024,
    hp: 617,
    accel: 3.7,
    topSpeed: 285,
    price: 124800,
    engine: "4.4L V8 Twin-Turbo + 48V",
    drivetrain: "M xDrive AWD",
    transmission: "8-Pog'onali M Steptronic",
    category: "SUV",
    description: "SAV sinfida sport boshqaruvini belgilab beruvchi M-divizion flagman krossoveri.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/BMW_X5M_%28F95%29_Greater_Toronto_Area%2C_Canada.jpg/960px-BMW_X5M_%28F95%29_Greater_Toronto_Area%2C_Canada.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 15,
    name: "BMW X6 M Competition",
    brand: "BMW",
    year: 2024,
    hp: 617,
    accel: 3.8,
    topSpeed: 290,
    price: 129500,
    engine: "4.4L V8 Twin-Turbo + 48V",
    drivetrain: "M xDrive AWD",
    transmission: "8-Pog'onali M Steptronic",
    category: "SUV",
    description: "Kupe uslubidagi yirtqich krossover: keng iz, faol M differensial va keskin dinamika.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/BMW_X6M_%28F96%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-BMW_X6M_%28F96%29_Washington_DC_Metro_Area%2C_USA.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 16,
    name: "BMW i8 Roadster",
    brand: "BMW",
    year: 2020,
    hp: 369,
    accel: 4.4,
    topSpeed: 250,
    price: 163000,
    engine: "1.5L Turbo + Electric Hybrid",
    drivetrain: "eDrive AWD",
    transmission: "6-Pog'onali Avtomat",
    category: "Roadster",
    description: "Kapalaksimon eshikli futuristik plug-in gibrid sportkari — karbon tolali LifeDrive arxitekturasi.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/BMW_i8_Roadster%2C_GIMS_2018%2C_Le_Grand-Saconnex_%281X7A1877%29.jpg/960px-BMW_i8_Roadster%2C_GIMS_2018%2C_Le_Grand-Saconnex_%281X7A1877%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 17,
    name: "BMW M8 Competition",
    brand: "BMW",
    year: 2024,
    hp: 617,
    accel: 3.0,
    topSpeed: 305,
    price: 141000,
    engine: "4.4L V8 TwinPower Turbo",
    drivetrain: "M xDrive AWD",
    transmission: "8-Pog'onali M Steptronic",
    category: "Coupe",
    description: "BMW Grand Tourer shohi: 3 soniyada 100 km/s va hashamatli Merino charm saloni.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/BMW_F92_M8_Competition_xDrive_Barcelona_Blue_Metallic.jpg/960px-BMW_F92_M8_Competition_xDrive_Barcelona_Blue_Metallic.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 18,
    name: "BMW 7 Series (G70)",
    brand: "BMW",
    year: 2024,
    hp: 536,
    accel: 4.1,
    topSpeed: 250,
    price: 121000,
    engine: "4.4L V8 Twin-Turbo + 48V",
    drivetrain: "xDrive AWD",
    transmission: "8-Pog'onali Steptronic",
    category: "Sedan",
    description: "31.3 dyuymli Theatre Screen, avtomatik eshiklar va billur Swarovski faralari bilan jihozlangan flagman.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/BMW_7-Series_%28G70%29_750e_1X7A1895.jpg/960px-BMW_7-Series_%28G70%29_750e_1X7A1895.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 19,
    name: "BMW Z4 M40i",
    brand: "BMW",
    year: 2024,
    hp: 382,
    accel: 4.1,
    topSpeed: 250,
    price: 68500,
    engine: "3.0L I6 TwinPower Turbo",
    drivetrain: "Orqa tortish (RWD)",
    transmission: "8-Pog'onali Steptronic Sport",
    category: "Roadster",
    description: "50:50 vazn taqsimotiga ega klassik nemis rodsteri — sof haydash zavqi uchun yaratilgan.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/BMW_G29_Z4_M40i_%28Facelift%29_1X7A6946.jpg/960px-BMW_G29_Z4_M40i_%28Facelift%29_1X7A6946.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 20,
    name: "BMW i7 M70",
    brand: "BMW",
    year: 2024,
    hp: 650,
    accel: 3.5,
    topSpeed: 250,
    price: 168500,
    engine: "Dual M eDrive Electric",
    drivetrain: "xDrive AWD",
    transmission: "1-Pog'onali Reduktor",
    category: "Electro",
    description: "BMW M bo'limining eng qudratli elektr sedani — 1100 Nm moment va mutlaq jimjitlik.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/BMW_i7_M70_IAA_2023_1X7A0764.jpg/960px-BMW_i7_M70_IAA_2023_1X7A0764.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },

  // Audi (9)
  {
    id: 21,
    name: "Audi RS 6 Avant",
    brand: "Audi",
    year: 2024,
    hp: 621,
    accel: 3.3,
    topSpeed: 305,
    price: 127000,
    engine: "4.0L V8 TFSI Biturbo",
    drivetrain: "quattro AWD",
    transmission: "8-Pog'onali Tiptronic",
    category: "Wagon",
    description: "Dunyodagi eng mashhur super-universal: 621 ot kuchi, keng yukxona va tajovuzkor RS kuzov.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Audi_RS_6_Avant_C8_Merlin_Purple_%281%29.jpg/960px-Audi_RS_6_Avant_C8_Merlin_Purple_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 22,
    name: "Audi RS 7 Sportback",
    brand: "Audi",
    year: 2024,
    hp: 621,
    accel: 3.3,
    topSpeed: 305,
    price: 130000,
    engine: "4.0L V8 TFSI Biturbo",
    drivetrain: "quattro AWD",
    transmission: "8-Pog'onali Tiptronic",
    category: "Coupe",
    description: "Yaltiroq fastback silueti, HD Matrix LED lazer faralar va to'rt g'ildirakli boshqaruv.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Audi_RS_7_Sportback_%28C8%29_%E2%80%93_f_06082021.jpg/960px-Audi_RS_7_Sportback_%28C8%29_%E2%80%93_f_06082021.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 23,
    name: "Audi R8 V10 Performance",
    brand: "Audi",
    year: 2024,
    hp: 612,
    accel: 3.1,
    topSpeed: 331,
    price: 215000,
    engine: "5.2L V10 Naturally Aspirated",
    drivetrain: "quattro AWD",
    transmission: "7-Pog'onali S tronic",
    category: "Supercar",
    description: "Atmosferali 5.2 litrli V10 dvigatelning 8700 aylanishdagi betakror ovozi va o'rta-motorli muvozanat.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/2024_Audi_R8_Performance_V10.jpg/960px-2024_Audi_R8_Performance_V10.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 24,
    name: "Audi Q8 55 TFSI",
    brand: "Audi",
    year: 2024,
    hp: 335,
    accel: 5.6,
    topSpeed: 250,
    price: 76500,
    engine: "3.0L V6 TFSI Mild-Hybrid",
    drivetrain: "quattro AWD",
    transmission: "8-Pog'onali Tiptronic",
    category: "SUV",
    description: "Singleframe sakkiz burchakli panjara, ramkasiz eshiklar va adaptiv pnevmo-osma.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Audi_Q8%2C_Paris_Motor_Show_2018%2C_Paris_%281Y7A1776%29.jpg/960px-Audi_Q8%2C_Paris_Motor_Show_2018%2C_Paris_%281Y7A1776%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 25,
    name: "Audi RS e-tron GT",
    brand: "Audi",
    year: 2024,
    hp: 637,
    accel: 3.1,
    topSpeed: 250,
    price: 147000,
    engine: "Dual Electric Motor (800V)",
    drivetrain: "quattro AWD",
    transmission: "2-Pog'onali Avtomat",
    category: "Electro",
    description: "800 voltli tezkor quvvatlash, past og'irlik markazi va elektr gran-turizmo nafisligi.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Audi_RS_e-tron_GT_1X7A1874.jpg/960px-Audi_RS_e-tron_GT_1X7A1874.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 26,
    name: "Audi A8 L (D5)",
    brand: "Audi",
    year: 2024,
    hp: 453,
    accel: 4.4,
    topSpeed: 250,
    price: 108000,
    engine: "4.0L V8 TFSI Mild-Hybrid",
    drivetrain: "quattro AWD",
    transmission: "8-Pog'onali Tiptronic",
    category: "Sedan",
    description: "Kengaytirilgan g'ildirak bazali biznes-klass flagmani, oyoq massajli orqa o'rindiqlar bilan.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/2018_Audi_A8_50_TDi_Quattro_Automatic_3.0.jpg/960px-2018_Audi_A8_50_TDi_Quattro_Automatic_3.0.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 27,
    name: "Audi TT RS",
    brand: "Audi",
    year: 2023,
    hp: 394,
    accel: 3.7,
    topSpeed: 280,
    price: 75000,
    engine: "2.5L I5 TFSI Turbo",
    drivetrain: "quattro AWD",
    transmission: "7-Pog'onali S tronic",
    category: "Coupe",
    description: "Afsonaviy 5-silindrli dvigatelga ega ixcham sport kupesi — OLED chiroqlar va Virtual Cockpit.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Audi_TT-RS_gr25.jpg/960px-Audi_TT-RS_gr25.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 28,
    name: "Audi RS Q8",
    brand: "Audi",
    year: 2024,
    hp: 591,
    accel: 3.7,
    topSpeed: 305,
    price: 129000,
    engine: "4.0L V8 TFSI Biturbo",
    drivetrain: "quattro AWD",
    transmission: "8-Pog'onali Tiptronic",
    category: "SUV",
    description: "Nyurburgring rekordchilaridan biri: keramik tormozlar va elektromexanik ag'darilishga qarshi tizim.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/2020_Audi_RS_Q8_Front.jpg/960px-2020_Audi_RS_Q8_Front.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 29,
    name: "Audi RS 5 Coupé",
    brand: "Audi",
    year: 2024,
    hp: 444,
    accel: 3.7,
    topSpeed: 280,
    price: 81000,
    engine: "2.9L V6 TFSI Biturbo",
    drivetrain: "quattro AWD",
    transmission: "8-Pog'onali Tiptronic",
    category: "Coupe",
    description: "Kundalik foydalanish uchun qulay va poyga trassasida o'ta tezkor RS kupesi.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/2017_Audi_RS_5_Coupe_Front.jpg/960px-2017_Audi_RS_5_Coupe_Front.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },

  // Porsche (8)
  {
    id: 30,
    name: "Porsche 911 GT3 RS",
    brand: "Porsche",
    year: 2024,
    hp: 525,
    accel: 3.2,
    topSpeed: 296,
    price: 245000,
    engine: "4.0L Flat-6 Naturally Aspirated",
    drivetrain: "Orqa tortish (RWD)",
    transmission: "7-Pog'onali PDK",
    category: "Supercar",
    description: "DRS tizimli ulkan orqa qanot, 855 kg aerodinamik bosim kuchi va 9000 rpm dvigatel.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Porsche_911_GT3_RS_%282022%29_1X7A7164.jpg/960px-Porsche_911_GT3_RS_%282022%29_1X7A7164.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 31,
    name: "Porsche Taycan Turbo S",
    brand: "Porsche",
    year: 2024,
    hp: 750,
    accel: 2.6,
    topSpeed: 260,
    price: 209000,
    engine: "Dual Synchronous Electric",
    drivetrain: "AWD",
    transmission: "2-Pog'onali Orqa Reduktor",
    category: "Electro",
    description: "Launch Control bilan 2.6 soniyada 100 km/s ga chiqadigan haqiqiy elektr Porsche.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/2020_Porsche_Taycan_Turbo_S_%2821742%29.jpg/960px-2020_Porsche_Taycan_Turbo_S_%2821742%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 32,
    name: "Porsche Cayenne Turbo GT",
    brand: "Porsche",
    year: 2024,
    hp: 650,
    accel: 3.1,
    topSpeed: 305,
    price: 197000,
    engine: "4.0L V8 Twin-Turbo",
    drivetrain: "PTM AWD",
    transmission: "8-Pog'onali Tiptronic S",
    category: "SUV",
    description: "Titan chiqarish tizimi, karbonli tom va sportkarlarni ortda qoldiruvchi SUV dinamikasi.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/2023_Porsche_Cayenne_Coup%C3%A9_Turbo_S_E-Hybrid_GT-Paket_Auto_Zuerich_2023_1X7A1352.jpg/960px-2023_Porsche_Cayenne_Coup%C3%A9_Turbo_S_E-Hybrid_GT-Paket_Auto_Zuerich_2023_1X7A1352.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 33,
    name: "Porsche Panamera Turbo S",
    brand: "Porsche",
    year: 2024,
    hp: 620,
    accel: 3.1,
    topSpeed: 315,
    price: 192000,
    engine: "4.0L V8 Twin-Turbo",
    drivetrain: "PTM AWD",
    transmission: "8-Pog'onali PDK",
    category: "Sedan",
    description: "To'rt kishilik biznes-layner qulayligi va 315 km/s maksimal tezlikning noyob sintezi.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Porsche_971_Panamera_Turbo_1X7A6496.jpg/960px-Porsche_971_Panamera_Turbo_1X7A6496.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 34,
    name: "Porsche 718 Cayman GT4 RS",
    brand: "Porsche",
    year: 2024,
    hp: 493,
    accel: 3.4,
    topSpeed: 315,
    price: 164000,
    engine: "4.0L Flat-6 (GT3 Dvigateli)",
    drivetrain: "Orqa tortish (RWD)",
    transmission: "7-Pog'onali PDK",
    category: "Coupe",
    description: "O'rta motorli shassi va GT3 dvigateli — haydovchi qulog'i ortidagi havo kirish karnaylari bilan.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/2022_Porsche_718_Cayman_GT4_RS_SCD24.jpg/960px-2022_Porsche_718_Cayman_GT4_RS_SCD24.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 35,
    name: "Porsche Macan GTS",
    brand: "Porsche",
    year: 2024,
    hp: 434,
    accel: 4.3,
    topSpeed: 272,
    price: 89000,
    engine: "2.9L V6 Twin-Turbo",
    drivetrain: "PTM AWD",
    transmission: "7-Pog'onali PDK",
    category: "SUV",
    description: "Ixcham krossover segmentida tengsiz boshqaruv aniqligi va PASM sport pnevmo-osmasi.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/2020_Porsche_Macan_GTS_grey_front.jpg/960px-2020_Porsche_Macan_GTS_grey_front.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 36,
    name: "Porsche 918 Spyder",
    brand: "Porsche",
    year: 2015,
    hp: 887,
    accel: 2.5,
    topSpeed: 345,
    price: 1650000,
    engine: "4.6L V8 + Dual Electric Hyper-Hybrid",
    drivetrain: "e-AWD",
    transmission: "7-Pog'onali PDK",
    category: "Supercar",
    description: "Porsche'ning afsonaviy gipersportkari: 887 ot kuchi, karbon monokok va 2.5 soniya tezlanish.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/2015_Porsche_918_Spyder_4.6.jpg/960px-2015_Porsche_918_Spyder_4.6.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 37,
    name: "Porsche 911 Turbo S",
    brand: "Porsche",
    year: 2024,
    hp: 640,
    accel: 2.6,
    topSpeed: 330,
    price: 232000,
    engine: "3.7L Flat-6 Twin-Turbo",
    drivetrain: "PTM AWD",
    transmission: "8-Pog'onali PDK",
    category: "Supercar",
    description: "Har qanday ob-havoda 2.6 soniyada 100 km/s ga chiqadigan mukammal kundalik superkar.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Porsche_992_Turbo_S_1X7A0363.jpg/960px-Porsche_992_Turbo_S_1X7A0363.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },

  // Volkswagen (5)
  {
    id: 38,
    name: "Volkswagen Golf R",
    brand: "Volkswagen",
    year: 2025,
    hp: 328,
    accel: 4.6,
    topSpeed: 270,
    price: 47500,
    engine: "2.0L TSI Turbo (EA888)",
    drivetrain: "4MOTION Torque Vectoring",
    transmission: "7-Pog'onali DSG",
    category: "Hatchback",
    description: "Drift va Nyurburgring rejimlariga ega to'liq g'ildirakli afsonaviy nemis xot-xetchi.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/VW_Golf_R_%28VIII%2C_Facelift%29_%E2%80%93_f_06102025.jpg/960px-VW_Golf_R_%28VIII%2C_Facelift%29_%E2%80%93_f_06102025.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 39,
    name: "Volkswagen Arteon R",
    brand: "Volkswagen",
    year: 2024,
    hp: 316,
    accel: 4.9,
    topSpeed: 270,
    price: 58000,
    engine: "2.0L TSI Turbo",
    drivetrain: "4MOTION AWD",
    transmission: "7-Pog'onali DSG",
    category: "Sedan",
    description: "Volfsburgning eng nafis fastback modeli — ramkasiz eshiklar va keng salon.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/VW_Arteon%2C_IAA_Open_Space_2023%2C_Munich_%28P1120037%29.jpg/960px-VW_Arteon%2C_IAA_Open_Space_2023%2C_Munich_%28P1120037%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 40,
    name: "Volkswagen Touareg R",
    brand: "Volkswagen",
    year: 2024,
    hp: 456,
    accel: 5.1,
    topSpeed: 250,
    price: 92000,
    engine: "3.0L V6 TSI eHybrid",
    drivetrain: "4MOTION AWD",
    transmission: "8-Pog'onali Tiptronic",
    category: "SUV",
    description: "Volkswagen tarixidagi eng kuchli flagman SUV — Innovision Cockpit va HD Matrix LED.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/0_Volkswagen_Touareg_III_1.jpg/960px-0_Volkswagen_Touareg_III_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 41,
    name: "Volkswagen ID.4 GTX",
    brand: "Volkswagen",
    year: 2024,
    hp: 335,
    accel: 5.4,
    topSpeed: 180,
    price: 54000,
    engine: "Dual Electric Motor (82 kWh)",
    drivetrain: "AWD",
    transmission: "1-Pog'onali Reduktor",
    category: "Electro",
    description: "MEB elektr platformasida qurilgan sport ruhidagi oilaviy elektr krossover.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Volkswagen_ID.4_1X7A0360.jpg/960px-Volkswagen_ID.4_1X7A0360.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 42,
    name: "Volkswagen Golf GTI",
    brand: "Volkswagen",
    year: 2024,
    hp: 261,
    accel: 5.9,
    topSpeed: 250,
    price: 38500,
    engine: "2.0L TSI Turbo",
    drivetrain: "Old tortish (FWD)",
    transmission: "7-Pog'onali DSG",
    category: "Hatchback",
    description: "Xot-xetch janrining asoschisi — qizil chiziqli panjara va aniq VAQ differensiali.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/VOLKSWAGEN_GOLF_GTI_%28Mk8_CD1%29_China.jpg/960px-VOLKSWAGEN_GOLF_GTI_%28Mk8_CD1%29_China.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },

  // Maybach & Opel (4)
  {
    id: 43,
    name: "Mercedes-Maybach S 680",
    brand: "Maybach",
    year: 2024,
    hp: 621,
    accel: 4.4,
    topSpeed: 250,
    price: 239000,
    engine: "6.0L V12 Biturbo",
    drivetrain: "4MATIC AWD",
    transmission: "9G-TRONIC Avtomat",
    category: "Sedan",
    description: "Ikki rangli qo'lda bo'yalgan kuzov, 6.0 litrli V12 dvigatel va birinchi klass avialayner qulayligi.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Mercedes-Maybach_S_680_%28Z223%29_1X7A1856.jpg/960px-Mercedes-Maybach_S_680_%28Z223%29_1X7A1856.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 44,
    name: "Mercedes-Maybach GLS 600",
    brand: "Maybach",
    year: 2024,
    hp: 550,
    accel: 4.8,
    topSpeed: 250,
    price: 179000,
    engine: "4.0L V8 Biturbo + 48V",
    drivetrain: "4MATIC AWD",
    transmission: "9G-TRONIC Avtomat",
    category: "SUV",
    description: "Shohona SUV: orqa yo'lovchilar uchun buklanadigan stollar, muzlatgich va E-ACTIVE osma.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/2024_Mercedes-Maybach_GLS_600_SUV.png/960px-2024_Mercedes-Maybach_GLS_600_SUV.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 45,
    name: "Opel Insignia GSi",
    brand: "Opel",
    year: 2022,
    hp: 230,
    accel: 7.4,
    topSpeed: 237,
    price: 46000,
    engine: "2.0L Turbocharged I4",
    drivetrain: "Twinster AWD",
    transmission: "9-Pog'onali Avtomat",
    category: "Sedan",
    description: "Brembo tormozlari, AGR sertifikatli sport o'rindiqlari va Twinster vektorli to'liq uzatma.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Opel_Insignia_B_GSi_Classic-Days_2022_DSC_0287.jpg/960px-Opel_Insignia_B_GSi_Classic-Days_2022_DSC_0287.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: 46,
    name: "Opel Astra GSe",
    brand: "Opel",
    year: 2024,
    hp: 225,
    accel: 7.5,
    topSpeed: 235,
    price: 42500,
    engine: "1.6L Turbo Plug-in Hybrid",
    drivetrain: "Old tortish (FWD)",
    transmission: "8-Pog'onali e-EAT8",
    category: "Hatchback",
    description: "Opel Vizor old dizayni, Pure Panel raqamli kokpit va KONI FSD sport amortizatorlari.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Opel_Astra_L_1X7A6738.jpg/960px-Opel_Astra_L_1X7A6738.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  }
];

/* ---------- LocalStorage & App State ---------- */
const STORAGE_KEY = "deutsche_auto_favorites_v1";

const state = {
  searchQuery: "",
  activeBrand: "Barchasi",
  sortBy: "default",
  favorites: loadFavorites(),
  compareA: 30, // Porsche 911 GT3 RS
  compareB: 11  // BMW M5 CS
};

function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.favorites));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

/* ---------- Fallback SVG Generator for Image Onerror ---------- */
function buildFallbackSvg(carName, brand) {
  const safeName = String(carName || "German Engineering").replace(/[<>&"']/g, "");
  const safeBrand = String(brand || "DEUTSCHE AUTO").replace(/[<>&"']/g, "");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0b0c10"/>
          <stop offset="100%" stop-color="#171b26"/>
        </linearGradient>
        <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#00d2ff"/>
          <stop offset="100%" stop-color="#ff3b30"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#bg)"/>
      <path d="M160 300 Q240 215 380 210 L515 215 Q605 225 655 285 L675 305 L140 305 Z" fill="none" stroke="url(#accent)" stroke-width="4"/>
      <circle cx="250" cy="312" r="42" fill="#0b0c10" stroke="#c5c6c7" stroke-width="4"/>
      <circle cx="565" cy="312" r="42" fill="#0b0c10" stroke="#c5c6c7" stroke-width="4"/>
      <text x="400" y="135" text-anchor="middle" fill="#00d2ff" font-family="sans-serif" font-size="18" font-weight="700" letter-spacing="4">${safeBrand.toUpperCase()}</text>
      <text x="400" y="405" text-anchor="middle" fill="#f4f6f9" font-family="sans-serif" font-size="22" font-weight="700">${safeName}</text>
    </svg>
  `.trim();
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function handleImgError(imgEl, carName, brand) {
  imgEl.onerror = null;
  imgEl.src = buildFallbackSvg(carName, brand);
}

/* ---------- Formatting Helpers ---------- */
function formatPrice(amount) {
  return "$" + Number(amount).toLocaleString("en-US");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 2600);
}

/* ---------- DOM Elements ---------- */
const navbar = document.getElementById("navbar");
const navLinks = document.getElementById("navLinks");
const hamburgerBtn = document.getElementById("hamburgerBtn");
const navSearchBtn = document.getElementById("navSearchBtn");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const sortSelect = document.getElementById("sortSelect");
const brandFilterBar = document.getElementById("brandFilterBar");
const carsGrid = document.getElementById("carsGrid");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const brandsGrid = document.getElementById("brandsGrid");
const statsOverview = document.getElementById("statsOverview");

const carModal = document.getElementById("carModal");
const modalBody = document.getElementById("modalBody");
const modalCloseBtn = document.getElementById("modalCloseBtn");

const favoritesToggleBtn = document.getElementById("favoritesToggleBtn");
const favCountBadge = document.getElementById("favCountBadge");
const favoritesDrawer = document.getElementById("favoritesDrawer");
const closeDrawerBtn = document.getElementById("closeDrawerBtn");
const favoritesList = document.getElementById("favoritesList");
const clearFavoritesBtn = document.getElementById("clearFavoritesBtn");

const compareSelectA = document.getElementById("compareSelectA");
const compareSelectB = document.getElementById("compareSelectB");
const compareArena = document.getElementById("compareArena");

const contactCar = document.getElementById("contactCar");
const contactForm = document.getElementById("contactForm");
const contactStatus = document.getElementById("contactStatus");

/* ---------- Filtering & Sorting ---------- */
function getFilteredCars() {
  const query = state.searchQuery.trim().toLowerCase();

  const filtered = GERMAN_CARS.filter((car) => {
    const brandMatch = state.activeBrand === "Barchasi" || car.brand === state.activeBrand;
    if (!brandMatch) return false;
    if (!query) return true;

    return (
      car.name.toLowerCase().includes(query) ||
      car.brand.toLowerCase().includes(query) ||
      car.engine.toLowerCase().includes(query) ||
      car.category.toLowerCase().includes(query)
    );
  });

  const sorted = [...filtered];
  switch (state.sortBy) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "hp-desc":
      sorted.sort((a, b) => b.hp - a.hp);
      break;
    case "hp-asc":
      sorted.sort((a, b) => a.hp - b.hp);
      break;
    case "accel-asc":
      sorted.sort((a, b) => a.accel - b.accel);
      break;
    default:
      sorted.sort((a, b) => a.id - b.id);
      break;
  }

  return sorted;
}

/* ---------- Render Cars Catalog ---------- */
function renderCars() {
  const list = getFilteredCars();
  resultsCount.textContent = String(list.length);

  if (list.length === 0) {
    carsGrid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  carsGrid.innerHTML = list
    .map((car) => {
      const isLiked = state.favorites.includes(car.id);
      return `
        <article class="car-card" data-car-id="${car.id}">
          <div class="car-media">
            <img
              src="${escapeHtml(car.image)}"
              alt="${escapeHtml(car.name)}"
              loading="lazy"
              referrerpolicy="no-referrer"
              data-fallback-name="${escapeHtml(car.name)}"
              data-fallback-brand="${escapeHtml(car.brand)}"
            />
            <span class="car-brand-pill">${escapeHtml(car.brand)}</span>
            <button
              type="button"
              class="car-like-btn ${isLiked ? "liked" : ""}"
              data-action="like"
              data-id="${car.id}"
              aria-label="${isLiked ? "Sevimlilardan olib tashlash" : "Sevimlilarga qo'shish"}"
              title="${isLiked ? "Sevimlilardan olib tashlash" : "Sevimlilarga qo'shish"}"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
              </svg>
            </button>
            <span class="car-year-badge">${car.year}</span>
            <span class="car-category-badge">${escapeHtml(car.category)}</span>
          </div>

          <div class="car-body">
            <h3 class="car-title">${escapeHtml(car.name)}</h3>
            <p class="car-engine">${escapeHtml(car.engine)}</p>

            <div class="car-specs-row">
              <div class="spec-chip">
                <span>Quvvat</span>
                <strong>${car.hp} HP</strong>
              </div>
              <div class="spec-chip">
                <span>0–100 km/s</span>
                <strong>${car.accel.toFixed(1)} s</strong>
              </div>
              <div class="spec-chip">
                <span>Maks. tezlik</span>
                <strong>${car.topSpeed} km/s</strong>
              </div>
            </div>

            <div class="car-footer">
              <div class="car-price-wrap">
                <span>Boshlang'ich narx</span>
                <strong class="car-price">${formatPrice(car.price)}</strong>
              </div>
              <div class="car-card-btns">
                <button
                  type="button"
                  class="btn-compare-mini"
                  data-action="compare"
                  data-id="${car.id}"
                  title="Taqqoslashga qo'shish"
                  aria-label="${escapeHtml(car.name)} ni taqqoslashga qo'shish"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M16 3h5v5"></path>
                    <path d="M8 3H3v5"></path>
                    <path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3"></path>
                    <path d="m15 9 6-6"></path>
                  </svg>
                </button>
                <button
                  type="button"
                  class="btn-details"
                  data-action="details"
                  data-id="${car.id}"
                >
                  Batafsil
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  // Bind image error fallback cleanly
  carsGrid.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => {
      handleImgError(img, img.dataset.fallbackName, img.dataset.fallbackBrand);
    });
  });
}

/* ---------- Render Brands Showcase ---------- */
function renderBrands() {
  brandsGrid.innerHTML = BRAND_INFO.map((b) => {
    const count = GERMAN_CARS.filter((c) => c.brand === b.name).length;
    return `
      <button type="button" class="brand-card glass-panel" data-brand-jump="${escapeHtml(b.name)}">
        <div class="brand-card-top">
          <span class="brand-monogram">${escapeHtml(b.code)}</span>
          <span class="brand-count">${count} ta model</span>
        </div>
        <h3>${escapeHtml(b.name)}</h3>
        <div class="brand-city">${escapeHtml(b.city)}</div>
        <p>${escapeHtml(b.motto)}</p>
      </button>
    `;
  }).join("");
}

/* ---------- Render Statistics Overview ---------- */
function renderStats() {
  const total = GERMAN_CARS.length;
  const maxHpCar = GERMAN_CARS.reduce((best, c) => (c.hp > best.hp ? c : best), GERMAN_CARS[0]);
  const fastestAccelCar = GERMAN_CARS.reduce((best, c) => (c.accel < best.accel ? c : best), GERMAN_CARS[0]);
  const avgHp = Math.round(GERMAN_CARS.reduce((sum, c) => sum + c.hp, 0) / total);

  document.getElementById("heroTotalModels").textContent = String(total);
  document.getElementById("heroTopHp").textContent = `${maxHpCar.hp} HP`;

  statsOverview.innerHTML = `
    <div class="stat-card glass-panel">
      <div class="stat-label">Eng Yuqori Quvvat</div>
      <div class="stat-value">${maxHpCar.hp} HP</div>
      <div class="stat-sub">${escapeHtml(maxHpCar.name)}</div>
    </div>
    <div class="stat-card glass-panel">
      <div class="stat-label">Eng Tezkor 0–100 km/s</div>
      <div class="stat-value">${fastestAccelCar.accel.toFixed(1)} soniya</div>
      <div class="stat-sub">${escapeHtml(fastestAccelCar.name)}</div>
    </div>
    <div class="stat-card glass-panel">
      <div class="stat-label">O'rtacha Dvigatel Kuchi</div>
      <div class="stat-value">${avgHp} HP</div>
      <div class="stat-sub">${total} ta nemis modeli bo'yicha</div>
    </div>
    <div class="stat-card glass-panel">
      <div class="stat-label">Sevimlilar Savatchasi</div>
      <div class="stat-value" id="statFavCount">${state.favorites.length} ta</div>
      <div class="stat-sub">LocalStorage'da saqlangan</div>
    </div>
  `;
}

/* ---------- Favorites Management ---------- */
function toggleFavorite(carId) {
  const idx = state.favorites.indexOf(carId);
  const car = GERMAN_CARS.find((c) => c.id === carId);
  if (idx === -1) {
    state.favorites.push(carId);
    if (car) showToast(`"${car.name}" sevimlilarga qo'shildi`);
  } else {
    state.favorites.splice(idx, 1);
    if (car) showToast(`"${car.name}" sevimlilardan olib tashlandi`);
  }
  saveFavorites();
  updateFavoritesUI();
  renderCars();
  renderStats();
}

function updateFavoritesUI() {
  favCountBadge.textContent = String(state.favorites.length);

  const favCars = GERMAN_CARS.filter((car) => state.favorites.includes(car.id));
  if (favCars.length === 0) {
    favoritesList.innerHTML = `
      <div class="fav-empty">
        <p>Hozircha sevimlilar ro'yxati bo'sh.<br/>Yoqqan avtomobil kartochkasidagi yurakcha tugmasini bosing.</p>
      </div>
    `;
    return;
  }

  favoritesList.innerHTML = favCars
    .map(
      (car) => `
      <div class="fav-item">
        <img
          src="${escapeHtml(car.image)}"
          alt="${escapeHtml(car.name)}"
          referrerpolicy="no-referrer"
          data-fallback-name="${escapeHtml(car.name)}"
          data-fallback-brand="${escapeHtml(car.brand)}"
        />
        <div class="fav-item-info">
          <h4>${escapeHtml(car.name)}</h4>
          <p>${formatPrice(car.price)} &bull; ${car.hp} HP</p>
        </div>
        <div class="fav-item-actions">
          <button type="button" data-fav-view="${car.id}">Ko'rish</button>
          <button type="button" data-fav-remove="${car.id}">O'chirish</button>
        </div>
      </div>
    `
    )
    .join("");

  favoritesList.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => {
      handleImgError(img, img.dataset.fallbackName, img.dataset.fallbackBrand);
    });
  });
}

/* ---------- Modal Window ---------- */
function openCarModal(carId) {
  const car = GERMAN_CARS.find((c) => c.id === carId);
  if (!car) return;

  const isLiked = state.favorites.includes(car.id);

  modalBody.innerHTML = `
    <div class="modal-visual">
      <div class="modal-img-wrap">
        <img
          id="modalCarImg"
          src="${escapeHtml(car.image)}"
          alt="${escapeHtml(car.name)}"
          referrerpolicy="no-referrer"
        />
      </div>
      <p class="modal-desc">${escapeHtml(car.description)}</p>
    </div>

    <div class="modal-details">
      <div class="modal-header-tags">
        <span class="modal-tag">${escapeHtml(car.brand)}</span>
        <span class="modal-tag year">${car.year}</span>
        <span class="modal-tag year">${escapeHtml(car.category)}</span>
      </div>
      <h2 id="modalTitle">${escapeHtml(car.name)}</h2>
      <div class="modal-price">${formatPrice(car.price)}</div>

      <div class="modal-specs-grid">
        <div class="modal-spec-item">
          <span>Dvigatel kuchi</span>
          <strong>${car.hp} ot kuchi (HP)</strong>
        </div>
        <div class="modal-spec-item">
          <span>0–100 km/soat</span>
          <strong>${car.accel.toFixed(1)} soniya</strong>
        </div>
        <div class="modal-spec-item">
          <span>Maksimal tezlik</span>
          <strong>${car.topSpeed} km/soat</strong>
        </div>
        <div class="modal-spec-item">
          <span>Dvigatel turi</span>
          <strong>${escapeHtml(car.engine)}</strong>
        </div>
        <div class="modal-spec-item">
          <span>Uzatma (Privod)</span>
          <strong>${escapeHtml(car.drivetrain)}</strong>
        </div>
        <div class="modal-spec-item">
          <span>Transmissiya</span>
          <strong>${escapeHtml(car.transmission)}</strong>
        </div>
      </div>

      <div class="modal-actions">
        <button type="button" class="btn btn-primary" id="modalLikeBtn">
          ${isLiked ? "Sevimlilardan olish" : "Sevimlilarga qo'shish"}
        </button>
        <button type="button" class="btn btn-glass" id="modalCompareBtn">
          Taqqoslashga qo'shish
        </button>
      </div>
    </div>
  `;

  const modalImg = document.getElementById("modalCarImg");
  modalImg.addEventListener("error", () => handleImgError(modalImg, car.name, car.brand));

  document.getElementById("modalLikeBtn").addEventListener("click", () => {
    toggleFavorite(car.id);
    const likedNow = state.favorites.includes(car.id);
    document.getElementById("modalLikeBtn").textContent = likedNow
      ? "Sevimlilardan olish"
      : "Sevimlilarga qo'shish";
  });

  document.getElementById("modalCompareBtn").addEventListener("click", () => {
    setCompareCar(car.id);
    closeCarModal();
    document.getElementById("stats-compare").scrollIntoView({ behavior: "smooth" });
  });

  carModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeCarModal() {
  carModal.classList.add("hidden");
  if (favoritesDrawer.classList.contains("hidden")) {
    document.body.style.overflow = "";
  }
}

/* ---------- Head-to-Head Comparator ---------- */
function populateSelectors() {
  const optionsHtml = GERMAN_CARS.map(
    (c) => `<option value="${c.id}">${escapeHtml(c.name)} (${c.hp} HP)</option>`
  ).join("");

  compareSelectA.innerHTML = optionsHtml;
  compareSelectB.innerHTML = optionsHtml;
  compareSelectA.value = String(state.compareA);
  compareSelectB.value = String(state.compareB);

  const contactOptions = GERMAN_CARS.map(
    (c) => `<option value="${escapeHtml(c.name)}">${escapeHtml(c.name)} — ${formatPrice(c.price)}</option>`
  ).join("");
  contactCar.insertAdjacentHTML("beforeend", contactOptions);
}

function setCompareCar(carId) {
  if (state.compareA === carId || state.compareB === carId) {
    showToast("Ushbu model allaqachon taqqoslash oynasida");
    return;
  }
  state.compareB = state.compareA;
  state.compareA = carId;
  compareSelectA.value = String(state.compareA);
  compareSelectB.value = String(state.compareB);
  renderComparison();
  const car = GERMAN_CARS.find((c) => c.id === carId);
  if (car) showToast(`"${car.name}" taqqoslashga qo'shildi`);
}

function renderComparison() {
  const carA = GERMAN_CARS.find((c) => c.id === Number(compareSelectA.value)) || GERMAN_CARS[0];
  const carB = GERMAN_CARS.find((c) => c.id === Number(compareSelectB.value)) || GERMAN_CARS[1];

  const renderCol = (car, opponent) => `
    <div class="compare-col">
      <div class="compare-img">
        <img
          src="${escapeHtml(car.image)}"
          alt="${escapeHtml(car.name)}"
          referrerpolicy="no-referrer"
          data-fallback-name="${escapeHtml(car.name)}"
          data-fallback-brand="${escapeHtml(car.brand)}"
        />
      </div>
      <h3>${escapeHtml(car.name)}</h3>
      <p class="compare-sub">${escapeHtml(car.brand)} &bull; ${car.year} &bull; ${escapeHtml(car.engine)}</p>
      <div class="compare-rows">
        <div class="compare-row ${car.hp > opponent.hp ? "winner" : ""}">
          <span>Ot kuchi</span>
          <strong>${car.hp} HP</strong>
        </div>
        <div class="compare-row ${car.accel < opponent.accel ? "winner" : ""}">
          <span>0–100 km/s</span>
          <strong>${car.accel.toFixed(1)} s</strong>
        </div>
        <div class="compare-row ${car.topSpeed > opponent.topSpeed ? "winner" : ""}">
          <span>Maks. tezlik</span>
          <strong>${car.topSpeed} km/s</strong>
        </div>
        <div class="compare-row ${car.price < opponent.price ? "winner" : ""}">
          <span>Narxi</span>
          <strong>${formatPrice(car.price)}</strong>
        </div>
        <div class="compare-row">
          <span>Uzatma</span>
          <strong>${escapeHtml(car.drivetrain)}</strong>
        </div>
      </div>
    </div>
  `;

  compareArena.innerHTML = renderCol(carA, carB) + renderCol(carB, carA);
  compareArena.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => {
      handleImgError(img, img.dataset.fallbackName, img.dataset.fallbackBrand);
    });
  });
}

/* ---------- Brand Filter Sync ---------- */
function setActiveBrand(brand) {
  state.activeBrand = brand;
  brandFilterBar.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.brand === brand);
  });
  renderCars();
}

/* ---------- Event Listeners ---------- */
function initEvents() {
  // Navbar scroll effect
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 24);
  });

  // Mobile Hamburger Menu
  hamburgerBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    hamburgerBtn.classList.toggle("open", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      hamburgerBtn.classList.remove("open");
      hamburgerBtn.setAttribute("aria-expanded", "false");

      navLinks.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  // Navbar search button scrolls to catalog search and focuses
  navSearchBtn.addEventListener("click", () => {
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => searchInput.focus(), 350);
  });

  // Hero spotlight button opens Porsche 911 GT3 RS modal
  const heroSpotlightImg = document.getElementById("heroSpotlightImg");
  heroSpotlightImg.addEventListener("error", () => {
    handleImgError(heroSpotlightImg, "Porsche 911 GT3 RS", "Porsche");
  });
  document.getElementById("heroSpotlightBtn").addEventListener("click", () => {
    openCarModal(30);
  });

  // Live Search
  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    clearSearchBtn.classList.toggle("hidden", state.searchQuery.length === 0);
    renderCars();
  });

  clearSearchBtn.addEventListener("click", () => {
    state.searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    renderCars();
    searchInput.focus();
  });

  // Sort Select
  sortSelect.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderCars();
  });

  // Brand Filter Buttons
  brandFilterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    setActiveBrand(btn.dataset.brand);
  });

  // Brands Grid Jump-to-Catalog
  brandsGrid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-brand-jump]");
    if (!card) return;
    setActiveBrand(card.dataset.brandJump);
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  });

  // Reset Filters
  resetFiltersBtn.addEventListener("click", () => {
    state.searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    state.sortBy = "default";
    sortSelect.value = "default";
    setActiveBrand("Barchasi");
  });

  // Cars Grid Event Delegation (Details, Like, Compare)
  carsGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const carId = Number(btn.dataset.id);
    const action = btn.dataset.action;

    if (action === "details") {
      openCarModal(carId);
    } else if (action === "like") {
      toggleFavorite(carId);
    } else if (action === "compare") {
      setCompareCar(carId);
    }
  });

  // Modal Close (X button, backdrop click, Escape key)
  modalCloseBtn.addEventListener("click", closeCarModal);
  carModal.addEventListener("click", (e) => {
    if (e.target === carModal) closeCarModal();
  });

  // Favorites Drawer Open / Close
  favoritesToggleBtn.addEventListener("click", () => {
    updateFavoritesUI();
    favoritesDrawer.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  });

  const closeDrawer = () => {
    favoritesDrawer.classList.add("hidden");
    if (carModal.classList.contains("hidden")) {
      document.body.style.overflow = "";
    }
  };

  closeDrawerBtn.addEventListener("click", closeDrawer);
  favoritesDrawer.addEventListener("click", (e) => {
    if (e.target === favoritesDrawer) closeDrawer();
  });

  favoritesList.addEventListener("click", (e) => {
    const viewBtn = e.target.closest("[data-fav-view]");
    if (viewBtn) {
      closeDrawer();
      openCarModal(Number(viewBtn.dataset.favView));
      return;
    }
    const removeBtn = e.target.closest("[data-fav-remove]");
    if (removeBtn) {
      toggleFavorite(Number(removeBtn.dataset.favRemove));
    }
  });

  clearFavoritesBtn.addEventListener("click", () => {
    if (state.favorites.length === 0) return;
    state.favorites = [];
    saveFavorites();
    updateFavoritesUI();
    renderCars();
    renderStats();
    showToast("Sevimlilar ro'yxati tozalandi");
  });

  // Escape key closes modal, drawer, or mobile menu
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!carModal.classList.contains("hidden")) closeCarModal();
      if (!favoritesDrawer.classList.contains("hidden")) closeDrawer();
      if (navLinks.classList.contains("open")) {
        navLinks.classList.remove("open");
        hamburgerBtn.classList.remove("open");
        hamburgerBtn.setAttribute("aria-expanded", "false");
      }
    }
  });

  // Comparator Dropdowns
  compareSelectA.addEventListener("change", renderComparison);
  compareSelectB.addEventListener("change", renderComparison);

  // Contact Form Submission
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    const phone = document.getElementById("contactPhone").value.trim();
    const model = contactCar.value;

    if (!name || phone.length < 7) {
      contactStatus.textContent = "Iltimos, ismingiz va amaldagi telefon raqamingizni kiriting.";
      contactStatus.classList.remove("hidden");
      contactStatus.classList.add("error");
      return;
    }

    contactStatus.textContent = `Rahmat, ${name}! "${model}" bo'yicha so'rovingiz qabul qilindi. Mutaxassisimiz tez orada bog'lanadi.`;
    contactStatus.classList.remove("hidden", "error");
    contactForm.reset();
    showToast("So'rov muvaffaqiyatli yuborildi");
  });
}

/* ---------- Initialize Application ---------- */
function init() {
  document.getElementById("footerYear").textContent = String(new Date().getFullYear());
  renderBrands();
  populateSelectors();
  renderStats();
  renderCars();
  updateFavoritesUI();
  renderComparison();
  initEvents();
}

document.addEventListener("DOMContentLoaded", init);

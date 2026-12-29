const towns = [
  {
    "CountyName": "كاشان",
    "TownName": "ناحيه صنعتي يزدل",
    "TownCode": "80"
  },
  {
    "CountyName": "گلپايگان",
    "TownName": "ناحيه صنعتي سعيدآباد",
    "TownCode": "86"
  },
  {
    "CountyName": "كاشان",
    "TownName": "شهرك صنعتي جعفرآباد 2 (كاشان 3)",
    "TownCode": "65"
  },
  {
    "CountyName": "فلاورجان",
    "TownName": "شهرك صنعتي اشترجان",
    "TownCode": "14"
  },
  {
    "CountyName": "نجف آباد",
    "TownName": "ناحيه صنعتي هسنيجه",
    "TownCode": "85"
  },
  {
    "CountyName": "نجف آباد",
    "TownName": "شهرك صنعتي دهق",
    "TownCode": "18"
  },
  {
    "CountyName": "خميني شهر",
    "TownName": "ناحيه صنعتي صنايع غذايي خميني شهر",
    "TownCode": "64"
  },
  {
    "CountyName": "دهاقان",
    "TownName": "شهرك صنعتي پوده",
    "TownCode": "69"
  },
  {
    "CountyName": "نائين",
    "TownName": "ناحيه صنعتي نيستانك",
    "TownCode": "71"
  },
  {
    "CountyName": "مباركه",
    "TownName": "شهرك صنعتي سه راهي مباركه",
    "TownCode": "02"
  },
  {
    "CountyName": "شهرضا",
    "TownName": "شهرك صنعتي اسفرجان",
    "TownCode": "34"
  },
  {
    "CountyName": "نائين",
    "TownName": "شهرك صنعتي نائين",
    "TownCode": "38"
  },
  {
    "CountyName": "شاهين شهر و ميمه",
    "TownName": "شهرك صنعتي وزوان ميمه",
    "TownCode": "28"
  },
  {
    "CountyName": "دهاقان",
    "TownName": "ناحيه صنعتي جمبزه",
    "TownCode": "83"
  },
  {
    "CountyName": "كوهپايه",
    "TownName": "شهرك صنعتي تودشك",
    "TownCode": "70"
  },
  {
    "CountyName": "شهرضا",
    "TownName": "ناحيه صنعتي صنايع دستي شهرضا",
    "TownCode": "72"
  },
  {
    "CountyName": "خميني شهر",
    "TownName": "ناحيه صنعتي حوله بافي خميني شهر",
    "TownCode": "66"
  },
  {
    "CountyName": "فلاورجان",
    "TownName": "ناحيه صنعتي وزيرآباد",
    "TownCode": "89"
  },
  {
    "CountyName": "سميرم",
    "TownName": "شهرك صنعتي سميرم",
    "TownCode": "22"
  },
  {
    "CountyName": "شاهين شهر و ميمه",
    "TownName": "شهرك صنعتي فناوري اطلاعات",
    "TownCode": "62"
  },
  {
    "CountyName": "كاشان",
    "TownName": "ناحيه صنعتي بهارستان (درم كاشان)",
    "TownCode": "78"
  },
  {
    "CountyName": "كاشان",
    "TownName": "شهرك صنعتي راوندكاشان",
    "TownCode": "13"
  },
  {
    "CountyName": "بويين مياندشت",
    "TownName": "ناحيه صنعتي داشكسن",
    "TownCode": "76"
  },
  {
    "CountyName": "اردستان",
    "TownName": "ناحيه صنعتي زواره اردستان",
    "TownCode": "47"
  },
  {
    "CountyName": "شهرضا",
    "TownName": "شهرك صنعتي تبديلات گازي",
    "TownCode": "96"
  },
  {
    "CountyName": "خور و بيابانك",
    "TownName": "ناحيه صنعتي جندق",
    "TownCode": "63"
  },
  {
    "CountyName": "نطنز",
    "TownName": "ناحيه صنعتي سرآسياب",
    "TownCode": "81"
  },
  {
    "CountyName": "نائين",
    "TownName": "ناحيه صنعتي انارك",
    "TownCode": "17"
  },
  {
    "CountyName": "اردستان",
    "TownName": "شهرك صنعتي اردستان",
    "TownCode": "11"
  },
  {
    "CountyName": "لنجان",
    "TownName": "ناحيه صنعتي چرمهين",
    "TownCode": "24"
  },
  {
    "CountyName": "تيران و كرون",
    "TownName": "كرون",
    "TownCode": "60"
  },
  {
    "CountyName": "خميني شهر",
    "TownName": "شهرك صنعتي خميني شهر",
    "TownCode": "53"
  },
  {
    "CountyName": "اصفهان",
    "TownName": "شهرك صنعتي محمدآباد مرغ",
    "TownCode": "01"
  },
  {
    "CountyName": "دهاقان",
    "TownName": "شهرك صنعتي دهاقان",
    "TownCode": "36"
  },
  {
    "CountyName": "شهرضا",
    "TownName": "پرزان",
    "TownCode": "40"
  },
  {
    "CountyName": "لنجان",
    "TownName": "ناحيه صنعتي ركن آباد (زنده رود)",
    "TownCode": "95"
  },
  {
    "CountyName": "نطنز",
    "TownName": "شهرك صنعتي شجاع آباد نطنز",
    "TownCode": "42"
  },
  {
    "CountyName": "چادگان",
    "TownName": "شهرك صنعتي چادگان",
    "TownCode": "67"
  },
  {
    "CountyName": "جرقويه",
    "TownName": "شهرك صنعتي سپيددشت (حسن آباد جرقويه)",
    "TownCode": "49"
  },
  {
    "CountyName": "كاشان",
    "TownName": "شهرك صنعتي اميركبيركاشان",
    "TownCode": "33"
  },
  {
    "CountyName": "هرند",
    "TownName": "ناحيه صنعتي اژيه",
    "TownCode": "59"
  },
  {
    "CountyName": "برخوار",
    "TownName": "ناحيه صنعتي كمشچه",
    "TownCode": "84"
  },
  {
    "CountyName": "شهرضا",
    "TownName": "شهرك صنعتي رنگسازان",
    "TownCode": "09"
  },
  {
    "CountyName": "nan",
    "TownName": "خدمات فن آوري اطلاعات نجف آباد",
    "TownCode": "48"
  },
  {
    "CountyName": "نطنز",
    "TownName": "شهرك صنعتي بادرودنطنز",
    "TownCode": "37"
  },
  {
    "CountyName": "نجف آباد",
    "TownName": "شهرك صنعتي علويجه",
    "TownCode": "21"
  },
  {
    "CountyName": "كاشان",
    "TownName": "ناحيه صنعتي نياسر",
    "TownCode": "25"
  },
  {
    "CountyName": "سميرم",
    "TownName": "ناحيه صنعتي هست",
    "TownCode": "74"
  },
  {
    "CountyName": "آران و بيدگل",
    "TownName": "شهرك صنعتي آران وبيدگل",
    "TownCode": "55"
  },
  {
    "CountyName": "شهرضا",
    "TownName": "شهرك صنعتي سپهرآباد شهرضا",
    "TownCode": "10"
  },
  {
    "CountyName": "خور و بيابانك",
    "TownName": "ناحيه صنعتي خور",
    "TownCode": "39"
  },
  {
    "CountyName": "شاهين شهر و ميمه",
    "TownName": "شهرك صنعتي بزرگ اصفهان",
    "TownCode": "05"
  },
  {
    "CountyName": "ورزنه",
    "TownName": "شهرك صنعتي ورزنه",
    "TownCode": "54"
  },
  {
    "CountyName": "nan",
    "TownName": "صنايع کوچک",
    "TownCode": "97"
  },
  {
    "CountyName": "جرقويه",
    "TownName": "شهرك صنعتي رامشه",
    "TownCode": "68"
  },
  {
    "CountyName": "كاشان",
    "TownName": "ناحيه صنعتي تخصصي ماهيان زينتي",
    "TownCode": "93"
  },
  {
    "CountyName": "كوهپايه",
    "TownName": "شهرك صنعتي سگزي",
    "TownCode": "26"
  },
  {
    "CountyName": "مباركه",
    "TownName": "ناحيه صنعتي دهسرخ",
    "TownCode": "87"
  },
  {
    "CountyName": "كوهپايه",
    "TownName": "شهرك صنعتي كوهپايه",
    "TownCode": "30"
  },
  {
    "CountyName": "نائين",
    "TownName": "شهرك صنعتي تخصصي فرآوري عناصر معدني نائين",
    "TownCode": "56"
  },
  {
    "CountyName": "نجف آباد",
    "TownName": "شهرك صنعتي منتظريه",
    "TownCode": "06"
  },
  {
    "CountyName": "شاهين شهر و ميمه",
    "TownName": "شهرك صنعتي مورچه خورت",
    "TownCode": "03"
  },
  {
    "CountyName": "نجف آباد",
    "TownName": "شهرك صنعتي نجف آباد2",
    "TownCode": "57"
  },
  {
    "CountyName": "تيران و كرون",
    "TownName": "شهرك صنعتي تيران وكرون",
    "TownCode": "52"
  },
  {
    "CountyName": "تيران و كرون",
    "TownName": "ناحيه صنعتي ورپشت",
    "TownCode": "73"
  },
  {
    "CountyName": "نجف آباد",
    "TownName": "ناحيه صنعتي همت آباد",
    "TownCode": "79"
  },
  {
    "CountyName": "اصفهان",
    "TownName": "شهرك صنعتي جي",
    "TownCode": "12"
  },
  {
    "CountyName": "كوهپايه",
    "TownName": "ناحيه صنعتي تخصصي انرژي خورشيدي كوهپايه",
    "TownCode": "19"
  },
  {
    "CountyName": "تيران و كرون",
    "TownName": "شهرك صنعتي اسفيدواجان",
    "TownCode": "27"
  },
  {
    "CountyName": "اردستان",
    "TownName": "ناحيه صنعتي مهاباد",
    "TownCode": "77"
  },
  {
    "CountyName": "جرقويه",
    "TownName": "ناحيه صنعتي محمدآبادجرقويه",
    "TownCode": "75"
  },
  {
    "CountyName": "كاشان",
    "TownName": "ناحيه صنعتي برزك",
    "TownCode": "44"
  },
  {
    "CountyName": "لنجان",
    "TownName": "شهرك صنعتي فولاد لنجان",
    "TownCode": "61"
  },
  {
    "CountyName": "نجف آباد",
    "TownName": "شهرك صنعتي نجف آباد1",
    "TownCode": "07"
  },
  {
    "CountyName": "آران و بيدگل",
    "TownName": "ناحيه صنعتي ابوزيد آباد",
    "TownCode": "58"
  },
  {
    "CountyName": "اردستان",
    "TownName": "شمال شرق اصفهان( اديب اصفهاني)",
    "TownCode": "45"
  },
  {
    "CountyName": "هرند",
    "TownName": "شهرك صنعتي هرند",
    "TownCode": "29"
  },
  {
    "CountyName": "لنجان",
    "TownName": "ناحيه صنعتي باغبهادران",
    "TownCode": "88"
  },
  {
    "CountyName": "كاشان",
    "TownName": "ناحيه صنعتي قمصر",
    "TownCode": "23"
  },
  {
    "CountyName": "اصفهان",
    "TownName": "فلزات قيمتي و سنگهاي گرانبها",
    "TownCode": "43"
  },
  {
    "CountyName": "نطنز",
    "TownName": "شهرك صنعتي اوره نطنز",
    "TownCode": "08"
  },
  {
    "CountyName": "فريدن",
    "TownName": "شهرك صنعتي فريدن",
    "TownCode": "31"
  },
  {
    "CountyName": "اصفهان",
    "TownName": "ناحيه صنعتي سروشبادران",
    "TownCode": "82"
  },
  {
    "CountyName": "سميرم",
    "TownName": "وردشت ",
    "TownCode": "90"
  },
  {
    "CountyName": "برخوار",
    "TownName": "ناحيه صنعتي تخصصي پوشاك، كيف و كفش كمشچه",
    "TownCode": "16"
  },
  {
    "CountyName": "سميرم",
    "TownName": "ناحيه صنعتي پادنا",
    "TownCode": "94"
  },
  {
    "CountyName": "فريدونشهر",
    "TownName": "شهرك صنعتي فريدونشهر",
    "TownCode": "46"
  },
  {
    "CountyName": "شاهين شهر و ميمه",
    "TownName": "ناحيه صنعتي گلستان",
    "TownCode": "91"
  },
  {
    "CountyName": "چادگان",
    "TownName": "ناحيه صنعتي آنالوجه",
    "TownCode": "92"
  },
  {
    "CountyName": "گلپايگان",
    "TownName": "شهرك صنعتي گلپايگان",
    "TownCode": "04"
  },
  {
    "CountyName": "خوانسار",
    "TownName": "شهرك صنعتي خوانسار",
    "TownCode": "15"
  }
];

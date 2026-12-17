// =============================================================================
// KINA 2027 – ALL RESEDATA (data.js)
// =============================================================================

window.TRIP_DATA = {
  "meta": {
    "title": "Kina 2027",
    "subtitle": "Beijing → Xi'an → Chengdu → Chongqing → Dali → Lijiang → Shangri-La → Kunming",
    "startDate": "2027-06-11",
    "endDate": "2027-07-11",
    "departureIso": "2027-06-11T00:00:00+02:00",
    "sourceFile": "Kina 2027",
    "lastSynced": "2026-12-17",
    "visaSummary": "Svenskar reser visumfritt i max 30 dagar (t.o.m. 31 dec 2028). Vi landar 12 jun och flyger hem 11 jul – 29 visumdagar (räknas fr.o.m. dagen efter inresa, sista lagliga utresedag 12 jul) = 1 dags marginal.",
    "groupSummary": "3 pers åker 11 jun–11 jul (29 nätter). 1 kompis hakar på i Chongqing 29 jun–11 jul (12 nätter).",
    "trainBaggageRule": "Snabbtåg: kom 45–60 min innan, fysiskt pass gäller som biljett via manuella spärren (人工通道). Biljetter på 12306 släpps 14 dagar före avresa (olika klockslag per avgångsstation). Max 20 kg / L+B+H ≤ 130 cm, spray ≤ 150 ml, inga syrgasburkar. 3C-powerbank krävs på kinesiska inrikesflyg (t.ex. inrikes anslutning hem från Kunming).",
    "chinaMapsTip": "Google Maps funkar dåligt på plats. Kör Amap eller Apple Maps i Kina, och klistra in de kinesiska namnen i DiDi.",
    "heroImage": "images/hero.jpg"
  },
  "params": {
    "mainGroupCount": 3,
    "friendCount": 1,
    "exchangeRate": 1.6,
    "bufferPct": 0.1,
    "paymentFeePct": 0.008,
    "flightMainSek": 11000.0,
    "flightFriendSek": 11500.0,
    "foodPerDayCny": 160.0,
    "localTransportDayCny": 50.0,
    "mainDaysInChina": 30,
    "friendDaysInChina": 13,
    "mainNights": 29,
    "friendNights": 12
  },
  "cities": [
    {
      "id": "beijing",
      "name": "Beijing",
      "cn": "北京",
      "lat": 39.9042,
      "lng": 116.4074,
      "nights": 5,
      "dates": "12–17 jun",
      "elevation": "43 möh",
      "temp": "28–34 °C",
      "travelers": "Huvudgrupp",
      "vibe": "Muren, Förbjudna staden och hutongerna på dagen – barer i Gulou och Sanlitun på kvällen.",
      "mustDo": "Kinesiska muren (Jinshanling) & Förbjudna staden",
      "mustEat": "Pekinganka, dumplings, Jianbing, lamm-hotpot",
      "bars": [
        { "name": "Gulou", "cn": "北京鼓楼" },
        { "name": "Shichahai", "cn": "什刹海" },
        { "name": "Sanlitun", "cn": "三里屯" }
      ],
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Beijing%2C+China",
      "image": "images/beijing.jpg",
      "imagePos": "center 36%",
      "gallery": [
        { "src": "images/beijing.jpg",   "caption": "Förbjudna staden i solnedgång", "pos": "center 36%" },
        { "src": "images/beijing-2.jpg", "caption": "Himmelens tempel", "pos": "center 35%" },
        { "src": "images/beijing-3.jpg", "caption": "Shichahai & hutongerna", "pos": "center 50%" }
      ]
    },
    {
      "id": "xian",
      "name": "Xi'an",
      "cn": "西安",
      "lat": 34.3416,
      "lng": 108.9398,
      "nights": 3,
      "dates": "17–20 jun",
      "elevation": "405 möh",
      "temp": "29–35 °C",
      "travelers": "Huvudgrupp",
      "vibe": "Gammal kejsarstad innanför stadsmuren, Terrakottaarmén och streetfood i muslimska kvarteren.",
      "mustDo": "Terrakottaarmén",
      "mustEat": "Roujiamo, lammspett, Biang Biang-nudlar",
      "bars": [
        { "name": "Defu Xiang", "cn": "德福巷" },
        { "name": "Sajinqiao", "cn": "洒金桥" }
      ],
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Xi%27an%2C+Shaanxi%2C+China",
      "image": "images/xian.jpg",
      "imagePos": "center 24%",
      "gallery": [
        { "src": "images/xian.jpg",            "caption": "Klocktornet i Xi'an", "pos": "center 24%" },
        { "src": "images/xian-terracotta.jpg", "caption": "Terrakottaarmén", "pos": "center 45%" },
        { "src": "images/xian-wall.jpg",       "caption": "Big Wild Goose Pagoda på kvällen", "pos": "center 55%" }
      ]
    },
    {
      "id": "chengdu",
      "name": "Chengdu",
      "cn": "成都",
      "lat": 30.5728,
      "lng": 104.0668,
      "nights": 6,
      "dates": "20–26 jun",
      "elevation": "500 möh",
      "temp": "26–32 °C",
      "travelers": "Huvudgrupp",
      "vibe": "Lugnare storstad med pandor, bra Sichuan-mat, barer vid Jiuyanqiao och enkla dagsturer.",
      "mustDo": "Giant Panda Base",
      "mustEat": "Sichuan hotpot, Mapo Tofu, Dan Dan-nudlar",
      "bars": [
        { "name": "Jiuyanqiao", "cn": "九眼桥酒吧街" },
        { "name": "Taikoo Li", "cn": "成都太古里" },
        { "name": "Lan Kwai Fong", "cn": "成都兰桂坊" }
      ],
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chengdu%2C+Sichuan%2C+China",
      "image": "images/chengdu.jpg",
      "imagePos": "center 52%",
      "gallery": [
        { "src": "images/chengdu.jpg",        "caption": "Anshun-bron & Jiuyanqiao", "pos": "center 52%" },
        { "src": "images/chengdu-panda.jpg",  "caption": "Giant Panda Base", "pos": "center 48%" },
        { "src": "images/chengdu-leshan.jpg", "caption": "Leshan Giant Buddha", "pos": "center 35%" }
      ]
    },
    {
      "id": "chongqing",
      "name": "Chongqing",
      "cn": "重庆",
      "lat": 29.563,
      "lng": 106.5516,
      "nights": 4,
      "dates": "26–30 jun",
      "elevation": "250 möh",
      "temp": "29–35 °C",
      "travelers": "Kompis ansluter 29 jun",
      "vibe": "Brant storstad i flera nivåer med neon, hotpot och nattliv i Jiu Jie.",
      "mustDo": "Hongyadong & kompisens ankomst",
      "mustEat": "Chongqing hotpot, Xiaomian, Kao Yu (grillad fisk)",
      "bars": [
        { "name": "Jiu Jie (9th Street)", "cn": "重庆九街" },
        { "name": "Hongyadong", "cn": "洪崖洞" }
      ],
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chongqing%2C+China",
      "image": "images/chongqing-hongyadong.jpg",
      "imagePos": "center 45%",
      "gallery": [
        { "src": "images/chongqing-hongyadong.jpg", "caption": "Hongyadong på kvällen", "pos": "center 45%" },
        { "src": "images/chongqing.jpg",            "caption": "Chongqing skyline", "pos": "center 58%" },
        { "src": "images/chongqing-liziba.jpg",     "caption": "Liziba – tåget genom huset", "pos": "center 55%" }
      ]
    },
    {
      "id": "dali",
      "name": "Dali",
      "cn": "大理",
      "lat": 25.6065,
      "lng": 100.2676,
      "nights": 4,
      "dates": "30 jun–4 jul",
      "elevation": "2 000 möh",
      "temp": "19–25 °C",
      "travelers": "Hela gänget (4 pers)",
      "vibe": "Skönt tempo vid Erhai-sjön med cykling, svalare luft och barer längs Renmin Lu.",
      "mustDo": "Inga bokningsmåsten",
      "mustEat": "Grillad getost (Rushan), Bai-fiskgryta, Xizhou Baba",
      "bars": [
        { "name": "Renmin Lu", "cn": "大理古城人民路" }
      ],
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dali+Old+Town%2C+Yunnan%2C+China",
      "image": "images/dali.jpg",
      "imagePos": "center 18%",
      "gallery": [
        { "src": "images/dali.jpg",         "caption": "De tre pagoderna", "pos": "center 18%" },
        { "src": "images/dali-erhai.jpg",   "caption": "Erhai-sjön", "pos": "center 55%" },
        { "src": "images/dali-oldtown.jpg", "caption": "Dali Old Town – Södra porten", "pos": "center 42%" }
      ]
    },
    {
      "id": "lijiang",
      "name": "Lijiang",
      "cn": "丽江",
      "lat": 26.8721,
      "lng": 100.2299,
      "nights": 3,
      "dates": "4–7 jul",
      "elevation": "2 400 möh",
      "temp": "16–23 °C",
      "travelers": "Hela gänget (4 pers)",
      "vibe": "Gamla stan vid foten av Jade Dragon, med lugnare Shuhe precis utanför.",
      "mustDo": "Jade Dragon Snow Mountain (4 680 möh)",
      "mustEat": "Naxi-revbensgryta, grillat fläsk (Kao Rou)",
      "bars": [
        { "name": "Shuhe Ancient Town", "cn": "束河古镇" }
      ],
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Lijiang+Old+Town%2C+Yunnan%2C+China",
      "image": "images/lijiang.jpg",
      "imagePos": "center 68%",
      "gallery": [
        { "src": "images/lijiang.jpg",             "caption": "Blue Moon Valley & Jade Dragon", "pos": "center 68%" },
        { "src": "images/lijiang-blackdragon.jpg", "caption": "Black Dragon Pool", "pos": "center 42%" },
        { "src": "images/lijiang-oldtown.jpg",     "caption": "Lijiang Old Town", "pos": "center 50%" }
      ]
    },
    {
      "id": "shangrila",
      "name": "Shangri-La",
      "cn": "香格里拉",
      "lat": 27.8269,
      "lng": 99.707,
      "nights": 3,
      "dates": "7–10 jul",
      "elevation": "3 280 möh",
      "temp": "9–20 °C",
      "travelers": "Hela gänget (4 pers)",
      "vibe": "Tibetansk högplatå på 3 280 m med kloster, bergssjöar och svala kvällar.",
      "mustDo": "Songzanlin-klostret & Pudacuo",
      "mustEat": "Yak-hotpot, tibetansk Momo, smörte",
      "bars": [
        { "name": "Dukezong Old Town", "cn": "独克宗古城" }
      ],
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Shangri-La%2C+Yunnan%2C+China",
      "image": "images/shangrila.jpg",
      "imagePos": "center 55%",
      "gallery": [
        { "src": "images/shangrila.jpg",          "caption": "Songzanlin-klostret", "pos": "center 55%" },
        { "src": "images/shangrila-dukezong.jpg", "caption": "Dukezong Old Town & Guishan", "pos": "center 48%" },
        { "src": "images/shangrila-pudacuo.jpg",  "caption": "Pudacuo National Park", "pos": "center 60%" }
      ]
    },
    {
      "id": "kunming",
      "name": "Kunming",
      "cn": "昆明",
      "lat": 25.0389,
      "lng": 102.7183,
      "nights": 1,
      "dates": "10–11 jul",
      "elevation": "1 890 möh",
      "temp": "18–24 °C",
      "travelers": "Hela gänget (4 pers)",
      "vibe": "Sista natten före hemflyget – park, pubar på Wenlin Street och Yunnan-mat.",
      "mustDo": "Open-jaw hemflyg KMG → ARN (11 jul)",
      "mustEat": "Yunnan-svamphotpot, Cross-bridge noodles",
      "bars": [
        { "name": "Wenlin Street", "cn": "昆明文林街" }
      ],
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Kunming%2C+Yunnan%2C+China",
      "image": "images/kunming.jpg",
      "imagePos": "center 58%",
      "gallery": [
        { "src": "images/kunming.jpg",       "caption": "Green Lake Park (Cuihu)", "pos": "center 58%" },
        { "src": "images/kunming-night.jpg", "caption": "Kunming skyline", "pos": "center 45%" },
        { "src": "images/kunming-2.jpg",     "caption": "Dianchi-sjön & Western Hills", "pos": "center 55%" }
      ]
    }
  ],
  "waypoints": [
    {
      "id": "jinshanling",
      "photo": "images/hero.jpg",
      "name": "Kinesiska muren (Jinshanling)",
      "cn": "金山岭长城",
      "cityId": "beijing",
      "day": 3,
      "elevationM": 700,
      "lat": 40.6761,
      "lng": 117.2456,
      "date": "Dag 3 (14 jun)",
      "note": "Heldagstur från Beijing (~2,5 h shuttle/väg)",
      "filterKey": "Beijing",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Jinshanling+Great+Wall+China"
    },
    {
      "id": "terracotta",
      "photo": "images/xian-terracotta.jpg",
      "name": "Terrakottaarmén",
      "cn": "秦始皇帝陵博物院",
      "cityId": "xian",
      "day": 7,
      "elevationM": 490,
      "lat": 34.3841,
      "lng": 109.2785,
      "date": "Dag 7 (18 jun)",
      "note": "Halvdagstur från Xi'an (~1 h metro/buss)",
      "filterKey": "Xi'an",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Terracotta+Army+Museum+Xi%27an"
    },
    {
      "id": "leshan",
      "photo": "images/chengdu-leshan.jpg",
      "name": "Leshan Giant Buddha",
      "cn": "乐山大佛",
      "cityId": "chengdu",
      "day": 13,
      "elevationM": 420,
      "lat": 29.5469,
      "lng": 103.7695,
      "date": "Dag 13 (valfri)",
      "note": "Halvdagstur från Chengdu (45 min snabbtåg)",
      "filterKey": "Chengdu",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Leshan+Giant+Buddha+Sichuan"
    },
    {
      "id": "dazu",
      "photo": "images/dazu.jpg",
      "name": "Dazu Rock Carvings",
      "cn": "大足石刻",
      "cityId": "chongqing",
      "day": 17,
      "elevationM": 520,
      "lat": 29.7495,
      "lng": 105.7924,
      "date": "Dag 17 (valfri)",
      "note": "Dagstur från Chongqing (35–40 min tåg + taxi)",
      "filterKey": "Chongqing",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dazu+Rock+Carvings+Baodingshan+Chongqing"
    },
    {
      "id": "jadedragon",
      "photo": "images/lijiang.jpg",
      "name": "Jade Dragon Snow Mountain",
      "cn": "玉龙雪山",
      "cityId": "lijiang",
      "day": 24,
      "elevationM": 4680,
      "lat": 27.1011,
      "lng": 100.1972,
      "date": "Dag 24 (5 jul)",
      "note": "Linbana upp till 4 506–4 680 möh + Blue Moon Valley",
      "filterKey": "Lijiang",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Jade+Dragon+Snow+Mountain+Lijiang"
    },
    {
      "id": "pudacuo",
      "photo": "images/shangrila-pudacuo.jpg",
      "name": "Pudacuo National Park",
      "cn": "普达措国家公园",
      "cityId": "shangrila",
      "day": 28,
      "elevationM": 3800,
      "lat": 27.83,
      "lng": 99.9617,
      "date": "Dag 28 (valfri)",
      "note": "Nationalpark ~35 min från Shangri-La (3 500–4 100 möh)",
      "filterKey": "Shangri-La",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Potatso+National+Park+Shangri-La"
    }
  ],
  "routeLegs": [
    {
      "id": "leg-1",
      "label": "Beijing West → Xi'an North",
      "day": "Dag 6 (17 jun)",
      "duration": "~4,5 h • Snabbtåg G",
      "via": "via Shijiazhuang, Zhengzhou & Luoyang",
      "path": [
        [39.9042, 116.4074], [39.486, 115.973], [38.867, 115.6], [38.012, 114.485],
        [37.071, 114.595], [36.609, 114.544], [36.098, 114.426], [35.291, 113.972],
        [34.759, 113.778], [34.721, 113.025], [34.6, 112.456], [34.748, 111.201],
        [34.567, 110.72], [34.557, 110.072], [34.527, 109.493], [34.3416, 108.9398]
      ]
    },
    {
      "id": "leg-2",
      "label": "Xi'an North → Chengdu East",
      "day": "Dag 9 (20 jun)",
      "duration": "~3,5–4 h • Snabbtåg G/D",
      "via": "via Hanzhong, Guangyuan & Mianyang",
      "path": [
        [34.3416, 108.9398], [34.106, 108.606], [33.524, 107.989], [33.23, 107.515],
        [33.079, 107.023], [32.815, 106.258], [32.648, 105.882], [32.441, 105.826],
        [32.164, 105.524], [32.12, 105.23], [31.778, 104.745], [31.466, 104.716],
        [31.148, 104.383], [30.5728, 104.0668]
      ]
    },
    {
      "id": "leg-3",
      "label": "Chengdu East → Chongqing West",
      "day": "Dag 15 (26 jun)",
      "duration": "~1 h 15 min • Snabbtåg G",
      "via": "direkt via Ziyang & Neijiang",
      "path": [
        [30.5728, 104.0668], [30.391, 104.56], [30.145, 104.64], [29.784, 104.864],
        [29.615, 105.058], [29.354, 105.28], [29.423, 105.595], [29.546, 105.752],
        [29.365, 105.955], [29.588, 106.216], [29.563, 106.5516]
      ]
    },
    {
      "id": "leg-4",
      "label": "Chongqing West → Dali",
      "day": "Dag 19 (30 jun)",
      "duration": "~7 h 15 min • Direkttåg G/D",
      "via": "via Zunyi, Guiyang, Qujing & Kunming",
      "path": [
        [29.563, 106.5516], [29.02, 106.666], [28.18, 106.827], [27.717, 106.969],
        [27.09, 106.74], [26.647, 106.674], [26.235, 105.893], [25.944, 105.619],
        [25.635, 104.956], [25.71, 104.47], [25.667, 104.25], [25.576, 103.816],
        [25.335, 103.035], [24.872, 102.86], [25.016, 102.724], [25.174, 101.76],
        [25.018, 101.535], [25.193, 101.273], [25.475, 100.551], [25.6065, 100.2676]
      ]
    },
    {
      "id": "leg-5",
      "label": "Dali → Lijiang",
      "day": "Dag 23 (4 jul)",
      "duration": "~2 h • Snabbtåg C",
      "via": "längs Erhai-sjön via Heqing",
      "path": [
        [25.6065, 100.2676], [25.73, 100.295], [25.885, 100.26], [25.95, 100.225],
        [26.25, 100.195], [26.559, 100.195], [26.8721, 100.2299]
      ]
    },
    {
      "id": "leg-6",
      "label": "Lijiang → Shangri-La",
      "day": "Dag 26 (7 jul)",
      "duration": "~1 h 15 min • Snabbtåg C",
      "via": "direkt upp mot högplatån",
      "path": [
        [26.8721, 100.2299], [27.08, 100.06], [27.175, 100.055],
        [27.58, 99.825], [27.8269, 99.707]
      ]
    },
    {
      "id": "leg-7",
      "label": "Shangri-La → Kunming",
      "day": "Dag 29 (10 jul)",
      "duration": "~5 h • Snabbtåg C",
      "via": "via Lijiang, Dali & Chuxiong",
      "path": [
        [27.8269, 99.707], [27.58, 99.855], [27.175, 100.045], [26.83, 100.255],
        [26.559, 100.155], [26.24, 100.155], [25.88, 100.215], [25.6065, 100.2676],
        [25.43, 100.56], [25.14, 101.28], [24.97, 101.54], [25.12, 101.77],
        [25.0389, 102.7183]
      ]
    }
  ],
  "usefulLinks": [
    {
      "label": "Digital China Arrival Card (NIA – gratis)",
      "url": "https://s.nia.gov.cn/ArrivalCardFillingPC/",
      "tag": "Inresa"
    },
    {
      "label": "Railway12306 (Tågbiljetter, 0 % avgift)",
      "url": "https://www.12306.cn/en/index.html",
      "tag": "Tåg"
    },
    {
      "label": "Trip.com (Hotell, flyg, eSIM)",
      "url": "https://www.trip.com/",
      "tag": "Bokning"
    },
    {
      "label": "UD / Sweden Abroad – Kina",
      "url": "https://www.swedenabroad.se/sv/om-utlandet-f%C3%B6r-svenska-medborgare/kina/",
      "tag": "Visum"
    },
    {
      "label": "Hela rutten i Google Maps",
      "url": "https://www.google.com/maps/dir/Beijing,+China/Xi'an,+China/Chengdu,+China/Chongqing,+China/Dali,+Yunnan,+China/Lijiang,+Yunnan,+China/Shangri-La,+Yunnan,+China/Kunming,+Yunnan,+China",
      "tag": "Karta"
    }
  ],
  "days": [
    {
      "day": 0,
      "date": "2027-06-11",
      "weekday": "Fre",
      "title": "Arlanda → Beijing",
      "cityId": "beijing",
      "hotelCity": "På flyget",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "fixed",
      "bookingAlert": true,
      "bookingChecklistIds": ["chk-14"],
      "transport": "Kvällsflyg från Arlanda (ARN)",
      "activities": "Avresa från Arlanda fredag kväll, ankomst Beijing på lördagen.",
      "practical": "Fyll i Digital China Arrival Card 24–72 h före ankomst. Flyget ska landa 12 jun lokal tid.",
      "foodToTry": "-",
      "places": [
        { "label": "Stockholm Arlanda (ARN)", "cn": "", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Stockholm+Arlanda+Airport" },
        { "label": "Beijing Capital (PEK)", "cn": "北京首都国际机场", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Beijing+Capital+International+Airport" }
      ]
    },
    {
      "day": 1,
      "date": "2027-06-12",
      "weekday": "Lör",
      "title": "Ankomst Beijing",
      "cityId": "beijing",
      "hotelCity": "Beijing",
      "nightsBookedHere": 5,
      "friendStatus": "Nej",
      "dayType": "guideline",
      "transport": "Airport Express / DiDi (~1 h)",
      "activities": "Ankomst, incheckning för 5 nätter, köpa 3C-powerbank (Xiaomi/Anker, krav vid inrikes anslutning hem) och käka i närområdet.",
      "practical": "Aktivera Beijing Transit Card i Alipay. Boka tåg Chengdu→Chongqing (26 jun) i 12306 idag (12 jun).",
      "foodToTry": "Dumplings",
      "places": [
        { "label": "Beijing centrum", "cn": "北京市中心", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Beijing%2C+China" }
      ]
    },
    {
      "day": 2,
      "photo": {"src":"images/beijing-3.jpg","caption":"Shichahai & hutongerna i Beijing","pos":"center 50%"},
      "date": "2027-06-13",
      "weekday": "Sön",
      "title": "Hutonger, Lamatemplet & barer",
      "cityId": "beijing",
      "hotelCity": "Beijing",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "guideline",
      "transport": "Tunnelbana + promenad",
      "activities": "Hutongerna (Shichahai, Wudaoying, Nanluoguxiang), Drum Tower och ev. Lamatemplet (26 m trä-Buddha). Barer kring Gulou eller Sanlitun på kvällen.",
      "practical": "",
      "foodToTry": "Jianbing",
      "places": [
        { "label": "Shichahai", "cn": "什刹海", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Shichahai+Beijing" },
        { "label": "Gulou", "cn": "北京鼓楼", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Drum+Tower+Beijing" },
        { "label": "Lamatemplet", "cn": "雍和宫", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Lama+Temple+Beijing" },
        { "label": "Sanlitun", "cn": "三里屯", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Sanlitun+Beijing" }
      ]
    },
    {
      "day": 3,
      "photo": {"src":"images/hero.jpg","caption":"Kinesiska muren vid Jinshanling","pos":"center 45%"},
      "date": "2027-06-14",
      "weekday": "Mån",
      "title": "Kinesiska muren (Jinshanling)",
      "cityId": "beijing",
      "hotelCity": "Beijing",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "fixed",
      "bookingAlert": true,
      "bookingChecklistIds": ["chk-15"],
      "transport": "Direktshuttle (~2,5 h/väg)",
      "activities": "Halvrestaurerad mursektion med färre besökare. 3–4 h vandring mellan vakttornen, Pekinganka till middag i stan.",
      "practical": "Statliga bussen går inte måndagar – förboka kommersiell shuttle (~08:00).",
      "foodToTry": "Pekinganka",
      "places": [
        { "label": "Jinshanling Great Wall", "cn": "金山岭长城", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Jinshanling+Great+Wall+China" }
      ]
    },
    {
      "day": 4,
      "photo": {"src":"images/beijing.jpg","caption":"Förbjudna staden i solnedgång","pos":"center 36%"},
      "date": "2027-06-15",
      "weekday": "Tis",
      "title": "Förbjudna staden & Jingshan",
      "cityId": "beijing",
      "hotelCity": "Beijing",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "fixed",
      "bookingAlert": true,
      "bookingChecklistIds": ["chk-13", "chk-14b"],
      "transport": "Tunnelbana + promenad",
      "activities": "Himmelska fridens torg → Förbjudna staden (3–4 h) → utsikt från Jingshan Park. Fri kväll.",
      "practical": "Förbjudna staden släpps 8 jun kl. 14:00 CEST (backup utan torgkö: via Donghuamen).",
      "foodToTry": "Zhajiangmian",
      "places": [
        { "label": "Förbjudna staden", "cn": "故宫博物院", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Forbidden+City+Beijing" },
        { "label": "Jingshan Park", "cn": "景山公园", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Jingshan+Park+Beijing" }
      ]
    },
    {
      "day": 5,
      "photo": {"src":"images/beijing-2.jpg","caption":"Himmelens tempel, Beijing","pos":"center 32%"},
      "date": "2027-06-16",
      "weekday": "Ons",
      "title": "Fri dag / Tempel & parker",
      "cityId": "beijing",
      "hotelCity": "Beijing",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "guideline",
      "transport": "Tunnelbana",
      "activities": "Valfritt: Himmelens tempel och/eller Sommarpalatset med båttur på Kunming-sjön. Annars öppen dag i stan.",
      "practical": "Boka tåg Chongqing→Dali (30 jun) i 12306 idag (16 jun) – bara ~2 direkttåg/dag.",
      "foodToTry": "Beijing lamm-hotpot",
      "places": [
        { "label": "Himmelens tempel", "cn": "天坛公园", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Temple+of+Heaven+Beijing" },
        { "label": "Sommarpalatset", "cn": "颐和园", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Summer+Palace+Beijing" }
      ]
    },
    {
      "day": 6,
      "date": "2027-06-17",
      "weekday": "Tor",
      "title": "Beijing → Xi'an",
      "cityId": "xian",
      "hotelCity": "Xi'an",
      "nightsBookedHere": 3,
      "friendStatus": "Nej",
      "dayType": "fixed",
      "bookingAlert": true,
      "bookingChecklistIds": ["chk-10"],
      "transit": { "from": "Beijing West", "fromCn": "北京西站", "to": "Xi'an North", "toCn": "西安北站", "code": "Snabbtåg G", "duration": "~4,5 h" },
      "transport": "Snabbtåg G (~4,5 h)",
      "activities": "Tåg Beijing West → Xi'an North. Incheckning för 3 nätter och kväll i de muslimska kvarteren (Huimin & Sajinqiao).",
      "practical": "Tåg bokas 3 jun (14 dgr före avresa). Ev. Sanxingdui-biljetter (22 jun) släpps ikväll kl. 20:00 CN.",
      "foodToTry": "Roujiamo & lammspett",
      "places": [
        { "label": "Beijing West Station", "cn": "北京西站", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Beijing+West+Railway+Station" },
        { "label": "Xi'an North Station", "cn": "西安北站", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Xi%27an+North+Railway+Station" },
        { "label": "Muslimska kvarteren", "cn": "回民街", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Muslim+Quarter+Xi%27an" },
        { "label": "Sajinqiao", "cn": "洒金桥", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Sajinqiao+Xi%27an" }
      ]
    },
    {
      "day": 7,
      "photo": {"src":"images/xian-terracotta.jpg","caption":"Terrakottaarmén, Xi'an","pos":"center 45%"},
      "date": "2027-06-18",
      "weekday": "Fre",
      "title": "Terrakottaarmén",
      "cityId": "xian",
      "hotelCity": "Xi'an",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "fixed",
      "bookingAlert": true,
      "bookingChecklistIds": ["chk-15b"],
      "transport": "Metro Linje 9 + buss/DiDi (~1 h)",
      "activities": "Terrakottaarmén på morgonen (öppnar 08:30). Fri eftermiddag och kväll – barer kring Defu Xiang.",
      "practical": "Förboka entré 3–7 dagar innan med passnummer.",
      "foodToTry": "Biang Biang-nudlar",
      "places": [
        { "label": "Terrakottaarmén", "cn": "秦始皇帝陵博物院", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Terracotta+Army+Museum+Xi%27an" },
        { "label": "Defu Xiang", "cn": "德福巷", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Defu+Xiang+Bar+Street+Xi%27an" }
      ]
    },
    {
      "day": 8,
      "photo": {"src":"images/xian-wall.jpg","caption":"Big Wild Goose Pagoda på kvällen","pos":"center 52%"},
      "date": "2027-06-19",
      "weekday": "Lör",
      "title": "Stadsmuren & fri lördag",
      "cityId": "xian",
      "hotelCity": "Xi'an",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "guideline",
      "transport": "Cykel / tunnelbana",
      "activities": "Valfritt: cykla runt antika stadsmuren (14 km), Big Wild Goose Pagoda och Tang Ever-Bright City på kvällen.",
      "practical": "Cykelhyra kräver ~200 CNY deposition.",
      "foodToTry": "Yangrou Paomo",
      "places": [
        { "label": "Xi'an stadsmur", "cn": "西安城墙永宁门", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Xi%27an+City+Wall" },
        { "label": "Big Wild Goose Pagoda", "cn": "大雁塔", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Giant+Wild+Goose+Pagoda+Xi%27an" }
      ]
    },
    {
      "day": 9,
      "date": "2027-06-20",
      "weekday": "Sön",
      "title": "Xi'an → Chengdu",
      "cityId": "chengdu",
      "hotelCity": "Chengdu",
      "nightsBookedHere": 6,
      "friendStatus": "Nej",
      "dayType": "fixed",
      "bookingAlert": true,
      "bookingChecklistIds": ["chk-11"],
      "transit": { "from": "Xi'an North", "fromCn": "西安北站", "to": "Chengdu East", "toCn": "成都东站", "code": "Snabbtåg G/D", "duration": "~3,5–4 h" },
      "transport": "Snabbtåg G/D (~3,5–4 h)",
      "activities": "Tåg till Chengdu och incheckning för 6 nätter. Kväll kring Jinli / Taikoo Li och Sichuan hotpot.",
      "practical": "Tåg bokas 6 jun (14 dgr före avresa). Boka tåg Dali→Lijiang (4 jul) i 12306 idag (20 jun).",
      "foodToTry": "Sichuan hotpot",
      "places": [
        { "label": "Xi'an North Station", "cn": "西安北站", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Xi%27an+North+Railway+Station" },
        { "label": "Chengdu East Station", "cn": "成都东站", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chengdu+East+Railway+Station" },
        { "label": "Taikoo Li Chengdu", "cn": "成都太古里", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Taikoo+Li+Chengdu" }
      ]
    },
    {
      "day": 10,
      "photo": {"src":"images/chengdu-panda.jpg","caption":"Giant Panda Base, Chengdu","pos":"center 48%"},
      "date": "2027-06-21",
      "weekday": "Mån",
      "title": "Giant Panda Base",
      "cityId": "chengdu",
      "hotelCity": "Chengdu",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "fixed",
      "bookingAlert": true,
      "bookingChecklistIds": ["chk-12"],
      "transport": "Metro Linje 3 + shuttle (~40 min)",
      "activities": "Morgonbesök på Giant Panda Base (07:30). Fri eftermiddag – t.ex. People's Park eller taoistiska Qingyang-palatset (10 min metro, 10 CNY).",
      "practical": "Förboka morgonslot 7 jun (14 dgr innan).",
      "foodToTry": "Mapo Tofu",
      "places": [
        { "label": "Giant Panda Base", "cn": "成都大熊猫繁育研究基地", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chengdu+Research+Base+of+Giant+Panda+Breeding" },
        { "label": "Qingyang-palatset", "cn": "青羊宫", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Qingyang+Palace+Chengdu" },
        { "label": "People's Park", "cn": "成都人民公园", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=People%27s+Park+Chengdu" }
      ]
    },
    {
      "day": 11,
      "photo": {"src":"images/sanxingdui.jpg","caption":"Bronsmask på Sanxingdui Museum","pos":"center 45%"},
      "date": "2027-06-22",
      "weekday": "Tis",
      "title": "Valfri: Sanxingdui Museum",
      "cityId": "chengdu",
      "hotelCity": "Chengdu",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "guideline",
      "bookingAlert": true,
      "bookingChecklistIds": ["chk-17"],
      "transport": "Regionaltåg 18 min + DiDi",
      "activities": "Valfri halvdag till Sanxingdui Museum (3 000 år gamla bronsmasker, inomhus med AC). Alternativt Wenshu-klostret och Kuanzhai Alley i stan.",
      "practical": "Sanxingdui släpps 17 jun kl. 20:00 CN.",
      "foodToTry": "Dan Dan-nudlar",
      "places": [
        { "label": "Sanxingdui Museum", "cn": "三星堆博物馆", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Sanxingdui+Museum+Guanghan" },
        { "label": "Wenshu-klostret", "cn": "文殊院", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Wenshu+Monastery+Chengdu" }
      ]
    },
    {
      "day": 12,
      "date": "2027-06-23",
      "weekday": "Ons",
      "title": "Fri dag, tvätt & Jiuyanqiao",
      "cityId": "chengdu",
      "hotelCity": "Chengdu",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "guideline",
      "transport": "Metro / DiDi",
      "activities": "Helt öppen dag. Hotelltvätt vid behov och barer/klubbar längs Jiuyanqiao på kvällen.",
      "practical": "Boka tåg Lijiang→Shangri-La (7 jul) i 12306 idag (23 jun).",
      "foodToTry": "Gongbao Ji Ding",
      "places": [
        { "label": "Jiuyanqiao", "cn": "九眼桥酒吧街", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Jiuyanqiao+Bar+Street+Chengdu" }
      ]
    },
    {
      "day": 13,
      "photo": {"src":"images/chengdu-leshan.jpg","caption":"Leshan Giant Buddha (71 m)","pos":"center 32%"},
      "date": "2027-06-24",
      "weekday": "Tor",
      "title": "Valfri: Leshan Giant Buddha",
      "cityId": "chengdu",
      "hotelCity": "Chengdu",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "guideline",
      "transport": "Snabbtåg 45 min/väg",
      "activities": "Valfri halvdagstur utan väskor till 71 m höga Leshan Giant Buddha. Båtturen (70 CNY) undviker trappköerna.",
      "practical": "",
      "foodToTry": "Sweet Water Noodles",
      "places": [
        { "label": "Leshan Giant Buddha", "cn": "乐山大佛游船码头", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Leshan+Giant+Buddha+Sichuan" }
      ]
    },
    {
      "day": 14,
      "photo": {"src":"images/dujiangyan.jpg","caption":"Dujiangyan bevattningssystem","pos":"center 48%"},
      "date": "2027-06-25",
      "weekday": "Fre",
      "title": "Valfri: Dujiangyan",
      "cityId": "chengdu",
      "hotelCity": "Chengdu",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "guideline",
      "transport": "Metro till Xipu + tåg 25 min",
      "activities": "Valfri dagstur till det 2 200 år gamla bevattningssystemet i Dujiangyan och Nanqiao-bron, eller fri dag i Chengdu.",
      "practical": "",
      "foodToTry": "Sichuan-husmanskost",
      "places": [
        { "label": "Dujiangyan", "cn": "都江堰景区", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dujiangyan+Irrigation+System+Sichuan" }
      ]
    },
    {
      "day": 15,
      "photo": {"src":"images/chongqing-hongyadong.jpg","caption":"Hongyadong på kvällen, Chongqing","pos":"center 45%"},
      "date": "2027-06-26",
      "weekday": "Lör",
      "title": "Chengdu → Chongqing",
      "cityId": "chongqing",
      "hotelCity": "Chongqing",
      "nightsBookedHere": 4,
      "friendStatus": "Nej",
      "dayType": "fixed",
      "bookingAlert": true,
      "bookingChecklistIds": ["chk-15c"],
      "transit": { "from": "Chengdu East", "fromCn": "成都东站", "to": "Chongqing West", "toCn": "重庆西站", "code": "Snabbtåg G", "duration": "~1 h 15 min" },
      "transport": "Direktsnabbtåg G (~1 h 15 min)",
      "activities": "Tåg direkt till Chongqing, incheckning för 4 nätter. Hongyadong från Qiansimen-bron, hotpot och uteliv i Jiu Jie.",
      "practical": "Tåg bokas 12 jun (14 dgr före avresa). Boka tåg Shangri-La→Kunming (10 jul) i 12306 idag (26 jun).",
      "foodToTry": "Chongqing hotpot",
      "places": [
        { "label": "Chengdu East Station", "cn": "成都东站", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chengdu+East+Railway+Station" },
        { "label": "Chongqing West Station", "cn": "重庆西站", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chongqing+West+Railway+Station" },
        { "label": "Hongyadong", "cn": "洪崖洞", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Hongyadong+Chongqing" },
        { "label": "Jiu Jie (9th Street)", "cn": "重庆九街", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Jiu+Jie+9th+Street+Chongqing" }
      ]
    },
    {
      "day": 16,
      "photo": {"src":"images/chongqing-liziba.jpg","caption":"Liziba Monorail – tåget genom huset","pos":"center 55%"},
      "date": "2027-06-27",
      "weekday": "Sön",
      "title": "Chongqing – stadsklassiker",
      "cityId": "chongqing",
      "hotelCity": "Chongqing",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "guideline",
      "transport": "Tunnelbana + DiDi",
      "activities": "Valfritt: Liziba Monorail (tåget genom huset), Raffles City, Ciqikou Old Town och Yangtze River Cableway.",
      "practical": "",
      "foodToTry": "Chongqing Xiaomian",
      "places": [
        { "label": "Liziba Monorail", "cn": "李子坝轻轨站", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Liziba+Station+Chongqing" },
        { "label": "Yangtze Cableway", "cn": "长江索道", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Yangtze+River+Cableway+Chongqing" },
        { "label": "Ciqikou Old Town", "cn": "磁器口古镇", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Ciqikou+Ancient+Town+Chongqing" }
      ]
    },
    {
      "day": 17,
      "photo": {"src":"images/dazu.jpg","caption":"Dazu Rock Carvings (UNESCO)","pos":"center 48%"},
      "date": "2027-06-28",
      "weekday": "Mån",
      "title": "Valfri: Dazu Rock Carvings",
      "cityId": "chongqing",
      "hotelCity": "Chongqing",
      "nightsBookedHere": 0,
      "friendStatus": "Flyg ARN",
      "dayType": "guideline",
      "transport": "Snabbtåg ~35–40 min + taxi",
      "activities": "Valfri halvdag/heldag till UNESCO-klipprelieferna i Baodingshan (50 000 skulpturer, 31 m liggande Buddha & Tusenarmade i bladguld). Kompis flyger från ARN ikväll.",
      "practical": "Jade Dragon-linbanan (5 jul) släpps ikväll 28 jun kl. 20:00 CN (boka via Trip.com eller hotellet i Lijiang).",
      "foodToTry": "Kao Yu (grillad fisk)",
      "places": [
        { "label": "Dazu Rock Carvings", "cn": "大足石刻宝顶山", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dazu+Rock+Carvings+Baodingshan+Chongqing" },
        { "label": "Chongqing West Station", "cn": "重庆西站", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chongqing+West+Railway+Station" }
      ]
    },
    {
      "day": 18,
      "date": "2027-06-29",
      "weekday": "Tis",
      "title": "Kompis ansluter i Chongqing",
      "cityId": "chongqing",
      "hotelCity": "Chongqing",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "dayType": "fixed",
      "bookingAlert": true,
      "bookingChecklistIds": ["chk-21"],
      "transport": "Tunnelbana / DiDi",
      "activities": "Fri dag för huvudgruppen. Kompisen landar CKG sen e.m./kväll → gemensam middag, Hongyadong och kväll i Jiu Jie.",
      "practical": "Kompisen köper 3C-powerbank här vid inrikes anslutning hem från Kunming (kan ev. flyga 27 jun för en extra natt i Chongqing).",
      "foodToTry": "Chongqing hotpot",
      "places": [
        { "label": "Chongqing Airport (CKG)", "cn": "重庆江北国际机场", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chongqing+Jiangbei+International+Airport" },
        { "label": "Raffles City", "cn": "重庆来福士", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Raffles+City+Chongqing" }
      ]
    },
    {
      "day": 19,
      "photo": {"src":"images/dali-oldtown.jpg","caption":"Dali Old Town – Södra porten","pos":"center 42%"},
      "date": "2027-06-30",
      "weekday": "Ons",
      "title": "Chongqing → Dali",
      "cityId": "dali",
      "hotelCity": "Dali",
      "nightsBookedHere": 4,
      "friendStatus": "Ja",
      "dayType": "fixed",
      "bookingAlert": true,
      "bookingChecklistIds": ["chk-16"],
      "transit": { "from": "Chongqing West", "fromCn": "重庆西站", "to": "Dali Station", "toCn": "大理站", "code": "Direkttåg G/D", "duration": "~7 h 15 min" },
      "transport": "Direkttåg G/D (~7 h 15 min)",
      "activities": "Direkttåg till Yunnan (2 000 möh). Incheckning för 4 nätter och kväll i Dali Old Town / Renmin Lu.",
      "practical": "Endast ~2 direkttåg/dag (~06:41 och ~13:30) – bokas 16 jun (14 dgr före avresa).",
      "foodToTry": "Erkuai",
      "places": [
        { "label": "Chongqing West Station", "cn": "重庆西站", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chongqing+West+Railway+Station" },
        { "label": "Dali Railway Station", "cn": "大理站", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dali+Railway+Station+Yunnan" },
        { "label": "Dali Old Town", "cn": "大理古城", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dali+Ancient+City+Yunnan" },
        { "label": "Renmin Lu", "cn": "大理古城人民路", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Renmin+Road+Dali+Ancient+City" }
      ]
    },
    {
      "day": 20,
      "photo": {"src":"images/dali-erhai.jpg","caption":"Cykelstråket längs Erhai-sjön","pos":"center 55%"},
      "date": "2027-07-01",
      "weekday": "Tor",
      "title": "Erhai-sjön med cykel",
      "cityId": "dali",
      "hotelCity": "Dali",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "dayType": "guideline",
      "transport": "Cykel / delad elcykel (Alipay)",
      "activities": "Cykla längs bilfria strandpromenaden vid Erhai-sjön (Caicun → Panxi S-kurvan → norrut).",
      "practical": "",
      "foodToTry": "Grillad getost (Rushan)",
      "places": [
        { "label": "Erhai Lake (Caicun)", "cn": "才村码头", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Caicun+Wharf+Erhai+Lake+Dali" },
        { "label": "Panxi S-kurvan", "cn": "磻溪S弯", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Panxi+Village+Erhai+Lake+Dali" }
      ]
    },
    {
      "day": 21,
      "photo": {"src":"images/dali.jpg","caption":"De tre pagoderna i Dali","pos":"center 22%"},
      "date": "2027-07-02",
      "weekday": "Fre",
      "title": "De tre pagoderna & Cangshan",
      "cityId": "dali",
      "hotelCity": "Dali",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "dayType": "guideline",
      "transport": "DiDi + linbana",
      "activities": "Valfritt: Chongsheng-templet (De tre pagoderna) och linbana upp på Cangshan-berget (taoistiska Zhonghe-templet / Ximatan). Barer längs Renmin Lu på kvällen.",
      "practical": "Ev. förbokning till Pudacuo (9 jul) öppnar idag (2 jul).",
      "foodToTry": "Bai-fiskgryta",
      "places": [
        { "label": "De tre pagoderna", "cn": "崇圣寺三塔", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Three+Pagodas+of+Chongsheng+Temple+Dali" },
        { "label": "Cangshan (Ximatan-linbanan)", "cn": "苍山洗马潭索道", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Cangshan+Mountain+Dali" }
      ]
    },
    {
      "day": 22,
      "date": "2027-07-03",
      "weekday": "Lör",
      "title": "Fri dag, tvätt & Xizhou",
      "cityId": "dali",
      "hotelCity": "Dali",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "dayType": "guideline",
      "transport": "DiDi / lokalbuss (~30 min)",
      "activities": "Öppen lördag med hotelltvätt och ev. utflykt till Xizhou by och risfälten.",
      "practical": "",
      "foodToTry": "Xizhou Baba",
      "places": [
        { "label": "Xizhou Ancient Town", "cn": "喜洲古镇", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Xizhou+Ancient+Town+Dali" }
      ]
    },
    {
      "day": 23,
      "photo": {"src":"images/lijiang-blackdragon.jpg","caption":"Black Dragon Pool & Jade Dragon","pos":"center 42%"},
      "date": "2027-07-04",
      "weekday": "Sön",
      "title": "Dali → Lijiang",
      "cityId": "lijiang",
      "hotelCity": "Lijiang",
      "nightsBookedHere": 3,
      "friendStatus": "Ja",
      "dayType": "fixed",
      "bookingAlert": true,
      "bookingChecklistIds": ["chk-18"],
      "transit": { "from": "Dali Station", "fromCn": "大理站", "to": "Lijiang Station", "toCn": "丽江站", "code": "Snabbtåg C", "duration": "~2 h" },
      "transport": "Snabbtåg C (~2 h)",
      "activities": "Tåg upp till Lijiang (2 400 möh), incheckning för 3 nätter. Promenad i gamla stan och Black Dragon Pool.",
      "practical": "Tåg bokas 20 jun (14 dgr före avresa). Ev. Diamox påbörjas idag (24 h före 4 680 m).",
      "foodToTry": "Naxi-griskött (Kao Rou)",
      "places": [
        { "label": "Dali Railway Station", "cn": "大理站", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dali+Railway+Station+Yunnan" },
        { "label": "Lijiang Railway Station", "cn": "丽江站", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Lijiang+Railway+Station+Yunnan" },
        { "label": "Lijiang Old Town", "cn": "丽江古城", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Lijiang+Old+Town+Yunnan" },
        { "label": "Black Dragon Pool", "cn": "黑龙潭公园", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Black+Dragon+Pool+Lijiang" }
      ]
    },
    {
      "day": 24,
      "photo": {"src":"images/lijiang.jpg","caption":"Blue Moon Valley & Jade Dragon (4 680 möh)","pos":"center 65%"},
      "date": "2027-07-05",
      "weekday": "Mån",
      "title": "Jade Dragon Snow Mountain",
      "cityId": "lijiang",
      "hotelCity": "Lijiang",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "dayType": "fixed",
      "bookingAlert": true,
      "bookingChecklistIds": ["chk-22"],
      "transport": "Buss 101 / delad bil (~45 min) + linbana",
      "activities": "Glacier Park-linbanan (4 506–4 680 möh) och Blue Moon Valley. Vid moln eller slutsålt: Spruce Meadow (3 240 m) eller byt dag till imorgon.",
      "practical": "Släpps 28 jun kl. 20:00 CN – sikta på tidig morgonslot. Packa skaljacka, mössa och vantar.",
      "foodToTry": "Naxi-revbensgryta",
      "places": [
        { "label": "Jade Dragon (besökscenter)", "cn": "玉龙雪山游客中心", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Jade+Dragon+Snow+Mountain+Lijiang" },
        { "label": "Blue Moon Valley", "cn": "蓝月谷", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Blue+Moon+Valley+Lijiang" }
      ]
    },
    {
      "day": 25,
      "photo": {"src":"images/lijiang-oldtown.jpg","caption":"Lijiang Old Town","pos":"center 50%"},
      "date": "2027-07-06",
      "weekday": "Tis",
      "title": "Fri dag, Shuhe & reservdag",
      "cityId": "lijiang",
      "hotelCity": "Lijiang",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "dayType": "guideline",
      "transport": "DiDi / promenad",
      "activities": "Reservdag för Jade Dragon vid dåligt väder, annars öppen dag i lugnare Shuhe Ancient Town.",
      "practical": "",
      "foodToTry": "Yunnan-grillspett",
      "places": [
        { "label": "Shuhe Ancient Town", "cn": "束河古镇", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Shuhe+Ancient+Town+Lijiang" }
      ]
    },
    {
      "day": 26,
      "photo": {"src":"images/shangrila-dukezong.jpg","caption":"Dukezong Old Town & Guishan-templet","pos":"center 48%"},
      "date": "2027-07-07",
      "weekday": "Ons",
      "title": "Lijiang → Shangri-La",
      "cityId": "shangrila",
      "hotelCity": "Shangri-La",
      "nightsBookedHere": 3,
      "friendStatus": "Ja",
      "dayType": "fixed",
      "bookingAlert": true,
      "bookingChecklistIds": ["chk-19"],
      "transit": { "from": "Lijiang Station", "fromCn": "丽江站", "to": "Shangri-La Station", "toCn": "香格里拉站", "code": "Snabbtåg C", "duration": "~1 h 15 min" },
      "transport": "Snabbtåg C (~1 h 15 min)",
      "activities": "Direkttåg upp till Shangri-La (3 280 möh). Incheckning för 3 nätter, Dukezong Old Town och stora bönehjulet vid Guishan-templet på kvällen.",
      "practical": "Tåg bokas 23 jun (14 dgr före avresa).",
      "foodToTry": "Yak-hotpot & smörte",
      "places": [
        { "label": "Lijiang Railway Station", "cn": "丽江站", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Lijiang+Railway+Station+Yunnan" },
        { "label": "Shangri-La Station", "cn": "香格里拉站", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Shangri-La+Railway+Station+Yunnan" },
        { "label": "Dukezong Old Town", "cn": "独克宗古城", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dukezong+Ancient+Town+Shangri-La" },
        { "label": "Guishan Temple", "cn": "龟山公园", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Guishan+Park+Shangri-La" }
      ]
    },
    {
      "day": 27,
      "photo": {"src":"images/shangrila.jpg","caption":"Songzanlin-klostret, Shangri-La","pos":"center 52%"},
      "date": "2027-07-08",
      "weekday": "Tor",
      "title": "Songzanlin & Napa Lake",
      "cityId": "shangrila",
      "hotelCity": "Shangri-La",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "dayType": "guideline",
      "transport": "Buss 3 / DiDi (~15 min)",
      "activities": "Songzanlin-klostret (Kinas största tibetanska kloster utanför Tibet) på förmiddagen och Napa Lake på eftermiddagen.",
      "practical": "",
      "foodToTry": "Tibetansk Momo",
      "places": [
        { "label": "Songzanlin Monastery", "cn": "噶丹松赞林寺", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Songzanlin+Monastery+Shangri-La" },
        { "label": "Napa Lake", "cn": "纳帕海", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Napahai+Nature+Reserve+Shangri-La" }
      ]
    },
    {
      "day": 28,
      "photo": {"src":"images/shangrila-pudacuo.jpg","caption":"Pudacuo National Park (3 800 möh)","pos":"center 58%"},
      "date": "2027-07-09",
      "weekday": "Fre",
      "title": "Valfri: Pudacuo National Park",
      "cityId": "shangrila",
      "hotelCity": "Shangri-La",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "dayType": "guideline",
      "bookingAlert": true,
      "bookingChecklistIds": ["chk-23"],
      "transport": "Buss / DiDi (~35 min) + parkbuss",
      "activities": "Vandring på träspänger kring glaciärsjöar i Pudacuo (3 500–4 100 möh), eller lugn dag i Dukezong.",
      "practical": "Förboka 2 jul (7 dgr innan) via Trip.com/WeChat om ni ska in i parken.",
      "foodToTry": "Yak-biff & Tsampa",
      "places": [
        { "label": "Pudacuo National Park", "cn": "普达措国家公园", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Potatso+National+Park+Shangri-La" }
      ]
    },
    {
      "day": 29,
      "photo": {"src":"images/kunming.jpg","caption":"Green Lake Park (Cuihu), Kunming","pos":"center 58%"},
      "date": "2027-07-10",
      "weekday": "Lör",
      "title": "Shangri-La → Kunming",
      "cityId": "kunming",
      "hotelCity": "Kunming",
      "nightsBookedHere": 1,
      "friendStatus": "Ja",
      "dayType": "fixed",
      "bookingAlert": true,
      "bookingChecklistIds": ["chk-20"],
      "transit": { "from": "Shangri-La Station", "fromCn": "香格里拉站", "to": "Kunming Station", "toCn": "昆明站", "code": "Snabbtåg C", "duration": "~5 h" },
      "transport": "Snabbtåg C (~5 h)",
      "activities": "Tåg ned till Kunming (1 890 möh). Incheckning sista natten, Green Lake Park, Yunnan-svamphotpot och pubar på Wenlin Street.",
      "practical": "Tåg bokas 26 jun (14 dgr före avresa).",
      "foodToTry": "Yunnan-svamphotpot",
      "places": [
        { "label": "Shangri-La Station", "cn": "香格里拉站", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Shangri-La+Railway+Station+Yunnan" },
        { "label": "Kunming Station", "cn": "昆明站", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Kunming+Railway+Station" },
        { "label": "Green Lake Park", "cn": "昆明翠湖公园", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Green+Lake+Park+Kunming" },
        { "label": "Wenlin Street", "cn": "昆明文林街", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Wenlin+Street+Kunming" }
      ]
    },
    {
      "day": 30,
      "date": "2027-07-11",
      "weekday": "Sön",
      "title": "Kunming (KMG) → Stockholm (ARN)",
      "cityId": "kunming",
      "hotelCity": "Utresedag",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "dayType": "fixed",
      "transport": "Open-jaw KMG → ARN",
      "activities": "Gemensam hemresa direkt från Kunming. 29 visumdagar i Kina (räknas fr.o.m. dagen efter inresa, sista lagliga utresedag 12 jul) = 1 dags marginal.",
      "practical": "Var på KMG 3 h före avgång.",
      "foodToTry": "-",
      "places": [
        { "label": "Kunming Airport (KMG)", "cn": "昆明长水国际机场", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Kunming+Changshui+International+Airport" }
      ]
    }
  ],
  "activities": [
    { "id": "act-1",  "region": "Beijing",    "name": "Kinesiska muren – Jinshanling",                    "friendIncluded": false, "entryCny": 65.0,  "extraCny": 200.0, "notes": "65 entré + 80 linbana + 120 måndagsshuttle.",              "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Jinshanling+Great+Wall+China" },
    { "id": "act-2",  "region": "Beijing",    "name": "Förbjudna staden & Jingshan Park",                 "friendIncluded": false, "entryCny": 82.0,  "extraCny": 0.0,   "notes": "Släpps 8 jun kl. 14:00 CEST.",                             "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Forbidden+City+Beijing" },
    { "id": "act-3",  "region": "Beijing",    "name": "Himmelens tempel & Sommarpalatset",                "friendIncluded": false, "entryCny": 94.0,  "extraCny": 40.0,  "notes": "Valfri • 34 + 60 entré + 40 båt.",                         "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Temple+of+Heaven+Beijing" },
    { "id": "act-4",  "region": "Beijing",    "name": "Lamatemplet / Yonghegong",                         "friendIncluded": false, "entryCny": 25.0,  "extraCny": 0.0,   "notes": "Valfri • Tibetanskt tempel i centrala Beijing.",           "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Lama+Temple+Beijing" },
    { "id": "act-5",  "region": "Beijing",    "name": "Hutonger, Gulou & Sanlitun",                       "friendIncluded": false, "entryCny": 0.0,   "extraCny": 0.0,   "notes": "Gratis.",                                                  "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Shichahai+Beijing" },
    { "id": "act-6",  "region": "Xi'an",      "name": "Terrakottaarmén",                                  "friendIncluded": false, "entryCny": 120.0, "extraCny": 30.0,  "notes": "120 entré + 30 buss/audioguide. Förboka 3–7 dgr innan.",   "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Terracotta+Army+Museum+Xi%27an" },
    { "id": "act-7",  "region": "Xi'an",      "name": "Antika stadsmuren (cykel) & Big Wild Goose",       "friendIncluded": false, "entryCny": 124.0, "extraCny": 45.0,  "notes": "Valfri • 54 mur + 45 cykel + 70 pagod.",                   "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Xi%27an+City+Wall" },
    { "id": "act-8",  "region": "Xi'an",      "name": "Muslimska kvarteren & Defu Xiang",                 "friendIncluded": false, "entryCny": 0.0,   "extraCny": 0.0,   "notes": "Gratis.",                                                  "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Muslim+Quarter+Xi%27an" },
    { "id": "act-9",  "region": "Chengdu",    "name": "Giant Panda Breeding Base",                        "friendIncluded": false, "entryCny": 55.0,  "extraCny": 30.0,  "notes": "55 entré + 30 elbil. Förboka 7 jun (07:30-slot).",         "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chengdu+Research+Base+of+Giant+Panda+Breeding" },
    { "id": "act-10", "region": "Chengdu",    "name": "Sanxingdui Museum",                                "friendIncluded": false, "entryCny": 72.0,  "extraCny": 30.0,  "notes": "Valfri • Släpps 17 jun kl. 20:00 CN.",                     "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Sanxingdui+Museum+Guanghan" },
    { "id": "act-11", "region": "Chengdu",    "name": "Leshan Giant Buddha",                              "friendIncluded": false, "entryCny": 70.0,  "extraCny": 0.0,   "notes": "Valfri halvdag (45 min tåg). 70 CNY båttur.",              "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Leshan+Giant+Buddha+Sichuan" },
    { "id": "act-12", "region": "Chengdu",    "name": "Dujiangyan bevattningssystem",                     "friendIncluded": false, "entryCny": 80.0,  "extraCny": 20.0,  "notes": "Valfri • 80 entré + 20 parkbuss.",                         "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dujiangyan+Irrigation+System+Sichuan" },
    { "id": "act-13", "region": "Chengdu",    "name": "Qingyang taoisttempel & Wenshu-klostret",          "friendIncluded": false, "entryCny": 10.0,  "extraCny": 0.0,   "notes": "Valfri • 10 CNY taoisttempel, kloster gratis.",            "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Qingyang+Palace+Chengdu" },
    { "id": "act-14", "region": "Chengdu",    "name": "People's Park, Taikoo Li & Jiuyanqiao",            "friendIncluded": false, "entryCny": 0.0,   "extraCny": 40.0,  "notes": "Ca 40 CNY för te i parken.",                               "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Jiuyanqiao+Bar+Street+Chengdu" },
    { "id": "act-15", "region": "Chongqing",  "name": "Hongyadong & Jiu Jie",                             "friendIncluded": true,  "entryCny": 0.0,   "extraCny": 0.0,   "notes": "Gratis.",                                                  "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Hongyadong+Chongqing" },
    { "id": "act-15b","region": "Chongqing",  "name": "Liziba Monorail & Ciqikou Old Town",               "friendIncluded": false, "entryCny": 0.0,   "extraCny": 0.0,   "notes": "Gratis (Dag 16, före kompisens ankomst).",                 "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Liziba+Station+Chongqing" },
    { "id": "act-16", "region": "Chongqing",  "name": "Yangtze River Cableway",                           "friendIncluded": false, "entryCny": 0.0,   "extraCny": 50.0,  "notes": "Valfri • 30 enkel / 50 t/r.",                              "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Yangtze+River+Cableway+Chongqing" },
    { "id": "act-17", "region": "Chongqing",  "name": "Dazu Rock Carvings (Baodingshan)",                 "friendIncluded": false, "entryCny": 115.0, "extraCny": 40.0,  "notes": "Valfri • 115 entré + 40 transfer från Dazu South.",        "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dazu+Rock+Carvings+Baodingshan+Chongqing" },
    { "id": "act-18", "region": "Dali",       "name": "Erhai-sjön (cykel / elcykel)",                     "friendIncluded": true,  "entryCny": 0.0,   "extraCny": 40.0,  "notes": "Valfri • Ca 30–40 CNY/dag.",                               "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Caicun+Wharf+Erhai+Lake+Dali" },
    { "id": "act-19", "region": "Dali",       "name": "De tre pagoderna & Cangshan-linbana",              "friendIncluded": true,  "entryCny": 121.0, "extraCny": 240.0, "notes": "Valfri • 121 entré + linbana.",                            "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Three+Pagodas+of+Chongsheng+Temple+Dali" },
    { "id": "act-20", "region": "Dali",       "name": "Dali Old Town, Renmin Lu & Xizhou",                "friendIncluded": true,  "entryCny": 0.0,   "extraCny": 0.0,   "notes": "Gratis.",                                                  "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dali+Ancient+City+Yunnan" },
    { "id": "act-21", "region": "Lijiang",    "name": "Lijiang Old Town, Black Dragon Pool & Shuhe",      "friendIncluded": true,  "entryCny": 50.0,  "extraCny": 0.0,   "notes": "50 CNY underhållsavgift (inkl. Black Dragon Pool).",       "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Lijiang+Old+Town+Yunnan" },
    { "id": "act-22", "region": "Lijiang",    "name": "Jade Dragon Snow Mountain & Blue Moon Valley",     "friendIncluded": true,  "entryCny": 100.0, "extraCny": 220.0, "notes": "100 entré + linbana + buss. Släpps 28 jun kl. 20:00 CN.",  "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Jade+Dragon+Snow+Mountain+Lijiang" },
    { "id": "act-23", "region": "Shangri-La", "name": "Songzanlin-klostret",                              "friendIncluded": true,  "entryCny": 90.0,  "extraCny": 0.0,   "notes": "Ca 90 CNY inkl. pendelbuss.",                              "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Songzanlin+Monastery+Shangri-La" },
    { "id": "act-24", "region": "Shangri-La", "name": "Pudacuo National Park",                            "friendIncluded": true,  "entryCny": 138.0, "extraCny": 0.0,   "notes": "Valfri • 138 CNY inkl. parkbuss. Förboka 2 jul.",          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Potatso+National+Park+Shangri-La" },
    { "id": "act-25", "region": "Shangri-La", "name": "Dukezong Old Town, Guishan & Napa Lake",           "friendIncluded": true,  "entryCny": 0.0,   "extraCny": 0.0,   "notes": "Gratis.",                                                  "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dukezong+Ancient+Town+Shangri-La" },
    { "id": "act-26", "region": "Kunming",    "name": "Green Lake Park & Wenlin Street",                  "friendIncluded": true,  "entryCny": 0.0,   "extraCny": 0.0,   "notes": "Gratis.",                                                  "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Green+Lake+Park+Kunming" }
  ],
  "budget": {
    "hotels": [
      { "id": "htl-1", "label": "Beijing (12–17 jun)",              "twinNightCny": 450.0, "nights": 5, "friendIncluded": false },
      { "id": "htl-2", "label": "Xi'an (17–20 jun)",                "twinNightCny": 270.0, "nights": 3, "friendIncluded": false },
      { "id": "htl-3", "label": "Chengdu (20–26 jun)",              "twinNightCny": 260.0, "nights": 6, "friendIncluded": false },
      { "id": "htl-4", "label": "Chongqing – Natt 1–3 (26–29 jun)", "twinNightCny": 270.0, "nights": 3, "friendIncluded": false },
      { "id": "htl-5", "label": "Chongqing – Natt 4 (29–30 jun)",   "twinNightCny": 270.0, "nights": 1, "friendIncluded": true },
      { "id": "htl-6", "label": "Dali (30 jun–4 jul)",              "twinNightCny": 320.0, "nights": 4, "friendIncluded": true },
      { "id": "htl-7", "label": "Lijiang (4–7 jul)",                "twinNightCny": 320.0, "nights": 3, "friendIncluded": true },
      { "id": "htl-8", "label": "Shangri-La (7–10 jul)",            "twinNightCny": 350.0, "nights": 3, "friendIncluded": true },
      { "id": "htl-9", "label": "Kunming (10–11 jul)",              "twinNightCny": 260.0, "nights": 1, "friendIncluded": true }
    ],
    "domesticTransport": [
      { "id": "trn-1",  "route": "Beijing West → Xi'an North",        "mode": "Snabbtåg (G, ~4,5 h)",                      "friendIncluded": false, "priceCny": 520.0 },
      { "id": "trn-2",  "route": "Xi'an North → Chengdu East",        "mode": "Snabbtåg (G/D, ~3,5–4 h)",                  "friendIncluded": false, "priceCny": 270.0 },
      { "id": "trn-3",  "route": "Chengdu ↔ Sanxingdui (valfri t/r)", "mode": "Regionaltåg (18 min/väg)",                  "friendIncluded": false, "priceCny": 46.0 },
      { "id": "trn-4",  "route": "Chengdu ↔ Leshan (valfri t/r)",     "mode": "Snabbtåg (45 min/väg)",                     "friendIncluded": false, "priceCny": 108.0 },
      { "id": "trn-5",  "route": "Chengdu ↔ Dujiangyan (valfri t/r)", "mode": "Pendeltåg från Xipu (25 min/väg)",          "friendIncluded": false, "priceCny": 35.0 },
      { "id": "trn-6",  "route": "Chengdu East → Chongqing West",     "mode": "Snabbtåg (G, ~1 h 15 min)",                 "friendIncluded": false, "priceCny": 150.0 },
      { "id": "trn-7",  "route": "Chongqing ↔ Dazu (valfri t/r)",     "mode": "Snabbtåg (35–40 min/väg)",                  "friendIncluded": false, "priceCny": 60.0 },
      { "id": "trn-8",  "route": "Chongqing → Dali",                  "mode": "Direkttåg (G/D, ~7 h 15 min)",              "friendIncluded": true,  "priceCny": 540.0 },
      { "id": "trn-9",  "route": "Dali → Lijiang",                    "mode": "Snabbtåg (C, ~2 h)",                        "friendIncluded": true,  "priceCny": 80.0 },
      { "id": "trn-10", "route": "Lijiang → Shangri-La",              "mode": "Snabbtåg (C, ~1 h 15 min)",                 "friendIncluded": true,  "priceCny": 65.0 },
      { "id": "trn-11", "route": "Shangri-La → Kunming",              "mode": "Snabbtåg (C, ~5 h)",                        "friendIncluded": true,  "priceCny": 260.0 }
    ],
    "pretravelAndRunning": [
      { "id": "pre-1", "name": "Vaccinationer (Twinrix + Tyfoid)",       "details": "2 doser Twinrix + 1 dos Tyfoid",                       "type": "Pre-travel", "mainSek": 1900.0, "friendSek": 1900.0, "cnyFixed": null, "includeInPaymentFee": false, "note": "Kolla lokal vaccinationsmottagning." },
      { "id": "pre-2", "name": "eSIM + Backup-eSIM",                     "details": "30-dgr resp. 15-dgr Kina/HK-eSIM + backup",            "type": "Pre-travel", "mainSek": 350.0,  "friendSek": 230.0,  "cnyFixed": null, "includeInPaymentFee": false, "note": "LetsVPN nedstängt i Kina 2026." },
      { "id": "pre-3", "name": "Reseapotek & småprylar",                 "details": "Dimor, Resorb, Compeed, SPF, myggmedel, drybags m.m.", "type": "Pre-travel", "mainSek": 950.0,  "friendSek": 750.0,  "cnyFixed": null, "includeInPaymentFee": false, "note": "Exkl. ryggsäck, skor och jacka." },
      { "id": "pre-4", "name": "3C-märkt Powerbank (köps i Kina)",       "details": "Xiaomi/Anker 10–20 000 mAh (~130 CNY)",                "type": "Pre-travel", "mainSek": 208.0,  "friendSek": 208.0,  "cnyFixed": 130,  "includeInPaymentFee": true,  "note": "Krav på kinesiska inrikesflyg (t.ex. vid inrikes anslutning hem från Kunming)." },
      { "id": "pre-5", "name": "Reseförsäkring (höghöjdstillägg)",       "details": "Ev. tillägg över 3 000–4 500 möh",                     "type": "Pre-travel", "mainSek": 450.0,  "friendSek": 450.0,  "cnyFixed": null, "includeInPaymentFee": false, "note": "Kolla hemförsäkringen först." },
      { "id": "pre-7", "name": "Tvätt under resan",                      "details": "Hotelltvättmaskiner under resan",                      "type": "Löpande",    "mainSek": 300.0,  "friendSek": 150.0,  "cnyFixed": null, "includeInPaymentFee": true,  "note": "" },
      { "id": "pre-8", "name": "Ev. Diamox-recept",                      "details": "Läkarbesök och recept inför 3 280–4 680 möh",          "type": "Löpande",    "mainSek": 350.0,  "friendSek": 350.0,  "cnyFixed": null, "includeInPaymentFee": false, "note": "" }
    ]
  },
  "checklist": [
    { "id": "chk-1",  "category": "1. Hälsa & Pass",                  "task": "Vaccination (Twinrix + Tyfoid)",                                 "appliesTo": "Alla",       "details": "Kolla även grundskydd (stelkramp/polio/MPR) hos lokal vaccinationsmottagning.",                        "deadline": "Dec 2026 – Apr 2027", "timezone": "" },
    { "id": "chk-2",  "category": "1. Hälsa & Pass",                  "task": "Passgiltighet (minst till jan 2028)",                            "appliesTo": "Alla",       "details": "Kontrollera att passen är hela och giltiga minst 6 månader efter inresa.",                            "deadline": "Mars 2027",           "timezone": "" },
    { "id": "chk-3",  "category": "1. Hälsa & Pass",                  "task": "Reseförsäkring (>4 500 möh) & ev. Diamox",                       "appliesTo": "Alla",       "details": "Kolla med hemförsäkringen att 4 680 möh ingår. Fixa ev. Diamox och studentintyg.",                    "deadline": "Apr–Maj 2027",        "timezone": "" },
    { "id": "chk-4",  "category": "1. Hälsa & Pass",                  "task": "Dubbelkolla visumfri 30-dagarsregel",                            "appliesTo": "Alla",       "details": "Svenskar reser visumfritt ≤ 30 dgr t.o.m. 31 dec 2028 – stäm av mot UD 1 månad innan.",               "deadline": "Maj 2027",            "timezone": "", "url": "https://www.swedenabroad.se/sv/om-utlandet-f%C3%B6r-svenska-medborgare/kina/", "urlLabel": "UD Kina" },
    { "id": "chk-5",  "category": "2. Flyg, Tåg & Hotell",            "task": "Boka Open-jaw-flyg (från Arlanda)",                              "appliesTo": "Alla",       "details": "Huvudgrupp: ARN→BJS (11 jun, landa 12 jun) & KMG→ARN (11 jul). Kompis: ARN→CKG (28 el. 27 jun) & KMG→ARN.", "deadline": "Jan–Apr 2027", "timezone": "" },
    { "id": "chk-7",  "category": "2. Flyg, Tåg & Hotell",            "task": "Boka avbokningsbara 3★ hotell (8 städer)",                       "appliesTo": "Alla",       "details": "Hanting / Home Inn via Trip.com med filtret 'Accepts Foreigners'. 2 separata rum hela vägen.",       "deadline": "Apr–Maj 2027",        "timezone": "", "url": "https://www.trip.com/", "urlLabel": "Trip.com" },
    { "id": "chk-8",  "category": "3. Betalning & Appar",             "task": "Revolut/Wise + Alipay & WeChat Pay",                             "appliesTo": "Alla",       "details": "Passverifiera apparna i Sverige och koppla två kort. Växla CNY på vardagar och håll köp ≤ 200 CNY. Alipay Transit Card aktiveras separat per ny stad.",  "deadline": "Maj 2027",            "timezone": "" },
    { "id": "chk-9",  "category": "3. Betalning & Appar",             "task": "Appar: Railway12306, Amap, DiDi, eSIM & offline-översättning",   "appliesTo": "Alla",       "details": "Passverifiera 12306 före 3 jun. Köp Kina/HK-eSIM + backup (ej LetsVPN). Ladda ner kinesiska offline i Google Translate/Pleco och spara skärmdumpar på pass & hotelladresser.", "deadline": "Maj – 1 v innan",  "timezone": "", "url": "https://www.12306.cn/en/index.html", "urlLabel": "Railway12306" },
    { "id": "chk-10", "category": "4. Biljettsläpp – Före resan",     "task": "Tåg: Beijing → Xi'an (17 jun)",                                  "appliesTo": "Huvudgrupp", "details": "Railway12306, 14 dgr före avresa (0 % avgift; släpptiden på dagen varierar per avgångsstation).",     "deadline": "2027-06-03",          "timezone": "" },
    { "id": "chk-11", "category": "4. Biljettsläpp – Före resan",     "task": "Tåg: Xi'an → Chengdu (20 jun)",                                  "appliesTo": "Huvudgrupp", "details": "Railway12306, 14 dgr före avresa.",                                                                   "deadline": "2027-06-06",          "timezone": "" },
    { "id": "chk-12", "category": "4. Biljettsläpp – Före resan",     "task": "Chengdu Panda Base – morgonslot (21 jun)",                       "appliesTo": "Huvudgrupp", "details": "Förboka 07:30-slot 14 dgr innan.",                                                                    "deadline": "2027-06-07",          "timezone": "" },
    { "id": "chk-13", "category": "4. Biljettsläpp – Före resan",     "task": "Förbjudna staden (15 jun)",                                      "appliesTo": "Huvudgrupp", "details": "Släpps 7 dgr innan kl. 14:00 CEST. Ha allas passnummer klara i förväg.",                              "deadline": "2027-06-08 14:00 CEST","timezone": "CEST" },
    { "id": "chk-14b","category": "4. Biljettsläpp – Före resan",     "task": "Himmelska fridens torg – gratis slot (15 jun)",                  "appliesTo": "Huvudgrupp", "details": "Boka gratis torgslot i WeChat 1–7 dgr innan (backup utan torgkö: via Donghuamen).",                   "deadline": "2027-06-09",          "timezone": "" },
    { "id": "chk-14", "category": "4. Biljettsläpp – Före resan",     "task": "Digital China Arrival Card (huvudgrupp)",                        "appliesTo": "Huvudgrupp", "details": "Fyll i gratis online 24–72 h före ankomst 12 jun.",                                                   "deadline": "2027-06-09 – 06-11",  "timezone": "", "url": "https://s.nia.gov.cn/ArrivalCardFillingPC/", "urlLabel": "Arrival Card" },
    { "id": "chk-15", "category": "4. Biljettsläpp – Före resan",     "task": "Jinshanling Great Wall – måndagsshuttle (14 jun)",               "appliesTo": "Huvudgrupp", "details": "Statliga bussen går inte måndagar – förboka kommersiell shuttle (~08:00).",                           "deadline": "2027-06-10",          "timezone": "" },
    { "id": "chk-15b","category": "4. Biljettsläpp – Före resan",     "task": "Terrakottaarmén – förbokad entré (18 jun)",                      "appliesTo": "Huvudgrupp", "details": "Förboka entré 3–7 dagar innan med passnummer.",                                                       "deadline": "2027-06-11",          "timezone": "" },
    { "id": "chk-15c","category": "5. Biljettsläpp – På plats i Kina","task": "Tåg: Chengdu → Chongqing (26 jun)",                              "appliesTo": "Huvudgrupp", "details": "Railway12306, direktsnabbtåg G, 14 dgr före avresa (ankomstdag i Beijing).",                          "deadline": "2027-06-12 (CN)",     "timezone": "CN" },
    { "id": "chk-16", "category": "5. Biljettsläpp – På plats i Kina","task": "Tåg: Chongqing → Dali (30 jun)",                                 "appliesTo": "Alla",       "details": "Bara ~2 direkttåg/dag (~06:41 och ~13:30) – boka exakt 14 dgr före avresa.",                          "deadline": "2027-06-16 (CN)",     "timezone": "CN" },
    { "id": "chk-17", "category": "5. Biljettsläpp – På plats i Kina","task": "(Valfri) Sanxingdui Museum (22 jun)",                            "appliesTo": "Huvudgrupp", "details": "Släpps 5 dgr innan kl. 20:00 CN (säljer slut snabbt).",                                               "deadline": "2027-06-17 20:00 CN", "timezone": "CN" },
    { "id": "chk-18", "category": "5. Biljettsläpp – På plats i Kina","task": "Tåg: Dali → Lijiang (4 jul)",                                    "appliesTo": "Alla",       "details": "Railway12306, 14 dgr före avresa.",                                                                   "deadline": "2027-06-20 (CN)",     "timezone": "CN" },
    { "id": "chk-19", "category": "5. Biljettsläpp – På plats i Kina","task": "Tåg: Lijiang → Shangri-La (7 jul)",                              "appliesTo": "Alla",       "details": "Railway12306, 14 dgr före avresa.",                                                                   "deadline": "2027-06-23 (CN)",     "timezone": "CN" },
    { "id": "chk-20", "category": "5. Biljettsläpp – På plats i Kina","task": "Tåg: Shangri-La → Kunming (10 jul)",                             "appliesTo": "Alla",       "details": "Railway12306, 14 dgr före avresa.",                                                                   "deadline": "2027-06-26 (CN)",     "timezone": "CN" },
    { "id": "chk-21", "category": "5. Biljettsläpp – På plats i Kina","task": "Kompis: Digital Arrival Card + 3C-powerbank",                    "appliesTo": "Kompis",     "details": "Digital Arrival Card 24–72 h före ankomst. Köp 3C-powerbank i Chongqing vid inrikes anslutning hem.", "deadline": "2027-06-26 – 06-29",  "timezone": "", "url": "https://s.nia.gov.cn/ArrivalCardFillingPC/", "urlLabel": "Arrival Card" },
    { "id": "chk-22", "category": "5. Biljettsläpp – På plats i Kina","task": "Jade Dragon Glacier-linbana (5 jul)",                            "appliesTo": "Alla",       "details": "Släpps 7 dgr innan kl. 20:00 CN – boka morgonslot via Trip.com eller hotellet i Lijiang.",            "deadline": "2027-06-28 20:00 CN", "timezone": "CN" },
    { "id": "chk-23", "category": "5. Biljettsläpp – På plats i Kina","task": "(Valfri) Pudacuo National Park (9 jul)",                         "appliesTo": "Alla",       "details": "Förboka 7 dgr innan via Trip.com/WeChat.",                                                            "deadline": "2027-07-02 (CN)",     "timezone": "CN" }
  ],
  "taxiCards": [
    { "day": 1,  "city": "Beijing",    "label": "Beijing Capital Airport (PEK)", "cn": "北京首都国际机场", "pinyin": "Běijīng Shǒudū Guójì Jīchǎng" },
    { "day": 2,  "city": "Beijing",    "label": "Shichahai", "cn": "什刹海", "pinyin": "Shíchàhǎi" },
    { "day": 2,  "city": "Beijing",    "label": "Gulou (Drum Tower)", "cn": "北京鼓楼", "pinyin": "Běijīng Gǔlóu" },
    { "day": 2,  "city": "Beijing",    "label": "Lamatemplet (Yonghegong)", "cn": "雍和宫", "pinyin": "Yōnghégōng" },
    { "day": 2,  "city": "Beijing",    "label": "Sanlitun", "cn": "三里屯", "pinyin": "Sānlǐtún" },
    { "day": 3,  "city": "Beijing",    "label": "Jinshanling Great Wall", "cn": "金山岭长城", "pinyin": "Jīnshānlǐng Chángchéng" },
    { "day": 4,  "city": "Beijing",    "label": "Förbjudna staden (Meridian Gate)", "cn": "故宫博物院午门", "pinyin": "Gùgōng Bówùyuàn Wǔmén" },
    { "day": 4,  "city": "Beijing",    "label": "Jingshan Park", "cn": "景山公园", "pinyin": "Jǐngshān Gōngyuán" },
    { "day": 5,  "city": "Beijing",    "label": "Himmelens tempel", "cn": "天坛公园", "pinyin": "Tiāntán Gōngyuán" },
    { "day": 5,  "city": "Beijing",    "label": "Sommarpalatset", "cn": "颐和园", "pinyin": "Yíhéyuán" },
    { "day": 6,  "city": "Beijing",    "label": "Beijing West Station", "cn": "北京西站", "pinyin": "Běijīng Xīzhàn" },
    { "day": 6,  "city": "Xi'an",      "label": "Xi'an North Station", "cn": "西安北站", "pinyin": "Xī'ān Běizhàn" },
    { "day": 6,  "city": "Xi'an",      "label": "Muslimska kvarteren (Huimin)", "cn": "回民街", "pinyin": "Huímín Jiē" },
    { "day": 6,  "city": "Xi'an",      "label": "Sajinqiao", "cn": "洒金桥", "pinyin": "Sǎjīnqiáo" },
    { "day": 7,  "city": "Xi'an",      "label": "Terrakottaarmén", "cn": "秦始皇帝陵博物院", "pinyin": "Qín Shǐhuángdì Líng Bówùyuàn" },
    { "day": 7,  "city": "Xi'an",      "label": "Defu Xiang", "cn": "德福巷", "pinyin": "Défú Xiàng" },
    { "day": 8,  "city": "Xi'an",      "label": "Xi'an stadsmur (South Gate)", "cn": "西安城墙永宁门", "pinyin": "Xī'ān Chéngqiáng Yǒngníngmén" },
    { "day": 8,  "city": "Xi'an",      "label": "Big Wild Goose Pagoda", "cn": "大雁塔", "pinyin": "Dàyàntǎ" },
    { "day": 9,  "city": "Xi'an",      "label": "Xi'an North Station", "cn": "西安北站", "pinyin": "Xī'ān Běizhàn" },
    { "day": 9,  "city": "Chengdu",    "label": "Chengdu East Station", "cn": "成都东站", "pinyin": "Chéngdū Dōngzhàn" },
    { "day": 9,  "city": "Chengdu",    "label": "Taikoo Li Chengdu", "cn": "成都太古里", "pinyin": "Chéngdū Tàigǔlǐ" },
    { "day": 9,  "city": "Chengdu",    "label": "Jinli Ancient Street", "cn": "锦里古街", "pinyin": "Jǐnlǐ Gǔjiē" },
    { "day": 10, "city": "Chengdu",    "label": "Giant Panda Base", "cn": "成都大熊猫繁育研究基地", "pinyin": "Chéngdū Dàxióngmāo Fányù Yánjiū Jīdì" },
    { "day": 10, "city": "Chengdu",    "label": "Qingyang-palatset", "cn": "青羊宫", "pinyin": "Qīngyáng Gōng" },
    { "day": 10, "city": "Chengdu",    "label": "People's Park", "cn": "成都人民公园", "pinyin": "Chéngdū Rénmín Gōngyuán" },
    { "day": 11, "city": "Chengdu",    "label": "Sanxingdui Museum", "cn": "三星堆博物馆", "pinyin": "Sānxīngduī Bówùyuàn" },
    { "day": 11, "city": "Chengdu",    "label": "Wenshu-klostret", "cn": "文殊院", "pinyin": "Wénshū Yuàn" },
    { "day": 12, "city": "Chengdu",    "label": "Jiuyanqiao", "cn": "九眼桥酒吧街", "pinyin": "Jiǔyǎnqiáo Jiǔbā Jiē" },
    { "day": 13, "city": "Chengdu",    "label": "Leshan Giant Buddha (Båtpiren)", "cn": "乐山大佛游船码头", "pinyin": "Lèshān Dàfó Yóuchuán Mǎtóu" },
    { "day": 14, "city": "Chengdu",    "label": "Dujiangyan", "cn": "都江堰景区", "pinyin": "Dūjiāngyàn Jǐngqū" },
    { "day": 15, "city": "Chengdu",    "label": "Chengdu East Station", "cn": "成都东站", "pinyin": "Chéngdū Dōngzhàn" },
    { "day": 15, "city": "Chongqing",  "label": "Chongqing West Station", "cn": "重庆西站", "pinyin": "Chóngqìng Xīzhàn" },
    { "day": 15, "city": "Chongqing",  "label": "Hongyadong", "cn": "洪崖洞", "pinyin": "Hóngyádòng" },
    { "day": 15, "city": "Chongqing",  "label": "Qiansimen Bridge", "cn": "千厮门大桥", "pinyin": "Qiānsīmén Dàqiáo" },
    { "day": 15, "city": "Chongqing",  "label": "Jiu Jie (9th Street)", "cn": "重庆九街", "pinyin": "Chóngqìng Jiǔ Jiē" },
    { "day": 16, "city": "Chongqing",  "label": "Liziba Monorail", "cn": "李子坝轻轨站", "pinyin": "Lǐzibà Qīngguǐzhàn" },
    { "day": 16, "city": "Chongqing",  "label": "Yangtze River Cableway", "cn": "长江索道", "pinyin": "Chángjiāng Suǒdào" },
    { "day": 16, "city": "Chongqing",  "label": "Ciqikou Old Town", "cn": "磁器口古镇", "pinyin": "Cíqìkǒu Gǔzhèn" },
    { "day": 17, "city": "Chongqing",  "label": "Chongqing West Station", "cn": "重庆西站", "pinyin": "Chóngqìng Xīzhàn" },
    { "day": 17, "city": "Chongqing",  "label": "Dazu Rock Carvings (Baodingshan)", "cn": "大足石刻宝顶山", "pinyin": "Dàzú Shíkè Bǎodǐngshān" },
    { "day": 18, "city": "Chongqing",  "label": "Chongqing Airport (CKG)", "cn": "重庆江北国际机场", "pinyin": "Chóngqìng Jiāngběi Guójì Jīchǎng" },
    { "day": 18, "city": "Chongqing",  "label": "Raffles City", "cn": "重庆来福士", "pinyin": "Chóngqìng Láifúshì" },
    { "day": 19, "city": "Chongqing",  "label": "Chongqing West Station", "cn": "重庆西站", "pinyin": "Chóngqìng Xīzhàn" },
    { "day": 19, "city": "Dali",       "label": "Dali Railway Station", "cn": "大理站", "pinyin": "Dàlǐ Zhàn" },
    { "day": 19, "city": "Dali",       "label": "Dali Old Town", "cn": "大理古城", "pinyin": "Dàlǐ Gǔchéng" },
    { "day": 19, "city": "Dali",       "label": "Renmin Lu", "cn": "大理古城人民路", "pinyin": "Dàlǐ Gǔchéng Rénmín Lù" },
    { "day": 20, "city": "Dali",       "label": "Erhai Lake (Caicun Wharf)", "cn": "才村码头", "pinyin": "Cáicūn Mǎtóu" },
    { "day": 20, "city": "Dali",       "label": "Panxi S-kurvan", "cn": "磻溪S弯", "pinyin": "Pánxī S-wān" },
    { "day": 21, "city": "Dali",       "label": "De tre pagoderna", "cn": "崇圣寺三塔", "pinyin": "Chóngshèngsì Sāntǎ" },
    { "day": 21, "city": "Dali",       "label": "Cangshan (Ximatan-linbanan)", "cn": "苍山洗马潭索道", "pinyin": "Cāngshān Xǐmǎtán Suǒdào" },
    { "day": 22, "city": "Dali",       "label": "Xizhou Ancient Town", "cn": "喜洲古镇", "pinyin": "Xǐzhōu Gǔzhèn" },
    { "day": 23, "city": "Dali",       "label": "Dali Railway Station", "cn": "大理站", "pinyin": "Dàlǐ Zhàn" },
    { "day": 23, "city": "Lijiang",    "label": "Lijiang Railway Station", "cn": "丽江站", "pinyin": "Lìjiāng Zhàn" },
    { "day": 23, "city": "Lijiang",    "label": "Lijiang Old Town", "cn": "丽江古城", "pinyin": "Lìjiāng Gǔchéng" },
    { "day": 23, "city": "Lijiang",    "label": "Black Dragon Pool", "cn": "黑龙潭公园", "pinyin": "Hēilóngtán Gōngyuán" },
    { "day": 24, "city": "Lijiang",    "label": "Jade Dragon (besökscenter)", "cn": "玉龙雪山游客中心", "pinyin": "Yùlóng Xuěshān Yóukè Zhōngxīn" },
    { "day": 24, "city": "Lijiang",    "label": "Blue Moon Valley", "cn": "蓝月谷", "pinyin": "Lányuè Gǔ" },
    { "day": 25, "city": "Lijiang",    "label": "Shuhe Ancient Town", "cn": "束河古镇", "pinyin": "Shùhé Gǔzhèn" },
    { "day": 26, "city": "Lijiang",    "label": "Lijiang Railway Station", "cn": "丽江站", "pinyin": "Lìjiāng Zhàn" },
    { "day": 26, "city": "Shangri-La", "label": "Shangri-La Station", "cn": "香格里拉站", "pinyin": "Xiānggélǐlā Zhàn" },
    { "day": 26, "city": "Shangri-La", "label": "Dukezong Old Town", "cn": "独克宗古城", "pinyin": "Dúkèzōng Gǔchéng" },
    { "day": 26, "city": "Shangri-La", "label": "Guishan Temple", "cn": "龟山公园", "pinyin": "Guīshān Gōngyuán" },
    { "day": 27, "city": "Shangri-La", "label": "Songzanlin Monastery", "cn": "噶丹松赞林寺", "pinyin": "Gádān Sōngzànlínsì" },
    { "day": 27, "city": "Shangri-La", "label": "Napa Lake", "cn": "纳帕海", "pinyin": "Nàpàhǎi" },
    { "day": 28, "city": "Shangri-La", "label": "Pudacuo National Park", "cn": "普达措国家公园", "pinyin": "Pǔdácuò Guójiā Gōngyuán" },
    { "day": 29, "city": "Shangri-La", "label": "Shangri-La Station", "cn": "香格里拉站", "pinyin": "Xiānggélǐlā Zhàn" },
    { "day": 29, "city": "Kunming",    "label": "Kunming Railway Station", "cn": "昆明站", "pinyin": "Kūnmíng Zhàn" },
    { "day": 29, "city": "Kunming",    "label": "Green Lake Park", "cn": "昆明翠湖公园", "pinyin": "Kūnmíng Cuìhú Gōngyuán" },
    { "day": 29, "city": "Kunming",    "label": "Wenlin Street", "cn": "昆明文林街", "pinyin": "Kūnmíng Wénlín Jiē" },
    { "day": 30, "city": "Kunming",    "label": "Kunming Airport (KMG)", "cn": "昆明长水国际机场", "pinyin": "Kūnmíng Chángshuǐ Guójì Jīchǎng" }
  ],
  "emergencyContacts": [
    { "label": "Polis (Kina)",                 "number": "110",           "note": "Akut polis" },
    { "label": "Ambulans (Kina)",              "number": "120",           "note": "Akut sjukvård (alt. 999 i Beijing)" },
    { "label": "Brandkår (Kina)",              "number": "119",           "note": "Räddningstjänst" },
    { "label": "NIA Hjälplinje (24/7, eng)",   "number": "12367",         "note": "Immigrations- och hotellregistreringsfrågor" },
    { "label": "Svenska ambassaden Beijing",   "number": "+861085328300", "note": "Konsulär hjälp (t.ex. tappat pass)" },
    { "label": "UD:s konsulära jour (24/7)",   "number": "+4684055005",   "note": "Svenska UD dygnet runt" }
  ],
  "phraseCards": [
    { "category": "Betalning", "sv": "Dela betalningen under 200 yuan (0 % avgift)", "cn": "可以分两笔付款吗？每笔不超过200元", "pinyin": "Kěyǐ fēn liǎng bǐ fùkuǎn ma? Měi bǐ bù chāoguò 200 yuán" },
    { "category": "Tåg",       "sv": "Var är manuella pass-spärren?",               "cn": "外国人护照人工通道在哪里？",         "pinyin": "Wàiguórén hùzhào réngōng tōngdào zài nǎlǐ?" },
    { "category": "Taxi",      "sv": "Stanna här, tack",                            "cn": "请在这里停车",                       "pinyin": "Qǐng zài zhèlǐ tíngchē" },
    { "category": "Mat",       "sv": "Kall öl, tack",                               "cn": "请来冰啤酒",                         "pinyin": "Qǐng lái bīng píjiǔ" },
    { "category": "Mat",       "sv": "Kallt vatten / med is",                       "cn": "请来冰水",                           "pinyin": "Qǐng lái bīngshuǐ" },
    { "category": "Mat",       "sv": "Inte starkt",                                 "cn": "不要辣",                             "pinyin": "Bú yào là" },
    { "category": "Mat",       "sv": "Lite starkt",                                 "cn": "微辣",                               "pinyin": "Wēi là" },
    { "category": "Mat",       "sv": "Notan, tack",                                 "cn": "买单",                               "pinyin": "Mǎi dān" },
    { "category": "Praktiskt", "sv": "Var ligger toaletten?",                       "cn": "请问洗手间在哪里？",                 "pinyin": "Qǐngwèn xǐshǒujiān zài nǎlǐ?" },
    { "category": "Praktiskt", "sv": "Vi har bokat rum – här är passen",            "cn": "我们预订了房间，这是我们的护照",     "pinyin": "Wǒmen yùdìng le fángjiān, zhè shì wǒmen de hùzhào" },
    { "category": "Praktiskt", "sv": "Kan vi lämna väskorna här?",                  "cn": "请问可以把行李寄存这里吗？",         "pinyin": "Qǐngwèn kěyǐ bǎ xíngli jìcún zhèlǐ ma?" },
    { "category": "Akut",      "sv": "Kör mig till närmaste sjukhus",               "cn": "请带我去最近的医院",                 "pinyin": "Qǐng dài wǒ qù zuìjìn de yīyuàn" }
  ]
};

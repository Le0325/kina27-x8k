// =============================================================================
// KINA 2027 – ALL RESEDATA (AI-VÄNLIG DATAFIL)
// Spår 2 (Student-vibe): Ren Open-jaw ARN→BJS / KMG→ARN, 100 % snabbtåg,
// utan Emeishan/Mt Qingcheng/Shilin – med 4 n Chongqing, 3 n Lijiang,
// valfri Dazu Rock Carvings & tydlig uppdelning mellan Fasta måsten & Fri tid.
// =============================================================================

window.TRIP_DATA = {
  "meta": {
    "title": "Kina 2027",
    "subtitle": "Beijing → Xi'an → Chengdu → Chongqing → Yunnan → Kunming",
    "startDate": "2027-06-11",
    "endDate": "2027-07-11",
    "departureIso": "2027-06-11T00:00:00+02:00",
    "sourceFile": "Kina 2027 – Spår 2 (Open-jaw + friare schema)",
    "lastSynced": "2026-12-15",
    "visaSummary": "Visumfritt ≤ 30 dgr för svenska medborgare t.o.m. 31 dec 2028 (ankomst 12 jun, räknas 13 jun–12 jul = 1 hel dags marginal).",
    "groupSummary": "Huvudgrupp: 3 pers, 11 jun–11 jul (30 dgr / 29 nätter). Kompis: 1 pers, flyger 28 jun (alt. 27 jun för 2 n i Chongqing), i Kina 29 jun–11 jul (13 dgr / 12 nätter).",
    "trainBaggageRule": "Max 20 kg & L+B+H ≤ 130 cm på snabbtåg • Ej spray/aerosol >150 ml • Endast 3C-märkt powerbank på inrikesflyg • Inga syrgasburkar på tåg."
  },
  "params": {
    "mainGroupCount": 3,
    "friendCount": 1,
    "roomModeOdd": "3-bäddsrum",
    "exchangeRate": 1.6,
    "bufferPct": 0.1,
    "paymentFeePct": 0.008,
    "flightMainSek": 11000.0,
    "flightFriendSek": 11500.0,
    "foodPerDayCny": 160.0,
    "maxBudgetCapSek": 45000.0,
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
      "stage": 1,
      "nights": "5",
      "dates": "12–17 jun",
      "elevation": "43 möh",
      "mapsQuery": "Beijing, China",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Beijing%2C+China"
    },
    {
      "id": "xian",
      "name": "Xi'an",
      "cn": "西安",
      "lat": 34.3416,
      "lng": 108.9398,
      "stage": 2,
      "nights": "3",
      "dates": "17–20 jun",
      "elevation": "405 möh",
      "mapsQuery": "Xi'an, Shaanxi, China",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Xi%27an%2C+Shaanxi%2C+China"
    },
    {
      "id": "chengdu",
      "name": "Chengdu",
      "cn": "成都",
      "lat": 30.5728,
      "lng": 104.0668,
      "stage": 3,
      "nights": "6",
      "dates": "20–26 jun",
      "elevation": "500 möh",
      "mapsQuery": "Chengdu, Sichuan, China",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chengdu%2C+Sichuan%2C+China"
    },
    {
      "id": "chongqing",
      "name": "Chongqing",
      "cn": "重庆",
      "lat": 29.563,
      "lng": 106.5516,
      "stage": 4,
      "nights": "4",
      "dates": "26–30 jun",
      "elevation": "250 möh",
      "mapsQuery": "Chongqing, China",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chongqing%2C+China"
    },
    {
      "id": "dali",
      "name": "Dali",
      "cn": "大理",
      "lat": 25.6065,
      "lng": 100.2676,
      "stage": 5,
      "nights": "4",
      "dates": "30 jun–4 jul",
      "elevation": "2 000 möh",
      "mapsQuery": "Dali Old Town, Yunnan, China",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dali+Old+Town%2C+Yunnan%2C+China"
    },
    {
      "id": "lijiang",
      "name": "Lijiang",
      "cn": "丽江",
      "lat": 26.8721,
      "lng": 100.2299,
      "stage": 5,
      "nights": "3",
      "dates": "4–7 jul",
      "elevation": "2 400 möh",
      "mapsQuery": "Lijiang Old Town, Yunnan, China",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Lijiang+Old+Town%2C+Yunnan%2C+China"
    },
    {
      "id": "shangrila",
      "name": "Shangri-La",
      "cn": "香格里拉",
      "lat": 27.8269,
      "lng": 99.707,
      "stage": 5,
      "nights": "3",
      "dates": "7–10 jul",
      "elevation": "3 280 möh",
      "mapsQuery": "Shangri-La, Yunnan, China",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Shangri-La%2C+Yunnan%2C+China"
    },
    {
      "id": "kunming",
      "name": "Kunming",
      "cn": "昆明",
      "lat": 25.0389,
      "lng": 102.7183,
      "stage": 6,
      "nights": "1",
      "dates": "10–11 jul",
      "elevation": "1 890 möh",
      "mapsQuery": "Kunming, Yunnan, China",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Kunming%2C+Yunnan%2C+China"
    }
  ],
  "waypoints": [
    {
      "id": "leshan",
      "name": "Leshan Giant Buddha (valfri dagstur)",
      "cn": "乐山大佛",
      "lat": 29.5469,
      "lng": 103.7695,
      "date": "Guideline från Chengdu",
      "note": "Enkel 45 min tågdagstur från Chengdu (båttur 70 CNY = noll kö)",
      "filterKey": "Chengdu",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Leshan+Giant+Buddha+Sichuan"
    },
    {
      "id": "dazu",
      "name": "Dazu Rock Carvings (valfri dagstur)",
      "cn": "大足石刻",
      "lat": 29.7495,
      "lng": 105.7924,
      "date": "Guideline från Chongqing",
      "note": "UNESCO-klippreliefer (~35–40 min tåg från Chongqing West + taxi)",
      "filterKey": "Chongqing",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dazu+Rock+Carvings+Baodingshan+Chongqing"
    }
  ],
  "routeLegs": [
    {
      "id": "leg-1",
      "label": "Beijing West → Xi'an North",
      "mode": "train",
      "day": "Dag 6 (17 jun)",
      "duration": "~4,5 h • Snabbtåg G (Jingguang + Xulan HSR)",
      "via": "via Shijiazhuang, Zhengzhou & Luoyang",
      "path": [
        [39.9042, 116.4074],
        [39.486, 115.973],
        [38.867, 115.6],
        [38.012, 114.485],
        [37.071, 114.595],
        [36.609, 114.544],
        [36.098, 114.426],
        [35.291, 113.972],
        [34.759, 113.778],
        [34.721, 113.025],
        [34.6, 112.456],
        [34.748, 111.201],
        [34.567, 110.72],
        [34.557, 110.072],
        [34.527, 109.493],
        [34.3416, 108.9398]
      ]
    },
    {
      "id": "leg-2",
      "label": "Xi'an North → Chengdu East",
      "mode": "train",
      "day": "Dag 9 (20 jun)",
      "duration": "~3,5–4 h • Snabbtåg G/D (Xicheng HSR)",
      "via": "genom Qinling-bergen via Hanzhong, Guangyuan & Mianyang",
      "path": [
        [34.3416, 108.9398],
        [34.106, 108.606],
        [33.524, 107.989],
        [33.23, 107.515],
        [33.079, 107.023],
        [32.815, 106.258],
        [32.648, 105.882],
        [32.441, 105.826],
        [32.164, 105.524],
        [32.12, 105.23],
        [31.778, 104.745],
        [31.466, 104.716],
        [31.148, 104.383],
        [30.5728, 104.0668]
      ]
    },
    {
      "id": "leg-3",
      "label": "Chengdu East → Chongqing West",
      "mode": "train",
      "day": "Dag 15 (26 jun)",
      "duration": "~1 h 15 min • Direktsnabbtåg G (Chengyu HSR)",
      "via": "direkt via Ziyang, Neijiang & Yongchuan",
      "path": [
        [30.5728, 104.0668],
        [30.391, 104.56],
        [30.145, 104.64],
        [29.784, 104.864],
        [29.615, 105.058],
        [29.354, 105.28],
        [29.423, 105.595],
        [29.546, 105.752],
        [29.365, 105.955],
        [29.588, 106.216],
        [29.563, 106.5516]
      ]
    },
    {
      "id": "leg-4",
      "label": "Chongqing West → Dali",
      "mode": "train",
      "day": "Dag 19 (30 jun)",
      "duration": "~7h15–7h25 • Direkttåg G/D (Yugui + Hukun + Kunda HSR)",
      "via": "via Zunyi, Guiyang, Qujing, Kunming & Chuxiong",
      "path": [
        [29.563, 106.5516],
        [29.02, 106.666],
        [28.18, 106.827],
        [27.717, 106.969],
        [27.09, 106.74],
        [26.647, 106.674],
        [26.235, 105.893],
        [25.944, 105.619],
        [25.635, 104.956],
        [25.71, 104.47],
        [25.667, 104.25],
        [25.576, 103.816],
        [25.335, 103.035],
        [24.872, 102.86],
        [25.016, 102.724],
        [25.174, 101.76],
        [25.018, 101.535],
        [25.193, 101.273],
        [25.475, 100.551],
        [25.6065, 100.2676]
      ]
    },
    {
      "id": "leg-5",
      "label": "Dali → Lijiang",
      "mode": "train",
      "day": "Dag 23 (4 jul)",
      "duration": "~2 h • Snabbtåg C (Dali–Lijiang Railway)",
      "via": "längs östra sidan av Erhai-sjön via Heqing",
      "path": [
        [25.6065, 100.2676],
        [25.73, 100.295],
        [25.885, 100.26],
        [25.95, 100.225],
        [26.25, 100.195],
        [26.559, 100.195],
        [26.8721, 100.2299]
      ]
    },
    {
      "id": "leg-6",
      "label": "Lijiang → Shangri-La",
      "mode": "train",
      "day": "Dag 26 (7 jul)",
      "duration": "~1 h 15 min • Direktsnabbtåg C (Lixiang-banan)",
      "via": "direkt upp på tibetanska högplatån via Jinsha-bron",
      "path": [
        [26.8721, 100.2299],
        [27.08, 100.06],
        [27.175, 100.055],
        [27.58, 99.825],
        [27.8269, 99.707]
      ]
    },
    {
      "id": "leg-7",
      "label": "Shangri-La → Kunming",
      "mode": "train",
      "day": "Dag 29 (10 jul)",
      "duration": "~5 h • Snabbtåg C (Lixiang + Dali–Kunming HSR)",
      "via": "via Lijiang, Dali & Chuxiong",
      "path": [
        [27.8269, 99.707],
        [27.58, 99.855],
        [27.175, 100.045],
        [26.83, 100.255],
        [26.559, 100.155],
        [26.24, 100.155],
        [25.88, 100.215],
        [25.6065, 100.2676],
        [25.43, 100.56],
        [25.14, 101.28],
        [24.97, 101.54],
        [25.12, 101.77],
        [25.0389, 102.7183]
      ]
    }
  ],
  "stages": [
    {
      "id": 1,
      "title": "1. Beijing",
      "dates": "12–17 jun",
      "nights": 5,
      "highlights": "Måsten: Jinshanling (Muren) & Förbjudna staden. Guidelines: Hutonger, Gulou/Sanlitun-barer, Lamatemplet, Himmelens tempel.",
      "travelers": "Huvudgrupp",
      "filterKey": "Beijing"
    },
    {
      "id": 2,
      "title": "2. Xi'an",
      "dates": "17–20 jun",
      "nights": 3,
      "highlights": "Måste: Terrakottaarmén. Guidelines: Muslimska kvarteren, cykla på stadsmuren, Big Wild Goose Pagoda & barer vid Defu Xiang.",
      "travelers": "Huvudgrupp",
      "filterKey": "Xi'an"
    },
    {
      "id": 3,
      "title": "3. Chengdu",
      "dates": "20–26 jun",
      "nights": 6,
      "highlights": "Måste: Pandor. Fri tid & guidelines: Hotpot, Jiuyanqiao-barer, Qingyang taoisttempel, Leshan (45 min tåg), Dujiangyan, ev. Sanxingdui.",
      "travelers": "Huvudgrupp",
      "filterKey": "Chengdu"
    },
    {
      "id": 4,
      "title": "4. Chongqing",
      "dates": "26–30 jun",
      "nights": 4,
      "highlights": "Cyberpunk-stad, Hongyadong, hotpot & Jiu Jie-uteliv. Valfri dagstur: Dazu Rock Carvings (UNESCO). Kompis ansluter 29 jun (alt. 28 jun).",
      "travelers": "Kompis ansluter",
      "filterKey": "Chongqing"
    },
    {
      "id": 5,
      "title": "5. Yunnan (Dali, Lijiang, Shangri-La)",
      "dates": "30 jun–10 jul",
      "nights": 10,
      "highlights": "Svala 2 000–3 280 möh! Erhai-cykling & öl på Renmin Lu, Jade Dragon (med väder-backup!), Shuhe, Songzanlin-klostret & Pudacuo.",
      "travelers": "Hela gänget",
      "filterKey": "Yunnan"
    },
    {
      "id": 6,
      "title": "6. Kunming (Hemresa)",
      "dates": "10–11 jul",
      "nights": 1,
      "highlights": "Snabbtåg ned från högplatån, Green Lake Park, sista Yunnan svamp-hotpot & Open-jaw hemflyg KMG→ARN.",
      "travelers": "Hela gänget",
      "filterKey": "Kunming"
    }
  ],
  "usefulLinks": [
    {
      "label": "Digital China Arrival Card (NIA – gratis)",
      "url": "https://s.nia.gov.cn/ArrivalCardFillingPC",
      "tag": "Inresa"
    },
    {
      "label": "Railway12306 (Tågbiljetter, 0% avgift)",
      "url": "https://www.12306.cn/en/index.html",
      "tag": "Tåg"
    },
    {
      "label": "Trip.com (Hotell, flyg & eSIM)",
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
      "weekday": "Fredag",
      "title": "Östersund / Stockholm (ARN) → Beijing",
      "hotelCity": "På flyget",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "fixed",
      "transport": "SJ-tåg Östersund → ARN + kvällsflyg ARN → BJS",
      "activities": "Gemensam avresa från Arlanda fredag kväll. Ankomst till Beijing på lördagen.",
      "practical": "Fyll i gratis Digital China Arrival Card (s.nia.gov.cn) 24–72h före ankomst. Se till att flyget landar 12 jun lokal tid!",
      "foodToTry": "-",
      "places": [
        { "label": "Stockholm Arlanda (ARN)", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Stockholm+Arlanda+Airport" },
        { "label": "Beijing Capital (PEK)", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Beijing+Capital+International+Airport" }
      ]
    },
    {
      "day": 1,
      "date": "2027-06-12",
      "weekday": "Lördag",
      "title": "Beijing – Ankomst & landa i lugn takt",
      "hotelCity": "Beijing",
      "nightsBookedHere": 5,
      "friendStatus": "Nej",
      "dayType": "guideline",
      "transport": "Airport Express / DiDi (~1h)",
      "activities": "Ankomst till Beijing (30-dagars visumfri vistelse räknas från 13 jun). Checka in, köp 3C-märkt powerbank (Xiaomi/Anker), ät dumplings och ta första ölen.",
      "practical": "Köp 3C-märkt powerbank här (krav om hemflyget från KMG har inrikesbyte i Kina). Aktivera Beijing Transit Card i Alipay.",
      "foodToTry": "Dumplings & lokal öl",
      "places": [
        { "label": "Beijing", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Beijing%2C+China" }
      ]
    },
    {
      "day": 2,
      "date": "2027-06-13",
      "weekday": "Söndag",
      "title": "Beijing – Hutonger, Lamatemplet & barhäng",
      "hotelCity": "Beijing",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "guideline",
      "transport": "Tunnelbana + promenad",
      "activities": "Fri dag / Guidelines: Strosa i hutongerna (Shichahai, Wudaoying, Nanluoguxiang) & Drum Tower. Tips mitt i stan: Lamatemplet (Yonghegong, 26 m trä-Buddha). Kvällsöl på hutong-barer kring Gulou eller craft beer i Sanlitun.",
      "practical": "Inga tider att passa – sov bort jetlag och ta dagen som den kommer.",
      "foodToTry": "Jianbing & hutong-craft beer",
      "places": [
        { "label": "Shichahai & Gulou", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Shichahai+Beijing" },
        { "label": "Lamatemplet (Yonghegong)", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Lama+Temple+Beijing" },
        { "label": "Sanlitun (barer)", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Sanlitun+Beijing" }
      ]
    },
    {
      "day": 3,
      "date": "2027-06-14",
      "weekday": "Måndag",
      "title": "Beijing – Kinesiska muren (Jinshanling)",
      "hotelCity": "Beijing",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "fixed",
      "transport": "Förbokad direktshuttle (~2,5h/väg)",
      "activities": "Kinesiska muren vid Jinshanling – naturskön, halvrestaurerad sektion med mycket färre turister. Vandra 3–4h mellan vakttornen. Fira med riktig Pekinganka på kvällen!",
      "practical": "BOKA INNAN: Statliga bussen går ej måndagar – förboka kommersiell shuttle (~08:00). Ta med solkeps & 2–3 L vatten.",
      "foodToTry": "Pekinganka",
      "places": [
        { "label": "Jinshanling Great Wall", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Jinshanling+Great+Wall+China" }
      ]
    },
    {
      "day": 4,
      "date": "2027-06-15",
      "weekday": "Tisdag",
      "title": "Beijing – Förbjudna staden",
      "hotelCity": "Beijing",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "fixed",
      "transport": "Tunnelbana + promenad",
      "activities": "Himmelska fridens torg på morgonen → Förbjudna staden (3–4h) → Jingshan Park för panoramavy över palatset. Fri kväll för käk och öl.",
      "practical": "BOKA: Förbjudna staden släpps 8 jun kl. 14:00 svensk tid! (Backup utan torgkö: gå via Donghuamen.) OBS: Boka tåg Chongqing→Dali idag (15 jun)!",
      "foodToTry": "Zhajiangmian",
      "places": [
        { "label": "Förbjudna staden", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Forbidden+City+Beijing" },
        { "label": "Jingshan Park", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Jingshan+Park+Beijing" }
      ]
    },
    {
      "day": 5,
      "date": "2027-06-16",
      "weekday": "Onsdag",
      "title": "Beijing – Fri dag / Tempel & parker",
      "hotelCity": "Beijing",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "guideline",
      "transport": "Tunnelbana",
      "activities": "Fri dag / Guidelines: Himmelens tempel på f.m. och/eller Sommarpalatset med båt på sjön på e.m. – eller bara sov ut, shoppa och kör sista kvällen i Beijing med lamm-hotpot och öl.",
      "practical": "Inget måste bokas i förväg – känn efter hur pigga ni är.",
      "foodToTry": "Beijing lamm-hotpot",
      "places": [
        { "label": "Himmelens tempel", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Temple+of+Heaven+Beijing" },
        { "label": "Sommarpalatset", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Summer+Palace+Beijing" }
      ]
    },
    {
      "day": 6,
      "date": "2027-06-17",
      "weekday": "Torsdag",
      "title": "Beijing → Xi'an",
      "hotelCity": "Xi'an",
      "nightsBookedHere": 3,
      "friendStatus": "Nej",
      "dayType": "fixed",
      "transport": "Snabbtåg G (~4,5h)",
      "activities": "Snabbtåg från Beijing West till Xi'an North. Checka in och dra rakt ut i Muslimska kvarteren (Huimin Street & sidogatan Sajinqiao) för lammspett, streetfood och kall öl.",
      "practical": "Tåg bokas 15 dgr innan (2 jun) i Railway12306. Vill ni till Sanxingdui (22 jun) släpps de biljetterna ikväll kl. 20:00 CN.",
      "foodToTry": "Roujiamo & Lammspett",
      "places": [
        { "label": "Beijing West Station", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Beijing+West+Railway+Station" },
        { "label": "Muslimska kvarteren", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Muslim+Quarter+Xi%27an" }
      ]
    },
    {
      "day": 7,
      "date": "2027-06-18",
      "weekday": "Fredag",
      "title": "Xi'an – Terrakottaarmén",
      "hotelCity": "Xi'an",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "fixed",
      "transport": "Tunnelbana Linje 9 + buss/DiDi (~1h)",
      "activities": "Dagsutflykt till Terrakottaarmén (var där vid 08:30 innan turistbussarna). Helt fri fredagseftermiddag & kväll i Xi'an – bra barer/pubar kring Defu Xiang!",
      "practical": "Förboka entré 3–7 dgr innan med passnummer.",
      "foodToTry": "Biang Biang Nudlar",
      "places": [
        { "label": "Terrakottaarmén", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Terracotta+Army+Museum+Xi%27an" },
        { "label": "Defu Xiang (barer)", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Defu+Xiang+Bar+Street+Xi%27an" }
      ]
    },
    {
      "day": 8,
      "date": "2027-06-19",
      "weekday": "Lördag",
      "title": "Xi'an – Stadsmuren & fri lördag",
      "hotelCity": "Xi'an",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "guideline",
      "transport": "Cykel / tunnelbana",
      "activities": "Fri dag / Guidelines: Cykla runt den antika stadsmuren (14 km) innan värmen slår till, och spana in Big Wild Goose Pagoda + upplysta Tang Ever-Bright City på kvällen – eller bara ta en slapp lördag på stan.",
      "practical": "Cykelhyra kräver ~200 CNY dep. (återbetalas). OBS: Boka tåg Dali→Lijiang idag (19 jun)!",
      "foodToTry": "Yangrou Paomo",
      "places": [
        { "label": "Xi'an stadsmur", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Xi%27an+City+Wall" },
        { "label": "Big Wild Goose Pagoda", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Giant+Wild+Goose+Pagoda+Xi%27an" }
      ]
    },
    {
      "day": 9,
      "date": "2027-06-20",
      "weekday": "Söndag",
      "title": "Xi'an → Chengdu",
      "hotelCity": "Chengdu",
      "nightsBookedHere": 6,
      "friendStatus": "Nej",
      "dayType": "fixed",
      "transport": "Snabbtåg G/D (~3,5–4h)",
      "activities": "Snabbtåg till Sichuan och incheckning i centrala Chengdu (skön fast bas i 6 nätter!). Kvällspromenad i Jinli / Taikoo Li + Sichuan hotpot & kall öl.",
      "practical": "Tåg bokas 15 dgr innan (5 jun). Välj hotell nära tunnelbanan.",
      "foodToTry": "Sichuan Hotpot",
      "places": [
        { "label": "Chengdu East Station", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chengdu+East+Railway+Station" },
        { "label": "Taikoo Li Chengdu", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Taikoo+Li+Chengdu" }
      ]
    },
    {
      "day": 10,
      "date": "2027-06-21",
      "weekday": "Måndag",
      "title": "Chengdu – Giant Panda Base & tehus",
      "hotelCity": "Chengdu",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "fixed",
      "transport": "Tunnelbana Linje 3 + shuttle (~40 min)",
      "activities": "Morgonbesök på Giant Panda Base kl. 07:30 (pandorna är mest vakna tidigt). Helt fri eftermiddag: häng i People's Park, kolla in taoistiska Qingyang-palatset (10 min metro, ~10 CNY) eller sov middag.",
      "practical": "Förboka morgonslot 14 dgr innan (7 jun).",
      "foodToTry": "Mapo Tofu",
      "places": [
        { "label": "Chengdu Giant Panda Base", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chengdu+Research+Base+of+Giant+Panda+Breeding" },
        { "label": "Qingyang-palatset (taoism)", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Qingyang+Palace+Chengdu" },
        { "label": "People's Park", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=People%27s+Park+Chengdu" }
      ]
    },
    {
      "day": 11,
      "date": "2027-06-22",
      "weekday": "Tisdag",
      "title": "Chengdu – Valfri: Sanxingdui Museum (el. fri dag)",
      "hotelCity": "Chengdu",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "guideline",
      "transport": "Regionaltåg 18 min + DiDi (om Sanxingdui)",
      "activities": "Guideline: Sanxingdui Museum (3 000 år gamla 'alien'-bronsmasker, svalt AC-museum!) – eller strunta i det och ta en fri dag med Wenshu-klostret, Kuanzhai Alley och streetfood.",
      "practical": "Sanxingdui släpps 17 jun kl. 20:00 CN (enda dagsturen som kräver snabb bokning). OBS: Boka tåg Lijiang→Shangri-La (7 jul) idag!",
      "foodToTry": "Dan Dan Nudlar",
      "places": [
        { "label": "Sanxingdui Museum", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Sanxingdui+Museum+Guanghan" },
        { "label": "Wenshu-klostret", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Wenshu+Monastery+Chengdu" }
      ]
    },
    {
      "day": 12,
      "date": "2027-06-23",
      "weekday": "Onsdag",
      "title": "Chengdu – Fri dag, tvätt & barhäng",
      "hotelCity": "Chengdu",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "guideline",
      "transport": "Lokal kollektivtrafik / DiDi",
      "activities": "Inga måsten! Sov ut, kör hotelltvätt på halva packningen, chilla på café och dra ut på öl/barer/klubbar längs Jiuyanqiao-barstråket (eller Lan Kwai Fong) på kvällen.",
      "practical": "Perfekt återhämtningsdag halvvägs genom resan.",
      "foodToTry": "Gongbao Ji Ding & kall öl",
      "places": [
        { "label": "Jiuyanqiao (barstråk)", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Jiuyanqiao+Bar+Street+Chengdu" }
      ]
    },
    {
      "day": 13,
      "date": "2027-06-24",
      "weekday": "Torsdag",
      "title": "Chengdu – Valfri: Leshan Giant Buddha (halvdag)",
      "hotelCity": "Chengdu",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "guideline",
      "transport": "Snabbtåg Chengdu East ↔ Leshan (45 min/väg)",
      "activities": "Guideline: Enkel halvdagstur utan packning till världens största sten-Buddha (71 m). Ta båtturen (70 CNY) så slipper ni all trappkö – tillbaka i Chengdu på e.m. för mat och häng!",
      "practical": "Kräver ingen lång förbokning – bestäm dagen innan eller samma morgon.",
      "foodToTry": "Sweet Water Noodles",
      "places": [
        { "label": "Leshan Giant Buddha", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Leshan+Giant+Buddha+Sichuan" }
      ]
    },
    {
      "day": 14,
      "date": "2027-06-25",
      "weekday": "Fredag",
      "title": "Chengdu – Valfri: Dujiangyan (el. fri fredag)",
      "hotelCity": "Chengdu",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "guideline",
      "transport": "Metro till Xipu + pendeltåg 25 min (om Dujiangyan)",
      "activities": "Guideline: 2 200 år gammalt antikt bevattningssystem i drift (kul ingenjörshistoria!) + upplysta Nanqiao-bron – eller skippa helt och kör en skön fredag med öl och uteliv i Chengdu.",
      "practical": "OBS: Boka tåg Shangri-La → Kunming (10 jul) i 12306 idag (25 jun)!",
      "foodToTry": "Sichuan-husmanskost",
      "places": [
        { "label": "Dujiangyan", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dujiangyan+Irrigation+System+Sichuan" }
      ]
    },
    {
      "day": 15,
      "date": "2027-06-26",
      "weekday": "Lördag",
      "title": "Chengdu → Chongqing (Cyberpunk & lördagskväll!)",
      "hotelCity": "Chongqing",
      "nightsBookedHere": 4,
      "friendStatus": "Nej",
      "dayType": "fixed",
      "transport": "Direktsnabbtåg G (~1 h 15 min!)",
      "activities": "Blixtsnabbt tåg direkt till Chongqing och incheckning för 4 nätter. Kvällsvy över upplysta Hongyadong från Qiansimen-bron, het Chongqing Hotpot och lördagskväll på Jiu Jie (9th Street – Kinas vildaste bar-/klubbkvarter!).",
      "practical": "Tåg bokas 15 dgr innan (11 jun) – går massor av avgångar varje timme.",
      "foodToTry": "Chongqing Hotpot & öl",
      "places": [
        { "label": "Hongyadong", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Hongyadong+Chongqing" },
        { "label": "Qiansimen Bridge", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Qiansimen+Bridge+Chongqing" },
        { "label": "Jiu Jie (barer & klubbar)", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Jiu+Jie+9th+Street+Chongqing" }
      ]
    },
    {
      "day": 16,
      "date": "2027-06-27",
      "weekday": "Söndag",
      "title": "Chongqing – Stadsklassiker & fri söndag",
      "hotelCity": "Chongqing",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "dayType": "guideline",
      "transport": "Tunnelbana (Linje 2 genom huset!) + DiDi",
      "activities": "Sov ut efter lördagen! Guidelines: Spana in tåget genom höghuset vid Liziba, vandra runt i Raffles City / Jiefangbei, gamla stan Ciqikou och åk Yangtze River Cableway.",
      "practical": "Inga tunga måsten – ta staden i eget tempo. (Tips kompis: flyger han 27 jun istället för 28 jun får han 2 kvällar i Chongqing!)",
      "foodToTry": "Chongqing Xiaomian",
      "places": [
        { "label": "Liziba Monorail", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Liziba+Station+Chongqing" },
        { "label": "Yangtze River Cableway", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Yangtze+River+Cableway+Chongqing" },
        { "label": "Ciqikou Old Town", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Ciqikou+Ancient+Town+Chongqing" }
      ]
    },
    {
      "day": 17,
      "date": "2027-06-28",
      "weekday": "Måndag",
      "title": "Chongqing – Valfri: Dazu Rock Carvings",
      "hotelCity": "Chongqing",
      "nightsBookedHere": 0,
      "friendStatus": "Flyg ARN",
      "dayType": "guideline",
      "transport": "Snabbtåg Chongqing West ↔ Dazu South (~35–40 min) + taxi",
      "activities": "Guideline: UNESCO-världsarvet Dazu Rock Carvings (Baodingshan) – 50 000 färggranna klippreliefer, 31 m liggande Buddha & Tusenarmade i bladguld (buddhism + taoism). Skippa om ni hellre chillar i Chongqing! [Kompis flyger ARN ikväll.]",
      "practical": "BOKA IKVÄLL: Jade Dragon Glacier-linbana (5 jul) släpps 28 jun kl. 20:00 CN (boka via Trip.com eller Lijiang-hotellet)!",
      "foodToTry": "Grillad fisk (Kao Yu)",
      "places": [
        { "label": "Dazu Rock Carvings (Baodingshan)", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dazu+Rock+Carvings+Baodingshan+Chongqing" },
        { "label": "Chongqing West Station", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chongqing+West+Railway+Station" }
      ]
    },
    {
      "day": 18,
      "date": "2027-06-29",
      "weekday": "Tisdag",
      "title": "Chongqing – Kompis ansluter!",
      "hotelCity": "Chongqing",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "dayType": "fixed",
      "transport": "Tunnelbana / DiDi",
      "activities": "Lugn, fri dag för huvudgruppen (t.ex. kaffe/utsikt över floderna eller missade Chongqing-grejer). Kompisen landar CKG sen e.m./kväll → gemensam välkomst-hotpot, Hongyadong & öl på Jiu Jie!",
      "practical": "Kompisen köper 3C-powerbank i Chongqing (om hemflyget från KMG byter inrikes i Kina).",
      "foodToTry": "Gemensam Chongqing Hotpot",
      "places": [
        { "label": "Chongqing Airport (CKG)", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chongqing+Jiangbei+International+Airport" },
        { "label": "Raffles City", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Raffles+City+Chongqing" }
      ]
    },
    {
      "day": 19,
      "date": "2027-06-30",
      "weekday": "Onsdag",
      "title": "Chongqing → Dali (Svala Yunnan!)",
      "hotelCity": "Dali",
      "nightsBookedHere": 4,
      "friendStatus": "Ja",
      "dayType": "fixed",
      "transport": "Direkttåg G/D (~7h15m; avg. ~06:41 el. ~13:30)",
      "activities": "Direkttåg rakt upp i svala Yunnan (2 000 möh, ~20–24 °C!). Checka in och strosa ut i Dali Old Town (Renmin Lu) för mat, livemusik och öl.",
      "practical": "BOKA: Endast ~2 direkttåg/dag – boka 15 dgr innan (15 jun)! 13:30-tåget ger skön sovmorgon efter kompisens ankomstkväll.",
      "foodToTry": "Erkuai (riskaka m. rossylt)",
      "places": [
        { "label": "Dali Old Town & Renmin Lu", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dali+Ancient+City+Yunnan" }
      ]
    },
    {
      "day": 20,
      "date": "2027-07-01",
      "weekday": "Torsdag",
      "title": "Dali – Cykla Erhai-sjön & öl i solen",
      "hotelCity": "Dali",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "dayType": "guideline",
      "transport": "Vanlig cykel / delad elcykel ≤25 km/h (Alipay)",
      "activities": "Guideline: Skön cykeltur längs bilfria strandpromenaden vid Erhai-sjön (Caicun → S-kurvan Panxi → norrut) med kaffe- och ölstopp i sjökanten.",
      "practical": "OBS: Hyr ej extern el-moped (förbjudet i korridoren & oförsäkrat) – kör vanlig cykel eller korridorens elcyklar.",
      "foodToTry": "Grillad getost (Rushan)",
      "places": [
        { "label": "Erhai Lake (Caicun)", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Caicun+Wharf+Erhai+Lake+Dali" },
        { "label": "Panxi S-kurvan", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Panxi+Village+Erhai+Lake+Dali" }
      ]
    },
    {
      "day": 21,
      "date": "2027-07-02",
      "weekday": "Fredag",
      "title": "Dali – Tre Pagoderna, Cangshan & fredagsbarer",
      "hotelCity": "Dali",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "dayType": "guideline",
      "transport": "DiDi + linbana",
      "activities": "Guideline: De Tre Pagoderna (Chongsheng-templet) + linbana upp på Cangshan-berget (taoistiska Zhonghe-templet / Gantong el. Ximatan vid klart väder). Fredagskväll bland barer och livemusik på Renmin Lu!",
      "practical": "Kolla sikten innan ni väljer linbana. OBS: Boka Pudacuo (9 jul) idag om ni vill dit!",
      "foodToTry": "Syrlig Bai-fiskgryta & lokal craft beer",
      "places": [
        { "label": "De Tre Pagoderna", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Three+Pagodas+of+Chongsheng+Temple+Dali" },
        { "label": "Cangshan Mountain", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Cangshan+Mountain+Dali" }
      ]
    },
    {
      "day": 22,
      "date": "2027-07-03",
      "weekday": "Lördag",
      "title": "Dali – Fri lördag, tvätt & Xizhou",
      "hotelCity": "Dali",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "dayType": "guideline",
      "transport": "DiDi / lokalbuss (~30 min om Xizhou)",
      "activities": "Inga måsten! Sov ut efter fredagen, tvätta kläder på hotellet och dra ut till risfälten & caféerna i Xizhou by om ni känner för det.",
      "practical": "Skön laddningsdag inför högre höjd i Lijiang & Shangri-La.",
      "foodToTry": "Xizhou Baba (tunnbröd)",
      "places": [
        { "label": "Xizhou Ancient Town", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Xizhou+Ancient+Town+Dali" }
      ]
    },
    {
      "day": 23,
      "date": "2027-07-04",
      "weekday": "Söndag",
      "title": "Dali → Lijiang",
      "hotelCity": "Lijiang",
      "nightsBookedHere": 3,
      "friendStatus": "Ja",
      "dayType": "fixed",
      "transport": "Snabbtåg C (~2h)",
      "activities": "Snabbtåg upp till Lijiang (2 400 möh) och incheckning för 3 nätter. Strosa i Lijiang Old Town och vid Black Dragon Pool.",
      "practical": "Tåg bokas 15 dgr innan (19 jun). Ev. Diamox startas idag inför 4 680 m & 3 280 m. (Syrgasburkar är förbjudna på tåg!)",
      "foodToTry": "Naxi griskött (Kao Rou)",
      "places": [
        { "label": "Lijiang Old Town", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Lijiang+Old+Town+Yunnan" },
        { "label": "Black Dragon Pool", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Black+Dragon+Pool+Lijiang" }
      ]
    },
    {
      "day": 24,
      "date": "2027-07-05",
      "weekday": "Måndag",
      "title": "Lijiang – Jade Dragon Snow Mountain",
      "hotelCity": "Lijiang",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "dayType": "fixed",
      "transport": "Buss 101 / delad bil (~45 min) + linbana",
      "activities": "Jade Dragon Snow Mountain: Glacier Park-linbanan (4 506–4 680 möh) + turkosa Blue Moon Valley. Plan B vid moln/slutsålt: Spruce Meadow (3 240 m) + Blue Moon Valley (el. flytta till imorgon!).",
      "practical": "BOKA: Släpps 28 jun kl. 20:00 CN (boka tidigt morgonslot via Trip.com el. hotellet). Ta med skaljacka, mössa & vantar!",
      "foodToTry": "Naxi revbensgryta",
      "places": [
        { "label": "Jade Dragon Snow Mountain", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Jade+Dragon+Snow+Mountain+Lijiang" },
        { "label": "Blue Moon Valley", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Blue+Moon+Valley+Lijiang" }
      ]
    },
    {
      "day": 25,
      "date": "2027-07-06",
      "weekday": "Tisdag",
      "title": "Lijiang – Fri dag, Shuhe & väder-backup",
      "hotelCity": "Lijiang",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "dayType": "guideline",
      "transport": "DiDi / promenad",
      "activities": "Helt öppen dag! Väder-backup om Jade Dragon var igenmulen igår – annars sov ut, strosa runt i mysigare/lugnare Shuhe Ancient Town, drick kaffe/öl på takterrass och bara glid.",
      "practical": "Inga tider att passa – skönt andrum innan Shangri-La.",
      "foodToTry": "Yunnan grillspett & öl",
      "places": [
        { "label": "Shuhe Ancient Town", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Shuhe+Ancient+Town+Lijiang" }
      ]
    },
    {
      "day": 26,
      "date": "2027-07-07",
      "weekday": "Onsdag",
      "title": "Lijiang → Shangri-La (3 280 möh)",
      "hotelCity": "Shangri-La",
      "nightsBookedHere": 3,
      "friendStatus": "Ja",
      "dayType": "fixed",
      "transport": "Direktsnabbtåg C (~1 h 15 min, ~65 CNY)",
      "activities": "Smidigt direkttåg rakt upp på tibetanska högplatån (3 280 möh). Incheckning, mycket lugn e.m. i Dukezong Old Town och snurra stora bönehjulet vid Guishan-templet i skymningen.",
      "practical": "Tåg bokas 15 dgr innan (22 jun). Ta första kvällen helt lugnt på 3 280 möh – drick mycket vatten, spara på alkoholen ikväll!",
      "foodToTry": "Yak-hotpot & smörte",
      "places": [
        { "label": "Dukezong Old Town", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dukezong+Ancient+Town+Shangri-La" },
        { "label": "Guishan Temple", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Guishan+Park+Shangri-La" }
      ]
    },
    {
      "day": 27,
      "date": "2027-07-08",
      "weekday": "Torsdag",
      "title": "Shangri-La – Songzanlin-klostret & Napa Lake",
      "hotelCity": "Shangri-La",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "dayType": "guideline",
      "transport": "Buss 3 / DiDi (~15 min)",
      "activities": "Guideline: Songzanlin-klostret (Kinas största tibetanska kloster utanför Tibet) på f.m. och Napa Lake (öppna slätter, sjö och betande jakar) på e.m.",
      "practical": "Gå långsamt i klostertrapporna på hög höjd.",
      "foodToTry": "Tibetansk Momo",
      "places": [
        { "label": "Songzanlin Monastery", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Songzanlin+Monastery+Shangri-La" },
        { "label": "Napa Lake", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Napahai+Nature+Reserve+Shangri-La" }
      ]
    },
    {
      "day": 28,
      "date": "2027-07-09",
      "weekday": "Fredag",
      "title": "Shangri-La – Pudacuo National Park (el. fri dag)",
      "hotelCity": "Shangri-La",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "dayType": "guideline",
      "transport": "Buss / DiDi (~35 min) + parkbuss",
      "activities": "Guideline: Vandring på träspänger bland glaciärsjöar och urskog i Pudacuo National Park (3 500–4 100 möh) – eller bara en lugn, mysig sista dag bland kaféer och barer i Dukezong.",
      "practical": "Förboka Pudacuo 7 dgr innan (2 jul) via Trip.com/WeChat. Ta med regnskydd!",
      "foodToTry": "Tsampa & yak-biff",
      "places": [
        { "label": "Pudacuo National Park", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Potatso+National+Park+Shangri-La" }
      ]
    },
    {
      "day": 29,
      "date": "2027-07-10",
      "weekday": "Lördag",
      "title": "Shangri-La → Kunming (Sista kvällen!)",
      "hotelCity": "Kunming",
      "nightsBookedHere": 1,
      "friendStatus": "Ja",
      "dayType": "fixed",
      "transport": "Snabbtåg C (~5h)",
      "activities": "Pålitligt morgon-/förmiddagståg ned från högplatån till Kunming (1 890 möh). Incheckning för sista natten, promenad i Green Lake Park och avslutningsmiddag med Yunnan svamp-hotpot & sista ölen i Kina!",
      "practical": "Tåg bokas 15 dgr innan (25 jun). Lämna kvar ev. syrgasburkar (förbjudet på tåg!). Låt personalen klocka svamp-hotpoten 15–20 min.",
      "foodToTry": "Yunnan svamp-hotpot & Cross-bridge noodles",
      "places": [
        { "label": "Shangri-La Station", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Shangri-La+Railway+Station+Yunnan" },
        { "label": "Green Lake Park (Cuihu)", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Green+Lake+Park+Kunming" }
      ]
    },
    {
      "day": 30,
      "date": "2027-07-11",
      "weekday": "Söndag",
      "title": "Kunming (KMG) → Stockholm (ARN)",
      "hotelCity": "Utresedag",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "dayType": "fixed",
      "transport": "Open-jaw hemflyg KMG → ARN + SJ-tåg till Östersund",
      "activities": "Gemensam Open-jaw-hemresa direkt från Kunming! Ankomst Arlanda söndag kväll / måndag morgon 12 jul (+ SJ-tåg hem till Östersund). 30 dgr i Kina = 1 hel dags marginal.",
      "practical": "Kom till KMG 3h före avgång. Endast 3C-märkt powerbank tillåten om 1:a benet från KMG är inrikesanslutning!",
      "foodToTry": "Flygplansmat",
      "places": [
        { "label": "Kunming Airport (KMG)", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Kunming+Changshui+International+Airport" },
        { "label": "Stockholm Arlanda (ARN)", "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Stockholm+Arlanda+Airport" }
      ]
    }
  ],
  "activities": [
    {
      "id": "act-1",
      "region": "Beijing",
      "name": "Kinesiska muren – Jinshanling",
      "friendIncluded": false,
      "entryCny": 65.0,
      "extraCny": 200.0,
      "notes": "MÅSTE • 65 CNY entré + 80 CNY linbana t/r + 120 CNY förbokad måndagsshuttle.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Jinshanling+Great+Wall+China"
    },
    {
      "id": "act-2",
      "region": "Beijing",
      "name": "Förbjudna staden & Jingshan Park",
      "friendIncluded": false,
      "entryCny": 82.0,
      "extraCny": 0.0,
      "notes": "MÅSTE • 60 CNY entré + 20 CNY Skattkammare + 2 CNY Jingshan. Släpps 8 jun kl. 14:00 CEST.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Forbidden+City+Beijing"
    },
    {
      "id": "act-3",
      "region": "Beijing",
      "name": "Himmelens tempel & Sommarpalatset (valfri)",
      "friendIncluded": false,
      "entryCny": 94.0,
      "extraCny": 40.0,
      "notes": "Guideline • 34 + 60 CNY kombibiljetter + 40 CNY båttur. Skippa om ni hellre chillar i stan.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Temple+of+Heaven+Beijing"
    },
    {
      "id": "act-4",
      "region": "Beijing",
      "name": "Lamatemplet / Yonghegong (valfri)",
      "friendIncluded": false,
      "entryCny": 25.0,
      "extraCny": 0.0,
      "notes": "Guideline • Mäktigt tibetanskt tempel mitt i stan (26 m hög trä-Buddha), 10 min metro.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Lama+Temple+Beijing"
    },
    {
      "id": "act-5",
      "region": "Beijing",
      "name": "Hutonger, Gulou & Sanlitun (barer)",
      "friendIncluded": false,
      "entryCny": 0.0,
      "extraCny": 0.0,
      "notes": "Gratis att strosa – öl & mat går via matbudgeten/bufferten.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Shichahai+Beijing"
    },
    {
      "id": "act-6",
      "region": "Xi'an",
      "name": "Terrakottaarmén",
      "friendIncluded": false,
      "entryCny": 120.0,
      "extraCny": 30.0,
      "notes": "MÅSTE • 120 CNY entré + 30 CNY buss/audioguide. Förboka 3–7 dgr innan med passnummer.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Terracotta+Army+Museum+Xi%27an"
    },
    {
      "id": "act-7",
      "region": "Xi'an",
      "name": "Antika stadsmuren (cykel) & Big Wild Goose Pagoda",
      "friendIncluded": false,
      "entryCny": 124.0,
      "extraCny": 45.0,
      "notes": "Guideline • 54 CNY mur + 45 CNY cykel (200 CNY dep.) + 70 CNY pagod.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Xi%27an+City+Wall"
    },
    {
      "id": "act-8",
      "region": "Xi'an",
      "name": "Muslimska kvarteren & Defu Xiang (barer)",
      "friendIncluded": false,
      "entryCny": 0.0,
      "extraCny": 0.0,
      "notes": "Gratis! Sidogatan Sajinqiao för bästa streetfood, Defu Xiang för kvällsöl.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Muslim+Quarter+Xi%27an"
    },
    {
      "id": "act-9",
      "region": "Chengdu",
      "name": "Giant Panda Breeding Base",
      "friendIncluded": false,
      "entryCny": 55.0,
      "extraCny": 30.0,
      "notes": "MÅSTE • 55 CNY entré + 30 CNY elbil. Förboka morgonslot 14 dgr innan – kom 07:30!",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chengdu+Research+Base+of+Giant+Panda+Breeding"
    },
    {
      "id": "act-10",
      "region": "Chengdu",
      "name": "Sanxingdui Museum (valfri)",
      "friendIncluded": false,
      "entryCny": 72.0,
      "extraCny": 30.0,
      "notes": "Guideline • 3 000 år gamla 'alien'-bronsmasker + skön AC inomhus. Kräver biljettsläpp 17 jun 20:00 CN.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Sanxingdui+Museum+Guanghan"
    },
    {
      "id": "act-11",
      "region": "Chengdu",
      "name": "Leshan Giant Buddha (valfri halvdag)",
      "friendIncluded": false,
      "entryCny": 70.0,
      "extraCny": 0.0,
      "notes": "Guideline • 71 m hög sten-Buddha (45 min tåg från Chengdu). Båttur 70 CNY = noll kö!",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Leshan+Giant+Buddha+Sichuan"
    },
    {
      "id": "act-12",
      "region": "Chengdu",
      "name": "Dujiangyan antika bevattningssystem (valfri)",
      "friendIncluded": false,
      "entryCny": 80.0,
      "extraCny": 20.0,
      "notes": "Guideline • 2 200 år gammal ingenjörskonst i drift (25 min pendeltåg från Xipu).",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dujiangyan+Irrigation+System+Sichuan"
    },
    {
      "id": "act-13",
      "region": "Chengdu",
      "name": "Qingyang taoisttempel & Wenshu-klostret (valfri)",
      "friendIncluded": false,
      "entryCny": 10.0,
      "extraCny": 0.0,
      "notes": "Guideline • Sydvästra Kinas äldsta taoisttempel (10 CNY) + gratis buddhistkloster mitt i stan.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Qingyang+Palace+Chengdu"
    },
    {
      "id": "act-14",
      "region": "Chengdu",
      "name": "People's Park, Taikoo Li & Jiuyanqiao (barer)",
      "friendIncluded": false,
      "entryCny": 0.0,
      "extraCny": 40.0,
      "notes": "Gratis inträde (~40 CNY för te i parken). Jiuyanqiao är Chengdus stora bar- & klubbstråk!",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Jiuyanqiao+Bar+Street+Chengdu"
    },
    {
      "id": "act-15",
      "region": "Chongqing",
      "name": "Hongyadong, Liziba, Ciqikou & Jiu Jie (uteliv)",
      "friendIncluded": true,
      "entryCny": 0.0,
      "extraCny": 0.0,
      "notes": "Gratis! 3D-cyberpunk, tåg genom hus, hotpot och Jiu Jie (Kinas vildaste bar-/klubbkvarter).",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Hongyadong+Chongqing"
    },
    {
      "id": "act-16",
      "region": "Chongqing",
      "name": "Yangtze River Cableway",
      "friendIncluded": true,
      "entryCny": 0.0,
      "extraCny": 50.0,
      "notes": "Guideline • 30 CNY enkel / 50 CNY t/r över Yangtze-floden.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Yangtze+River+Cableway+Chongqing"
    },
    {
      "id": "act-17",
      "region": "Chongqing",
      "name": "Dazu Rock Carvings – Baodingshan (valfri)",
      "friendIncluded": false,
      "entryCny": 115.0,
      "extraCny": 40.0,
      "notes": "Guideline • UNESCO-klippreliefer (buddhism + taoism, bladguld) – 35–40 min tåg från Chongqing West + taxi.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dazu+Rock+Carvings+Baodingshan+Chongqing"
    },
    {
      "id": "act-18",
      "region": "Dali",
      "name": "Erhai-sjön (cykel / delad elcykel ≤25 km/h)",
      "friendIncluded": true,
      "entryCny": 0.0,
      "extraCny": 40.0,
      "notes": "Guideline • Ca 30–40 CNY/dag. Hyr ej extern el-moped (förbjudet i korridoren & oförsäkrat!).",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Caicun+Wharf+Erhai+Lake+Dali"
    },
    {
      "id": "act-19",
      "region": "Dali",
      "name": "De Tre Pagoderna & Cangshan-linbana (valfri)",
      "friendIncluded": true,
      "entryCny": 121.0,
      "extraCny": 240.0,
      "notes": "Guideline • 121 CNY Chongsheng-templet + Cangshan-linbana (Gantong/Zhonghe taoisttempel el. Ximatan).",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Three+Pagodas+of+Chongsheng+Temple+Dali"
    },
    {
      "id": "act-20",
      "region": "Dali",
      "name": "Dali Old Town, Renmin Lu (barer) & Xizhou by",
      "friendIncluded": true,
      "entryCny": 0.0,
      "extraCny": 0.0,
      "notes": "Gratis! Livemusik, craft beer och skönaste slapparkänslan i hela Yunnan.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dali+Ancient+City+Yunnan"
    },
    {
      "id": "act-21",
      "region": "Lijiang",
      "name": "Lijiang Old Town, Black Dragon Pool & Shuhe",
      "friendIncluded": true,
      "entryCny": 50.0,
      "extraCny": 0.0,
      "notes": "50 CNY underhållsavgift som ger tillträde till Black Dragon Pool.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Lijiang+Old+Town+Yunnan"
    },
    {
      "id": "act-22",
      "region": "Lijiang",
      "name": "Jade Dragon Snow Mountain & Blue Moon Valley",
      "friendIncluded": true,
      "entryCny": 100.0,
      "extraCny": 220.0,
      "notes": "MÅSTE • 100 entré + 120 Glacier-linbana + 20 buss + 80 marginal. Släpps 28 jun 20:00 CN (6 jul = väder-backup!).",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Jade+Dragon+Snow+Mountain+Lijiang"
    },
    {
      "id": "act-23",
      "region": "Shangri-La",
      "name": "Songzanlin-klostret (Lilla Potalapalatset)",
      "friendIncluded": true,
      "entryCny": 90.0,
      "extraCny": 0.0,
      "notes": "Guideline • Ca 90 CNY inkl. pendelbuss. Kinas största tibetanska kloster utanför Tibet.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Songzanlin+Monastery+Shangri-La"
    },
    {
      "id": "act-24",
      "region": "Shangri-La",
      "name": "Pudacuo National Park (valfri)",
      "friendIncluded": true,
      "entryCny": 138.0,
      "extraCny": 0.0,
      "notes": "Guideline • 138 CNY inkl. parkbuss (3 500–4 100 möh). Förboka 7 dgr innan (2 jul).",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Potatso+National+Park+Shangri-La"
    },
    {
      "id": "act-25",
      "region": "Shangri-La",
      "name": "Dukezong Old Town, Guishan & Napa Lake",
      "friendIncluded": true,
      "entryCny": 0.0,
      "extraCny": 0.0,
      "notes": "Gratis! Världens största bönehjul i skymningen + öppna sjöängar med jakar.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dukezong+Ancient+Town+Shangri-La"
    },
    {
      "id": "act-26",
      "region": "Kunming",
      "name": "Green Lake Park (Cuihu)",
      "friendIncluded": true,
      "entryCny": 0.0,
      "extraCny": 0.0,
      "notes": "Avslappnad stadspark sista eftermiddagen i Kina före hemflyget.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Green+Lake+Park+Kunming"
    }
  ],
  "budget": {
    "hotels": [
      { "id": "htl-1", "label": "Beijing (12–17 jun)",                 "twinNightCny": 450.0, "nights": 5, "friendIncluded": false },
      { "id": "htl-2", "label": "Xi'an (17–20 jun)",                   "twinNightCny": 270.0, "nights": 3, "friendIncluded": false },
      { "id": "htl-3", "label": "Chengdu (20–26 jun)",                 "twinNightCny": 260.0, "nights": 6, "friendIncluded": false },
      { "id": "htl-4", "label": "Chongqing – Natt 1–3 (26–29 jun)",    "twinNightCny": 270.0, "nights": 3, "friendIncluded": false },
      { "id": "htl-5", "label": "Chongqing – Natt 4 (29–30 jun)",      "twinNightCny": 270.0, "nights": 1, "friendIncluded": true },
      { "id": "htl-6", "label": "Dali (30 jun–4 jul)",                 "twinNightCny": 320.0, "nights": 4, "friendIncluded": true },
      { "id": "htl-7", "label": "Lijiang (4–7 jul)",                   "twinNightCny": 320.0, "nights": 3, "friendIncluded": true },
      { "id": "htl-8", "label": "Shangri-La (7–10 jul)",               "twinNightCny": 350.0, "nights": 3, "friendIncluded": true },
      { "id": "htl-9", "label": "Kunming (10–11 jul)",                 "twinNightCny": 260.0, "nights": 1, "friendIncluded": true }
    ],
    "domesticTransport": [
      { "id": "trn-1",  "route": "Beijing West → Xi'an North",        "mode": "Snabbtåg (G, ~4,5h)",                        "friendIncluded": false, "priceCny": 520.0 },
      { "id": "trn-2",  "route": "Xi'an North → Chengdu East",        "mode": "Snabbtåg (G/D, ~3,5–4h)",                    "friendIncluded": false, "priceCny": 270.0 },
      { "id": "trn-3",  "route": "Chengdu ↔ Sanxingdui (valfri t/r)", "mode": "Regionaltåg till Guanghan North (18 min)",   "friendIncluded": false, "priceCny": 46.0 },
      { "id": "trn-4",  "route": "Chengdu ↔ Leshan (valfri t/r)",     "mode": "Snabbtåg (45 min/väg)",                      "friendIncluded": false, "priceCny": 108.0 },
      { "id": "trn-5",  "route": "Chengdu ↔ Dujiangyan (valfri t/r)", "mode": "Pendeltåg från Xipu (25 min/väg)",           "friendIncluded": false, "priceCny": 35.0 },
      { "id": "trn-6",  "route": "Chengdu East → Chongqing West",     "mode": "Direktsnabbtåg (G, ~1 h 15 min!)",           "friendIncluded": false, "priceCny": 150.0 },
      { "id": "trn-7",  "route": "Chongqing ↔ Dazu (valfri t/r)",     "mode": "Snabbtåg till Dazu South (~35–40 min/väg)",  "friendIncluded": false, "priceCny": 60.0 },
      { "id": "trn-8",  "route": "Chongqing → Dali",                  "mode": "Direkttåg (G/D, ~7h15m; ~2 avg./dag)",       "friendIncluded": true,  "priceCny": 540.0 },
      { "id": "trn-9",  "route": "Dali → Lijiang",                    "mode": "Snabbtåg (C, ~2h)",                          "friendIncluded": true,  "priceCny": 80.0 },
      { "id": "trn-10", "route": "Lijiang → Shangri-La",              "mode": "Direktsnabbtåg (C, ~1 h 15 min)",            "friendIncluded": true,  "priceCny": 65.0 },
      { "id": "trn-11", "route": "Shangri-La → Kunming",              "mode": "Snabbtåg (C, ~5h)",                          "friendIncluded": true,  "priceCny": 260.0 }
    ],
    "pretravelAndRunning": [
      {
        "id": "pre-1",
        "name": "Vaccinationer (Twinrix + Tyfoid)",
        "details": "2 doser Twinrix (Hepatit A+B) + 1 dos Tyfoid (kolla grundskydd: stelkramp/polio/MPR)",
        "type": "Pre-travel",
        "mainSek": 1900.0,
        "friendSek": 1900.0,
        "cnyFixed": null,
        "includeInPaymentFee": false,
        "note": "Kolla lokal mottagning i Luleå (VaccinDirekt finns ej där)."
      },
      {
        "id": "pre-2",
        "name": "eSIM + Backup-eSIM (ej LetsVPN!)",
        "details": "30-dgr resp. 15-dgr Kina/HK-eSIM (Trip.com/3HK) + extra backup-eSIM",
        "type": "Pre-travel",
        "mainSek": 350.0,
        "friendSek": 230.0,
        "cnyFixed": null,
        "includeInPaymentFee": false,
        "note": "LetsVPN nedstängt i Kina apr 2026; 3HK kräver pass-registrering."
      },
      {
        "id": "pre-3",
        "name": "Reseapotek & småprylar hemifrån",
        "details": "Dimor, Resorb, Compeed, SPF-lotion, roll-on myggmedel, drybags, solkeps, vattenflaska, paraply",
        "type": "Pre-travel",
        "mainSek": 950.0,
        "friendSek": 750.0,
        "cnyFixed": null,
        "includeInPaymentFee": false,
        "note": "Exkl. större utrustning (ryggsäck/skor/jacka)"
      },
      {
        "id": "pre-4",
        "name": "3C-märkt Powerbank (köps i Kina)",
        "details": "Xiaomi/Anker 10–20 000 mAh med 3C-logga (~130 CNY) – köps i Beijing / Chongqing",
        "type": "Pre-travel",
        "mainSek": 208.0,
        "friendSek": 208.0,
        "cnyFixed": 130,
        "includeInPaymentFee": true,
        "note": "Krav på alla kinesiska inrikesflyg (även inrikesbyte på hemresan!)"
      },
      {
        "id": "pre-5",
        "name": "Reseförsäkring (höghöjdstillägg)",
        "details": "Ev. tillägg över 3 000–4 500 möh (kolla er hemförsäkring skriftligt först)",
        "type": "Pre-travel",
        "mainSek": 450.0,
        "friendSek": 450.0,
        "cnyFixed": null,
        "includeInPaymentFee": false,
        "note": "Många hemförsäkringar har tak 3 600–4 000 m."
      },
      {
        "id": "pre-6",
        "name": "SJ-tåg Östersund C ↔ Arlanda C",
        "details": "Tåg t/r (~5h, 15 % studentrabatt) – ~700–1 200 kr ryms i bufferten",
        "type": "Pre-travel",
        "mainSek": 0.0,
        "friendSek": 0.0,
        "cnyFixed": null,
        "includeInPaymentFee": false,
        "note": "Mycket billigare än flyg från OSD eller Trondheim (TRD)!"
      },
      {
        "id": "pre-7",
        "name": "Tvätt under resan",
        "details": "Hotelltvättmaskiner / torktumlare under 30 resp. 13 dagar",
        "type": "Löpande",
        "mainSek": 300.0,
        "friendSek": 150.0,
        "cnyFixed": null,
        "includeInPaymentFee": true,
        "note": "Tvätta var 5–6:e dag på hotellet"
      },
      {
        "id": "pre-8",
        "name": "Höghöjdsförberedelse (ev. Diamox)",
        "details": "Ev. läkarbesök/recept Diamox (startas 4 jul inför 3 280–4 680 m)",
        "type": "Löpande",
        "mainSek": 350.0,
        "friendSek": 350.0,
        "cnyFixed": null,
        "includeInPaymentFee": true,
        "note": "Syrgasburkar hjälper ej mot AMS & är totalförbjudna på tåg!"
      }
    ]
  },
  "checklist": [
    {
      "id": "chk-1",
      "category": "1. Före avresa – Hälsa & Pass",
      "task": "Vaccination (Twinrix + Tyfoid)",
      "appliesTo": "Alla",
      "details": "Starta i god tid – kolla grundskydd (stelkramp/polio/MPR) och lokal mottagning i Luleå.",
      "deadline": "Dec 2026 – Apr 2027",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-2",
      "category": "1. Före avresa – Hälsa & Pass",
      "task": "Passgiltighet (minst till jan 2028)",
      "appliesTo": "Alla",
      "details": "Flera flygbolag kräver 6 månaders giltighet – kolla att passen är hela & giltiga.",
      "deadline": "Mars 2027",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-3",
      "category": "1. Före avresa – Hälsa & Pass",
      "task": "Reseförsäkring (>4 500 möh) & ev. Diamox",
      "appliesTo": "Alla",
      "details": "Kolla skriftligt att hemförsäkringen täcker 4 680 möh (Jade Dragon). Fixa ev. Diamox + engelskt läkarintyg & gratis LTU-studieintyg (skippa ISIC).",
      "deadline": "Apr–Maj 2027",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-4",
      "category": "1. Före avresa – Hälsa & Pass",
      "task": "Dubbelkolla visumfri 30-dagarsregel",
      "appliesTo": "Alla",
      "details": "Svenskar reser visumfritt ≤ 30 dgr t.o.m. 31 dec 2028 – dubbelkolla UD 1 månad innan.",
      "deadline": "Maj 2027",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-5",
      "category": "2. Flyg, Tåg & Hotell",
      "task": "Boka internationella Open-jaw-flyg",
      "appliesTo": "Alla",
      "details": "Huvudgrupp: ARN → BJS (11 jun, landa 12 jun!) & KMG → ARN (11 jul) inkl. väska. Kompis: ARN → CKG (28 jun, el. 27 jun för 2 n i Chongqing!) & KMG → ARN (11 jul).",
      "deadline": "Jan–Apr 2027",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-6",
      "category": "2. Flyg, Tåg & Hotell",
      "task": "Boka SJ-tåg Östersund C ↔ Arlanda C",
      "appliesTo": "Alla",
      "details": "Boka t/r (~5h, välj Student för 15 % rabatt) så fort biljetterna släpps.",
      "deadline": "Mar–Apr 2027",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-7",
      "category": "2. Flyg, Tåg & Hotell",
      "task": "Boka avbokningsbara 3★ hotell (8 städer)",
      "appliesTo": "Alla",
      "details": "Utlänningsvänliga kedjor (Hanting, Home Inn – ej 7 Days) via Trip.com med filtret 'Accepts Foreigners'. Välj 3-bäddsrum när ni är 3 pers (17 nätter).",
      "deadline": "Apr–Maj 2027",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-8",
      "category": "3. Betalning & Appar",
      "task": "Revolut/Wise + Alipay & WeChat Pay",
      "appliesTo": "Alla",
      "details": "Passverifiera Alipay & WeChat i Sverige och koppla två bankkort. Växla till CNY på vardagar och håll betalningar ≤ 200 CNY (0 % avgift).",
      "deadline": "Maj 2027",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-9",
      "category": "3. Betalning & Appar",
      "task": "Appar: Railway12306 (passverifierad), Amap, DiDi & eSIM",
      "appliesTo": "Alla",
      "details": "Verifiera pass i Railway12306 före 2 jun! Skaffa Kina/HK-eSIM + backup-eSIM (ej LetsVPN). Ta ut 300–500 CNY nödkontanter vid ankomst.",
      "deadline": "Maj – 1 v innan",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-10",
      "category": "4. Biljettsläpp – Före resan",
      "task": "Tåg: Beijing → Xi'an (17 jun)",
      "appliesTo": "Huvudgrupp",
      "details": "Boka i Railway12306 exakt 15 dgr före avresa (0 % avgift).",
      "deadline": "2027-06-02",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-11",
      "category": "4. Biljettsläpp – Före resan",
      "task": "Tåg: Xi'an → Chengdu (20 jun)",
      "appliesTo": "Huvudgrupp",
      "details": "Boka i Railway12306 exakt 15 dgr före avresa.",
      "deadline": "2027-06-05",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-12",
      "category": "4. Biljettsläpp – Före resan",
      "task": "Chengdu Panda Base – morgonslot (21 jun)",
      "appliesTo": "Huvudgrupp",
      "details": "Förboka morgonslot (07:30) 14 dgr innan.",
      "deadline": "2027-06-07",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-13",
      "category": "4. Biljettsläpp – Före resan",
      "task": "Förbjudna staden (15 jun)",
      "appliesTo": "Huvudgrupp",
      "details": "VIKTIGT: Släpps 7 dgr innan kl. 14:00 svensk tid – ha allas passnummer klara i förväg!",
      "deadline": "2027-06-08 14:00 CEST",
      "timezone": "CEST",
      "defaultDone": false
    },
    {
      "id": "chk-14",
      "category": "4. Biljettsläpp – Före resan",
      "task": "Himmelska fridens torg + Digital Arrival Card",
      "appliesTo": "Huvudgrupp",
      "details": "Boka gratis torgslot via WeChat + fyll i gratis Digital China Arrival Card (s.nia.gov.cn).",
      "deadline": "2027-06-09",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-15",
      "category": "4. Biljettsläpp – Före resan",
      "task": "Terrakottaarmén (18 jun), Jinshanling-shuttle (14 jun) & tåg Chengdu→Chongqing (26 jun)",
      "appliesTo": "Huvudgrupp",
      "details": "Förboka Terrakottaarmén (passnr), måndagsshuttle till Jinshanling och direkttåget Chengdu→Chongqing (släpps 11 jun).",
      "deadline": "2027-06-10 – 06-11",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-16",
      "category": "5. Biljettsläpp – På plats i Kina",
      "task": "Tåg: Chongqing → Dali (30 jun)",
      "appliesTo": "Alla",
      "details": "VIKTIGT: Bara ~2 direkttåg/dag (~06:41 & ~13:30) – boka exakt 15 dgr innan (samma dag som Förbjudna staden)!",
      "deadline": "2027-06-15 (CN tid!)",
      "timezone": "CN",
      "defaultDone": false
    },
    {
      "id": "chk-17",
      "category": "5. Biljettsläpp – På plats i Kina",
      "task": "(Valfri) Sanxingdui Museum (22 jun)",
      "appliesTo": "Huvudgrupp",
      "details": "Endast om ni vill gå dit – släpps 5 dgr innan kl. 20:00 CN (tar slut på sekunder).",
      "deadline": "2027-06-17 20:00 CN",
      "timezone": "CN",
      "defaultDone": false
    },
    {
      "id": "chk-18",
      "category": "5. Biljettsläpp – På plats i Kina",
      "task": "Tåg: Dali → Lijiang (4 jul)",
      "appliesTo": "Alla",
      "details": "Boka i Railway12306 15 dgr innan.",
      "deadline": "2027-06-19 (CN tid)",
      "timezone": "CN",
      "defaultDone": false
    },
    {
      "id": "chk-19",
      "category": "5. Biljettsläpp – På plats i Kina",
      "task": "Tåg: Lijiang → Shangri-La (7 jul)",
      "appliesTo": "Alla",
      "details": "Boka direktsnabbtåget (1h15m) i Railway12306 15 dgr innan.",
      "deadline": "2027-06-22 (CN tid)",
      "timezone": "CN",
      "defaultDone": false
    },
    {
      "id": "chk-20",
      "category": "5. Biljettsläpp – På plats i Kina",
      "task": "Tåg: Shangri-La → Kunming (10 jul)",
      "appliesTo": "Alla",
      "details": "Boka i Railway12306 15 dgr innan.",
      "deadline": "2027-06-25 (CN tid)",
      "timezone": "CN",
      "defaultDone": false
    },
    {
      "id": "chk-21",
      "category": "5. Biljettsläpp – På plats i Kina",
      "task": "Kompis: Digital Arrival Card + 3C-powerbank",
      "appliesTo": "Kompis",
      "details": "Gratis online 24–72h före ankomst (s.nia.gov.cn). Köp 3C-powerbank i Chongqing.",
      "deadline": "2027-06-26 – 06-29",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-22",
      "category": "5. Biljettsläpp – På plats i Kina",
      "task": "Jade Dragon Glacier-linbana (5 jul)",
      "appliesTo": "Alla",
      "details": "VIKTIGT: Släpps 7 dgr innan kl. 20:00 CN (när ni är i Chongqing) – boka tidigt morgonslot via Trip.com el. Lijiang-hotellet.",
      "deadline": "2027-06-28 20:00 CN",
      "timezone": "CN",
      "defaultDone": false
    },
    {
      "id": "chk-23",
      "category": "5. Biljettsläpp – På plats i Kina",
      "task": "(Valfri) Pudacuo National Park (9 jul)",
      "appliesTo": "Alla",
      "details": "Förboka 7 dgr innan via Trip.com eller WeChat om ni vill gå in i parken.",
      "deadline": "2027-07-02 (CN tid)",
      "timezone": "CN",
      "defaultDone": false
    }
  ],
  "packlist": [
    { "id": "pck-1",  "category": "Väskor",         "item": "45–55 L ryggsäck / smidig kabinväska", "priority": "Måste", "tips": "Snabbtåg har max 20 kg och L+B+H ≤ 130 cm. Kullersten och trappor gör lätt packning guld värd.", "defaultStatus": "Ej packad" },
    { "id": "pck-2",  "category": "Väskor",         "item": "Dagsryggsäck (20–25 L)", "priority": "Måste", "tips": "För Jinshanling, dagsturer och bergsdagar.", "defaultStatus": "Ej packad" },
    { "id": "pck-3",  "category": "Väskor",         "item": "Vattentäta packpåsar / drybags", "priority": "Måste", "tips": "Skyddar pass, elektronik & kläder vid monsunskyfall.", "defaultStatus": "Ej packad" },
    { "id": "pck-4",  "category": "Dokument",       "item": "Passfodral + penna", "priority": "Måste", "tips": "Fysiska passet skannas dagligen som tågbiljett, hotell-ID och entré.", "defaultStatus": "Ej packad" },
    { "id": "pck-5",  "category": "Dokument",       "item": "Receptkopia + engelskt läkarintyg (för ev. Diamox)", "priority": "Viktigt", "tips": "Ha receptbelagd medicin i originalask i handbagaget.", "defaultStatus": "Ej packad" },
    { "id": "pck-6",  "category": "Kläder – Värme", "item": "Funktionskläder (syntet/merino)", "priority": "Måste", "tips": "32–36°C och fuktigt i Beijing, Xi'an, Chengdu och Chongqing – snabbtorkande är bäst.", "defaultStatus": "Ej packad" },
    { "id": "pck-7",  "category": "Kläder – Skor",  "item": "Sköna sneakers / trailrunners + extra par skor", "priority": "Måste", "tips": "20 000+ steg/dag. Blöta skor torkar inte över natten i 80 % luftfuktighet!", "defaultStatus": "Ej packad" },
    { "id": "pck-8",  "category": "Kläder – Regn",  "item": "Kompakt regn- & UV-paraply", "priority": "Måste", "tips": "Bättre än svettig regnjacka i 30-gradigt sommarregn.", "defaultStatus": "Ej packad" },
    { "id": "pck-9",  "category": "Kläder – Berg",  "item": "Tunn skaljacka + fleece / tunn dunjacka", "priority": "Måste", "tips": "För svala kvällar i Shangri-La (3 280 m, ~8–12 °C) och blåst på Cangshan/Jade Dragon.", "defaultStatus": "Ej packad" },
    { "id": "pck-10", "category": "Kläder – Höjd",  "item": "Mössa, tunna vantar & tunt underställ", "priority": "Måste", "tips": "På Jade Dragon (4 680 m) kan det vara runt nollan även i juli.", "defaultStatus": "Ej packad" },
    { "id": "pck-11", "category": "Kläder – Tvätt", "item": "Tvättblad & tvättpåse", "priority": "Måste", "tips": "Packa för ~7–8 dagar och tvätta på hotellen.", "defaultStatus": "Ej packad" },
    { "id": "pck-12", "category": "Teknik",         "item": "3C/CCC-märkt Powerbank (10–20 000 mAh)", "priority": "KRITISKT", "tips": "Krav på kinesiska inrikesflyg (även transfer inrikes!). Köp Xiaomi/Anker i Beijing/Chongqing (~130 CNY).", "defaultStatus": "Köps i Kina" },
    { "id": "pck-13", "category": "Teknik",         "item": "Reseadapter (Type A/I) + multi-USB-laddare", "priority": "Måste", "tips": "Säkerställer laddning av flera prylar i rummet.", "defaultStatus": "Ej packad" },
    { "id": "pck-14", "category": "Teknik",         "item": "Brusreducerande hörlurar", "priority": "Bra att ha", "tips": "Guld värt på långflyg och 4–7h tågresor.", "defaultStatus": "Ej packad" },
    { "id": "pck-15", "category": "Apotek",         "item": "Toalettpapper & ficknäsdukar", "priority": "Måste", "tips": "Saknas ofta på offentliga toaletter – ha alltid i dagsryggsäcken.", "defaultStatus": "Ej packad" },
    { "id": "pck-16", "category": "Apotek",         "item": "Handsprit & våtservetter", "priority": "Måste", "tips": "Smidigt vid streetfood och utflykter.", "defaultStatus": "Ej packad" },
    { "id": "pck-17", "category": "Apotek",         "item": "Magmedicin (Dimor) & Resorb", "priority": "Måste", "tips": "För stark Sichuan-mat, junivärme och bakfyllor.", "defaultStatus": "Ej packad" },
    { "id": "pck-18", "category": "Apotek",         "item": "Ev. Diamox (höjdsjuka) & åksjuketabletter", "priority": "Viktigt", "tips": "För 3 280–4 680 möh i Yunnan (startas 4 jul). Syrgasburkar är totalförbjudna på tåg!", "defaultStatus": "Ej packad" },
    { "id": "pck-19", "category": "Apotek",         "item": "Compeed, plåster, sårtvätt & värktabletter", "priority": "Måste", "tips": "För långa gådagar och höjdhuvudvärk.", "defaultStatus": "Ej packad" },
    { "id": "pck-20", "category": "Skydd",          "item": "Solkräm SPF 50 (lotion, ej spray) & solglasögon", "priority": "Måste", "tips": "Stark UV på hög höjd. Packa lotion – spray har 150 ml-gräns på tåg!", "defaultStatus": "Ej packad" },
    { "id": "pck-21", "category": "Skydd",          "item": "Myggmedel (roll-on/pump, ej aerosol)", "priority": "Viktigt", "tips": "För fuktiga kvällar i Sichuan & Yunnan.", "defaultStatus": "Ej packad" },
    { "id": "pck-22", "category": "Skydd",          "item": "Solkeps / solhatt", "priority": "Måste", "tips": "Guld på Jinshanling, stadsmuren i Xi'an och Erhai-cyklingen.", "defaultStatus": "Ej packad" },
    { "id": "pck-23", "category": "Sömn",           "item": "Öronproppar & sovmask", "priority": "Viktigt", "tips": "Vid delade hotellrum och tågresor.", "defaultStatus": "Ej packad" },
    { "id": "pck-24", "category": "Utrustning",     "item": "Återanvändbar vattenflaska (0,75–1 L)", "priority": "Måste", "tips": "Gratis vattenautomater finns på tåg, stationer och hotell.", "defaultStatus": "Ej packad" }
  ],
  "taxiCards": [
    { "day": 1,  "city": "Beijing",    "label": "Beijing Capital Airport (PEK)", "cn": "北京首都国际机场", "pinyin": "Běijīng Shǒudū Guójì Jīchǎng" },
    { "day": 2,  "city": "Beijing",    "label": "Shichahai / Gulou", "cn": "什刹海 / 鼓楼", "pinyin": "Shíchàhǎi / Gǔlóu" },
    { "day": 2,  "city": "Beijing",    "label": "Lamatemplet (Yonghegong)", "cn": "雍和宫", "pinyin": "Yōnghégōng" },
    { "day": 2,  "city": "Beijing",    "label": "Sanlitun (barer)", "cn": "三里屯", "pinyin": "Sānlǐtún" },
    { "day": 3,  "city": "Beijing",    "label": "Jinshanling Great Wall", "cn": "金山岭长城", "pinyin": "Jīnshānlǐng Chángchéng" },
    { "day": 4,  "city": "Beijing",    "label": "Förbjudna staden (Meridian Gate / Donghuamen)", "cn": "故宫博物院（午门 / 东华门）", "pinyin": "Gùgōng Bówùyuàn (Wǔmén / Dōnghuámén)" },
    { "day": 5,  "city": "Beijing",    "label": "Himmelens tempel", "cn": "天坛公园", "pinyin": "Tiāntán Gōngyuán" },
    { "day": 5,  "city": "Beijing",    "label": "Sommarpalatset", "cn": "颐和园", "pinyin": "Yíhéyuán" },
    { "day": 6,  "city": "Beijing",    "label": "Beijing West Railway Station", "cn": "北京西站", "pinyin": "Běijīng Xīzhàn" },
    { "day": 6,  "city": "Xi'an",      "label": "Xi'an North Railway Station", "cn": "西安北站", "pinyin": "Xī'ān Běizhàn" },
    { "day": 6,  "city": "Xi'an",      "label": "Muslimska kvarteren (Huimin / Sajinqiao)", "cn": "回民街 / 洒金桥", "pinyin": "Huímín Jiē / Sǎjīnqiáo" },
    { "day": 7,  "city": "Xi'an",      "label": "Terrakottaarmén", "cn": "秦始皇帝陵博物院（兵马俑）", "pinyin": "Qín Shǐhuángdì Líng Bówùyuàn (Bīngmǎyǒng)" },
    { "day": 7,  "city": "Xi'an",      "label": "Defu Xiang (barstråk)", "cn": "德福巷", "pinyin": "Défú Xiàng" },
    { "day": 8,  "city": "Xi'an",      "label": "Xi'an stadsmur (South Gate)", "cn": "西安城墙（永宁门）", "pinyin": "Xī'ān Chéngqiáng (Yǒngníngmén)" },
    { "day": 8,  "city": "Xi'an",      "label": "Big Wild Goose Pagoda", "cn": "大雁塔 / 大唐不夜城", "pinyin": "Dàyàntǎ / Dàtáng Bùyèchéng" },
    { "day": 9,  "city": "Chengdu",    "label": "Chengdu East Railway Station", "cn": "成都东站", "pinyin": "Chéngdū Dōngzhàn" },
    { "day": 9,  "city": "Chengdu",    "label": "Jinli / Taikoo Li", "cn": "锦里古街 / 成都太古里", "pinyin": "Jǐnlǐ Gǔjiē / Chéngdū Tàigǔlǐ" },
    { "day": 10, "city": "Chengdu",    "label": "Chengdu Giant Panda Base", "cn": "成都大熊猫繁育研究基地", "pinyin": "Chéngdū Dàxióngmāo Fányù Yánjiū Jīdì" },
    { "day": 10, "city": "Chengdu",    "label": "Qingyang-palatset (taoism)", "cn": "青羊宫", "pinyin": "Qīngyáng Gōng" },
    { "day": 11, "city": "Chengdu",    "label": "Sanxingdui Museum", "cn": "三星堆博物馆", "pinyin": "Sānxīngduī Bówùyuàn" },
    { "day": 11, "city": "Chengdu",    "label": "Wenshu-klostret", "cn": "文殊院", "pinyin": "Wénshū Yuàn" },
    { "day": 12, "city": "Chengdu",    "label": "Jiuyanqiao (barstråk)", "cn": "九眼桥酒吧街", "pinyin": "Jiǔyǎnqiáo Jiǔbā Jiē" },
    { "day": 13, "city": "Chengdu",    "label": "Leshan Giant Buddha (Båtpiren)", "cn": "乐山大佛景区（游船码头）", "pinyin": "Lèshān Dàfó Jǐngqū (Yóuchuán Mǎtóu)" },
    { "day": 14, "city": "Chengdu",    "label": "Dujiangyan (Lidui Park)", "cn": "都江堰景区（离堆公园站）", "pinyin": "Dūjiāngyàn Jǐngqū (Líduī Gōngyuán Zhàn)" },
    { "day": 15, "city": "Chongqing",  "label": "Chongqing West Railway Station", "cn": "重庆西站", "pinyin": "Chóngqìng Xīzhàn" },
    { "day": 15, "city": "Chongqing",  "label": "Hongyadong / Qiansimen Bridge", "cn": "洪崖洞 / 千厮门大桥", "pinyin": "Hóngyádòng / Qiānsīmén Dàqiáo" },
    { "day": 15, "city": "Chongqing",  "label": "Jiu Jie (9th Street – barer & klubbar)", "cn": "九街（观音桥）", "pinyin": "Jiǔ Jiē (Guānyīnqiáo)" },
    { "day": 16, "city": "Chongqing",  "label": "Liziba / Ciqikou / Yangtze Cableway", "cn": "李子坝轻轨站 / 磁器口古镇 / 长江索道", "pinyin": "Lǐzibà / Cíqìkǒu / Chángjiāng Suǒdào" },
    { "day": 17, "city": "Chongqing",  "label": "Dazu Rock Carvings (Baodingshan)", "cn": "大足石刻（宝顶山景区）", "pinyin": "Dàzú Shíkè (Bǎodǐngshān)" },
    { "day": 18, "city": "Chongqing",  "label": "Chongqing Jiangbei Airport (CKG)", "cn": "重庆江北国际机场", "pinyin": "Chóngqìng Jiāngběi Guójì Jīchǎng" },
    { "day": 19, "city": "Dali",       "label": "Dali Old Town / Renmin Lu", "cn": "大理古城 / 人民路", "pinyin": "Dàlǐ Gǔchéng / Rénmín Lù" },
    { "day": 20, "city": "Dali",       "label": "Erhai Lake (Caicun / Panxi S-kurvan)", "cn": "洱海生态廊道（才村码头 / 磻溪S弯）", "pinyin": "Ěrhǎi Shēngtài Lángdào (Cáicūn / Pánxī)" },
    { "day": 21, "city": "Dali",       "label": "De Tre Pagoderna / Cangshan-linbanan", "cn": "崇圣寺三塔 / 苍山索道", "pinyin": "Chóngshèngsì Sāntǎ / Cāngshān Suǒdào" },
    { "day": 22, "city": "Dali",       "label": "Xizhou Ancient Town", "cn": "喜洲古镇", "pinyin": "Xǐzhōu Gǔzhèn" },
    { "day": 23, "city": "Lijiang",    "label": "Lijiang Old Town / Black Dragon Pool", "cn": "丽江古城 / 黑龙潭公园", "pinyin": "Lìjiāng Gǔchéng / Hēilóngtán" },
    { "day": 24, "city": "Lijiang",    "label": "Jade Dragon Snow Mountain (Glacier Park)", "cn": "玉龙雪山（冰川公园大索道 / 蓝月谷）", "pinyin": "Yùlóng Xuěshān (Bīngchuān Suǒdào)" },
    { "day": 25, "city": "Lijiang",    "label": "Shuhe Ancient Town", "cn": "束河古镇", "pinyin": "Shùhé Gǔzhèn" },
    { "day": 26, "city": "Shangri-La", "label": "Lijiang Railway Station", "cn": "丽江站", "pinyin": "Lìjiāng Zhàn" },
    { "day": 26, "city": "Shangri-La", "label": "Dukezong Old Town (Shangri-La)", "cn": "独克宗古城", "pinyin": "Dúkèzōng Gǔchéng" },
    { "day": 27, "city": "Shangri-La", "label": "Songzanlin Monastery / Napa Lake", "cn": "噶丹·松赞林寺 / 纳帕海", "pinyin": "Sōngzànlínsì / Nàpàhǎi" },
    { "day": 28, "city": "Shangri-La", "label": "Pudacuo National Park", "cn": "普达措国家公园", "pinyin": "Pǔdácuò Guójiā Gōngyuán" },
    { "day": 29, "city": "Kunming",    "label": "Shangri-La Railway Station", "cn": "香格里拉站", "pinyin": "Xiānggélǐlā Zhàn" },
    { "day": 29, "city": "Kunming",    "label": "Green Lake Park (Cuihu)", "cn": "昆明翠湖公园", "pinyin": "Kūnmíng Cuìhú Gōngyuán" },
    { "day": 30, "city": "Kunming",    "label": "Kunming Changshui Airport (KMG)", "cn": "昆明长水国际机场", "pinyin": "Kūnmíng Chángshuǐ Guójì Jīchǎng" }
  ],
  "emergencyContacts": [
    { "label": "Polis (Kina)",                 "number": "110",           "note": "Akut polis i hela Kina" },
    { "label": "Ambulans (Kina)",              "number": "120",           "note": "Akut sjukvård (alt. 999 i Beijing)" },
    { "label": "Brandkår (Kina)",              "number": "119",           "note": "Brand / räddningstjänst" },
    { "label": "NIA Engelsk hjälplinje (24/7)","number": "12367",         "note": "Immigrationshjälp (t.ex. om hotell strular med utlänningsregistrering)" },
    { "label": "Svenska ambassaden Beijing",   "number": "+861085328300", "note": "Konsulär hjälp vid tappat pass eller kris" },
    { "label": "UD:s konsulära jour (24/7)",   "number": "+4684055005",   "note": "Svenska UD dygnet runt" }
  ],
  "phraseCards": [
    { "category": "Mat",      "sv": "Inte starkt (milt)",             "cn": "不要辣",                       "pinyin": "Bú yào là" },
    { "category": "Mat",      "sv": "Lite starkt (lagom)",            "cn": "微辣",                         "pinyin": "Wēi là" },
    { "category": "Mat",      "sv": "Två kalla öl, tack!",            "cn": "请来两瓶冰啤酒",               "pinyin": "Qǐng lái liǎng píng bīng píjiǔ" },
    { "category": "Mat",      "sv": "Inga jordnötter (allergi)",      "cn": "我对花生过敏，不要放花生",     "pinyin": "Wǒ duì huāshēng guòmǐn, bú yào fàng huāshēng" },
    { "category": "Mat",      "sv": "Notan, tack!",                   "cn": "买单",                         "pinyin": "Mǎi dān" },
    { "category": "Mat",      "sv": "Kan vi dela notan (≤200 CNY)?",  "cn": "可以分开付款吗？",             "pinyin": "Kěyǐ fēnkāi fùkuǎn ma?" },
    { "category": "Praktiskt","sv": "Var ligger toaletten?",          "cn": "请问洗手间在哪里？",           "pinyin": "Qǐngwèn xǐshǒujiān zài nǎlǐ?" },
    { "category": "Praktiskt","sv": "Vi har bokat rum – här är passen","cn": "我们预订了房间，这是我们的护照","pinyin": "Wǒmen yùdìng le fángjiān, zhè shì wǒmen de hùzhào" },
    { "category": "Hälsa",    "sv": "Jag har höjdsjuka, behöver hjälp","cn": "我有高原反应，需要帮助",       "pinyin": "Wǒ yǒu gāoyuán fǎnyìng, xūyào bāngzhù" },
    { "category": "Hälsa",    "sv": "Kör mig till närmaste sjukhus",  "cn": "请带我去最近的医院",           "pinyin": "Qǐng dài wǒ qù zuìjìn de yīyuàn" }
  ]
};

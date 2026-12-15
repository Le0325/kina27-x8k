// =============================================================================
// KINA 2027 – ALL RESEDATA (AI-VÄNLIG DATAFIL)
// Genererad direkt från: Kina - Reseplan 2027 (Uppdaterad 2026-12-14).xlsx
// Tips: Be din AI redigera fält här (t.ex. datum, hotell, priser, dagar eller
// checklistor) så uppdateras hela webbsidan automatiskt utan att röra designen.
// =============================================================================

window.TRIP_DATA = {
  "meta": {
    "title": "Kina 2027",
    "subtitle": "Beijing → Xi'an → Sichuan → Chongqing → Yunnan → Kunming (Open-jaw)",
    "startDate": "2027-06-11",
    "endDate": "2027-07-11",
    "departureIso": "2027-06-11T00:00:00+02:00",
    "sourceFile": "Kina - Reseplan 2027 (Uppdaterad 2026-12-14).xlsx",
    "lastSynced": "2026-12-15",
    "visaSummary": "Visumfritt ≤ 30 dgr för svenska medborgare t.o.m. 31 dec 2028 (ankomst 12 jun, räknas 13 jun–12 jul = 1 hel dags marginal).",
    "groupSummary": "Huvudgrupp (prioriterad): 3 pers, 11 jun–11 jul (30 dgr i Kina / 29 nätter). Anslutande kompis: 1 pers, flyger 28 jun, i Kina 29 jun–11 jul (13 dgr / 12 nätter).",
    "trainBaggageRule": "Max 20 kg & L+B+H ≤ 130 cm på snabbtåg • Ej aerosol/spray >150 ml • Endast 3C-märkt powerbank på inrikesflyg • Inga syrgasburkar på tåg."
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
      "id": "emeishan",
      "name": "Emeishan",
      "cn": "峨眉山",
      "lat": 29.566,
      "lng": 103.484,
      "stage": 4,
      "nights": "2",
      "dates": "26–28 jun",
      "elevation": "500–3 079 möh",
      "mapsQuery": "Mount Emei, Sichuan, China",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Mount+Emei%2C+Sichuan%2C+China"
    },
    {
      "id": "chongqing",
      "name": "Chongqing",
      "cn": "重庆",
      "lat": 29.563,
      "lng": 106.5516,
      "stage": 5,
      "nights": "2",
      "dates": "28–30 jun",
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
      "stage": 6,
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
      "stage": 6,
      "nights": "2",
      "dates": "4–6 jul",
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
      "stage": 6,
      "nights": "3",
      "dates": "6–9 jul",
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
      "stage": 7,
      "nights": "2",
      "dates": "9–11 jul",
      "elevation": "1 890 möh",
      "mapsQuery": "Kunming, Yunnan, China",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Kunming%2C+Yunnan%2C+China"
    }
  ],
  "waypoints": [
    {
      "id": "leshan",
      "name": "Leshan Giant Buddha",
      "cn": "乐山大佛",
      "lat": 29.5469,
      "lng": 103.7695,
      "date": "Dag 15 (26 jun)",
      "note": "Delstopp med bagageskåp på vägen Chengdu → Emeishan",
      "filterKey": "Emeishan",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Leshan+Giant+Buddha+Sichuan"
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
      "label": "Chengdu East → Leshan → Emeishan",
      "mode": "train",
      "day": "Dag 15 (26 jun)",
      "duration": "45 min + 15 min • Snabbtåg (Chengmianle HSR)",
      "via": "via Meishan & delstopp vid Leshan Giant Buddha",
      "path": [
        [30.5728, 104.0668],
        [30.201, 103.854],
        [30.056, 103.82],
        [29.832, 103.84],
        [29.591, 103.715],
        [29.566, 103.484]
      ]
    },
    {
      "id": "leg-4",
      "label": "Emeishan → Chongqing West",
      "mode": "train",
      "day": "Dag 17 (28 jun)",
      "duration": "~3,5–4,5 h • Snabbtåg via Chengdu East (Chengyu HSR)",
      "via": "via Chengdu East, Ziyang, Neijiang & Yongchuan",
      "path": [
        [29.566, 103.484],
        [29.625, 103.76],
        [30.06, 103.89],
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
      "id": "leg-5",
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
      "id": "leg-6",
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
      "id": "leg-7",
      "label": "Lijiang → Shangri-La",
      "mode": "train",
      "day": "Dag 25 (6 jul)",
      "duration": "~1 h 15 min • Direktsnabbtåg C (Lixiang-banan)",
      "via": "direkt upp på tibetanska högplatån via Jinsha-bron & Xiaozhongdian",
      "path": [
        [26.8721, 100.2299],
        [27.08, 100.06],
        [27.175, 100.055],
        [27.58, 99.825],
        [27.8269, 99.707]
      ]
    },
    {
      "id": "leg-8",
      "label": "Shangri-La → Kunming",
      "mode": "train",
      "day": "Dag 28 (9 jul)",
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
      "title": "1. Beijing (Ankomst)",
      "dates": "12–17 jun",
      "nights": 5,
      "highlights": "Hutonger, Jinshanling (Kinesiska muren), Förbjudna staden, Himmelens tempel, Sommarpalatset",
      "travelers": "Huvudgrupp",
      "filterKey": "Beijing"
    },
    {
      "id": 2,
      "title": "2. Xi'an",
      "dates": "17–20 jun",
      "nights": 3,
      "highlights": "Muslimska kvarteren, Terrakottaarmén, cykling på stadsmuren, Big Wild Goose Pagoda",
      "travelers": "Huvudgrupp",
      "filterKey": "Xi'an"
    },
    {
      "id": 3,
      "title": "3. Chengdu (Bas för Sichuan)",
      "dates": "20–26 jun",
      "nights": 6,
      "highlights": "Giant Panda Base, Sanxingdui Museum, vilodag, dagsturer till Dujiangyan & Mount Qingcheng",
      "travelers": "Huvudgrupp",
      "filterKey": "Chengdu"
    },
    {
      "id": 4,
      "title": "4. Leshan & Emeishan",
      "dates": "26–28 jun",
      "nights": 2,
      "highlights": "Leshan Giant Buddha på vägen + heldag på Mount Emei (Golden Summit 3 079 möh)",
      "travelers": "Huvudgrupp",
      "filterKey": "Emeishan"
    },
    {
      "id": 5,
      "title": "5. Chongqing",
      "dates": "28–30 jun",
      "nights": 2,
      "highlights": "Hongyadong, Chongqing Hotpot, Liziba, Ciqikou & Yangtze Cableway (huvudgrupp prioriteras)",
      "travelers": "Kompis ansluter 29 jun kväll",
      "filterKey": "Chongqing"
    },
    {
      "id": 6,
      "title": "6. Yunnan (Dali, Lijiang, Shangri-La)",
      "dates": "30 jun–9 jul",
      "nights": 9,
      "highlights": "Erhai-sjön, Cangshan, Xizhou, Jade Dragon (4 506 m), snabbtåg till Shangri-La, Songzanlin, Pudacuo",
      "travelers": "Hela gänget",
      "filterKey": "Yunnan"
    },
    {
      "id": 7,
      "title": "7. Kunming (Avslutning & Open-jaw hem)",
      "dates": "9–11 jul",
      "nights": 2,
      "highlights": "Snabbtåg till Kunming, Green Lake Park, stressfri heldag vid Shilin Stone Forest & Open-jaw hemflyg KMG→ARN",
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
      "label": "Trip.com (Hotell, flyg, eSIM & biljetter)",
      "url": "https://www.trip.com/",
      "tag": "Bokning"
    },
    {
      "label": "Sweden Abroad / UD – Kina reseinformation",
      "url": "https://www.swedenabroad.se/sv/om-utlandet-f%C3%B6r-svenska-medborgare/kina/",
      "tag": "Visum & UD"
    },
    {
      "label": "Google Maps – Hela Kina-rutten (översikt)",
      "url": "https://www.google.com/maps/dir/Beijing,+China/Xi'an,+China/Chengdu,+China/Mount+Emei,+China/Chongqing,+China/Dali,+Yunnan,+China/Lijiang,+Yunnan,+China/Shangri-La,+Yunnan,+China/Kunming,+Yunnan,+China",
      "tag": "Karta"
    }
  ],
  "days": [
    {
      "day": 0,
      "date": "2027-06-11",
      "weekday": "Fredag",
      "title": "Stockholm (ARN) → Beijing",
      "hotelCity": "På flyget",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "transport": "Kvällsflyg från Arlanda (t/r ARN–PEK)",
      "activities": "Gemensam avresa från Arlanda fredag kväll. Ankomst till Beijing på lördagen.",
      "practical": "Valfritt men smidigt: fyll i gratis Digital China Arrival Card (s.nia.gov.cn / NIA 12367) 24–72h före ankomst. OBS: Se till att flyget landar 12 jun lokal tid!",
      "foodToTry": "-",
      "isCritical": true,
      "places": [
        {
          "label": "Stockholm Arlanda Airport (ARN)",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Stockholm+Arlanda+Airport"
        },
        {
          "label": "Beijing Capital Airport (PEK)",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Beijing+Capital+International+Airport"
        }
      ]
    },
    {
      "day": 1,
      "date": "2027-06-12",
      "weekday": "Lördag",
      "title": "Beijing (Ankomst)",
      "hotelCity": "Beijing",
      "nightsBookedHere": 5,
      "friendStatus": "Nej",
      "transport": "Airport Express / DiDi (~1h)",
      "activities": "Ankomst till Beijing (30-dagars visumfri vistelse räknas från 13 jun kl. 00:00). Incheckning, köp 3C-märkt powerbank (Xiaomi/Anker) och lugn kväll.",
      "practical": "Köp 3C/CCC-märkt powerbank direkt i Beijing (krav på inrikesflyg).",
      "foodToTry": "Dumplings / kvarterskrog",
      "isCritical": false,
      "places": [
        {
          "label": "Beijing Capital Airport (PEK)",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Beijing+Capital+International+Airport"
        },
        {
          "label": "Beijing",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Beijing%2C+China"
        }
      ]
    },
    {
      "day": 2,
      "date": "2027-06-13",
      "weekday": "Söndag",
      "title": "Beijing",
      "hotelCity": "Beijing",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "transport": "Tunnelbana + promenad",
      "activities": "Strosa i gamla Hutonger (Shichahai, Wudaoying & Nanluoguxiang), Drum & Bell Tower samt lokal kvällsmat för mjuk acklimatisering.",
      "practical": "Aktivera Beijing Transit Card direkt i Alipay.",
      "foodToTry": "Jianbing (Streetfood)",
      "isCritical": false,
      "places": [
        {
          "label": "Shichahai Hutong",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Shichahai+Beijing"
        },
        {
          "label": "Wudaoying Hutong",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Wudaoying+Hutong+Beijing"
        },
        {
          "label": "Nanluoguxiang",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Nanluoguxiang+Beijing"
        },
        {
          "label": "Drum & Bell Tower",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Drum+Tower+Beijing"
        }
      ]
    },
    {
      "day": 3,
      "date": "2027-06-14",
      "weekday": "Måndag",
      "title": "Beijing – Kinesiska muren",
      "hotelCity": "Beijing",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "transport": "Förbokad kommersiell direktshuttle (~2,5h/väg)",
      "activities": "Kinesiska muren vid Jinshanling – naturskön, halvrestaurerad sektion med betydligt färre besökare. Vandra 3–4h mellan vakttornen.",
      "practical": "OBS: Statliga turistbussen går ej måndagar – förboka kommersiell shuttle (Dongzhimen/Chaoyangmen kl. 08:00)! Ta med solkeps & 2–3 L vatten.",
      "foodToTry": "Pekinganka (Middag)",
      "isCritical": true,
      "places": [
        {
          "label": "Jinshanling Great Wall",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Jinshanling+Great+Wall+China"
        }
      ]
    },
    {
      "day": 4,
      "date": "2027-06-15",
      "weekday": "Tisdag",
      "title": "Beijing",
      "hotelCity": "Beijing",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "transport": "Tunnelbana + promenad",
      "activities": "Himmelska fridens torg på morgonen → Förbjudna staden (3–4h) → Jingshan Park för panoramavy över palatset i eftermiddagsljus.",
      "practical": "KRITISKT: Boka Förbjudna staden 7 dgr innan (8 jun) kl. 14:00 CEST. Backup utan torgkö: gå via Donghuamen/Nanchizi. OBS: Boka tåg Chongqing→Dali IDAG (15 jun)!",
      "foodToTry": "Zhajiangmian",
      "isCritical": true,
      "places": [
        {
          "label": "Himmelska fridens torg",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Tiananmen+Square+Beijing"
        },
        {
          "label": "Förbjudna staden",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Forbidden+City+Beijing"
        },
        {
          "label": "Jingshan Park",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Jingshan+Park+Beijing"
        }
      ]
    },
    {
      "day": 5,
      "date": "2027-06-16",
      "weekday": "Onsdag",
      "title": "Beijing",
      "hotelCity": "Beijing",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "transport": "Tunnelbana (~45 min till Sommarpalatset)",
      "activities": "Himmelens tempel på förmiddagen (morgongymnastik i parken) och Sommarpalatset på eftermiddagen med båttur på Kunming-sjön.",
      "practical": "Välj kombibiljett (Through Ticket) vid båda sevärdheterna.",
      "foodToTry": "Beijing lamm-hotpot",
      "isCritical": false,
      "places": [
        {
          "label": "Himmelens tempel",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Temple+of+Heaven+Beijing"
        },
        {
          "label": "Sommarpalatset",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Summer+Palace+Beijing"
        }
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
      "transport": "Snabbtåg G (~4,5h) + 45 min stationstid",
      "activities": "Snabbtåg från Beijing West till Xi'an North. Incheckning och kvällspromenad genom de muslimska kvarteren (Huimin Street & Sajinqiao).",
      "practical": "Boka biljett i Railway12306 exakt 15 dagar före avresa (0 % avgift).",
      "foodToTry": "Roujiamo & Lammspett",
      "isCritical": false,
      "places": [
        {
          "label": "Beijing West Station",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Beijing+West+Railway+Station"
        },
        {
          "label": "Xi'an North Station",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Xi%27an+North+Railway+Station"
        },
        {
          "label": "Muslimska kvarteren (Huimin)",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Muslim+Quarter+Xi%27an"
        }
      ]
    },
    {
      "day": 7,
      "date": "2027-06-18",
      "weekday": "Fredag",
      "title": "Xi'an",
      "hotelCity": "Xi'an",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "transport": "Tunnelbana Linje 9 + buss 613 / DiDi (~1h)",
      "activities": "Dagsutflykt till Terrakottaarmén – var på plats vid öppning kl. 08:30 för bäst upplevelse innan stora grupper anländer.",
      "practical": "Förboka entrébiljett via WeChat/Trip.com 3–7 dagar innan (pass krävs).",
      "foodToTry": "Biang Biang Nudlar",
      "isCritical": false,
      "places": [
        {
          "label": "Terrakottaarmén",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Terracotta+Army+Museum+Xi%27an"
        }
      ]
    },
    {
      "day": 8,
      "date": "2027-06-19",
      "weekday": "Lördag",
      "title": "Xi'an",
      "hotelCity": "Xi'an",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "transport": "Tunnelbana + cykel (14 km)",
      "activities": "Cykla runt den antika stadsmuren på morgonen (svalare temperatur). Eftermiddag/kväll: Big Wild Goose Pagoda & Tang Ever-Bright City.",
      "practical": "Cykelhyra kräver ~200 CNY i återbetalningsbar deposition.",
      "foodToTry": "Yangrou Paomo",
      "isCritical": false,
      "places": [
        {
          "label": "Xi'an antika stadsmur",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Xi%27an+City+Wall"
        },
        {
          "label": "Big Wild Goose Pagoda",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Giant+Wild+Goose+Pagoda+Xi%27an"
        },
        {
          "label": "Tang Ever-Bright City",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Grand+Tang+Mall+Xi%27an"
        }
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
      "transport": "Snabbtåg G/D (~3,5–4h) + 45 min station",
      "activities": "Snabbtåg till Sichuan och incheckning på hotell i centrala Chengdu (fast bas i 6 nätter). Kvällspromenad: Jinli Old Street & Taikoo Li.",
      "practical": "Boka tåg i Railway12306 15 dagar innan. Välj hotell nära tunnelbanan.",
      "foodToTry": "Sichuan Hotpot",
      "isCritical": false,
      "places": [
        {
          "label": "Chengdu East Station",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chengdu+East+Railway+Station"
        },
        {
          "label": "Jinli Old Street",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Jinli+Ancient+Street+Chengdu"
        },
        {
          "label": "Taikoo Li Chengdu",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Taikoo+Li+Chengdu"
        }
      ]
    },
    {
      "day": 10,
      "date": "2027-06-21",
      "weekday": "Måndag",
      "title": "Chengdu",
      "hotelCity": "Chengdu",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "transport": "Tunnelbana Linje 3 + shuttle (~40 min)",
      "activities": "Chengdu Research Base of Giant Panda Breeding kl. 07:30 (pandorna är mest aktiva på morgonen). Eftermiddag: People's Park & tehus.",
      "practical": "Förboka morgonslot 14 dagar innan – begränsat antal platser.",
      "foodToTry": "Mapo Tofu",
      "isCritical": false,
      "places": [
        {
          "label": "Chengdu Giant Panda Base",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chengdu+Research+Base+of+Giant+Panda+Breeding"
        },
        {
          "label": "People's Park Chengdu",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=People%27s+Park+Chengdu"
        }
      ]
    },
    {
      "day": 11,
      "date": "2027-06-22",
      "weekday": "Tisdag",
      "title": "Chengdu",
      "hotelCity": "Chengdu",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "transport": "Regionaltåg Chengdu East → Guanghan North (18 min) + DiDi 15 min",
      "activities": "Utflykt till Sanxingdui Museum och de 3 000 år gamla bronsmaskerna. Kvällspromenad i Kuanzhai Alley.",
      "practical": "KRITISKT: Släpps 5 dgr innan (17 jun) kl. 20:00 KINESISK tid (ni är i Kina/resdag till Xi'an då!) – tar slut på sekunder!",
      "foodToTry": "Dan Dan Nudlar",
      "isCritical": true,
      "places": [
        {
          "label": "Sanxingdui Museum",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Sanxingdui+Museum+Guanghan"
        },
        {
          "label": "Kuanzhai Alley",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Kuanzhai+Alley+Chengdu"
        }
      ]
    },
    {
      "day": 12,
      "date": "2027-06-23",
      "weekday": "Onsdag",
      "title": "Chengdu (Vilodag)",
      "hotelCity": "Chengdu",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "transport": "Lokal kollektivtrafik",
      "activities": "Planerad vilodag! Sov ut, tvätta kläder på hotellet, promenera i lugnt tempo och se eventuellt Sichuan-opera på kvällen.",
      "practical": "Bra tillfälle att tvätta upp halva packningen inför andra halvan av resan.",
      "foodToTry": "Gongbao Ji Ding",
      "isCritical": false,
      "places": [
        {
          "label": "Chengdu centrum",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chengdu+Sichuan+China"
        }
      ]
    },
    {
      "day": 13,
      "date": "2027-06-24",
      "weekday": "Torsdag",
      "title": "Chengdu – Dagstur Dujiangyan",
      "hotelCity": "Chengdu",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "transport": "Metro Linje 2 till Xipu (~50 min) + tåg Lidui Park (25 min)",
      "activities": "Dagstur till det 2 000 år gamla bevattningssystemet i Dujiangyan och Nanqiao-bron. Återvänder till samma hotell i Chengdu på kvällen.",
      "practical": "Köp pendeltågsbiljett 3–5 dagar innan (populära morgonavgångar).",
      "foodToTry": "Sichuan-husmanskost",
      "isCritical": false,
      "places": [
        {
          "label": "Dujiangyan Irrigation System",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dujiangyan+Irrigation+System+Sichuan"
        },
        {
          "label": "Nanqiao Bridge",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=South+Bridge+Dujiangyan"
        }
      ]
    },
    {
      "day": 14,
      "date": "2027-06-25",
      "weekday": "Fredag",
      "title": "Chengdu – Dagstur Mt Qingcheng",
      "hotelCity": "Chengdu",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "transport": "Metro till Xipu (~50 min) + tåg Qingchengshan (30 min) + DiDi 15 min",
      "activities": "Dagstur och vandring i Mount Qingcheng, taoismens vagga (Front Mountain för tempel/linbana eller Back Mountain för mer skogsvandring).",
      "practical": "Ta med kompakt regnparaply och rikligt med vatten i fuktig bergsskog.",
      "foodToTry": "Grönt bergste & nudlar",
      "isCritical": false,
      "places": [
        {
          "label": "Mount Qingcheng",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Mount+Qingcheng+Sichuan"
        }
      ]
    },
    {
      "day": 15,
      "date": "2027-06-26",
      "weekday": "Lördag",
      "title": "Chengdu → Leshan → Emeishan",
      "hotelCity": "Emeishan",
      "nightsBookedHere": 2,
      "friendStatus": "Nej",
      "transport": "Snabbtåg Chengdu East → Leshan (45 min) → Emeishan (15 min)",
      "activities": "Tidigt morgontåg till Leshan (lördag!), lås in väskor i stationens bagageskåp och se Leshan Giant Buddha (välj båttur 70 CNY för att slippa kö). Kvällståg till Emeishan.",
      "practical": "Bagageskåp finns vid Leshan High-Speed Station (~20 CNY).",
      "foodToTry": "Sweet Water Noodles",
      "isCritical": false,
      "places": [
        {
          "label": "Leshan Giant Buddha",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Leshan+Giant+Buddha+Sichuan"
        },
        {
          "label": "Emeishan Station",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Emeishan+Railway+Station+Sichuan"
        }
      ]
    },
    {
      "day": 16,
      "date": "2027-06-27",
      "weekday": "Söndag",
      "title": "Emeishan",
      "hotelCity": "Emeishan",
      "nightsBookedHere": 0,
      "friendStatus": "Nej",
      "transport": "Parkbuss (~2h) + linbana till 3 079 möh",
      "activities": "Heldag på Mount Emei. Parkbuss upp till Leidongping, 30 min promenad och linbana upp till Golden Summit (3 079 m). Ta med skaljacka!",
      "practical": "KRITISKT: Max 8 000/dag (söndag = maxkö!) – boka 1:a morgonslot 15 dgr innan (12 jun, ankomstdag!). Ta första bussen (~06:30). Varning för makaker – ingen synlig mat!",
      "foodToTry": "Vegetarisk tempelmat",
      "isCritical": true,
      "places": [
        {
          "label": "Mount Emei – Golden Summit",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Golden+Summit+Mount+Emei+Sichuan"
        }
      ]
    },
    {
      "day": 17,
      "date": "2027-06-28",
      "weekday": "Måndag",
      "title": "Emeishan → Chongqing",
      "hotelCity": "Chongqing",
      "nightsBookedHere": 2,
      "friendStatus": "Flyg ARN",
      "transport": "Snabbtåg via Chengdu East (~3,5–4,5h)",
      "activities": "Förmiddagståg via Chengdu till Chongqing. Kvällsutsikt över upplysta Hongyadong från Qiansimen-bron och Raffles City. [Kompis flyger från Arlanda ikväll.]",
      "practical": "KRITISKT: Boka Jade Dragon Glacier kl. 20:00 CN ikväll (28 jun)! Kompis: ta EJ med svensk icke-3C-powerbank vid byte i Kina.",
      "foodToTry": "Chongqing Hotpot",
      "isCritical": true,
      "places": [
        {
          "label": "Chongqing West Station",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chongqing+West+Railway+Station"
        },
        {
          "label": "Hongyadong",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Hongyadong+Chongqing"
        },
        {
          "label": "Qiansimen Bridge",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Qiansimen+Bridge+Chongqing"
        },
        {
          "label": "Raffles City",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Raffles+City+Chongqing"
        }
      ]
    },
    {
      "day": 18,
      "date": "2027-06-29",
      "weekday": "Tisdag",
      "title": "Chongqing (Kompis ansluter)",
      "hotelCity": "Chongqing",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "transport": "Tunnelbana (Linje 2 genom huset!) + DiDi",
      "activities": "Huvudgruppen kör sitt fulla Chongqing-program dagtid: Liziba Monorail, Ciqikou Old Town & Yangtze River Cableway. Kompisen landar CKG sen e.m./kväll (jetlaggad), checkar in och ansluter till gemensam middag & kvällsvy över Hongyadong.",
      "practical": "Kolla driftstatus/tidslucka för Yangtze Cableway. Kompisen köper 3C-powerbank i Chongqing (krav för KMG→PEK). Tips kompis: flyg ev. 1 dag tidigare (27 jun).",
      "foodToTry": "Chongqing Xiaomian",
      "isCritical": false,
      "places": [
        {
          "label": "Chongqing Jiangbei Airport (CKG)",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chongqing+Jiangbei+International+Airport"
        },
        {
          "label": "Liziba Monorail",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Liziba+Station+Chongqing"
        },
        {
          "label": "Ciqikou Old Town",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Ciqikou+Ancient+Town+Chongqing"
        },
        {
          "label": "Yangtze River Cableway",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Yangtze+River+Cableway+Chongqing"
        }
      ]
    },
    {
      "day": 19,
      "date": "2027-06-30",
      "weekday": "Onsdag",
      "title": "Chongqing → Dali",
      "hotelCity": "Dali",
      "nightsBookedHere": 4,
      "friendStatus": "Ja",
      "transport": "Direkttåg G/D (~7h15–7h25; ~2 avg./dag: ~06:41 el. ~13:30)",
      "activities": "Morgontåg rakt in i Yunnan-provinsen. Ankomst under eftermiddagen, incheckning och lugn kvällspromenad i Dali Old Town.",
      "practical": "KRITISKT: Endast ~2 direkttåg/dag – boka exakt 15 dgr innan (15 jun)! Välj 13:30-tåget för lugnare morgon (el. 06:41 för e.m. i Dali).",
      "foodToTry": "Erkuai (riskaka m. rossylt)",
      "isCritical": true,
      "places": [
        {
          "label": "Dali Old Town",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dali+Ancient+City+Yunnan"
        }
      ]
    },
    {
      "day": 20,
      "date": "2027-07-01",
      "weekday": "Torsdag",
      "title": "Dali",
      "hotelCity": "Dali",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "transport": "Vanlig cykel / korridorens delade elcykel ≤25 km/h (Alipay)",
      "activities": "Cykla längs den bilfria strandpromenaden vid Erhai-sjön (Caicun → S-kurvan Panxi → norrut). Skön mjukstart i Yunnan.",
      "practical": "OBS: Externa hyr-elmopeder är förbjudna i korridoren & täcks ej av svensk försäkring! Använd vanlig cykel el. delad elcykel (≤25 km/h). Boka Pudacuo idag (1 jul)!",
      "foodToTry": "Grillad getost (Rushan)",
      "isCritical": true,
      "places": [
        {
          "label": "Erhai Lake (Caicun)",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Caicun+Wharf+Erhai+Lake+Dali"
        },
        {
          "label": "Panxi S-kurvan",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Panxi+Village+Erhai+Lake+Dali"
        }
      ]
    },
    {
      "day": 21,
      "date": "2027-07-02",
      "weekday": "Fredag",
      "title": "Dali",
      "hotelCity": "Dali",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "transport": "DiDi + linbana",
      "activities": "Förmiddag: De Tre Pagoderna (Chongsheng Temple). Eftermiddag: Linbana upp för Cangshan-berget (Gantong vid moln, Ximatan vid klart väder).",
      "practical": "Kolla sikten på toppen innan ni väljer linbana.",
      "foodToTry": "Bai-kök / Syrlig fiskgryta",
      "isCritical": false,
      "places": [
        {
          "label": "De Tre Pagoderna",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Three+Pagodas+of+Chongsheng+Temple+Dali"
        },
        {
          "label": "Cangshan Mountain",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Cangshan+Mountain+Dali"
        }
      ]
    },
    {
      "day": 22,
      "date": "2027-07-03",
      "weekday": "Lördag",
      "title": "Dali (Vilodag & Xizhou)",
      "hotelCity": "Dali",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "transport": "Lokalbuss / DiDi (~30 min)",
      "activities": "Lugn återhämtningsdag! Utforska Bai-arkitektur och risfält i Xizhou by, tvätta kläder på hotellet och ladda upp inför höghöjdsveckan.",
      "practical": "Bra tvätt- och vilodag före Lijiang och Shangri-La.",
      "foodToTry": "Xizhou Baba (tunnbröd)",
      "isCritical": false,
      "places": [
        {
          "label": "Xizhou Ancient Town",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Xizhou+Ancient+Town+Dali"
        }
      ]
    },
    {
      "day": 23,
      "date": "2027-07-04",
      "weekday": "Söndag",
      "title": "Dali → Lijiang",
      "hotelCity": "Lijiang",
      "nightsBookedHere": 2,
      "friendStatus": "Ja",
      "transport": "Snabbtåg C (~2h)",
      "activities": "Tåg norrut till Lijiang (2 400 möh). Strosa i Lijiang Old Town, Black Dragon Pool och lugnare Shuhe Ancient Town.",
      "practical": "Ev. Diamox startas 24h före hög höjd (4 jul). Obs: syrgasburkar hjälper ej medicinskt mot AMS & är förbjudna på tåg!",
      "foodToTry": "Naxi griskött (Kao Rou)",
      "isCritical": true,
      "places": [
        {
          "label": "Lijiang Old Town",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Lijiang+Old+Town+Yunnan"
        },
        {
          "label": "Black Dragon Pool",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Black+Dragon+Pool+Lijiang"
        },
        {
          "label": "Shuhe Ancient Town",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Shuhe+Ancient+Town+Lijiang"
        }
      ]
    },
    {
      "day": 24,
      "date": "2027-07-05",
      "weekday": "Måndag",
      "title": "Lijiang – Jade Dragon",
      "hotelCity": "Lijiang",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "transport": "Buss 101 / delad bil (~45 min) + linbana",
      "activities": "Jade Dragon Snow Mountain: Glacier Park-linbanan (4 506–4 680 möh) + Blue Moon Valley. Plan B vid moln/slutsålt: Spruce Meadow (3 240 m) + Blue Moon Valley.",
      "practical": "KRITISKT: Släpps 7 dgr innan = 28 jun kl. 20:00 CN (boka via Trip.com el. Lijiang-hotellet). Ta tidigaste morgonslot innan julimoln! Mössa/vantar!",
      "foodToTry": "Naxi revbensgryta",
      "isCritical": true,
      "places": [
        {
          "label": "Jade Dragon Snow Mountain",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Jade+Dragon+Snow+Mountain+Lijiang"
        },
        {
          "label": "Blue Moon Valley",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Blue+Moon+Valley+Lijiang"
        }
      ]
    },
    {
      "day": 25,
      "date": "2027-07-06",
      "weekday": "Tisdag",
      "title": "Lijiang → Shangri-La",
      "hotelCity": "Shangri-La",
      "nightsBookedHere": 3,
      "friendStatus": "Ja",
      "transport": "Direktsnabbtåg C (~1h 15m, ~65 CNY)",
      "activities": "Smidigt morgon-/förmiddagståg direkt upp på tibetanska högplatån (3 280 möh) utan omväg via ravinen. Incheckning och mycket lugn eftermiddag/kväll i Dukezong Old Town.",
      "practical": "OBS: Snabbtåget klättrar snabbt från 2 400 till 3 280 möh – ta första eftermiddagen helt lugnt (drick rikligt med vatten, ingen alkohol, ingen ansträngning). Boka tåg 15 dgr innan (21 jun).",
      "foodToTry": "Yak-kött & smörte",
      "isCritical": true,
      "places": [
        {
          "label": "Lijiang Railway Station",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Lijiang+Railway+Station+Yunnan"
        },
        {
          "label": "Dukezong Old Town",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dukezong+Ancient+Town+Shangri-La"
        }
      ]
    },
    {
      "day": 26,
      "date": "2027-07-07",
      "weekday": "Onsdag",
      "title": "Shangri-La",
      "hotelCity": "Shangri-La",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "transport": "Buss 3 / DiDi (~15 min)",
      "activities": "Songzanlin-klostret (Lilla Potalapalatset) på förmiddagen och Napa Lake på eftermiddagen. Besök stora bönehjulet i Dukezong i skymningen.",
      "practical": "Gå långsamt i klostertrapporna på hög höjd.",
      "foodToTry": "Tibetansk Momo & Yak-hotpot",
      "isCritical": false,
      "places": [
        {
          "label": "Songzanlin Monastery",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Songzanlin+Monastery+Shangri-La"
        },
        {
          "label": "Napa Lake",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Napahai+Nature+Reserve+Shangri-La"
        },
        {
          "label": "Guishan Temple",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Guishan+Park+Shangri-La"
        }
      ]
    },
    {
      "day": 27,
      "date": "2027-07-08",
      "weekday": "Torsdag",
      "title": "Shangri-La",
      "hotelCity": "Shangri-La",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "transport": "Buss / DiDi (~35 min) + parkbuss",
      "activities": "Heldag med vandring på träspänger i Pudacuo National Park (3 500–4 100 möh) bland glaciärsjöar och betande jakar.",
      "practical": "Förboka entré 7 dagar innan kl. 08:00 Pekingtid. Regnskydd i väskan!",
      "foodToTry": "Tsampa & lokala nudlar",
      "isCritical": false,
      "places": [
        {
          "label": "Pudacuo National Park",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Potatso+National+Park+Shangri-La"
        }
      ]
    },
    {
      "day": 28,
      "date": "2027-07-09",
      "weekday": "Fredag",
      "title": "Shangri-La → Kunming",
      "hotelCity": "Kunming",
      "nightsBookedHere": 2,
      "friendStatus": "Ja",
      "transport": "Snabbtåg C (~5h)",
      "activities": "Pålitligt morgontåg ned från högplatån till Kunming (1 890 möh). Incheckning för 2 nätter, eftermiddag/kväll i Green Lake Park (Cuihu) och centrum.",
      "practical": "Boka tåg i Railway12306 15 dgr innan (24 jun). Lämna kvar ev. överblivna syrgasburkar (totalförbjudna på kinesiska tåg!).",
      "foodToTry": "Cross-bridge rice noodles",
      "isCritical": false,
      "places": [
        {
          "label": "Shangri-La Station",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Shangri-La+Railway+Station+Yunnan"
        },
        {
          "label": "Green Lake Park (Cuihu)",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Green+Lake+Park+Kunming"
        }
      ]
    },
    {
      "day": 29,
      "date": "2027-07-10",
      "weekday": "Lördag",
      "title": "Kunming – Shilin Stone Forest",
      "hotelCity": "Kunming",
      "nightsBookedHere": 0,
      "friendStatus": "Ja",
      "transport": "Snabbtåg Kunming South → Shilin West (~20 min) + buss/taxi (~30 min)",
      "activities": "Stressfri heldagsutflykt (utan väskor!) till Shilin Stone Forest (UNESCO) och lugn sista kväll med Yunnan svamp-hotpot i Kunming.",
      "practical": "Vid Yunnan svamp-hotpot: låt alltid personalen klocka koktiden (15–20 min)! Sista kvällen i Kina – packa inför morgondagens Open-jaw-flyg från KMG.",
      "foodToTry": "Yunnan svamp-hotpot",
      "isCritical": false,
      "places": [
        {
          "label": "Shilin Stone Forest",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Stone+Forest+Shilin+Yunnan"
        },
        {
          "label": "Green Lake Park (Cuihu)",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Green+Lake+Park+Kunming"
        }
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
      "transport": "Open-jaw hemflyg KMG → ARN (skyddad anslutning på 1 biljett)",
      "activities": "Gemensam Open-jaw-hemresa för hela gänget direkt från Kunming! Ankomst Arlanda söndag kväll / måndag morgon 12 juli (+ SJ-tåg hem till Östersund). 30 dagar i Kina = 1 hel dags marginal till visumgränsen.",
      "practical": "Kom till KMG 3h före avgång. OBS: Endast 3C-märkt powerbank tillåten om 1:a benet från KMG är inrikesanslutning (t.ex. via PKX/PEK/PVG)!",
      "foodToTry": "Flygplansmat",
      "isCritical": false,
      "places": [
        {
          "label": "Kunming Changshui Airport (KMG)",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Kunming+Changshui+International+Airport"
        },
        {
          "label": "Stockholm Arlanda Airport (ARN)",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Stockholm+Arlanda+Airport"
        }
      ]
    }
  ],
  "activities": [
    {
      "id": "act-1",
      "region": "Beijing",
      "priority": 1,
      "name": "Kinesiska muren – Jinshanling",
      "friendIncluded": false,
      "entryCny": 65.0,
      "extraCny": 200.0,
      "studentDiscount": "Sällan",
      "notes": "65 CNY entré + 80 CNY linbana t/r + 120 CNY förbokad kommersiell måndagsshuttle (statliga bussen går ej måndagar!).",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Kinesiska+muren+%E2%80%93+Jinshanling%2C+Beijing%2C+China"
    },
    {
      "id": "act-2",
      "region": "Beijing",
      "priority": 2,
      "name": "Förbjudna staden & Jingshan Park",
      "friendIncluded": false,
      "entryCny": 82.0,
      "extraCny": 0.0,
      "studentDiscount": "Sällan",
      "notes": "60 CNY entré + 20 CNY Skattkammare + 2 CNY Jingshan. Förboka exakt 7 dgr innan kl. 14:00 svensk tid (stängt måndagar).",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=F%C3%B6rbjudna+staden+%26+Jingshan+Park%2C+Beijing%2C+China"
    },
    {
      "id": "act-3",
      "region": "Beijing",
      "priority": 3,
      "name": "Himmelens tempel & Sommarpalatset",
      "friendIncluded": false,
      "entryCny": 94.0,
      "extraCny": 40.0,
      "studentDiscount": "Ofta 50% entré",
      "notes": "Kombibiljetter: 34 CNY (Himmelens tempel) + 60 CNY (Sommarpalatset) + 40 CNY båttur på Kunming-sjön.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Himmelens+tempel+%26+Sommarpalatset%2C+Beijing%2C+China"
    },
    {
      "id": "act-4",
      "region": "Beijing",
      "priority": 4,
      "name": "Hutonger & Himmelska fridens torg",
      "friendIncluded": false,
      "entryCny": 0.0,
      "extraCny": 0.0,
      "studentDiscount": "Gratis",
      "notes": "Torget är gratis men måste förbokas 1–7 dagar innan via WeChat. Pass krävs vid inpassering.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Hutonger+%26+Himmelska+fridens+torg%2C+Beijing%2C+China"
    },
    {
      "id": "act-5",
      "region": "Xi'an",
      "priority": 1,
      "name": "Terrakottaarmén",
      "friendIncluded": false,
      "entryCny": 120.0,
      "extraCny": 30.0,
      "studentDiscount": "Eventuellt 50%",
      "notes": "120 CNY entré + 30 CNY pendelbuss/audioguide. Förboka 3–7 dagar innan med passnummer.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Terrakottaarm%C3%A9n%2C+Xi%27an%2C+China"
    },
    {
      "id": "act-6",
      "region": "Xi'an",
      "priority": 2,
      "name": "Antika stadsmuren (cykel) & Big Wild Goose Pagoda",
      "friendIncluded": false,
      "entryCny": 124.0,
      "extraCny": 45.0,
      "studentDiscount": "Delvis entré",
      "notes": "54 CNY mur + 45 CNY cykelhyra (200 CNY dep.) + 70 CNY pagod (entré + klättring).",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Antika+stadsmuren+%28cykel%29+%26+Big+Wild+Goose+Pagoda%2C+Xi%27an%2C+China"
    },
    {
      "id": "act-7",
      "region": "Xi'an",
      "priority": 3,
      "name": "Muslimska kvarteren (Huimin & Sajinqiao)",
      "friendIncluded": false,
      "entryCny": 0.0,
      "extraCny": 0.0,
      "studentDiscount": "Gratis",
      "notes": "Mat betalas via matbudgeten. Gå in på sidogatan Sajinqiao för mer autentisk streetfood.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Muslimska+kvarteren+%28Huimin+%26+Sajinqiao%29%2C+Xi%27an%2C+China"
    },
    {
      "id": "act-8",
      "region": "Chengdu",
      "priority": 1,
      "name": "Giant Panda Breeding Base",
      "friendIncluded": false,
      "entryCny": 55.0,
      "extraCny": 30.0,
      "studentDiscount": "Eventuellt 50%",
      "notes": "55 CNY entré + 30 CNY sightseeing-elbil. Boka morgonslot 14 dagar innan – kom kl. 07:30!",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Giant+Panda+Breeding+Base%2C+Chengdu%2C+China"
    },
    {
      "id": "act-9",
      "region": "Chengdu",
      "priority": 2,
      "name": "Sanxingdui Museum",
      "friendIncluded": false,
      "entryCny": 72.0,
      "extraCny": 30.0,
      "studentDiscount": "Eventuellt 50%",
      "notes": "72 CNY entré + 30 CNY audioguide. Boka exakt 5 dagar innan kl. 14:00 svensk tid!",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Sanxingdui+Museum%2C+Chengdu%2C+China"
    },
    {
      "id": "act-10",
      "region": "Chengdu",
      "priority": 3,
      "name": "Jinli Old Street, Taikoo Li & People's Park",
      "friendIncluded": false,
      "entryCny": 0.0,
      "extraCny": 40.0,
      "studentDiscount": "Gratis",
      "notes": "Gratis entré; ca 40 CNY för traditionellt te i People's Park. Ev. Sichuan-opera (150–250 CNY) är valfri ur buffert.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Jinli+Old+Street%2C+Taikoo+Li+%26+People%27s+Park%2C+Chengdu%2C+China"
    },
    {
      "id": "act-11",
      "region": "Dujiangyan",
      "priority": 1,
      "name": "Dujiangyan antika bevattningssystem",
      "friendIncluded": false,
      "entryCny": 80.0,
      "extraCny": 20.0,
      "studentDiscount": "Eventuellt 50%",
      "notes": "80 CNY entré + 20 CNY parkbuss. Enkel 25-minuters dagstur med tåg från Chengdu.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dujiangyan+antika+bevattningssystem%2C+Dujiangyan%2C+China"
    },
    {
      "id": "act-12",
      "region": "Dujiangyan",
      "priority": 2,
      "name": "Mount Qingcheng",
      "friendIncluded": false,
      "entryCny": 80.0,
      "extraCny": 70.0,
      "studentDiscount": "Eventuellt 50%",
      "notes": "80 CNY entré + 60 CNY linbana t/r + 10 CNY båt (Front Mountain). Dagstur från Chengdu.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Mount+Qingcheng%2C+Dujiangyan%2C+China"
    },
    {
      "id": "act-13",
      "region": "Leshan/Emeishan",
      "priority": 1,
      "name": "Leshan Giant Buddha",
      "friendIncluded": false,
      "entryCny": 80.0,
      "extraCny": 20.0,
      "studentDiscount": "Eventuellt 50%",
      "notes": "70 CNY båttur (rekommenderas lördag!) alt. 80 CNY gångentré + 20 CNY bagageskåp vid Leshan station.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Leshan+Giant+Buddha%2C+Leshan%2FEmeishan%2C+China"
    },
    {
      "id": "act-14",
      "region": "Leshan/Emeishan",
      "priority": 2,
      "name": "Mount Emei – Golden Summit (3 079 m)",
      "friendIncluded": false,
      "entryCny": 160.0,
      "extraCny": 210.0,
      "studentDiscount": "50% endast entré",
      "notes": "160 CNY entré + 90 CNY parkbuss t/r + 120 CNY linbana t/r. Förboka 15 dagar innan (max 8 000/dag)!",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Mount+Emei+%E2%80%93+Golden+Summit+%283+079+m%29%2C+Leshan%2FEmeishan%2C+China"
    },
    {
      "id": "act-15",
      "region": "Chongqing",
      "priority": 1,
      "name": "Chongqing: Hongyadong, Ciqikou & Liziba",
      "friendIncluded": true,
      "entryCny": 0.0,
      "extraCny": 0.0,
      "studentDiscount": "Gratis",
      "notes": "Gratis! Huvudgruppen kör Hongyadong Dag 17 & Ciqikou/Liziba Dag 18; kompis ansluter kväll Dag 18 (Hongyadong + middag).",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Chongqing%3A+Hongyadong%2C+Ciqikou+%26+Liziba%2C+Chongqing%2C+China"
    },
    {
      "id": "act-16",
      "region": "Chongqing",
      "priority": 2,
      "name": "Yangtze River Cableway",
      "friendIncluded": true,
      "entryCny": 0.0,
      "extraCny": 50.0,
      "studentDiscount": "Nej",
      "notes": "30 CNY enkel / 50 CNY t/r. Boka tidslucka via WeChat och kolla ev. underhållsdag.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Yangtze+River+Cableway%2C+Chongqing%2C+China"
    },
    {
      "id": "act-17",
      "region": "Dali",
      "priority": 1,
      "name": "Erhai-sjön (cykel / delad elcykel ≤25 km/h)",
      "friendIncluded": true,
      "entryCny": 0.0,
      "extraCny": 40.0,
      "studentDiscount": "Nej",
      "notes": "Ca 30–40 CNY/dag för vanlig cykel eller korridorens egna elcyklar via Alipay. OBS: Hyr ej extern el-moped (förbjudet + oförsäkrat!).",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Erhai-sj%C3%B6n+%28cykel+%2F+delad+elcykel+%E2%89%A425+km%2Fh%29%2C+Dali%2C+China"
    },
    {
      "id": "act-18",
      "region": "Dali",
      "priority": 2,
      "name": "De Tre Pagoderna & Cangshan-linbana",
      "friendIncluded": true,
      "entryCny": 121.0,
      "extraCny": 240.0,
      "studentDiscount": "Delvis entré",
      "notes": "121 CNY Tre Pagoderna + linbana: Gantong (~130 CNY vid moln) eller Ximatan (~300–335 CNY vid klart väder); 240 CNY ger realistiskt snitt.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=De+Tre+Pagoderna+%26+Cangshan-linbana%2C+Dali%2C+China"
    },
    {
      "id": "act-19",
      "region": "Dali",
      "priority": 3,
      "name": "Dali Old Town & Xizhou by",
      "friendIncluded": true,
      "entryCny": 0.0,
      "extraCny": 0.0,
      "studentDiscount": "Gratis",
      "notes": "Gratis inträde till gamla staden, risfälten och Bai-arkitekturen i Xizhou.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dali+Old+Town+%26+Xizhou+by%2C+Dali%2C+China"
    },
    {
      "id": "act-20",
      "region": "Lijiang",
      "priority": 1,
      "name": "Lijiang Old Town & Black Dragon Pool",
      "friendIncluded": true,
      "entryCny": 50.0,
      "extraCny": 0.0,
      "studentDiscount": "Nej",
      "notes": "50 CNY underhållsavgift som ger tillträde till Black Dragon Pool (spara kvittot).",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Lijiang+Old+Town+%26+Black+Dragon+Pool%2C+Lijiang%2C+China"
    },
    {
      "id": "act-21",
      "region": "Lijiang",
      "priority": 2,
      "name": "Jade Dragon Snow Mountain & Blue Moon Valley",
      "friendIncluded": true,
      "entryCny": 100.0,
      "extraCny": 220.0,
      "studentDiscount": "50% endast entré",
      "notes": "Officiellt: 100 entré + 120 Glacier-linbana + 20 parkbuss (=240 CNY) + 80 CNY marginal för Trip.com-paket/jackhyra. Plan B: Spruce Meadow!",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Jade+Dragon+Snow+Mountain+%26+Blue+Moon+Valley%2C+Lijiang%2C+China"
    },
    {
      "id": "act-23",
      "region": "Shangri-La",
      "priority": 1,
      "name": "Songzanlin-klostret (Lilla Potalapalatset)",
      "friendIncluded": true,
      "entryCny": 90.0,
      "extraCny": 0.0,
      "studentDiscount": "Eventuellt 50%",
      "notes": "Ca 90 CNY inkl. obligatorisk pendelbuss mellan biljettcentret och klostret.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Songzanlin-klostret+%28Lilla+Potalapalatset%29%2C+Shangri-La%2C+China"
    },
    {
      "id": "act-24",
      "region": "Shangri-La",
      "priority": 2,
      "name": "Pudacuo National Park",
      "friendIncluded": true,
      "entryCny": 138.0,
      "extraCny": 0.0,
      "studentDiscount": "Eventuellt 50%",
      "notes": "138 CNY inkl. parkbuss. Förboka 7 dagar innan kl. 08:00 Pekingtid.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Pudacuo+National+Park%2C+Shangri-La%2C+China"
    },
    {
      "id": "act-25",
      "region": "Shangri-La",
      "priority": 3,
      "name": "Dukezong Old Town & Stora bönehjulet",
      "friendIncluded": true,
      "entryCny": 0.0,
      "extraCny": 0.0,
      "studentDiscount": "Gratis",
      "notes": "Gratis! Promenera upp till Guishan-templet i skymningen.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dukezong+Old+Town+%26+Stora+b%C3%B6nehjulet%2C+Shangri-La%2C+China"
    },
    {
      "id": "act-26",
      "region": "Kunming",
      "priority": 1,
      "name": "Shilin – Stone Forest (Dag 29)",
      "friendIncluded": true,
      "entryCny": 130.0,
      "extraCny": 25.0,
      "studentDiscount": "Eventuellt 50%",
      "notes": "130 CNY entré + 25 CNY elbil. Heldagsutflykt från Kunming utan väskor (tåg Kunming South → Shilin West 20 min + buss/taxi).",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Shilin+%E2%80%93+Stone+Forest+%28valfri+bonus+Dag+29%29%2C+Kunming%2C+China"
    },
    {
      "id": "act-27",
      "region": "Kunming",
      "priority": 2,
      "name": "Green Lake Park (Cuihu)",
      "friendIncluded": true,
      "entryCny": 0.0,
      "extraCny": 0.0,
      "studentDiscount": "Gratis",
      "notes": "Avslappnad stadspark mitt i Kunming.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Green+Lake+Park+%28Cuihu%29%2C+Kunming%2C+China"
    }
  ],
  "budget": {
    "hotels": [
      {
        "id": "htl-1",
        "label": "Beijing (12–17 jun)",
        "twinNightCny": 450.0,
        "nights": 5,
        "friendIncluded": false
      },
      {
        "id": "htl-2",
        "label": "Xi'an (17–20 jun)",
        "twinNightCny": 270.0,
        "nights": 3,
        "friendIncluded": false
      },
      {
        "id": "htl-3",
        "label": "Chengdu (20–26 jun)",
        "twinNightCny": 260.0,
        "nights": 6,
        "friendIncluded": false
      },
      {
        "id": "htl-4",
        "label": "Emeishan (26–28 jun)",
        "twinNightCny": 250.0,
        "nights": 2,
        "friendIncluded": false
      },
      {
        "id": "htl-5",
        "label": "Chongqing – Natt 1 (28–29 jun)",
        "twinNightCny": 270.0,
        "nights": 1,
        "friendIncluded": false
      },
      {
        "id": "htl-6",
        "label": "Chongqing – Natt 2 (29–30 jun)",
        "twinNightCny": 270.0,
        "nights": 1,
        "friendIncluded": true
      },
      {
        "id": "htl-7",
        "label": "Dali (30 jun–4 jul)",
        "twinNightCny": 320.0,
        "nights": 4,
        "friendIncluded": true
      },
      {
        "id": "htl-8",
        "label": "Lijiang (4–6 jul)",
        "twinNightCny": 320.0,
        "nights": 2,
        "friendIncluded": true
      },
      {
        "id": "htl-9",
        "label": "Shangri-La (6–9 jul)",
        "twinNightCny": 350.0,
        "nights": 3,
        "friendIncluded": true
      },
      {
        "id": "htl-10",
        "label": "Kunming (9–11 jul)",
        "twinNightCny": 260.0,
        "nights": 2,
        "friendIncluded": true
      }
    ],
    "domesticTransport": [
      {
        "id": "trn-1",
        "route": "Beijing West → Xi'an North",
        "mode": "Snabbtåg (G, ~4,5h)",
        "friendIncluded": false,
        "priceCny": 520.0
      },
      {
        "id": "trn-2",
        "route": "Xi'an North → Chengdu East",
        "mode": "Snabbtåg (G/D, ~3,5–4h)",
        "friendIncluded": false,
        "priceCny": 270.0
      },
      {
        "id": "trn-3",
        "route": "Chengdu ↔ Sanxingdui (t/r)",
        "mode": "Regionaltåg till Guanghan North (18 min/väg)",
        "friendIncluded": false,
        "priceCny": 46.0
      },
      {
        "id": "trn-4",
        "route": "Chengdu ↔ Dujiangyan & Mt Qingcheng (2× t/r)",
        "mode": "Pendeltåg från Xipu (25–30 min/väg)",
        "friendIncluded": false,
        "priceCny": 70.0
      },
      {
        "id": "trn-5",
        "route": "Chengdu East → Leshan → Emeishan",
        "mode": "Snabbtåg (45 min + 15 min)",
        "friendIncluded": false,
        "priceCny": 75.0
      },
      {
        "id": "trn-6",
        "route": "Emeishan → Chongqing West",
        "mode": "Snabbtåg via Chengdu East (~3,5–4,5h)",
        "friendIncluded": false,
        "priceCny": 230.0
      },
      {
        "id": "trn-7",
        "route": "Chongqing → Dali",
        "mode": "Direkttåg (G/D, ~7h15–7h25; ~2 avg./dag)",
        "friendIncluded": true,
        "priceCny": 540.0
      },
      {
        "id": "trn-8",
        "route": "Dali → Lijiang",
        "mode": "Snabbtåg (C, ~2h)",
        "friendIncluded": true,
        "priceCny": 80.0
      },
      {
        "id": "trn-8b",
        "route": "Lijiang → Shangri-La",
        "mode": "Direktsnabbtåg (C, ~1h 15m; ersätter TLG-bil)",
        "friendIncluded": true,
        "priceCny": 65.0
      },
      {
        "id": "trn-9",
        "route": "Shangri-La → Kunming",
        "mode": "Snabbtåg (C, ~5h)",
        "friendIncluded": true,
        "priceCny": 260.0
      },
      {
        "id": "trn-10",
        "route": "Kunming ↔ Shilin (t/r)",
        "mode": "Snabbtåg Kunming South → Shilin West (~20 min/väg)",
        "friendIncluded": true,
        "priceCny": 40.0
      }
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
        "isArlandaTransfer": false,
        "note": "VaccinDirekt saknas i Luleå – kolla lokalt pris. Dos 3 efter 6 mån (+~700 kr) kan tas före el. efter."
      },
      {
        "id": "pre-2",
        "name": "eSIM + Backup-eSIM (ej LetsVPN!)",
        "details": "30-dgr resp. 15-dgr Kina/HK-eSIM (Trip.com/3HK) + extra backup-eSIM (LetsVPN nedstängt i Kina apr 2026)",
        "type": "Pre-travel",
        "mainSek": 350.0,
        "friendSek": 230.0,
        "cnyFixed": null,
        "includeInPaymentFee": false,
        "isArlandaTransfer": false,
        "note": "3HK kräver pass-registrering (Real-Name); testa innan!"
      },
      {
        "id": "pre-3",
        "name": "Reseapotek & småprylar hemifrån",
        "details": "Dimor, Resorb, Compeed, plåster, SPF-lotion, roll-on myggmedel, drybags, solkeps, vattenflaska, paraply",
        "type": "Pre-travel",
        "mainSek": 950.0,
        "friendSek": 750.0,
        "cnyFixed": null,
        "includeInPaymentFee": false,
        "isArlandaTransfer": false,
        "note": "Exkl. större utrustning (ryggsäck/skor/jacka)"
      },
      {
        "id": "pre-4",
        "name": "Studentkort (ISIC – borttagen)",
        "details": "ISIC nekas oftast i Kina; testa gratis LTU-studentkort + engelskt studieintyg istället",
        "type": "Pre-travel",
        "mainSek": 0.0,
        "friendSek": 0.0,
        "cnyFixed": null,
        "includeInPaymentFee": false,
        "isArlandaTransfer": false,
        "note": "Sparar 175 kr/pers"
      },
      {
        "id": "pre-5",
        "name": "3C-märkt Powerbank (köps i Kina)",
        "details": "Xiaomi/Anker 10–20 000 mAh med 3C-logga (~130 CNY) – köps i Beijing (huvudgrupp) resp. Chongqing (kompis)",
        "type": "Pre-travel",
        "mainSek": 208.0,
        "friendSek": 208.0,
        "cnyFixed": 130,
        "includeInPaymentFee": true,
        "isArlandaTransfer": false,
        "note": "Krav på alla kinesiska inrikesflyg (även transfer inrikes!)"
      },
      {
        "id": "pre-6",
        "name": "Reseförsäkring (höghöjdstillägg)",
        "details": "Eventuellt tillägg över 3 000–4 500 möh (kolla er hemförsäkring först)",
        "type": "Pre-travel",
        "mainSek": 450.0,
        "friendSek": 450.0,
        "cnyFixed": null,
        "includeInPaymentFee": false,
        "isArlandaTransfer": false,
        "note": "Kolla skriftligt! Många hemförsäkringar har tak 3 600–4 000 m."
      },
      {
        "id": "pre-7",
        "name": "Anslutning till Arlanda (SJ-tåg Östersund)",
        "details": "Tåg Östersund C ↔ Arlanda C (~5h, 15% studentrabatt) – ändra belopp i blå cell/simulator vid behov",
        "type": "Pre-travel",
        "mainSek": 0.0,
        "friendSek": 0.0,
        "cnyFixed": null,
        "includeInPaymentFee": false,
        "isArlandaTransfer": true,
        "note": "Individuell post: SJ-tåg Östersund↔ARN ~700–1 200 kr t/r (ryms i 4 078 kr-bufferten; mycket billigare än OSD-flyg/Trondheim!)"
      },
      {
        "id": "pre-8",
        "name": "Tvätt under resan",
        "details": "Hotelltvättmaskiner / torktumlare under 30 resp. 13 dagar i Kina",
        "type": "Löpande",
        "mainSek": 300.0,
        "friendSek": 150.0,
        "cnyFixed": null,
        "includeInPaymentFee": true,
        "isArlandaTransfer": false,
        "note": "Tvätta var 5–6:e dag på hotellet"
      },
      {
        "id": "pre-9",
        "name": "Höghöjdsförberedelse (ev. Diamox)",
        "details": "Ev. läkarbesök/recept Diamox (startas 4 jul) + max 1 syrgasburk för 4 506 m",
        "type": "Löpande",
        "mainSek": 350.0,
        "friendSek": 350.0,
        "cnyFixed": null,
        "includeInPaymentFee": true,
        "isArlandaTransfer": false,
        "note": "Syrgasburkar hjälper ej mot AMS & är totalförbjudna på tåg!"
      }
    ]
  },
  "checklist": [
    {
      "id": "chk-1",
      "category": "1. Dokument & Hälsa",
      "task": "Vaccination – Dos 1 Twinrix",
      "appliesTo": "Alla",
      "details": "Starta Twinrix (Hepatit A+B) + Tyfoid i god tid – kolla även grundskydd (stelkramp/difteri, polio, MPR) och lokal mottagning i Luleå (VaccinDirekt finns ej där).",
      "deadline": "Dec 2026 – Apr 2027",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-2",
      "category": "1. Dokument & Hälsa",
      "task": "Passgiltighet",
      "appliesTo": "Alla",
      "details": "Kinas lagkrav vid visumfritt är giltighet under vistelsen, men flera flygbolag kräver 6 månader – se till att passen är hela & giltiga minst till jan 2028.",
      "deadline": "Mars 2027",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-3",
      "category": "1. Dokument & Hälsa",
      "task": "Visumfri inresa (≤30 dgr)",
      "appliesTo": "Alla",
      "details": "Svenska medborgare reser visumfritt i 30 dagar t.o.m. 31 dec 2028. Dubbelkolla gällande regler på UD/Sweden Abroad 1 månad före avresa.",
      "deadline": "Maj 2027",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-4",
      "category": "1. Dokument & Hälsa",
      "task": "Reseförsäkring (>4 500 möh)",
      "appliesTo": "Alla",
      "details": "Verifiera SKRIFTLIGT med hemförsäkringen att 4 680 möh (Jade Dragon) & evakuering ingår (många har tak vid 3 600–4 000 m), annars teckna tillägg.",
      "deadline": "April 2027",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-5",
      "category": "1. Dokument & Hälsa",
      "task": "Studentintyg & höjdsjukerecept (Diamox)",
      "appliesTo": "Alla",
      "details": "Skippa ISIC (nekas oftast) – ta med gratis LTU-kort + engelskt studieintyg. Kontakta resemedicinsk klinik för ev. Diamox + engelskt läkarintyg för tullen.",
      "deadline": "Maj 2027",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-6",
      "category": "2. Flyg & Hotell",
      "task": "Boka internationella Open-jaw-flyg",
      "appliesTo": "Alla",
      "details": "Huvudgrupp: Open-jaw ARN → BJS (11 jun, landa 12 jun!) & KMG → ARN (11 jul) inkl. väska. Bevaka Air China (airchina.se / Trip.com) & China Southern! Kompis: ARN → CKG (28 jun) & KMG → ARN (11 jul).",
      "deadline": "Jan–Apr 2027",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-7",
      "category": "2. Flyg & Hotell",
      "task": "Boka SJ-tåg Östersund C ↔ Arlanda C",
      "appliesTo": "Alla",
      "details": "Boka SJ-tåg t/r från Östersund (~5h, välj Student för 15 % rabatt) så fort biljetterna släpps – mycket billigare än flyg från OSD eller Trondheim (TRD).",
      "deadline": "Mar–Apr 2027",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-8",
      "category": "2. Flyg & Hotell",
      "task": "Boka utlänningsvänliga 3★ hotell",
      "appliesTo": "Alla",
      "details": "Boka utlänningsvänliga 3★ kedjor (Hanting, Home Inn – undvik 7 Days Inn; Ji Hotel är dyrare) via Trip.com med filtret \"Accepts Foreigners\". Välj 3-bäddsrum under de 17 nätter ni är 3 pers!",
      "deadline": "Apr–Maj 2027",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-9",
      "category": "3. Ekonomi & Kort",
      "task": "Revolut / Wise resekort",
      "appliesTo": "Alla",
      "details": "Skaffa avgiftsfritt kort (0% valutapåslag). Växla till CNY på VARDAGAR (Revolut har 1% helgpåslag!) och håll köp i Alipay/WeChat ≤200 CNY.",
      "deadline": "Maj 2027",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-10",
      "category": "3. Ekonomi & Kort",
      "task": "Alipay & WeChat Pay (2 kort)",
      "appliesTo": "Alla",
      "details": "Registrera båda apparna i Sverige, slutför PASSVERIFIERING (kan ta 24h) och koppla två olika bankkort (huvudkort + backup).",
      "deadline": "Maj 2027",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-11",
      "category": "3. Ekonomi & Kort",
      "task": "Nödkontanter vid ankomst",
      "appliesTo": "Alla",
      "details": "Ta ut 300–500 CNY i bankomat på flygplatsen som reserv ifall kort/mobil strular.",
      "deadline": "12 jun / 29 jun",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-12",
      "category": "4. Appar & Teknik",
      "task": "eSIM + Backup-eSIM (EJ LetsVPN!)",
      "appliesTo": "Alla",
      "details": "Köp Kina/HK-roaming-eSIM via Trip.com eller 3HK (3HK kräver passbaserad Real-Name Registration) + extra backup-eSIM. OBS: LetsVPN stängde i Kina april 2026!",
      "deadline": "1 vecka innan",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-13",
      "category": "4. Appar & Teknik",
      "task": "Kartor, Tåg & Översättning",
      "appliesTo": "Alla",
      "details": "Ladda ner Railway12306 (slutför PASSVERIFIERING före 2 jun!), Amap (engelska) / Apple Maps, DeepL, Pleco samt aktivera DiDi i Alipay.",
      "deadline": "Maj 2027",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-14",
      "category": "4. Appar & Teknik",
      "task": "Offline-kopior & hotelladresser",
      "appliesTo": "Alla",
      "details": "Spara PDF + papperskopia på pass och alla hotelladresser PÅ KINESISKA för enkel visning i taxi.",
      "deadline": "1 vecka innan",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-15",
      "category": "5. Biljettsläpp",
      "task": "Tåg: Beijing → Xi'an (17 jun)",
      "appliesTo": "Huvudgrupp",
      "details": "Boka i Railway12306 exakt 15 dagar före avresa.",
      "deadline": "2027-06-02",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-16",
      "category": "5. Biljettsläpp",
      "task": "Tåg: Xi'an → Chengdu (20 jun)",
      "appliesTo": "Huvudgrupp",
      "details": "Boka i Railway12306 exakt 15 dagar före avresa.",
      "deadline": "2027-06-05",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-17",
      "category": "5. Biljettsläpp",
      "task": "Chengdu Panda Base (21 jun)",
      "appliesTo": "Huvudgrupp",
      "details": "Förboka morgonslot (07:30) exakt 14 dagar före besöket.",
      "deadline": "2027-06-07",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-18",
      "category": "5. Biljettsläpp",
      "task": "Förbjudna staden (15 jun)",
      "appliesTo": "Huvudgrupp",
      "details": "KRITISKT: Släpps 7 dgr innan kl. 14:00 svensk tid (20:00 CN). Lägg in allas passnummer i förväg – slut på minuter!",
      "deadline": "2027-06-08 14:00 CEST",
      "timezone": "CEST",
      "defaultDone": false
    },
    {
      "id": "chk-19",
      "category": "5. Biljettsläpp",
      "task": "Himmelska fridens torg (15 jun)",
      "appliesTo": "Huvudgrupp",
      "details": "Gratis, men kräver förbokning 1–7 dagar innan via WeChat-miniapp.",
      "deadline": "2027-06-09",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-20",
      "category": "5. Biljettsläpp",
      "task": "Digital China Arrival Card",
      "appliesTo": "Huvudgrupp",
      "details": "Valfritt men smidigt: fyll i GRATIS online (s.nia.gov.cn / app NIA 12367) 24–72h före ankomst. Akta er för betalda bluffsidor!",
      "deadline": "2027-06-09",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-21",
      "category": "5. Biljettsläpp",
      "task": "Mount Emei – Golden Summit (27 jun)",
      "appliesTo": "Huvudgrupp",
      "details": "Max 8 000 pers/dag (söndag = maxkö!) – förboka 1:a morgonslot 15 dgr innan. OBS: Sätt larm – detta är er ANKOMSTDAG i Beijing!",
      "deadline": "2027-06-12 (CN tid!)",
      "timezone": "CN",
      "defaultDone": false
    },
    {
      "id": "chk-22",
      "category": "5. Biljettsläpp",
      "task": "Tåg: Chongqing → Dali (30 jun)",
      "appliesTo": "Alla",
      "details": "KRITISKT: Endast ~2 direkttåg/dag (~06:41 & ~13:30) – boka exakt 15 dgr innan! OBS: Krockar med Förbjudna staden – sätt larm!",
      "deadline": "2027-06-15 (CN tid!)",
      "timezone": "CN",
      "defaultDone": false
    },
    {
      "id": "chk-23",
      "category": "5. Biljettsläpp",
      "task": "Sanxingdui Museum (22 jun)",
      "appliesTo": "Huvudgrupp",
      "details": "KRITISKT: Släpps exakt 5 dgr innan kl. 20:00 KINESISK tid (ni är i Kina / resdag till Xi'an!) – tar slut på sekunder!",
      "deadline": "2027-06-17 20:00 CN",
      "timezone": "CN",
      "defaultDone": false
    },
    {
      "id": "chk-24",
      "category": "5. Biljettsläpp",
      "task": "Tåg: Shangri-La → Kunming (9 jul)",
      "appliesTo": "Alla",
      "details": "Boka direkttåg C-klass i Railway12306 exakt 15 dagar innan (under Dujiangyan-dagen).",
      "deadline": "2027-06-24 (CN tid)",
      "timezone": "CN",
      "defaultDone": false
    },
    {
      "id": "chk-25",
      "category": "5. Biljettsläpp",
      "task": "Tåg: Chengdu→Leshan→Emeishan + regionaltåg",
      "appliesTo": "Huvudgrupp",
      "details": "Boka Chengdu→Leshan & Leshan→Emeishan (26 jun) exakt 15 dgr innan = 11 jun (AVRESEDAGEN!). Boka även Sanxingdui/Dujiangyan/Qingcheng/Emeishan→Chongqing 3–15 dgr innan.",
      "deadline": "2027-06-07 – 06-13",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-26",
      "category": "5. Biljettsläpp",
      "task": "Terrakottaarmén (18 jun) & Jinshanling-shuttle (14 jun)",
      "appliesTo": "Huvudgrupp",
      "details": "Förboka Terrakottaarmén 3–7 dgr innan med passnummer. Förboka kommersiell måndagsshuttle till Jinshanling (statliga bussen går ej måndagar!).",
      "deadline": "2027-06-10 – 06-13",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-27",
      "category": "5. Biljettsläpp",
      "task": "Tåg: Dali→Lijiang (4 jul) & Yangtze Cableway (29 jun)",
      "appliesTo": "Huvudgrupp / Alla",
      "details": "Boka Dali→Lijiang i 12306 exakt 15 dgr innan (19 jun). Kolla underhållsdag & boka tidslucka för Yangtze Cableway (29 jun).",
      "deadline": "2027-06-19 (CN tid)",
      "timezone": "CN",
      "defaultDone": false
    },
    {
      "id": "chk-28",
      "category": "5. Biljettsläpp",
      "task": "Digital Arrival Card (Kompis) + 3C-powerbank",
      "appliesTo": "Kompis",
      "details": "Gratis online 24–72h före ankomst (s.nia.gov.cn). Ta EJ med svensk icke-3C-powerbank om flyget byter i Kina – köp 3C-powerbank i Chongqing!",
      "deadline": "2027-06-26 – 06-29",
      "timezone": "",
      "defaultDone": false
    },
    {
      "id": "chk-29",
      "category": "5. Biljettsläpp",
      "task": "Jade Dragon Glacier-linbana (5 jul)",
      "appliesTo": "Alla",
      "details": "KRITISKT: Släpps exakt 7 dgr innan kl. 20:00 CN (när ni är i Chongqing!). Boka tidigaste morgonslot via Trip.com eller Lijiang-hotellet (WeChat krånglar).",
      "deadline": "2027-06-28 20:00 CN",
      "timezone": "CN",
      "defaultDone": false
    },
    {
      "id": "chk-30",
      "category": "5. Biljettsläpp",
      "task": "Pudacuo National Park (8 jul)",
      "appliesTo": "Alla",
      "details": "Förboka entré + parkbuss 7 dagar innan via Trip.com eller WeChat (morgonen i Dali).",
      "deadline": "2027-07-01 (CN tid)",
      "timezone": "CN",
      "defaultDone": false
    }
  ],
  "packlist": [
    {
      "id": "pck-1",
      "category": "Väskor",
      "item": "45–55 L ryggsäck / smidig kabinväska",
      "priority": "Måste",
      "tips": "Kinesiska snabbtåg har maxgräns 20 kg och L+B+H ≤ 130 cm. Kullersten och trappor i gamla städer gör lätt packning guld värd.",
      "defaultStatus": "Ej packad"
    },
    {
      "id": "pck-2",
      "category": "Väskor",
      "item": "Dagsryggsäck (20–25 L)",
      "priority": "Måste",
      "tips": "För Jinshanling, bergsvandringar och dagsturer. Gärna med regnskydd.",
      "defaultStatus": "Ej packad"
    },
    {
      "id": "pck-3",
      "category": "Dokument",
      "item": "Slitstarkt passfodral + penna",
      "priority": "Måste",
      "tips": "Ditt fysiska pass skannas dagligen som tågbiljett, entré och hotell-ID – håll det skyddat mot regn och svett.",
      "defaultStatus": "Ej packad"
    },
    {
      "id": "pck-4",
      "category": "Kläder – Värme",
      "item": "Funktionskläder (syntet/merino)",
      "priority": "Måste",
      "tips": "32–36°C och hög luftfuktighet i Beijing, Xi'an, Chengdu och Chongqing – välj snabbtorkande plagg som lätt går att handtvätta.",
      "defaultStatus": "Ej packad"
    },
    {
      "id": "pck-5",
      "category": "Kläder – Skor",
      "item": "Ventilerande trailrunners / sköna sneakers",
      "priority": "Måste",
      "tips": "Lätta skor med bra grepp för 20 000+ steg/dag på muren, stadsgator och bergsstigar.",
      "defaultStatus": "Ej packad"
    },
    {
      "id": "pck-6",
      "category": "Kläder – Regn",
      "item": "Kompakt regn- & UV-paraply",
      "priority": "Måste",
      "tips": "I varmt monsunregn i Sichuan och Yunnan blir regnjacka snabbt för svettig – ett litet paraply skyddar mot både skyfall och sol.",
      "defaultStatus": "Ej packad"
    },
    {
      "id": "pck-7",
      "category": "Kläder – Berg",
      "item": "Tunn skaljacka + fleece / tunn dunjacka",
      "priority": "Måste",
      "tips": "För kylig blåst på Mount Emei (3 079 m) och svala kvällar i Shangri-La (3 280 m).",
      "defaultStatus": "Ej packad"
    },
    {
      "id": "pck-8",
      "category": "Kläder – Höjd",
      "item": "Mössa, tunna vantar & tunt underställ",
      "priority": "Måste",
      "tips": "På Jade Dragon Snow Mountain (4 506–4 680 m) kan temperaturen krypa ner runt nollan även i juli.",
      "defaultStatus": "Ej packad"
    },
    {
      "id": "pck-9",
      "category": "Kläder – Tvätt",
      "item": "Tvättblad (rese-tvättmedel) & tvättpåse",
      "priority": "Måste",
      "tips": "Packa för ca 7–8 dagar och tvätta regelbundet på hotellen.",
      "defaultStatus": "Ej packad"
    },
    {
      "id": "pck-10",
      "category": "Teknik",
      "item": "3C/CCC-märkt Powerbank (10–20 000 mAh)",
      "priority": "KRITISKT",
      "tips": "Kinesiska inrikesflyg (även anslutningar i Kina!) kräver 3C/CCC-märkt powerbank. Köp Xiaomi/Anker i Beijing (huvudgrupp) resp. Chongqing (kompis, ~130 CNY).",
      "defaultStatus": "Köps i Kina"
    },
    {
      "id": "pck-11",
      "category": "Teknik",
      "item": "Reseadapter (Type A/I) + multi-USB-laddare",
      "priority": "Måste",
      "tips": "Många hotell har universaluttag, men adapter och grenladdare säkerställer laddning av flera mobiler samtidigt.",
      "defaultStatus": "Ej packad"
    },
    {
      "id": "pck-12",
      "category": "Teknik",
      "item": "Brusreducerande hörlurar",
      "priority": "Bra att ha",
      "tips": "Guld värt på långflyg och 4–7h tågresor.",
      "defaultStatus": "Ej packad"
    },
    {
      "id": "pck-13",
      "category": "Apotek",
      "item": "Toalettpapper & ficknäsdukar",
      "priority": "Måste",
      "tips": "Saknas ofta på offentliga toaletter – ha alltid ett paket i dagsryggsäcken.",
      "defaultStatus": "Ej packad"
    },
    {
      "id": "pck-14",
      "category": "Apotek",
      "item": "Handsprit & våtservetter",
      "priority": "Måste",
      "tips": "Smidigt vid streetfood och utflykter.",
      "defaultStatus": "Ej packad"
    },
    {
      "id": "pck-15",
      "category": "Apotek",
      "item": "Magmedicin (Dimor/Imodium) & Resorb",
      "priority": "Måste",
      "tips": "För stark/oljig Sichuan-mat och vätskeförlust i junivärmen.",
      "defaultStatus": "Ej packad"
    },
    {
      "id": "pck-16",
      "category": "Apotek",
      "item": "Höjdsjukemedicin (ev. Diamox) & åksjuketabletter",
      "priority": "Viktigt",
      "tips": "För 3 280–4 680 möh i Yunnan (Diamox startas 24h före = 4 jul) & slingriga vägar. OBS: Syrgasburkar är totalförbjudna på tåg!",
      "defaultStatus": "Ej packad"
    },
    {
      "id": "pck-17",
      "category": "Apotek",
      "item": "Skavsårsplåster (Compeed), vanliga plåster, sårtvätt & värktabletter",
      "priority": "Måste",
      "tips": "För långa vandringsdagar och eventuell höjdhuvudvärk.",
      "defaultStatus": "Ej packad"
    },
    {
      "id": "pck-18",
      "category": "Skydd",
      "item": "Solkräm SPF 50 (lotion, ej spray), läppbalsam SPF & solglasögon",
      "priority": "Måste",
      "tips": "Extremt stark UV på hög höjd i Yunnan. Packa som LOTION – spray/aerosoler har 150 ml-gräns på kinesiska tåg!",
      "defaultStatus": "Ej packad"
    },
    {
      "id": "pck-19",
      "category": "Skydd",
      "item": "Myggmedel (DEET / Icaridin som roll-on/pump, ej aerosol)",
      "priority": "Viktigt",
      "tips": "För fuktiga kvällar i Sichuan & Yunnan. Undvik aerosol-spray p.g.a. tågkontrollens 150 ml-gräns.",
      "defaultStatus": "Ej packad"
    },
    {
      "id": "pck-20",
      "category": "Sömn",
      "item": "Öronproppar & sovmask",
      "priority": "Viktigt",
      "tips": "För god sömn vid delade hotellrum och tidiga avgångar.",
      "defaultStatus": "Ej packad"
    },
    {
      "id": "pck-21",
      "category": "Kläder – Skor",
      "item": "Extra par skor (lätta sandaler/Tevas el. sneakers) + extra strumpor",
      "priority": "Måste",
      "tips": "Dyngsura trailrunners efter monsunskyfall i Sichuan/Yunnan torkar INTE över natten i 80% luftfuktighet!",
      "defaultStatus": "Ej packad"
    },
    {
      "id": "pck-22",
      "category": "Väskor",
      "item": "Vattentäta packpåsar / drybags (el. rejäla Ziploc)",
      "priority": "Måste",
      "tips": "Vanliga ryggsäcksöverdrag läcker in via ryggpanelen i skyfall – skydda pass, elektronik & kläder inuti väskan.",
      "defaultStatus": "Ej packad"
    },
    {
      "id": "pck-23",
      "category": "Skydd",
      "item": "Solkeps / solhatt",
      "priority": "Måste",
      "tips": "Paraply funkar dåligt i blåst/trappor på Jinshanling och vid cykling på Xi'ans mur & Erhai-sjön.",
      "defaultStatus": "Ej packad"
    },
    {
      "id": "pck-24",
      "category": "Utrustning",
      "item": "Återanvändbar vattenflaska (0,75–1 L)",
      "priority": "Måste",
      "tips": "Gratis dricksvatten/varmvattenautomater finns överallt på tåg, stationer & hotell – guld värt i 35°C & på 3 280 möh.",
      "defaultStatus": "Ej packad"
    },
    {
      "id": "pck-25",
      "category": "Dokument",
      "item": "Receptkopia + engelskt läkarintyg (för ev. Diamox)",
      "priority": "Viktigt",
      "tips": "Ha receptbelagd medicin i originalask med generiskt namn (acetazolamide) i handbagaget genom kinesisk tull.",
      "defaultStatus": "Ej packad"
    }
  ],
  "taxiCards": [
    { "day": 1,  "city": "Beijing",    "label": "Beijing Capital Airport (PEK)", "cn": "北京首都国际机场", "pinyin": "Běijīng Shǒudū Guójì Jīchǎng" },
    { "day": 2,  "city": "Beijing",    "label": "Shichahai / Drum & Bell Tower", "cn": "什刹海 / 鼓楼", "pinyin": "Shíchàhǎi / Gǔlóu" },
    { "day": 3,  "city": "Beijing",    "label": "Jinshanling Great Wall", "cn": "金山岭长城", "pinyin": "Jīnshānlǐng Chángchéng" },
    { "day": 4,  "city": "Beijing",    "label": "Förbjudna staden (Meridian Gate / Donghuamen)", "cn": "故宫博物院（午门 / 东华门）", "pinyin": "Gùgōng Bówùyuàn (Wǔmén / Dōnghuámén)" },
    { "day": 5,  "city": "Beijing",    "label": "Himmelens tempel", "cn": "天坛公园", "pinyin": "Tiāntán Gōngyuán" },
    { "day": 5,  "city": "Beijing",    "label": "Sommarpalatset", "cn": "颐和园", "pinyin": "Yíhéyuán" },
    { "day": 6,  "city": "Beijing",    "label": "Beijing West Railway Station", "cn": "北京西站", "pinyin": "Běijīng Xīzhàn" },
    { "day": 6,  "city": "Xi'an",      "label": "Xi'an North Railway Station", "cn": "西安北站", "pinyin": "Xī'ān Běizhàn" },
    { "day": 6,  "city": "Xi'an",      "label": "Muslimska kvarteren (Huimin Street)", "cn": "回民街 / 洒金桥", "pinyin": "Huímín Jiē / Sǎjīnqiáo" },
    { "day": 7,  "city": "Xi'an",      "label": "Terrakottaarmén", "cn": "秦始皇帝陵博物院（兵马俑）", "pinyin": "Qín Shǐhuángdì Líng Bówùyuàn (Bīngmǎyǒng)" },
    { "day": 8,  "city": "Xi'an",      "label": "Xi'an stadsmur (South Gate / Yongningmen)", "cn": "西安城墙（永宁门）", "pinyin": "Xī'ān Chéngqiáng (Yǒngníngmén)" },
    { "day": 8,  "city": "Xi'an",      "label": "Big Wild Goose Pagoda", "cn": "大雁塔 / 大唐不夜城", "pinyin": "Dàyàntǎ / Dàtáng Bùyèchéng" },
    { "day": 9,  "city": "Chengdu",    "label": "Chengdu East Railway Station", "cn": "成都东站", "pinyin": "Chéngdū Dōngzhàn" },
    { "day": 9,  "city": "Chengdu",    "label": "Jinli Old Street / Taikoo Li", "cn": "锦里古街 / 成都太古里", "pinyin": "Jǐnlǐ Gǔjiē / Chéngdū Tàigǔlǐ" },
    { "day": 10, "city": "Chengdu",    "label": "Chengdu Giant Panda Base", "cn": "成都大熊猫繁育研究基地", "pinyin": "Chéngdū Dàxióngmāo Fányù Yánjiū Jīdì" },
    { "day": 10, "city": "Chengdu",    "label": "People's Park (Renmin Gongyuan)", "cn": "成都人民公园", "pinyin": "Chéngdū Rénmín Gōngyuán" },
    { "day": 11, "city": "Chengdu",    "label": "Sanxingdui Museum", "cn": "三星堆博物馆", "pinyin": "Sānxīngduī Bówùyuàn" },
    { "day": 13, "city": "Chengdu",    "label": "Dujiangyan Irrigation System (Lidui Park)", "cn": "都江堰景区（离堆公园站）", "pinyin": "Dūjiāngyàn Jǐngqū (Líduī Gōngyuán Zhàn)" },
    { "day": 14, "city": "Chengdu",    "label": "Mount Qingcheng (Front Mountain)", "cn": "青城山景区（前山）", "pinyin": "Qīngchéngshān Jǐngqū (Qiánshān)" },
    { "day": 15, "city": "Emeishan",   "label": "Leshan Giant Buddha (Båtpiren / Entré)", "cn": "乐山大佛景区（游船码头）", "pinyin": "Lèshān Dàfó Jǐngqū (Yóuchuán Mǎtóu)" },
    { "day": 15, "city": "Emeishan",   "label": "Emeishan Railway Station", "cn": "峨眉山站", "pinyin": "Éméishān Zhàn" },
    { "day": 16, "city": "Emeishan",   "label": "Mount Emei – Golden Summit (Buss/Entré)", "cn": "峨眉山景区（黄湾游客中心 / 金顶）", "pinyin": "Éméishān Jǐngqū (Huángwān / Jīndǐng)" },
    { "day": 17, "city": "Chongqing",  "label": "Chongqing West Railway Station", "cn": "重庆西站", "pinyin": "Chóngqìng Xīzhàn" },
    { "day": 17, "city": "Chongqing",  "label": "Hongyadong / Qiansimen Bridge", "cn": "洪崖洞 / 千厮门大桥", "pinyin": "Hóngyádòng / Qiānsīmén Dàqiáo" },
    { "day": 18, "city": "Chongqing",  "label": "Chongqing Jiangbei Airport (CKG)", "cn": "重庆江北国际机场", "pinyin": "Chóngqìng Jiāngběi Guójì Jīchǎng" },
    { "day": 18, "city": "Chongqing",  "label": "Liziba Monorail / Ciqikou / Yangtze Cableway", "cn": "李子坝轻轨站 / 磁器口古镇 / 长江索道", "pinyin": "Lǐzibà / Cíqìkǒu / Chángjiāng Suǒdào" },
    { "day": 19, "city": "Dali",       "label": "Dali Old Town", "cn": "大理古城", "pinyin": "Dàlǐ Gǔchéng" },
    { "day": 20, "city": "Dali",       "label": "Erhai Lake (Caicun / Panxi S-kurvan)", "cn": "洱海生态廊道（才村码头 / 磻溪S弯）", "pinyin": "Ěrhǎi Shēngtài Lángdào (Cáicūn / Pánxī)" },
    { "day": 21, "city": "Dali",       "label": "De Tre Pagoderna / Cangshan-linbanan", "cn": "崇圣寺三塔 / 苍山索道", "pinyin": "Chóngshèngsì Sāntǎ / Cāngshān Suǒdào" },
    { "day": 22, "city": "Dali",       "label": "Xizhou Ancient Town", "cn": "喜洲古镇", "pinyin": "Xǐzhōu Gǔzhèn" },
    { "day": 23, "city": "Lijiang",    "label": "Lijiang Old Town / Black Dragon Pool", "cn": "丽江古城 / 黑龙潭公园", "pinyin": "Lìjiāng Gǔchéng / Hēilóngtán" },
    { "day": 24, "city": "Lijiang",    "label": "Jade Dragon Snow Mountain (Glacier Park)", "cn": "玉龙雪山（冰川公园大索道 / 蓝月谷）", "pinyin": "Yùlóng Xuěshān (Bīngchuān Suǒdào)" },
    { "day": 25, "city": "Shangri-La", "label": "Lijiang Railway Station", "cn": "丽江站", "pinyin": "Lìjiāng Zhàn" },
    { "day": 25, "city": "Shangri-La", "label": "Dukezong Old Town (Shangri-La)", "cn": "独克宗古城", "pinyin": "Dúkèzōng Gǔchéng" },
    { "day": 26, "city": "Shangri-La", "label": "Songzanlin Monastery / Napa Lake", "cn": "噶丹·松赞林寺 / 纳帕海", "pinyin": "Sōngzànlínsì / Nàpàhǎi" },
    { "day": 27, "city": "Shangri-La", "label": "Pudacuo National Park", "cn": "普达措国家公园", "pinyin": "Pǔdácuò Guójiā Gōngyuán" },
    { "day": 28, "city": "Kunming",    "label": "Shangri-La Railway Station", "cn": "香格里拉站", "pinyin": "Xiānggélǐlā Zhàn" },
    { "day": 28, "city": "Kunming",    "label": "Green Lake Park (Cuihu)", "cn": "昆明翠湖公园", "pinyin": "Kūnmíng Cuìhú Gōngyuán" },
    { "day": 29, "city": "Kunming",    "label": "Shilin Stone Forest", "cn": "石林风景区", "pinyin": "Shílín Fēngjǐngqū" },
    { "day": 30, "city": "Kunming",    "label": "Kunming Changshui Airport (KMG)", "cn": "昆明长水国际机场", "pinyin": "Kūnmíng Chángshuǐ Guójì Jīchǎng" }
  ],
  "bookings": {
    "note": "Platshållare för era bokningar. När ni bokar flyg/hotell i vår, be bara AI uppdatera fälten här i data.js så dyker hotellnamn och kinesiska taxiadresser upp automatiskt!",
    "hotels": [
      { "id": "bh-1",  "city": "Beijing",    "dates": "12–17 jun (5 n)", "status": "Ej bokat än", "hotelName": "", "chineseName": "", "chineseAddress": "", "bookingRef": "" },
      { "id": "bh-2",  "city": "Xi'an",      "dates": "17–20 jun (3 n)", "status": "Ej bokat än", "hotelName": "", "chineseName": "", "chineseAddress": "", "bookingRef": "" },
      { "id": "bh-3",  "city": "Chengdu",    "dates": "20–26 jun (6 n)", "status": "Ej bokat än", "hotelName": "", "chineseName": "", "chineseAddress": "", "bookingRef": "" },
      { "id": "bh-4",  "city": "Emeishan",   "dates": "26–28 jun (2 n)", "status": "Ej bokat än", "hotelName": "", "chineseName": "", "chineseAddress": "", "bookingRef": "" },
      { "id": "bh-5",  "city": "Chongqing",  "dates": "28–30 jun (2 n)", "status": "Ej bokat än", "hotelName": "", "chineseName": "", "chineseAddress": "", "bookingRef": "" },
      { "id": "bh-6",  "city": "Dali",       "dates": "30 jun–4 jul (4 n)", "status": "Ej bokat än", "hotelName": "", "chineseName": "", "chineseAddress": "", "bookingRef": "" },
      { "id": "bh-7",  "city": "Lijiang",    "dates": "4–6 jul (2 n)",   "status": "Ej bokat än", "hotelName": "", "chineseName": "", "chineseAddress": "", "bookingRef": "" },
      { "id": "bh-8",  "city": "Shangri-La", "dates": "6–9 jul (3 n)",   "status": "Ej bokat än", "hotelName": "", "chineseName": "", "chineseAddress": "", "bookingRef": "" },
      { "id": "bh-9",  "city": "Kunming",    "dates": "9–11 jul (2 n)",  "status": "Ej bokat än", "hotelName": "", "chineseName": "", "chineseAddress": "", "bookingRef": "" }
    ]
  },
  "elevationProfile": [
    { "day": 1,  "city": "Beijing",    "sleep": 43,   "peak": 43,   "peakLabel": "" },
    { "day": 2,  "city": "Beijing",    "sleep": 43,   "peak": 43,   "peakLabel": "" },
    { "day": 3,  "city": "Beijing",    "sleep": 43,   "peak": 700,  "peakLabel": "Jinshanling" },
    { "day": 4,  "city": "Beijing",    "sleep": 43,   "peak": 43,   "peakLabel": "" },
    { "day": 5,  "city": "Beijing",    "sleep": 43,   "peak": 43,   "peakLabel": "" },
    { "day": 6,  "city": "Xi'an",      "sleep": 405,  "peak": 405,  "peakLabel": "" },
    { "day": 7,  "city": "Xi'an",      "sleep": 405,  "peak": 405,  "peakLabel": "" },
    { "day": 8,  "city": "Xi'an",      "sleep": 405,  "peak": 405,  "peakLabel": "" },
    { "day": 9,  "city": "Chengdu",    "sleep": 500,  "peak": 500,  "peakLabel": "" },
    { "day": 10, "city": "Chengdu",    "sleep": 500,  "peak": 500,  "peakLabel": "" },
    { "day": 11, "city": "Chengdu",    "sleep": 500,  "peak": 500,  "peakLabel": "" },
    { "day": 12, "city": "Chengdu",    "sleep": 500,  "peak": 500,  "peakLabel": "" },
    { "day": 13, "city": "Chengdu",    "sleep": 500,  "peak": 730,  "peakLabel": "Dujiangyan" },
    { "day": 14, "city": "Chengdu",    "sleep": 500,  "peak": 1260, "peakLabel": "Mt Qingcheng" },
    { "day": 15, "city": "Emeishan",   "sleep": 500,  "peak": 500,  "peakLabel": "" },
    { "day": 16, "city": "Emeishan",   "sleep": 500,  "peak": 3079, "peakLabel": "Mt Emei Golden Summit (3 079 m)" },
    { "day": 17, "city": "Chongqing",  "sleep": 250,  "peak": 250,  "peakLabel": "" },
    { "day": 18, "city": "Chongqing",  "sleep": 250,  "peak": 250,  "peakLabel": "" },
    { "day": 19, "city": "Dali",       "sleep": 2000, "peak": 2000, "peakLabel": "Dali (2 000 m)" },
    { "day": 20, "city": "Dali",       "sleep": 2000, "peak": 2000, "peakLabel": "" },
    { "day": 21, "city": "Dali",       "sleep": 2000, "peak": 3900, "peakLabel": "Cangshan (upp till 3 900 m)" },
    { "day": 22, "city": "Dali",       "sleep": 2000, "peak": 2000, "peakLabel": "" },
    { "day": 23, "city": "Lijiang",    "sleep": 2400, "peak": 2400, "peakLabel": "Lijiang (2 400 m) • Ev. Diamox-start", "diamox": true },
    { "day": 24, "city": "Lijiang",    "sleep": 2400, "peak": 4680, "peakLabel": "Jade Dragon (4 680 m)", "diamox": true },
    { "day": 25, "city": "Shangri-La", "sleep": 3280, "peak": 3280, "peakLabel": "Shangri-La (3 280 m)", "diamox": true },
    { "day": 26, "city": "Shangri-La", "sleep": 3280, "peak": 3380, "peakLabel": "Songzanlin", "diamox": true },
    { "day": 27, "city": "Shangri-La", "sleep": 3280, "peak": 4100, "peakLabel": "Pudacuo (4 100 m)", "diamox": true },
    { "day": 28, "city": "Kunming",    "sleep": 1890, "peak": 1890, "peakLabel": "Kunming (1 890 m)" },
    { "day": 29, "city": "Kunming",    "sleep": 1890, "peak": 1890, "peakLabel": "Shilin (1 750 m)" },
    { "day": 30, "city": "Hemresa",    "sleep": 43,   "peak": 1890, "peakLabel": "" }
  ],
  "icsDeadlines": [
    { "id": "dl-1",  "title": "Kina 2027: Tåg Beijing → Xi'an släpps (17 jun)",          "startIso": "2027-06-02T09:00:00+02:00", "allDay": true,  "tzNote": "Svensk tid",      "appliesTo": "Huvudgrupp", "desc": "Boka snabbtåg Beijing West → Xi'an North i Railway12306 exakt 15 dagar före avresa (0 % avgift)." },
    { "id": "dl-2",  "title": "Kina 2027: Tåg Xi'an → Chengdu släpps (20 jun)",          "startIso": "2027-06-05T09:00:00+02:00", "allDay": true,  "tzNote": "Svensk tid",      "appliesTo": "Huvudgrupp", "desc": "Boka snabbtåg Xi'an North → Chengdu East i Railway12306 exakt 15 dagar före avresa." },
    { "id": "dl-3",  "title": "Kina 2027: Chengdu Panda Base morgonslot (21 jun)",       "startIso": "2027-06-07T09:00:00+02:00", "allDay": true,  "tzNote": "Svensk tid",      "appliesTo": "Huvudgrupp", "desc": "Förboka morgonslot (07:30) 14 dagar innan – begränsat antal platser. Boka även ev. regionaltåg." },
    { "id": "dl-4",  "title": "KRITISKT: Förbjudna staden släpps kl. 14:00 CEST (15 jun)", "startIso": "2027-06-08T14:00:00+02:00", "allDay": false, "tzNote": "14:00 CEST",      "appliesTo": "Huvudgrupp", "desc": "Släpps exakt 7 dgr innan kl. 14:00 svensk tid (20:00 CN). Ha allas passnummer inlagda i förväg – slut på minuter!" },
    { "id": "dl-5",  "title": "Kina 2027: Himmelska fridens torg & Digital Arrival Card", "startIso": "2027-06-09T10:00:00+02:00", "allDay": true,  "tzNote": "Svensk tid",      "appliesTo": "Huvudgrupp", "desc": "Boka gratis torgslot via WeChat + fyll i gratis Digital China Arrival Card (s.nia.gov.cn / NIA 12367)." },
    { "id": "dl-6",  "title": "Kina 2027: Terrakottaarmén & Jinshanling måndagsshuttle",  "startIso": "2027-06-11T09:00:00+02:00", "allDay": true,  "tzNote": "Avresedagen!",    "appliesTo": "Huvudgrupp", "desc": "Boka Chengdu→Leshan→Emeishan (15 dgr innan), Terrakottaarmén (passnr) & kommersiell måndagsshuttle till Jinshanling." },
    { "id": "dl-7",  "title": "KRITISKT: Mount Emei Golden Summit släpps (27 jun)",       "startIso": "2027-06-12T08:00:00+08:00", "allDay": false, "tzNote": "08:00 CN tid!",   "appliesTo": "Huvudgrupp", "desc": "Ankomstdagen i Beijing! Max 8 000 pers/dag (söndag) – boka första morgonslot 15 dagar innan." },
    { "id": "dl-8",  "title": "KRITISKT: Tåg Chongqing → Dali släpps (30 jun)",           "startIso": "2027-06-15T09:00:00+08:00", "allDay": false, "tzNote": "09:00 CN tid!",   "appliesTo": "Alla",       "desc": "Krockar med Förbjudna staden! Endast ~2 direkttåg/dag (~06:41 & ~13:30) – boka hela gänget i 12306 exakt 15 dgr innan." },
    { "id": "dl-9",  "title": "KRITISKT: Sanxingdui Museum släpps kl. 20:00 CN (22 jun)", "startIso": "2027-06-17T20:00:00+08:00", "allDay": false, "tzNote": "20:00 CN tid!",   "appliesTo": "Huvudgrupp", "desc": "Ni är i Kina (resdag Beijing→Xi'an)! Släpps exakt 5 dgr innan kl. 20:00 kinesisk tid – tar slut på sekunder!" },
    { "id": "dl-10", "title": "Kina 2027: Tåg Dali → Lijiang & Yangtze Cableway",         "startIso": "2027-06-19T09:00:00+08:00", "allDay": true,  "tzNote": "CN tid",          "appliesTo": "Alla",       "desc": "Boka Dali→Lijiang (4 jul) i Railway12306 + kolla driftstatus/tidslucka för Yangtze Cableway (29 jun)." },
    { "id": "dl-11", "title": "Kina 2027: Tåg Shangri-La → Kunming släpps (9 jul)",       "startIso": "2027-06-24T09:00:00+08:00", "allDay": true,  "tzNote": "CN tid",          "appliesTo": "Alla",       "desc": "Boka direkttåg C-klass Shangri-La → Kunming i Railway12306 exakt 15 dagar innan (under Dujiangyan-dagen)." },
    { "id": "dl-12", "title": "KRITISKT: Jade Dragon Glacier-linbana kl. 20:00 CN (5 jul)", "startIso": "2027-06-28T20:00:00+08:00", "allDay": false, "tzNote": "20:00 CN tid!",   "appliesTo": "Alla",       "desc": "Ni är i Chongqing! Släpps 7 dgr innan kl. 20:00 CN – boka tidig morgonslot via Trip.com eller Lijiang-hotellet." },
    { "id": "dl-13", "title": "Kina 2027: Pudacuo National Park släpps (8 jul)",          "startIso": "2027-07-01T08:00:00+08:00", "allDay": false, "tzNote": "08:00 CN tid",    "appliesTo": "Alla",       "desc": "Förboka entré + parkbuss 7 dagar innan via Trip.com eller WeChat (morgonen i Dali)." }
  ],
  "emergencyContacts": [
    { "label": "Polis (Kina)",                       "number": "110",             "note": "Akut polis i hela Kina" },
    { "label": "Ambulans (Kina)",                    "number": "120",             "note": "Akut sjukvård (alt. 999 i Beijing)" },
    { "label": "Brandkår (Kina)",                    "number": "119",             "note": "Brand / räddningstjänst" },
    { "label": "NIA Engelsk hjälplinje (24/7)",      "number": "12367",           "note": "Kinas immigrationsmyndighet – hjälp om hotell strular med utlänningsregistrering eller visumfrågor" },
    { "label": "Svenska ambassaden i Beijing",       "number": "+861085328300",   "note": "Konsulär hjälp vid t.ex. tappat pass eller kris" },
    { "label": "UD:s konsulära jour (24/7)",         "number": "+4684055005",     "note": "Svenska UD:s nödnummer dygnet runt" }
  ],
  "phraseCards": [
    { "category": "Mat",     "sv": "Inte starkt (milt)",             "cn": "不要辣",                       "pinyin": "Bú yào là" },
    { "category": "Mat",     "sv": "Lite starkt (lagom)",            "cn": "微辣",                         "pinyin": "Wēi là" },
    { "category": "Mat",     "sv": "Inga jordnötter (allergi)",      "cn": "我对花生过敏，不要放花生",     "pinyin": "Wǒ duì huāshēng guòmǐn, bú yào fàng huāshēng" },
    { "category": "Mat",     "sv": "Vegetariskt (inget kött)",       "cn": "我吃素，不要肉",               "pinyin": "Wǒ chī sù, bú yào ròu" },
    { "category": "Mat",     "sv": "Notan, tack!",                   "cn": "买单",                         "pinyin": "Mǎi dān" },
    { "category": "Mat",     "sv": "Kan vi dela notan (≤200 CNY)?",  "cn": "可以分开付款吗？",             "pinyin": "Kěyǐ fēnkāi fùkuǎn ma?" },
    { "category": "Praktiskt","sv": "Var ligger toaletten?",          "cn": "请问洗手间在哪里？",           "pinyin": "Qǐngwèn xǐshǒujiān zài nǎlǐ?" },
    { "category": "Praktiskt","sv": "Vi har bokat rum – här är passen","cn": "我们预订了房间，这是我们的护照","pinyin": "Wǒmen yùdìng le fángjiān, zhè shì wǒmen de hùzhào" },
    { "category": "Praktiskt","sv": "Lås in bagage / Bagageförvaring","cn": "请问行李寄存处在哪里？",       "pinyin": "Qǐngwèn xínglǐ jìcúnchù zài nǎlǐ?" },
    { "category": "Hälsa",   "sv": "Jag har höjdsjuka, behöver hjälp","cn": "我有高原反应，需要帮助",       "pinyin": "Wǒ yǒu gāoyuán fǎnyìng, xūyào bāngzhù" },
    { "category": "Hälsa",   "sv": "Kör mig till närmaste sjukhus",  "cn": "请带我去最近的医院",           "pinyin": "Qǐng dài wǒ qù zuìjìn de yīyuàn" }
  ]
};
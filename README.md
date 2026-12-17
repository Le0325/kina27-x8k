# Kina 2027 – Reseplan (Final-1.1)

Gemensam reseplan och offline-PWA för Kina **11 juni – 11 juli 2027** (`Beijing → Xi'an → Chengdu → Chongqing → Dali → Lijiang → Shangri-La → Kunming`).

- **Live:** https://le0325.github.io/kina27-x8k/
- **Status:** `Final-1.1` (100 % lokala resurser – inga externa CDN:er eller Google Fonts, fungerar offline och på kinesiska nät).

## Innehåll
- **Översikt:** Interaktiv ruttkarta (8 städer, 7 snabbtågssträckor, 6 stora utflykter) i 2-vägssynk med höjdprofilen (`43 m → 4 680 möh`), 8 stadsguider med 3-bildsgalleri och helskärms-lightbox, visum-/tåginfo samt direktlänkar.
- **Schema:** Dag-för-dag-tidslinje (Dag 0–30) grupperad per stad med markerade resdagar, snabbtågsbryggor, 2-vägs bokningsstatus (`Förboka` ↔ `Bokat`), sökning på svenska och kinesiska, Google Maps-länkar, 1-klickskopiering av kinesiska namn till Amap/DiDi, högkontrast-taxikort samt utskrifts-/PDF-läge med nödnummer.
- **Budget:** Komplett budget inkl. 10 % buffert för **Huvudgrupp (30 dgr)**, **Kompis (13 dgr)** och **Hela gänget**, med interaktiv växelkurs-, mat- och buffertsimulator samt vy-synkade detaljtabeller.
- **Checklista:** 25 punkter (hälsa, flyg, appar och samtliga 12306- och biljettsläpp med 1:1-koppling till Schema + 1-klicks `.ics`-kalenderexport), sparade lokalt i webbläsaren.
- **Verktyg:** Mörkt/ljust läge, offline-valutaomvandlare (`CNY ⇄ SEK` med 200 CNY-varning) och nödguide med peka-och-visa-fraser på kinesiska.

## Filer
- `data.js` – all resedata separerad från layouten (städer, dagar, utflykter, budget, checklista, taxikort och fraser).
- `index.html`, `styles.css`, `app.js` – gränssnitt och app-logik.
- `images/` – 29 lokalt cachade foton.
- `vendor/leaflet/` – lokalt hostad Leaflet för kartan.
- `manifest.json`, `sw.js`, `icon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` – PWA-stöd och offline-cache (`kina2027-pwa-v22`).

## Versioner & taggar
Utvecklingen fram till färdig version är taggad som betaversioner; framtida småfixar byggs vidare som uppdateringar till **Final** (`Final-1.1`, `Final-1.2`, …):

- **`Final-1.1`** *(v22)* – 1-klicks `.ics`-kalenderexport för alla 17 biljettsläpp (rätt tidszon & påminnelser), utskrifts-/PDF-läge (`@media print`) med nödnummer samt diskret markering på låsta resdagar i ihopfällt schema.
- **`Final`** *(v21)* – Slutversion: klickbara utflyktsdiamanter i översiktszoom, säker offline-fallback i Service Worker och 40–42 px mobil-tryckytor.
- **`beta-0.5`** *(v20)* – Full mobil-/ARIA-/datumgenomgång (rättade 12306-släpp 14 dgr före avresa, 0 px sidscroll, 25 synkade checklistepunkter, SW-timeout).
- **`beta-0.4`** *(v19)* – 29 lokala foton, 3-bildsgallerier, dagfoton i Schema och helskärms-lightbox.
- **`beta-0.3`** *(v18b)* – 2-vägssynkad Ruttkarta ↔ Höjdprofil, 2-vägsbokning, 2 separata rum som standard.
- **`beta-0.2`** *(v11)* – Redaktionell redesign utan emojis, öppen tidslinje, delad sida från Arlanda och taxikort.
- **`beta-0.1`** *(initial)* – Första fungerande PWA-prototypen.

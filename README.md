# Kina 2027 – Reseplan (Kina-säkrad Offline-PWA)

En ren, mobilanpassad reseapp byggd från `Kina - Reseplan 2027 (Uppdaterad 2026-12-14).xlsx` – helt utan blockerade Google Fonts och redo att köras offline i Kina.

## Öppna lokalt
Dubbelklicka på **`index.html`** – allt funkar direkt i webbläsaren (karta, rutter, taxi-kort, valutaomvandlare, `.ics`-export och `localStorage`).

## Struktur (AI-vänlig)
* **`data.js`** (+ speglad **`data.json`**) – **all resedata** (dagar, rutter, taxi-kort på kinesiska, höjdprofil, bokningsplatshållare, priser, biljettsläpp, nödnummer, checklista & packlista). Be bara en AI uppdatera `data.js` när ni bokar hotell eller ändrar något!
* **`index.html`** – sidstruktur, modaler & `noindex`-skydd.
* **`styles.css`** – design, färger och mobilmeny.
* **`app.js`** – Esri-karta, kartväxlare (Google/Apple/Amap), `.ics`-export, valutaomvandlare (`>200 CNY`-varnare), höjdgraf, live-budget & `localStorage`.
* **`manifest.json`**, **`sw.js`**, **`icon.svg`** – Offline-PWA så ni kan välja *"Lägg till på hemskärmen"* och köra utan nät i Kina.

## Publicera gratis för ert gäng (~5 personer)
### Rekommenderat: GitHub Pages + Offline-PWA (0 kr)
1. Skapa ett GitHub-repo med ett olistat namn (t.ex. `kina27-x8k`) och ladda upp alla filer i `Webb`-mappen.
2. Gå till *Settings → Pages → Deploy from branch (`main` / `/ (root)`)* – sidan blir live på ca 30 sekunder.
3. `<meta name="robots" content="noindex, nofollow">` håller sidan borta från Google.
4. **Viktigt före avresa:** Alla 5 öppnar länken en gång hemma i Sverige och väljer **"Lägg till på hemskärmen"** (iPhone: Dela → Lägg till på hemskärmen; Android: Meny → Installera app). Då laddar allt blixtsnabbt även offline i Kina!

### Alternativ (om ni vill ha inloggning för exakt 5 mejladresser)
Ladda upp samma mapp till **Cloudflare Pages** (gratis) och aktivera **Cloudflare Access** (gratis upp till 50 användare) med era 5 e-postadresser.

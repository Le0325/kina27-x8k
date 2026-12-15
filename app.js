// ============================================================================
// KINA 2027 – APP-LOGIK (Läser all data från window.TRIP_DATA i data.js)
// Innehåller: Offline-PWA, Esri-karta med riktiga rutter, Taxi-kort (中文),
// Kartväxlare (Google/Apple/Amap), .ics-export, CNY-omvandlare + 200-varnare,
// Offline Nöd- & Snabbguide, Höjdprofil-SVG, Live-budget & localStorage.
// ============================================================================

(function () {
  'use strict';

  const DATA = window.TRIP_DATA;
  if (!DATA) {
    document.body.innerHTML = '<p style="padding:32px;font-family:sans-serif">Kunde inte läsa <code>data.js</code>. Kontrollera att filen ligger i samma mapp som <code>index.html</code>.</p>';
    return;
  }

  const STORAGE_KEYS = {
    checklist: 'kina2027_checklist_v1',
    packlist:  'kina2027_packlist_v1',
    collapsed: 'kina2027_collapsed_days_v1',
    mapApp:    'kina2027_mapapp_v1',
    theme:     'kina2027_theme_v1',
  };

  // --- App-state ---
  const state = {
    activeTab: 'oversikt',
    mapApp: loadJson(STORAGE_KEYS.mapApp, 'google'), // 'google' | 'apple' | 'amap'
    // Schedule filters
    scheduleCity: 'Alla',
    scheduleTraveler: 'all',
    scheduleSearch: '',
    scheduleCriticalOnly: false,
    collapsedDays: loadJson(STORAGE_KEYS.collapsed, {}),
    // Budget view & live simulator params (defaults strictly from Excel data.js)
    budgetView: 'main', // 'main' | 'friend' | 'group'
    activeDetailTab: 'activities',
    activityRegion: 'Alla',
    sim: {
      roomModeOdd: DATA.params.roomModeOdd,
      exchangeRate: DATA.params.exchangeRate,
      foodPerDayCny: DATA.params.foodPerDayCny,
      localTransportDayCny: DATA.params.localTransportDayCny,
      bufferPct: Math.round(DATA.params.bufferPct * 100),
      arlandaTransferSek: 0,
    },
    // Checklist & Packlist persisted in localStorage
    checklistDone: initChecklistState(),
    chkStatusFilter: 'all',
    chkWhoFilter: 'all',
    chkCatFilter: 'all',
    packStatus: initPacklistState(),
    pckStatusFilter: 'all',
    pckPrioFilter: 'all',
    // Active taxi modal items
    taxiModalItems: [],
    taxiModalIndex: 0,
  };

  let leafletMap = null;
  let toastTimer = null;

  // --- Helpers ---
  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function saveJson(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore private mode */ }
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(successMsg))
        .catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }
  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch {
      prompt('Kopiera texten nedan:', text);
    }
    document.body.removeChild(ta);
  }

  function initChecklistState() {
    const saved = loadJson(STORAGE_KEYS.checklist, null);
    if (saved && typeof saved === 'object') return saved;
    const init = {};
    DATA.checklist.forEach(item => { init[item.id] = !!item.defaultDone; });
    return init;
  }

  function initPacklistState() {
    const saved = loadJson(STORAGE_KEYS.packlist, null);
    if (saved && typeof saved === 'object') return saved;
    const init = {};
    DATA.packlist.forEach(item => { init[item.id] = item.defaultStatus || 'Ej packad'; });
    return init;
  }

  function fmtSek(n) {
    return `${Math.round(n).toLocaleString('sv-SE')} kr`;
  }
  function fmtCny(n) {
    return `${Math.round(n).toLocaleString('sv-SE')} CNY`;
  }
  function fmtDateShort(iso) {
    const months = ['jan','feb','mar','apr','maj','jun','jul','aug','sep','okt','nov','dec'];
    const parts = iso.split('-');
    if (parts.length !== 3) return iso;
    return `${parseInt(parts[2], 10)} ${months[parseInt(parts[1], 10) - 1]}`;
  }
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // --- Multi-map URL builder (Google Maps / Apple Maps / Amap) ---
  function extractQueryFromGoogleUrl(googleUrl, fallbackLabel) {
    try {
      const u = new URL(googleUrl);
      const q = u.searchParams.get('query');
      if (q) return q;
    } catch { /* ignore */ }
    return fallbackLabel || 'China';
  }

  function getMapUrl(googleUrl, label, cnKeyword) {
    const q = extractQueryFromGoogleUrl(googleUrl, label);
    if (state.mapApp === 'apple') {
      return `https://maps.apple.com/?q=${encodeURIComponent(q)}`;
    }
    if (state.mapApp === 'amap') {
      const kw = cnKeyword || q;
      return `https://uri.amap.com/search?keyword=${encodeURIComponent(kw)}&callnative=1`;
    }
    return googleUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  }

  function getMapAppLabel() {
    if (state.mapApp === 'apple') return 'Apple Maps';
    if (state.mapApp === 'amap') return 'Amap';
    return 'Google Maps';
  }

  function setMapApp(app) {
    if (!['google', 'apple', 'amap'].includes(app)) app = 'google';
    state.mapApp = app;
    saveJson(STORAGE_KEYS.mapApp, app);

    document.querySelectorAll('#map-provider-toggle .seg-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.mapapp === app);
    });
    const schSel = document.getElementById('schedule-mapapp-select');
    if (schSel) schSel.value = app;

    const hint = document.getElementById('map-provider-hint');
    if (hint) {
      if (app === 'google') {
        hint.innerHTML = 'Tips: På plats i Kina är <strong>Apple Maps</strong> (iPhone) och <strong>Amap</strong> mer exakta än Google Maps (som har 300–500 m GCJ-02-förskjutning).';
      } else if (app === 'apple') {
        hint.innerHTML = '<strong>Apple Maps aktiv:</strong> Använder kinesiska AutoNavi-kartor i Kina utan GPS-förskjutning – toppen på iPhone/iPad.';
      } else {
        hint.innerHTML = '<strong>Amap (Gaode) aktiv:</strong> Kinas mest exakta kartapp (stödjer engelska) – öppnar direkt i Amap-appen om installerad.';
      }
    }

    renderSchedule();
    renderBudget();
    refreshMapPopupLinks();
  }

  // ==========================================================================
  // BUDGET ENGINE (100 % speglad från formlerna i 3. Budget i Excel)
  // ==========================================================================
  function computeBudget() {
    const p = DATA.params;
    const fx = state.sim.exchangeRate;
    const bufPct = state.sim.bufferPct / 100;
    const foodDay = state.sim.foodPerDayCny;
    const localDay = state.sim.localTransportDayCny;
    const roomMode = state.sim.roomModeOdd;
    const arnExtra = state.sim.arlandaTransferSek;
    const feePct = p.paymentFeePct;
    const nMain = p.mainGroupCount;
    const nFriend = p.friendCount;

    const hotelRows = DATA.budget.hotels.map(h => {
      const travelers = h.friendIncluded ? (nMain + nFriend) : nMain;
      let perPersSek = 0;
      if (travelers > 0) {
        const rooms = (roomMode === '3-bäddsrum' && travelers % 2 === 1 && travelers >= 3)
          ? ((travelers - 3) / 2 + 1.3)
          : Math.ceil(travelers / 2);
        perPersSek = (rooms * h.twinNightCny * h.nights / travelers) * fx;
      }
      return {
        ...h,
        travelers,
        mainSek: nMain > 0 ? perPersSek : 0,
        friendSek: (h.friendIncluded && nFriend > 0) ? perPersSek : 0,
      };
    });
    const hotelMain = hotelRows.reduce((s, r) => s + r.mainSek, 0);
    const hotelFriend = hotelRows.reduce((s, r) => s + r.friendSek, 0);
    const totalNights = hotelRows.reduce((s, r) => s + r.nights, 0);
    const weightedAvgTwinCny = hotelRows.reduce((s, r) => s + r.twinNightCny * r.nights, 0) / totalNights;

    const transportRows = DATA.budget.domesticTransport.map(t => ({
      ...t,
      mainSek: t.priceCny * fx,
      friendSek: t.friendIncluded ? t.priceCny * fx : 0,
    }));
    const domMain = transportRows.reduce((s, r) => s + r.mainSek, 0);
    const domFriend = transportRows.reduce((s, r) => s + r.friendSek, 0);

    const activityRows = DATA.activities.map(a => {
      const totalCny = a.entryCny + a.extraCny;
      return { ...a, totalCny, totalSek: totalCny * fx };
    });
    const actMain = activityRows.reduce((s, a) => s + a.totalSek, 0);
    const actFriend = activityRows.filter(a => a.friendIncluded).reduce((s, a) => s + a.totalSek, 0);

    const foodMain = p.mainDaysInChina * foodDay * fx;
    const foodFriend = p.friendDaysInChina * foodDay * fx;
    const localMain = p.mainDaysInChina * localDay * fx;
    const localFriend = p.friendDaysInChina * localDay * fx;

    const flightMain = p.flightMainSek;
    const flightFriend = p.flightFriendSek;

    const preRows = DATA.budget.pretravelAndRunning.map(item => {
      let mSek = item.cnyFixed ? item.cnyFixed * fx : item.mainSek;
      let fSek = item.cnyFixed ? item.cnyFixed * fx : item.friendSek;
      if (item.isArlandaTransfer) {
        mSek += arnExtra;
        fSek += arnExtra;
      }
      return { ...item, calcMainSek: mSek, calcFriendSek: fSek };
    });

    const preTravelMain = preRows.filter(r => r.type === 'Pre-travel').reduce((s, r) => s + r.calcMainSek, 0);
    const preTravelFriend = preRows.filter(r => r.type === 'Pre-travel').reduce((s, r) => s + r.calcFriendSek, 0);

    const runningBaseMain = preRows.filter(r => r.type === 'Löpande').reduce((s, r) => s + r.calcMainSek, 0);
    const runningBaseFriend = preRows.filter(r => r.type === 'Löpande').reduce((s, r) => s + r.calcFriendSek, 0);

    const extraFeeBaseMain = preRows.filter(r => r.includeInPaymentFee).reduce((s, r) => s + r.calcMainSek, 0);
    const extraFeeBaseFriend = preRows.filter(r => r.includeInPaymentFee).reduce((s, r) => s + r.calcFriendSek, 0);

    const payFeeMain = (hotelMain + domMain + foodMain + actMain + localMain + extraFeeBaseMain) * feePct;
    const payFeeFriend = (hotelFriend + domFriend + foodFriend + actFriend + localFriend + extraFeeBaseFriend) * feePct;

    const runningMain = runningBaseMain + payFeeMain;
    const runningFriend = runningBaseFriend + payFeeFriend;

    const categories = [
      { key: 'flights',   name: 'Internationella Open-jaw-flyg',       desc: 'ARN→BJS & KMG→ARN (huvudgrupp) resp. ARN→CKG & KMG→ARN (kompis), inkl. bagage', color: '#c44536', main: flightMain,    friend: flightFriend },
      { key: 'food',      name: 'Mat & Dryck',                         desc: `${foodDay} CNY/dag × 30 resp. 13 dgr i Kina (inkl. Pekinganka & 5 hotpots)`, color: '#d97706', main: foodMain,      friend: foodFriend },
      { key: 'hotels',    name: 'Boende (3★ hotellkedjor)',            desc: `29 nätter huvudgrupp / 12 nätter kompis (${roomMode} vid udda antal)`,       color: '#2f5568', main: hotelMain,     friend: hotelFriend },
      { key: 'domestic',  name: 'Inrikesresor (100 % snabbtåg)',       desc: 'Samtliga 11 tågsträckor i 2:a kl. via Railway12306 (inkl. Lijiang→Shangri-La)', color: '#4c7c89', main: domMain,       friend: domFriend },
      { key: 'activities',name: 'Aktiviteter, Inträden & Linbanor',    desc: 'Fullpris på samtliga 26 sevärdheter inkl. linbanor & Shilin',                color: '#246a4e', main: actMain,       friend: actFriend },
      { key: 'pretravel', name: 'Pre-travel & Vacciner',               desc: 'Twinrix + Tyfoid, eSIM + backup-eSIM, apotek, 3C-powerbank, försäkring',    color: '#6b5b95', main: preTravelMain, friend: preTravelFriend },
      { key: 'local',     name: 'Lokal logistik (t-bana/buss/DiDi)',   desc: `${localDay} CNY/dag × 30 resp. 13 dgr i Kina`,                              color: '#8c6d46', main: localMain,     friend: localFriend },
      { key: 'running',   name: 'Löpande resekostnader & Avgifter',    desc: 'Tvätt, ev. Diamox-recept & kort-/betalavgifter (0,8 %)',                    color: '#7a746c', main: runningMain,   friend: runningFriend },
    ].map(c => ({
      ...c,
      group: c.main * nMain + c.friend * nFriend,
    }));

    const subMain = categories.reduce((s, c) => s + c.main, 0);
    const subFriend = categories.reduce((s, c) => s + c.friend, 0);
    const subGroup = subMain * nMain + subFriend * nFriend;

    const bufMain = subMain * bufPct;
    const bufFriend = subFriend * bufPct;
    const bufGroup = subGroup * bufPct;

    const totalMain = subMain + bufMain;
    const totalFriend = subFriend + bufFriend;
    const totalGroup = subGroup + bufGroup;

    return {
      categories,
      hotelRows,
      weightedAvgTwinCny,
      transportRows,
      activityRows,
      preRows,
      payFeeMain,
      payFeeFriend,
      main:   { sub: subMain,   buf: bufMain,   total: totalMain,   margin: p.maxBudgetCapSek - totalMain, avgNight: hotelMain / p.mainNights },
      friend: { sub: subFriend, buf: bufFriend, total: totalFriend, avgNight: hotelFriend / p.friendNights },
      group:  { sub: subGroup,  buf: bufGroup,  total: totalGroup },
      cap: p.maxBudgetCapSek,
    };
  }

  // ==========================================================================
  // NAVIGATION & ROUTING
  // ==========================================================================
  const VALID_TABS = ['oversikt', 'schema', 'budget', 'checklista', 'packlista'];

  function switchTab(tab, updateHash = true) {
    if (!VALID_TABS.includes(tab)) tab = 'oversikt';
    state.activeTab = tab;

    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === `tab-${tab}`));
    document.querySelectorAll('.nav-pill, .mnav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });

    if (updateHash && window.location.hash !== `#${tab}`) {
      history.replaceState(null, '', `#${tab}`);
    }

    if (tab === 'oversikt' && leafletMap) {
      setTimeout(() => leafletMap.invalidateSize(), 60);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function jumpToCityInSchedule(filterKey) {
    state.scheduleCity = filterKey;
    state.scheduleTraveler = 'all';
    state.scheduleSearch = '';
    state.scheduleCriticalOnly = false;
    document.getElementById('schedule-search').value = '';
    document.getElementById('schedule-traveler-filter').value = 'all';
    document.getElementById('schedule-critical-only').checked = false;
    renderSchedule();
    switchTab('schema');
  }

  function jumpToDayInSchedule(dayNum) {
    state.scheduleCity = 'Alla';
    state.scheduleTraveler = 'all';
    state.scheduleSearch = '';
    state.scheduleCriticalOnly = false;
    state.collapsedDays[dayNum] = false;
    saveJson(STORAGE_KEYS.collapsed, state.collapsedDays);
    document.getElementById('schedule-search').value = '';
    document.getElementById('schedule-traveler-filter').value = 'all';
    document.getElementById('schedule-critical-only').checked = false;
    renderSchedule();
    switchTab('schema');
    setTimeout(() => {
      const card = document.querySelector(`.day-card[data-day="${dayNum}"]`);
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
  }

  // ==========================================================================
  // 1. RENDER OVERVIEW, SMART BANNER, ELEVATION, BOOKINGS & MAP
  // ==========================================================================
  function renderSmartNextBanner() {
    const banner = document.getElementById('smart-next-banner');
    const badge  = document.getElementById('smart-next-badge');
    const title  = document.getElementById('smart-next-title');
    const sub    = document.getElementById('smart-next-sub');
    const jump   = document.getElementById('btn-smart-jump');

    const now = new Date();
    const todayIso = now.toISOString().slice(0, 10);
    const todayTripDay = DATA.days.find(d => d.date === todayIso);

    if (todayTripDay) {
      banner.classList.add('is-today');
      badge.className = 'badge badge-jade';
      badge.textContent = `IDAG PÅ RESAN • DAG ${todayTripDay.day}`;
      title.textContent = `${todayTripDay.title} (${todayTripDay.weekday} ${fmtDateShort(todayTripDay.date)})`;
      sub.textContent = `${todayTripDay.transport} • ${todayTripDay.activities}`;
      jump.textContent = `Öppna Dag ${todayTripDay.day} →`;
      jump.onclick = () => jumpToDayInSchedule(todayTripDay.day);
      return;
    }

    banner.classList.remove('is-today');
    const upcoming = (DATA.icsDeadlines || [])
      .map(d => ({ ...d, ts: new Date(d.startIso).getTime() }))
      .filter(d => d.ts >= now.getTime())
      .sort((a, b) => a.ts - b.ts);

    if (upcoming.length > 0) {
      const next = upcoming[0];
      const daysLeft = Math.ceil((next.ts - now.getTime()) / 86400000);
      badge.className = 'badge badge-amber';
      badge.textContent = `NÄSTA BILJETTSLÄPP • OM ${daysLeft} DGR`;
      title.textContent = next.title;
      sub.textContent = `${next.startIso.slice(0, 10)} (${next.tzNote}) • ${next.desc}`;
      jump.textContent = 'Visa checklista →';
      jump.onclick = () => switchTab('checklista');
    } else {
      badge.className = 'badge badge-neutral';
      badge.textContent = 'BILJETTSLÄPP';
      title.textContent = 'Alla planerade biljettsläpp har passerat';
      sub.textContent = 'Du kan fortfarande exportera kalenderfilen (.ics) vid behov.';
      jump.textContent = 'Visa checklista →';
      jump.onclick = () => switchTab('checklista');
    }
  }

  function renderElevationProfile() {
    const wrap = document.getElementById('elevation-chart-wrap');
    const pts = DATA.elevationProfile || [];
    if (!wrap || pts.length === 0) return;

    const W = 760, H = 200;
    const padL = 44, padR = 18, padT = 22, padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxY = 5000;

    const xOf = idx => padL + (idx / (pts.length - 1)) * plotW;
    const yOf = m => padT + plotH - (m / maxY) * plotH;

    // Diamox window highlight (Day 23 - Day 27)
    const dStartIdx = pts.findIndex(p => p.diamox);
    const dEndIdx = pts.length - 1 - [...pts].reverse().findIndex(p => p.diamox);
    const diamoxRect = (dStartIdx >= 0 && dEndIdx >= dStartIdx)
      ? `<rect x="${xOf(dStartIdx) - 6}" y="${padT}" width="${xOf(dEndIdx) - xOf(dStartIdx) + 12}" height="${plotH}" fill="var(--amber-soft)" stroke="var(--amber-border)" stroke-dasharray="3 3" rx="4"/>
         <text x="${(xOf(dStartIdx) + xOf(dEndIdx)) / 2}" y="${padT + 12}" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--amber)">Ev. Diamox (4–8 jul)</text>`
      : '';

    // Grid lines
    const gridLevels = [0, 1500, 3000, 4500];
    const gridSvg = gridLevels.map(g => {
      const y = yOf(g);
      const is3k = g === 3000;
      return `
        <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="${is3k ? 'var(--terra)' : 'var(--border)'}" stroke-width="${is3k ? 1.2 : 1}" stroke-dasharray="${is3k ? '5 4' : ''}" opacity="${is3k ? 0.7 : 1}" />
        <text x="${padL - 7}" y="${y + 3}" text-anchor="end" font-size="10" fill="${is3k ? 'var(--terra)' : 'var(--text-light)'}" font-weight="${is3k ? 700 : 500}">${g === 0 ? '0 m' : (g / 1000).toFixed(1).replace('.0', '') + ' km'}</text>
      `;
    }).join('');

    // Sleep elevation area & line
    const sleepCoords = pts.map((p, i) => `${xOf(i).toFixed(1)},${yOf(p.sleep).toFixed(1)}`);
    const sleepArea = `M ${xOf(0).toFixed(1)},${yOf(0).toFixed(1)} L ${sleepCoords.join(' L ')} L ${xOf(pts.length - 1).toFixed(1)},${yOf(0).toFixed(1)} Z`;
    const sleepLine = `M ${sleepCoords.join(' L ')}`;

    // Peak elevation line
    const peakCoords = pts.map((p, i) => `${xOf(i).toFixed(1)},${yOf(p.peak).toFixed(1)}`);
    const peakLine = `M ${peakCoords.join(' L ')}`;

    // Highlight notable peaks
    const keyDays = [16, 19, 21, 24, 25, 27];
    const markersSvg = pts.map((p, i) => {
      const isKey = keyDays.includes(p.day);
      if (!isKey) return '';
      const cx = xOf(i);
      const cy = yOf(p.peak);
      const lblY = p.day === 24 ? cy - 8 : (p.day === 25 ? cy + 14 : cy - 8);
      const shortTxt = p.day === 16 ? 'Emei 3 079 m'
        : p.day === 19 ? 'Dali 2 000 m'
        : p.day === 21 ? 'Cangshan'
        : p.day === 24 ? 'Jade Dragon 4 680 m'
        : p.day === 25 ? 'Shangri-La 3 280 m'
        : 'Pudacuo 4 100 m';
      return `
        <g data-elev-day="${p.day}">
          <circle class="elev-point" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.5" fill="var(--terra)" stroke="var(--surface)" stroke-width="2">
            <title>Dag ${p.day} (${esc(p.city)}): ${esc(p.peakLabel || (p.peak + ' möh'))} • Sovhöjd ${p.sleep} m</title>
          </circle>
          <text x="${cx.toFixed(1)}" y="${lblY.toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">${shortTxt}</text>
        </g>
      `;
    }).join('');

    // X-axis day ticks
    const xTicks = [1, 6, 9, 15, 17, 19, 23, 25, 28, 30].map(d => {
      const idx = pts.findIndex(p => p.day === d);
      if (idx < 0) return '';
      return `<text x="${xOf(idx).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Dag ${d}</text>`;
    }).join('');

    wrap.innerHTML = `
      <svg class="elev-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Höjdprofil för Kina 2027 från Dag 1 till Dag 30">
        ${diamoxRect}
        ${gridSvg}
        <path d="${sleepArea}" fill="var(--slate)" opacity="0.18"/>
        <path d="${peakLine}" fill="none" stroke="var(--terra)" stroke-width="2" stroke-dasharray="4 3" opacity="0.9"/>
        <path d="${sleepLine}" fill="none" stroke="var(--slate)" stroke-width="2.5" stroke-linejoin="round"/>
        ${markersSvg}
        ${xTicks}
      </svg>
      <div class="elev-legend">
        <span><strong style="color:var(--slate)">━━</strong> Sovhöjd</span>
        <span><strong style="color:var(--terra)">┄┄</strong> Högsta dagstopp (klicka på punkt för att öppna dagen)</span>
        <span><strong style="color:var(--terra)">- -</strong> 3 000 möh (höghöjdsgräns)</span>
      </div>
    `;

    wrap.querySelectorAll('[data-elev-day]').forEach(g => {
      g.addEventListener('click', () => jumpToDayInSchedule(parseInt(g.dataset.elevDay, 10)));
    });
  }

  function renderBookings() {
    const bData = DATA.bookings;
    if (!bData) return;
    document.getElementById('bookings-note').textContent = bData.note;
    const grid = document.getElementById('bookings-grid');
    grid.innerHTML = bData.hotels.map(h => {
      const booked = !!(h.hotelName && h.hotelName.trim());
      return `
        <div class="booking-item ${booked ? 'is-booked' : ''}">
          <div class="booking-item-top">
            <span class="booking-city">${esc(h.city)}</span>
            <span class="badge ${booked ? 'badge-jade' : 'badge-neutral'}">${booked ? 'Bokat' : esc(h.status)}</span>
          </div>
          <div class="booking-dates mono">${esc(h.dates)}</div>
          ${booked
            ? `<div class="booking-name">${esc(h.hotelName)}</div>
               ${h.chineseName ? `<div class="booking-cn">${esc(h.chineseName)}</div>` : ''}
               ${h.bookingRef ? `<div class="small mono muted">Ref: ${esc(h.bookingRef)}</div>` : ''}
               <button class="taxi-btn" style="margin-top:4px;align-self:flex-start" data-open-hotel-taxi="${esc(h.id)}">🚕 Visa hotell för taxi</button>`
            : `<div class="small muted">Fyll i <code>bookings</code> i <code>data.js</code> när bokat</div>`
          }
        </div>
      `;
    }).join('');

    grid.addEventListener('click', e => {
      const btn = e.target.closest('[data-open-hotel-taxi]');
      if (!btn) return;
      const h = bData.hotels.find(x => x.id === btn.dataset.openHotelTaxi);
      if (!h) return;
      openTaxiModal([{
        label: `Hotell i ${h.city}: ${h.hotelName}`,
        cn: h.chineseName || h.hotelName,
        pinyin: h.bookingRef ? `Bokningsref: ${h.bookingRef}` : h.dates,
        address: h.chineseAddress || '',
      }], 'HOTELLADRESS FÖR TAXI');
    });
  }

  function renderOverviewStatic() {
    document.getElementById('brand-title').textContent = DATA.meta.title;
    document.getElementById('hero-title').textContent = DATA.meta.title;
    document.getElementById('hero-subtitle').textContent = DATA.meta.subtitle;
    document.getElementById('hero-group-summary').textContent = DATA.meta.groupSummary;
    document.getElementById('info-visa-text').textContent = DATA.meta.visaSummary;
    document.getElementById('info-baggage-text').textContent = DATA.meta.trainBaggageRule;
    document.getElementById('pack-baggage-banner').textContent = DATA.meta.trainBaggageRule;
    document.getElementById('footer-source').textContent = `Källa: ${DATA.meta.sourceFile}`;

    const routeLink = DATA.usefulLinks.find(l => l.tag === 'Karta');
    if (routeLink) {
      document.getElementById('open-full-route-maps').href = routeLink.url;
    }

    const linksEl = document.getElementById('useful-links-list');
    linksEl.innerHTML = DATA.usefulLinks.map(l => `
      <a class="ext-link-item" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">
        <span>${esc(l.label)}</span>
        <span class="badge badge-neutral">${esc(l.tag)} ↗</span>
      </a>
    `).join('');

    const pillsEl = document.getElementById('map-city-pills');
    pillsEl.innerHTML = DATA.cities.map((c, idx) => `
      <button class="city-pill" data-city-focus="${esc(c.id)}" title="${esc(c.dates)} (${esc(c.elevation)})">
        <span class="num">${idx + 1}</span>
        <span>${esc(c.name)}</span>
        <span class="muted">${esc(c.cn)}</span>
      </button>
    `).join('');

    pillsEl.addEventListener('click', e => {
      const btn = e.target.closest('[data-city-focus]');
      if (!btn) return;
      const city = DATA.cities.find(c => c.id === btn.dataset.cityFocus);
      if (!city) return;
      if (leafletMap && city._marker) {
        leafletMap.flyTo([city.lat, city.lng], 7, { duration: 0.6 });
        city._marker.openPopup();
      } else {
        window.open(getMapUrl(city.mapsUrl, city.name, city.cn), '_blank', 'noopener');
      }
    });

    const stagesEl = document.getElementById('stages-grid');
    stagesEl.innerHTML = DATA.stages.map(s => `
      <article class="stage-card" data-stage-filter="${esc(s.filterKey)}">
        <div class="stage-top">
          <span class="stage-title">${esc(s.title)}</span>
          <span class="badge badge-neutral mono">${s.nights} n</span>
        </div>
        <p class="stage-highlights">${esc(s.highlights)}</p>
        <div class="stage-foot">
          <span class="mono">${esc(s.dates)}</span>
          <span class="badge ${s.travelers.includes('Hela') ? 'badge-slate' : 'badge-neutral'}">${esc(s.travelers)}</span>
        </div>
      </article>
    `).join('');

    stagesEl.addEventListener('click', e => {
      const card = e.target.closest('[data-stage-filter]');
      if (card) jumpToCityInSchedule(card.dataset.stageFilter);
    });

    renderSmartNextBanner();
    renderElevationProfile();
    renderBookings();
  }

  // Smooth quadratic Bezier arc for domestic flight KMG -> PEK
  function buildFlightArc(start, end, bendEast = 3.8, steps = 28) {
    const midLat = (start[0] + end[0]) / 2;
    const midLng = (start[1] + end[1]) / 2;
    const ctrlLat = midLat - 1.4;
    const ctrlLng = midLng + bendEast;
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const lat = (1 - t) * (1 - t) * start[0] + 2 * (1 - t) * t * ctrlLat + t * t * end[0];
      const lng = (1 - t) * (1 - t) * start[1] + 2 * (1 - t) * t * ctrlLng + t * t * end[1];
      pts.push([lat, lng]);
    }
    return pts;
  }

  function buildCityPopupHtml(c, idx) {
    const mapHref = getMapUrl(c.mapsUrl, c.name, c.cn);
    return `
      <div style="font-family:system-ui,sans-serif;min-width:190px;color:var(--text)">
        <div style="font-weight:700;font-size:14px;margin-bottom:2px">${idx + 1}. ${esc(c.name)} <span style="color:var(--text-muted);font-weight:500">${esc(c.cn)}</span></div>
        <div style="font-size:12px;color:var(--text-muted);margin-bottom:8px">${esc(c.dates)} • ${esc(c.nights)} nätter • ${esc(c.elevation)}</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <a href="${esc(mapHref)}" target="_blank" rel="noopener" style="font-size:12px;font-weight:600;color:var(--slate)">${esc(getMapAppLabel())} ↗</a>
          <span style="color:var(--border-strong)">•</span>
          <a href="#schema" data-popup-city="${esc(c.name)}" style="font-size:12px;font-weight:600;color:var(--terra)">Visa i schema</a>
        </div>
      </div>
    `;
  }

  function refreshMapPopupLinks() {
    DATA.cities.forEach((c, idx) => {
      if (c._marker) c._marker.setPopupContent(buildCityPopupHtml(c, idx));
    });
  }

  function initMap() {
    const mapEl = document.getElementById('trip-map');
    if (typeof window.L === 'undefined') {
      mapEl.innerHTML = `<div class="map-fallback">${DATA.cities.map((c, i) => `
        <a class="ext-link-item" href="${esc(getMapUrl(c.mapsUrl, c.name, c.cn))}" target="_blank" rel="noopener noreferrer">
          <div><strong>${i + 1}. ${esc(c.name)}</strong><span class="td-sub">${esc(c.dates)} • ${esc(c.elevation)}</span></div>
          <span>↗</span>
        </a>
      `).join('')}</div>`;
      return;
    }

    leafletMap = L.map(mapEl, { scrollWheelZoom: false });

    const topoLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
      { attribution: 'Tiles &copy; Esri', maxZoom: 18 }
    );
    const streetLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      { attribution: 'Tiles &copy; Esri', maxZoom: 18 }
    );
    const satLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      { attribution: 'Tiles &copy; Esri', maxZoom: 18 }
    );

    topoLayer.addTo(leafletMap);
    L.control.layers(
      { 'Topografi': topoLayer, 'Karta': streetLayer, 'Satellit': satLayer },
      null,
      { position: 'topright' }
    ).addTo(leafletMap);

    const allBoundsCoords = [];

    (DATA.routeLegs || []).forEach(leg => {
      const isFlight = leg.mode === 'flight';
      const isCar = leg.mode === 'car';
      const coords = isFlight && leg.path.length === 2
        ? buildFlightArc(leg.path[0], leg.path[1])
        : leg.path;

      coords.forEach(pt => allBoundsCoords.push(pt));

      const color = isFlight ? '#2f5568' : (isCar ? '#246a4e' : '#c44536');
      const baseWeight = isCar ? 3.8 : (isFlight ? 2.6 : 3.2);

      if (!isFlight) {
        L.polyline(coords, {
          color: '#ffffff',
          weight: baseWeight + 2.8,
          opacity: 0.72,
          interactive: false,
        }).addTo(leafletMap);
      }

      const line = L.polyline(coords, {
        color,
        weight: baseWeight,
        opacity: isFlight ? 0.85 : 0.92,
        dashArray: isFlight ? '7 7' : null,
        lineJoin: 'round',
        lineCap: 'round',
      }).addTo(leafletMap);

      const modeIco = isFlight ? '✈️' : (isCar ? '🚐' : '🚄');
      const tooltipHtml = `
        <div style="font-family:system-ui,sans-serif;line-height:1.35;color:var(--text)">
          <strong>${modeIco} ${esc(leg.label)}</strong><br/>
          <span style="font-size:12px;color:var(--text-muted)">${esc(leg.day)} • ${esc(leg.duration)}</span><br/>
          <span style="font-size:11.5px;color:var(--text-light)">${esc(leg.via)}</span>
        </div>
      `;
      line.bindTooltip(tooltipHtml, { sticky: true, direction: 'top', opacity: 0.96 });
      line.on('mouseover', () => line.setStyle({ weight: baseWeight + 2.2, opacity: 1 }));
      line.on('mouseout', () => line.setStyle({ weight: baseWeight, opacity: isFlight ? 0.85 : 0.92 }));

      if (isFlight && coords.length > 4) {
        const midPt = coords[Math.floor(coords.length * 0.52)];
        const planeIcon = L.divIcon({
          className: '',
          html: '<div class="plane-marker" title="Inrikesflyg KMG → PEK">✈</div>',
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        });
        L.marker(midPt, { icon: planeIcon }).addTo(leafletMap).bindTooltip(tooltipHtml, { direction: 'top' });
      }
    });

    (DATA.waypoints || []).forEach(wp => {
      const wpIcon = L.divIcon({
        className: '',
        html: '<div class="waypoint-marker"></div>',
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });
      const wpPopup = `
        <div style="font-family:system-ui,sans-serif;min-width:190px;color:var(--text)">
          <div style="font-weight:700;font-size:13.5px;margin-bottom:2px">◆ ${esc(wp.name)} <span style="color:var(--text-muted);font-weight:500">${esc(wp.cn)}</span></div>
          <div style="font-size:12px;color:var(--text-muted);margin-bottom:6px">${esc(wp.date)} • ${esc(wp.note)}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <a href="${esc(getMapUrl(wp.mapsUrl, wp.name, wp.cn))}" target="_blank" rel="noopener" style="font-size:12px;font-weight:600;color:var(--slate)">${esc(getMapAppLabel())} ↗</a>
            <span style="color:var(--border-strong)">•</span>
            <a href="#schema" data-popup-city="${esc(wp.filterKey)}" style="font-size:12px;font-weight:600;color:var(--terra)">Visa i schema</a>
          </div>
        </div>
      `;
      L.marker([wp.lat, wp.lng], { icon: wpIcon, zIndexOffset: 300 }).addTo(leafletMap).bindPopup(wpPopup);
    });

    DATA.cities.forEach((c, idx) => {
      allBoundsCoords.push([c.lat, c.lng]);
      const icon = L.divIcon({
        className: '',
        html: `<div class="china-marker">${idx + 1}</div>`,
        iconSize: [26, 26],
        iconAnchor: [13, 13],
      });
      const m = L.marker([c.lat, c.lng], { icon, zIndexOffset: 500 })
        .addTo(leafletMap)
        .bindPopup(buildCityPopupHtml(c, idx));
      c._marker = m;
    });

    leafletMap.fitBounds(L.latLngBounds(allBoundsCoords), { padding: [30, 30] });

    mapEl.addEventListener('click', e => {
      const link = e.target.closest('[data-popup-city]');
      if (!link) return;
      e.preventDefault();
      jumpToCityInSchedule(link.dataset.popupCity);
    });
  }

  function updateCountdown() {
    const target = new Date('2027-06-11T00:00:00+02:00').getTime();
    const end    = new Date('2027-07-11T23:59:59+02:00').getTime();
    const now    = Date.now();
    const lbl    = document.getElementById('countdown-label');

    if (now >= target && now <= end) {
      lbl.textContent = 'Resan pågår just nu!';
      const tripDay = Math.floor((now - target) / 86400000);
      document.getElementById('cd-days').textContent = `Dag ${tripDay}`;
      document.getElementById('cd-hours').textContent = '✈️';
      document.getElementById('cd-mins').textContent = '🇨🇳';
      return;
    }
    if (now > end) {
      lbl.textContent = 'Resan genomförd!';
      document.getElementById('cd-days').textContent = '0';
      document.getElementById('cd-hours').textContent = '0';
      document.getElementById('cd-mins').textContent = '0';
      return;
    }

    const diff = target - now;
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    document.getElementById('cd-days').textContent = String(days);
    document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
  }

  // ==========================================================================
  // 2. RENDER SCHEDULE (TIMELINE + TAXI CARDS + MULTI-MAP LINKS)
  // ==========================================================================
  function getTaxiCardsForDay(dayObj) {
    const list = (DATA.taxiCards || []).filter(t => t.day === dayObj.day).map(t => ({
      label: t.label,
      cn: t.cn,
      pinyin: t.pinyin,
      address: '',
    }));
    // Also attach booked hotel if user has filled it into DATA.bookings.hotels
    const bookedHotel = (DATA.bookings && DATA.bookings.hotels || []).find(
      h => h.city === dayObj.hotelCity && h.hotelName && h.hotelName.trim()
    );
    if (bookedHotel) {
      list.unshift({
        label: `Hotell: ${bookedHotel.hotelName}`,
        cn: bookedHotel.chineseName || bookedHotel.hotelName,
        pinyin: bookedHotel.bookingRef ? `Ref: ${bookedHotel.bookingRef}` : bookedHotel.city,
        address: bookedHotel.chineseAddress || '',
      });
    }
    return list;
  }

  function getScheduleCityOptions() {
    return ['Alla', 'Beijing', "Xi'an", 'Chengdu', 'Emeishan', 'Chongqing', 'Yunnan', 'Dali', 'Lijiang', 'Shangri-La', 'Kunming'];
  }

  function renderScheduleCityChips() {
    const el = document.getElementById('schedule-city-chips');
    el.innerHTML = getScheduleCityOptions().map(city => `
      <button class="chip ${state.scheduleCity === city ? 'active' : ''}" data-scity="${esc(city)}">${esc(city)}</button>
    `).join('');
  }

  function matchesCityFilter(day, filter) {
    if (filter === 'Alla') return true;
    if (filter === 'Yunnan') return ['Dali', 'Lijiang', 'Shangri-La'].includes(day.hotelCity);
    return day.hotelCity === filter || day.title.includes(filter);
  }

  function renderSchedule() {
    renderScheduleCityChips();
    const q = state.scheduleSearch.trim().toLowerCase();

    const filtered = DATA.days.filter(d => {
      if (!matchesCityFilter(d, state.scheduleCity)) return false;
      if (state.scheduleTraveler === 'main-only' && d.friendStatus === 'Ja') return false;
      if (state.scheduleTraveler === 'with-friend' && d.friendStatus !== 'Ja') return false;
      if (state.scheduleCriticalOnly && !d.isCritical) return false;
      if (q) {
        const hay = `${d.day} ${d.date} ${d.weekday} ${d.title} ${d.hotelCity} ${d.transport} ${d.activities} ${d.practical} ${d.foodToTry}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    document.getElementById('schedule-count-info').textContent = `Visar ${filtered.length} av ${DATA.days.length} dagar • Kartapp: ${getMapAppLabel()}`;
    const listEl = document.getElementById('timeline-list');

    if (filtered.length === 0) {
      listEl.innerHTML = '<div class="empty-state">Inga dagar matchar dina filter. Prova att rensa sökningen eller välja ”Alla”.</div>';
      return;
    }

    listEl.innerHTML = filtered.map(d => {
      const collapsed = !!state.collapsedDays[d.day];
      const friendBadge = d.friendStatus === 'Ja'
        ? '<span class="badge badge-slate">Hela gänget (4 pers)</span>'
        : (d.friendStatus === 'Flyg ARN' ? '<span class="badge badge-neutral">Kompis flyger ARN</span>' : '');
      const nightsBadge = d.nightsBookedHere > 0
        ? `<span class="badge badge-terra">Incheckning • ${d.nightsBookedHere} n</span>`
        : '';
      const critBadge = d.isCritical ? '<span class="badge badge-amber">KRITISKT / OBS</span>' : '';

      const dayTaxi = getTaxiCardsForDay(d);
      const taxiBtnHtml = dayTaxi.length > 0
        ? `<button type="button" class="taxi-btn" data-day-taxi="${d.day}">🚕 Taxi-kort (中文)</button>`
        : '';

      const placeLinks = (d.places || []).map(p => `
        <a class="map-chip" href="${esc(getMapUrl(p.mapsUrl, p.label))}" target="_blank" rel="noopener noreferrer">📍 ${esc(p.label)} ↗</a>
      `).join('');

      const foodHtml = (d.foodToTry && d.foodToTry !== '-')
        ? `<span class="food-tag">🍜 <strong>Mat att testa:</strong> ${esc(d.foodToTry)}</span>`
        : '';

      return `
        <article class="day-card ${d.isCritical ? 'critical' : ''} ${collapsed ? 'collapsed' : ''}" data-day="${d.day}">
          <button class="day-header" type="button" aria-expanded="${!collapsed}">
            <div class="day-header-left">
              <div class="day-badge">
                <span class="d-num">Dag ${d.day}</span>
                <span class="d-date">${esc(fmtDateShort(d.date))}</span>
              </div>
              <div class="day-title-wrap">
                <div class="day-title">${esc(d.title)}</div>
                <div class="day-subline">
                  <span>${esc(d.weekday)} ${esc(d.date)}</span>
                  <span>•</span>
                  <span>Hotellort: <strong>${esc(d.hotelCity)}</strong></span>
                  <span>•</span>
                  <span>🚄 ${esc(d.transport)}</span>
                </div>
              </div>
            </div>
            <div class="day-header-right">
              ${critBadge}
              ${nightsBadge}
              ${friendBadge}
              <span class="chevron" aria-hidden="true">▾</span>
            </div>
          </button>

          <div class="day-body">
            <div class="day-detail-grid">
              <div>
                <div class="day-section-lbl">Aktiviteter &amp; Program</div>
                <p class="day-program">${esc(d.activities)}</p>
              </div>
              <div>
                <div class="day-section-lbl">Bokning &amp; Praktiskt</div>
                <div class="day-practical ${d.isCritical ? 'alert' : ''}">${esc(d.practical)}</div>
              </div>
            </div>
            <div class="day-meta-strip">
              <div class="maps-link-row">
                ${taxiBtnHtml}
                ${placeLinks}
              </div>
              ${foodHtml}
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // ==========================================================================
  // 3. RENDER BUDGET & DETAILS
  // ==========================================================================
  function renderBudget() {
    const b = computeBudget();
    const view = state.budgetView;
    const fx = state.sim.exchangeRate;

    // Keep FX modal rate synced
    const fxRateEl = document.getElementById('fx-rate-display');
    if (fxRateEl) fxRateEl.textContent = fx.toFixed(2).replace('.', ',');

    // Update Overview KPI cards simultaneously
    const kpiCapBadge = document.getElementById('kpi-cap-badge');
    const inCap = b.main.margin >= 0;
    kpiCapBadge.textContent = inCap ? 'INOM TAK' : 'ÖVER TAK';
    kpiCapBadge.className = `badge ${inCap ? 'badge-jade' : 'badge-terra'}`;
    document.getElementById('kpi-main-total').textContent = fmtSek(b.main.total);
    document.getElementById('kpi-main-sub').textContent = `Delsumma ${fmtSek(b.main.sub)} • ${inCap ? '+' : ''}${fmtSek(b.main.margin)} till taket`;
    document.getElementById('kpi-friend-total').textContent = fmtSek(b.friend.total);
    document.getElementById('kpi-friend-sub').textContent = `Delsumma ${fmtSek(b.friend.sub)} • ${DATA.params.friendNights} nätter`;

    // Budget Hero card
    const activeObj = view === 'main' ? b.main : (view === 'friend' ? b.friend : b.group);
    const labelMap = {
      main:   `Huvudgrupp (30 dgr i Kina) – Totalt ALL-IN`,
      friend: `Kompis (13 dgr i Kina) – Totalt ALL-IN`,
      group:  `Hela gänget (${DATA.params.mainGroupCount} + ${DATA.params.friendCount} pers) – Total budget`,
    };
    document.getElementById('b-hero-label').textContent = labelMap[view];
    document.getElementById('b-hero-total').textContent = fmtSek(activeObj.total);
    document.getElementById('b-hero-sub').textContent = fmtSek(activeObj.sub);
    document.getElementById('b-hero-buf').textContent = fmtSek(activeObj.buf);
    document.getElementById('b-hero-bufpct').textContent = state.sim.bufferPct;

    const statusBadge = document.getElementById('b-hero-status');
    const capWrap = document.getElementById('b-cap-wrap');
    if (view === 'main') {
      capWrap.style.display = 'block';
      statusBadge.style.display = 'inline-flex';
      statusBadge.textContent = inCap ? 'INOM TAK' : 'ÖVER TAK';
      statusBadge.className = `badge ${inCap ? 'badge-jade' : 'badge-terra'}`;
      const pct = Math.min(100, (b.main.total / b.cap) * 100);
      document.getElementById('b-cap-text').textContent = inCap
        ? `Marginal kvar till maxtak (${fmtSek(b.cap)}): ${fmtSek(b.main.margin)}`
        : `Över maxtak (${fmtSek(b.cap)}) med ${fmtSek(Math.abs(b.main.margin))}`;
      document.getElementById('b-cap-pct').textContent = `${pct.toFixed(1)} %`;
      const capBar = document.getElementById('b-cap-bar');
      capBar.style.width = `${pct}%`;
      capBar.className = `progress-fill ${inCap ? 'jade' : 'terra'}`;
    } else {
      capWrap.style.display = 'none';
      statusBadge.style.display = 'none';
    }

    const catsEl = document.getElementById('budget-category-bars');
    const sortedCats = [...b.categories].sort((a, c) => c[view] - a[view]);
    const totalDenom = activeObj.total || 1;
    catsEl.innerHTML = sortedCats.map(c => {
      const val = c[view];
      const pct = (val / totalDenom) * 100;
      return `
        <div class="cat-row">
          <div class="cat-row-top">
            <span class="cat-name">${esc(c.name)}</span>
            <span><span class="cat-amount">${fmtSek(val)}</span><span class="cat-pct">${pct.toFixed(1)} %</span></span>
          </div>
          <div class="cat-desc">${esc(c.desc)}</div>
          <div class="cat-track"><div class="cat-fill" style="width:${Math.max(1.5, pct)}%;background:${c.color}"></div></div>
        </div>
      `;
    }).join('') + `
      <div class="cat-row">
        <div class="cat-row-top">
          <span class="cat-name">Säkerhetsbuffert (${state.sim.bufferPct} %)</span>
          <span><span class="cat-amount">${fmtSek(activeObj.buf)}</span><span class="cat-pct">${((activeObj.buf / totalDenom) * 100).toFixed(1)} %</span></span>
        </div>
        <div class="cat-desc">Oförutsett, väder &amp; kursrörelser</div>
        <div class="cat-track"><div class="cat-fill" style="width:${(activeObj.buf / totalDenom) * 100}%;background:#a8a29e"></div></div>
      </div>
    `;

    renderActivitiesTable(b);

    document.getElementById('hotels-intro').textContent =
      `Utlänningsvänliga 3★ kedjor (Hanting, Home Inn; ej 7 Days / Ji Hotel). Aktivt rumsval: ${state.sim.roomModeOdd}. Snitt per natt & person: Huvudgrupp ${fmtSek(b.main.avgNight)} | Kompis ${fmtSek(b.friend.avgNight)} (nattviktat rumssnitt ${fmtCny(b.weightedAvgTwinCny)}).`;
    document.getElementById('hotels-tbody').innerHTML = b.hotelRows.map(h => `
      <tr>
        <td><strong>${esc(h.label)}</strong></td>
        <td class="num">${fmtCny(h.twinNightCny)}</td>
        <td class="num">${h.nights}</td>
        <td class="num">${h.travelers}</td>
        <td class="num">${fmtSek(h.mainSek)}</td>
        <td class="num">${h.friendIncluded ? fmtSek(h.friendSek) : '–'}</td>
      </tr>
    `).join('') + `
      <tr class="total-row">
        <td>Totalt boende (29 n huvudgrupp / 12 n kompis)</td>
        <td class="num">${fmtCny(b.weightedAvgTwinCny)}</td>
        <td class="num">${DATA.params.mainNights}</td>
        <td class="num">–</td>
        <td class="num">${fmtSek(b.hotelRows.reduce((s, r) => s + r.mainSek, 0))}</td>
        <td class="num">${fmtSek(b.hotelRows.reduce((s, r) => s + r.friendSek, 0))}</td>
      </tr>
    `;

    document.getElementById('transport-tbody').innerHTML = b.transportRows.map(t => `
      <tr>
        <td><strong>${esc(t.route)}</strong></td>
        <td>${esc(t.mode)}</td>
        <td><span class="badge ${t.friendIncluded ? 'badge-slate' : 'badge-neutral'}">${t.friendIncluded ? 'Ja' : 'Nej'}</span></td>
        <td class="num">${fmtCny(t.priceCny)}</td>
        <td class="num">${fmtSek(t.mainSek)}</td>
        <td class="num">${t.friendIncluded ? fmtSek(t.friendSek) : '–'}</td>
      </tr>
    `).join('') + `
      <tr class="total-row">
        <td colspan="3">Totalt inrikesresor</td>
        <td class="num">${fmtCny(b.transportRows.reduce((s, r) => s + r.priceCny, 0))}</td>
        <td class="num">${fmtSek(b.transportRows.reduce((s, r) => s + r.mainSek, 0))}</td>
        <td class="num">${fmtSek(b.transportRows.reduce((s, r) => s + r.friendSek, 0))}</td>
      </tr>
    `;

    document.getElementById('pretravel-tbody').innerHTML = b.preRows.map(r => `
      <tr>
        <td><strong>${esc(r.name)}</strong><span class="td-sub">${esc(r.note)}</span></td>
        <td><span class="badge ${r.type === 'Pre-travel' ? 'badge-neutral' : 'badge-slate'}">${esc(r.type)}</span></td>
        <td>${esc(r.details)}</td>
        <td class="num">${fmtSek(r.calcMainSek)}</td>
        <td class="num">${fmtSek(r.calcFriendSek)}</td>
      </tr>
    `).join('') + `
      <tr>
        <td><strong>Kort- &amp; betalavgifter (Alipay/WeChat)</strong><span class="td-sub">Köp ≤200 CNY = 0 % avgift! Växla i Revolut på vardagar (1 % helgpåslag).</span></td>
        <td><span class="badge badge-slate">Löpande</span></td>
        <td>Effektiv avgift (${(DATA.params.paymentFeePct * 100).toFixed(1)} %) på lokala utgifter i CNY (kurs ${fx.toFixed(2)})</td>
        <td class="num">${fmtSek(b.payFeeMain)}</td>
        <td class="num">${fmtSek(b.payFeeFriend)}</td>
      </tr>
      <tr class="total-row">
        <td colspan="3">Totalt Pre-travel, Vaccin &amp; Löpande</td>
        <td class="num">${fmtSek(b.preRows.reduce((s, r) => s + r.calcMainSek, 0) + b.payFeeMain)}</td>
        <td class="num">${fmtSek(b.preRows.reduce((s, r) => s + r.calcFriendSek, 0) + b.payFeeFriend)}</td>
      </tr>
    `;
  }

  function renderActivitiesTable(b) {
    const regions = ['Alla', ...Array.from(new Set(DATA.activities.map(a => a.region)))];
    const chipsEl = document.getElementById('act-region-chips');
    chipsEl.innerHTML = regions.map(reg => `
      <button class="chip ${state.activityRegion === reg ? 'active' : ''}" data-areg="${esc(reg)}">${esc(reg)}</button>
    `).join('');

    const rows = state.activityRegion === 'Alla'
      ? b.activityRows
      : b.activityRows.filter(a => a.region === state.activityRegion);

    const sumCny = rows.reduce((s, a) => s + a.totalCny, 0);
    const sumSek = rows.reduce((s, a) => s + a.totalSek, 0);
    document.getElementById('act-sum-label').textContent = `Urval: ${rows.length} poster • ${fmtCny(sumCny)} (${fmtSek(sumSek)})`;

    document.getElementById('activities-tbody').innerHTML = rows.map(a => `
      <tr>
        <td><span class="badge badge-neutral">${esc(a.region)}</span></td>
        <td>
          <strong>${esc(a.name)}</strong>
          <span class="td-sub">${esc(a.notes)}</span>
        </td>
        <td><span class="badge ${a.friendIncluded ? 'badge-slate' : 'badge-neutral'}">${a.friendIncluded ? 'Ja' : 'Nej'}</span></td>
        <td class="num">${a.entryCny > 0 ? fmtCny(a.entryCny) : 'Gratis'}</td>
        <td class="num">${a.extraCny > 0 ? fmtCny(a.extraCny) : '–'}</td>
        <td class="num"><strong>${fmtSek(a.totalSek)}</strong><span class="td-sub">${fmtCny(a.totalCny)}</span></td>
        <td><a class="map-chip" href="${esc(getMapUrl(a.mapsUrl, a.name))}" target="_blank" rel="noopener noreferrer">${esc(getMapAppLabel())} ↗</a></td>
      </tr>
    `).join('');
  }

  // ==========================================================================
  // 4. RENDER CHECKLIST (localStorage + Share Code + .ics Export)
  // ==========================================================================
  function populateChecklistCategoryFilter() {
    const sel = document.getElementById('chk-cat-filter');
    const cats = Array.from(new Set(DATA.checklist.map(c => c.category)));
    cats.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c;
      opt.textContent = c;
      sel.appendChild(opt);
    });
  }

  function renderChecklist() {
    const total = DATA.checklist.length;
    const doneCount = DATA.checklist.filter(c => !!state.checklistDone[c.id]).length;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;

    document.getElementById('nav-check-count').textContent = `${doneCount}/${total}`;
    document.getElementById('kpi-check-val').textContent = `${doneCount} / ${total}`;
    document.getElementById('kpi-check-pct').textContent = `${pct}%`;
    document.getElementById('kpi-check-bar').style.width = `${pct}%`;
    document.getElementById('chk-progress-title').textContent = `${doneCount} av ${total} uppgifter klara`;
    document.getElementById('chk-progress-pct').textContent = `${pct}%`;
    document.getElementById('chk-progress-bar').style.width = `${pct}%`;

    const filtered = DATA.checklist.filter(item => {
      const isDone = !!state.checklistDone[item.id];
      if (state.chkStatusFilter === 'todo' && isDone) return false;
      if (state.chkStatusFilter === 'done' && !isDone) return false;
      if (state.chkWhoFilter !== 'all' && !item.appliesTo.includes(state.chkWhoFilter)) return false;
      if (state.chkCatFilter !== 'all' && item.category !== state.chkCatFilter) return false;
      return true;
    });

    const container = document.getElementById('checklist-groups');
    if (filtered.length === 0) {
      container.innerHTML = '<div class="empty-state">Inga punkter matchar filtret!</div>';
      return;
    }

    const groups = new Map();
    filtered.forEach(item => {
      if (!groups.has(item.category)) groups.set(item.category, []);
      groups.get(item.category).push(item);
    });

    container.innerHTML = Array.from(groups.entries()).map(([cat, items]) => {
      const catDone = items.filter(i => !!state.checklistDone[i.id]).length;
      return `
        <div class="group-card">
          <div class="group-header">
            <h3>${esc(cat)}</h3>
            <span class="mono small muted">${catDone} / ${items.length}</span>
          </div>
          ${items.map(item => {
            const done = !!state.checklistDone[item.id];
            const dlClass = item.timezone === 'CN' ? 'badge-amber' : (item.timezone === 'CEST' ? 'badge-terra' : 'badge-neutral');
            const whoClass = item.appliesTo === 'Kompis' ? 'badge-slate' : 'badge-neutral';
            return `
              <div class="check-item ${done ? 'is-done' : ''}">
                <input class="check-box" type="checkbox" id="${esc(item.id)}" data-chk-id="${esc(item.id)}" ${done ? 'checked' : ''} />
                <div class="check-body">
                  <div class="check-top">
                    <label class="check-title" for="${esc(item.id)}">${esc(item.task)}</label>
                    <div class="check-badges">
                      <span class="badge ${whoClass}">${esc(item.appliesTo)}</span>
                      <span class="badge ${dlClass} mono">${esc(item.deadline)}</span>
                    </div>
                  </div>
                  <p class="check-desc">${esc(item.details)}</p>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }).join('');
  }

  // Export RFC 5545 .ics calendar file with all critical ticket drops & alarms
  function exportDeadlinesIcs() {
    const items = DATA.icsDeadlines || [];
    if (!items.length) return;

    const toIcsUtc = iso => {
      const d = new Date(iso);
      const pad = n => String(n).padStart(2, '0');
      return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;
    };
    const escIcs = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
    const stamp = toIcsUtc(new Date().toISOString());

    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Kina 2027 Reseplan//SV',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'X-WR-CALNAME:Kina 2027 – Biljettsläpp',
    ];

    items.forEach(ev => {
      const start = new Date(ev.startIso);
      const end = new Date(start.getTime() + 30 * 60000);
      lines.push('BEGIN:VEVENT');
      lines.push(`UID:${ev.id}@kina2027.local`);
      lines.push(`DTSTAMP:${stamp}`);
      if (ev.allDay) {
        const ymd = ev.startIso.slice(0, 10).replace(/-/g, '');
        lines.push(`DTSTART;VALUE=DATE:${ymd}`);
      } else {
        lines.push(`DTSTART:${toIcsUtc(start.toISOString())}`);
        lines.push(`DTEND:${toIcsUtc(end.toISOString())}`);
      }
      lines.push(`SUMMARY:${escIcs(ev.title)}`);
      lines.push(`DESCRIPTION:${escIcs(`${ev.desc} [Gäller: ${ev.appliesTo} | ${ev.tzNote}]`)}`);
      lines.push('BEGIN:VALARM');
      lines.push('ACTION:DISPLAY');
      lines.push('TRIGGER:-PT15M');
      lines.push(`DESCRIPTION:${escIcs(ev.title)}`);
      lines.push('END:VALARM');
      lines.push('END:VEVENT');
    });

    lines.push('END:VCALENDAR');
    const blob = new Blob([lines.join('\r\n') + '\r\n'], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Kina-2027-Biljettslapp.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Kalenderfil (.ics) med ${items.length} biljettsläpp nedladdad!`);
  }

  function shareChecklistCode() {
    const doneNums = DATA.checklist
      .filter(c => !!state.checklistDone[c.id])
      .map(c => c.id.replace('chk-', ''));
    const code = `KINA27:${doneNums.join(',')}`;
    copyText(code, `Delningskod kopierad (${doneNums.length} klara) – skicka i gruppchatten!`);
  }

  function importChecklistCode() {
    const input = prompt('Klistra in delningskod från en kompis (t.ex. KINA27:1,2,5):');
    if (!input) return;
    const trimmed = input.trim();
    if (!trimmed.startsWith('KINA27:')) {
      showToast('Ogiltig kod – måste börja med KINA27:');
      return;
    }
    const body = trimmed.slice(7).trim();
    const nums = body ? body.split(',').map(s => s.trim()).filter(Boolean) : [];
    const doneSet = new Set(nums.map(n => `chk-${n}`));
    DATA.checklist.forEach(c => { state.checklistDone[c.id] = doneSet.has(c.id); });
    saveJson(STORAGE_KEYS.checklist, state.checklistDone);
    renderChecklist();
    showToast(`Importerade ${doneSet.size} avbockade uppgifter!`);
  }

  // ==========================================================================
  // 5. RENDER PACKLIST (localStorage)
  // ==========================================================================
  function renderPacklist() {
    const packedCount = DATA.packlist.filter(i => state.packStatus[i.id] === 'Packad').length;
    const buyCount = DATA.packlist.filter(i => state.packStatus[i.id] === 'Köps i Kina').length;
    const toPackTotal = DATA.packlist.length - buyCount;
    const pct = toPackTotal > 0 ? Math.round((packedCount / toPackTotal) * 100) : 100;

    document.getElementById('nav-pack-count').textContent = `${packedCount}/${toPackTotal}`;
    document.getElementById('kpi-pack-val').textContent = `${packedCount} / ${toPackTotal}`;
    document.getElementById('kpi-pack-pct').textContent = `${pct}%`;
    document.getElementById('kpi-pack-bar').style.width = `${pct}%`;
    document.getElementById('pck-progress-title').textContent = `${packedCount} av ${toPackTotal} packade`;
    document.getElementById('pck-progress-sub').textContent = `${buyCount} pryl(ar) markerade ”Köps i Kina” • Sparat lokalt`;
    document.getElementById('pck-progress-pct').textContent = `${pct}%`;
    document.getElementById('pck-progress-bar').style.width = `${pct}%`;

    const filtered = DATA.packlist.filter(item => {
      const st = state.packStatus[item.id] || 'Ej packad';
      if (state.pckStatusFilter === 'todo' && st !== 'Ej packad') return false;
      if (state.pckStatusFilter === 'packed' && st !== 'Packad') return false;
      if (state.pckStatusFilter === 'buy' && st !== 'Köps i Kina') return false;
      if (state.pckPrioFilter !== 'all' && item.priority !== state.pckPrioFilter) return false;
      return true;
    });

    const container = document.getElementById('packlist-groups');
    if (filtered.length === 0) {
      container.innerHTML = '<div class="empty-state">Inga prylar matchar filtret!</div>';
      return;
    }

    const groups = new Map();
    filtered.forEach(item => {
      if (!groups.has(item.category)) groups.set(item.category, []);
      groups.get(item.category).push(item);
    });

    container.innerHTML = Array.from(groups.entries()).map(([cat, items]) => `
      <div class="group-card">
        <div class="group-header">
          <h3>${esc(cat)}</h3>
          <span class="mono small muted">${items.length} st</span>
        </div>
        ${items.map(item => {
          const st = state.packStatus[item.id] || 'Ej packad';
          const isPacked = st === 'Packad';
          const prioBadge = item.priority === 'KRITISKT'
            ? 'badge-terra'
            : (item.priority === 'Måste' ? 'badge-amber' : 'badge-neutral');
          return `
            <div class="check-item ${isPacked ? 'is-done' : ''}">
              <input class="check-box" type="checkbox" id="${esc(item.id)}" data-pck-chk="${esc(item.id)}" ${isPacked ? 'checked' : ''} />
              <div class="check-body">
                <div class="check-top">
                  <label class="check-title" for="${esc(item.id)}">${esc(item.item)}</label>
                  <div class="check-badges">
                    <span class="badge ${prioBadge}">${esc(item.priority)}</span>
                    <select class="status-select" data-pck-sel="${esc(item.id)}" aria-label="Packstatus för ${esc(item.item)}">
                      <option value="Ej packad" ${st === 'Ej packad' ? 'selected' : ''}>Ej packad</option>
                      <option value="Packad" ${st === 'Packad' ? 'selected' : ''}>Packad</option>
                      <option value="Köps i Kina" ${st === 'Köps i Kina' ? 'selected' : ''}>Köps i Kina</option>
                    </select>
                  </div>
                </div>
                <p class="check-desc">${esc(item.tips)}</p>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `).join('');
  }

  // ==========================================================================
  // 6. MODALS: TAXI CARD, CURRENCY CONVERTER & OFFLINE GUIDE
  // ==========================================================================
  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop').forEach(m => { m.hidden = true; });
    document.body.style.overflow = '';
  }

  function openModal(id) {
    closeAllModals();
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function openTaxiModal(items, badgeText = 'VISA FÖR CHAUFFÖREN') {
    if (!items || items.length === 0) return;
    state.taxiModalItems = items;
    state.taxiModalIndex = 0;
    document.getElementById('taxi-modal-badge').textContent = badgeText;
    renderTaxiModalContent();
    openModal('modal-taxi');
  }

  function renderTaxiModalContent() {
    const items = state.taxiModalItems;
    const cur = items[state.taxiModalIndex] || items[0];
    const switcher = document.getElementById('taxi-card-switcher');
    if (items.length > 1) {
      switcher.style.display = 'flex';
      switcher.innerHTML = items.map((it, i) => `
        <button class="chip ${i === state.taxiModalIndex ? 'active' : ''}" data-taxi-idx="${i}">${esc(it.label)}</button>
      `).join('');
    } else {
      switcher.style.display = 'none';
      switcher.innerHTML = '';
    }
    document.getElementById('taxi-modal-title').textContent = cur.label;
    document.getElementById('taxi-modal-cn').textContent = cur.cn;
    document.getElementById('taxi-modal-pinyin').textContent = cur.pinyin || '';
    const addrEl = document.getElementById('taxi-modal-addr');
    addrEl.textContent = cur.address || '';
    addrEl.style.display = cur.address ? 'block' : 'none';
  }

  function updateFxFromCny(cnyVal) {
    const fx = state.sim.exchangeRate;
    const sekInput = document.getElementById('fx-sek-input');
    const warnBox = document.getElementById('fx-200-warning');
    const warnTxt = document.getElementById('fx-200-text');

    if (isNaN(cnyVal) || cnyVal <= 0) {
      sekInput.value = '';
      warnBox.hidden = true;
      return;
    }
    const sek = cnyVal * fx;
    sekInput.value = Math.round(sek);
    if (cnyVal > 200) {
      const feeSek = Math.round(sek * 0.03);
      const splits = Math.ceil(cnyVal / 200);
      warnTxt.textContent = `Alipay/WeChat tar 3 % avgift på hela beloppet över 200 CNY (+ca ${feeSek} kr). Be att få splitta betalningen i ${splits} delar ≤ 200 CNY så blir avgiften 0 kr!`;
      warnBox.hidden = false;
    } else {
      warnBox.hidden = true;
    }
  }

  function updateFxFromSek(sekVal) {
    const fx = state.sim.exchangeRate;
    const cnyInput = document.getElementById('fx-cny-input');
    if (isNaN(sekVal) || sekVal <= 0) {
      cnyInput.value = '';
      document.getElementById('fx-200-warning').hidden = true;
      return;
    }
    const cny = Math.round(sekVal / fx);
    cnyInput.value = cny;
    updateFxFromCny(cny);
    // keep user's typed SEK exact
    document.getElementById('fx-sek-input').value = sekVal;
  }

  function renderOfflineGuide() {
    const emEl = document.getElementById('guide-emergency-list');
    emEl.innerHTML = (DATA.emergencyContacts || []).map(c => `
      <a class="emergency-card" href="tel:${esc(c.number)}">
        <span class="emergency-num">${esc(c.number)}</span>
        <span class="emergency-lbl">${esc(c.label)}</span>
        <span class="emergency-note">${esc(c.note)}</span>
      </a>
    `).join('');

    const phEl = document.getElementById('guide-phrases-list');
    phEl.innerHTML = (DATA.phraseCards || []).map((p, idx) => `
      <button type="button" class="phrase-card" data-phrase-idx="${idx}">
        <span class="phrase-sv">${esc(p.sv)}</span>
        <span class="phrase-cn">${esc(p.cn)}</span>
        <span class="phrase-py">${esc(p.pinyin)}</span>
      </button>
    `).join('');
  }

  // ==========================================================================
  // EVENT BINDINGS & PWA SERVICE WORKER
  // ==========================================================================
  function bindEvents() {
    // Tab switching
    document.querySelectorAll('[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });
    document.querySelectorAll('[data-nav]').forEach(link => {
      link.addEventListener('click', e => { e.preventDefault(); switchTab(link.dataset.nav); });
    });
    document.querySelectorAll('[data-jump]').forEach(card => {
      card.addEventListener('click', () => switchTab(card.dataset.jump));
    });
    window.addEventListener('hashchange', () => {
      const h = window.location.hash.replace('#', '');
      if (VALID_TABS.includes(h)) switchTab(h, false);
    });

    // Theme toggle (Dark / Light mode persisted in localStorage)
    function applyTheme(theme) {
      const isDark = theme === 'dark';
      if (isDark) {
        document.documentElement.dataset.theme = 'dark';
      } else {
        delete document.documentElement.dataset.theme;
      }
      const ico = document.getElementById('theme-ico');
      if (ico) ico.textContent = isDark ? '☀️' : '🌙';
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) metaTheme.setAttribute('content', isDark ? '#121110' : '#c44536');
      try { localStorage.setItem(STORAGE_KEYS.theme, isDark ? 'dark' : 'light'); } catch { /* ignore */ }
    }
    const initDark = document.documentElement.dataset.theme === 'dark';
    applyTheme(initDark ? 'dark' : 'light');
    document.getElementById('btn-toggle-theme').addEventListener('click', () => {
      const nowDark = document.documentElement.dataset.theme === 'dark';
      applyTheme(nowDark ? 'light' : 'dark');
    });

    // Topbar tools & modals
    document.getElementById('btn-open-fx').addEventListener('click', () => {
      openModal('modal-fx');
      const inp = document.getElementById('fx-cny-input');
      if (!inp.value) { inp.value = 180; updateFxFromCny(180); }
      setTimeout(() => inp.focus(), 60);
    });
    document.getElementById('btn-open-guide').addEventListener('click', () => openModal('modal-guide'));

    document.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', closeAllModals);
    });
    document.querySelectorAll('.modal-backdrop').forEach(bd => {
      bd.addEventListener('click', e => { if (e.target === bd) closeAllModals(); });
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAllModals(); });

    // Taxi modal interactions
    document.getElementById('taxi-card-switcher').addEventListener('click', e => {
      const btn = e.target.closest('[data-taxi-idx]');
      if (!btn) return;
      state.taxiModalIndex = parseInt(btn.dataset.taxiIdx, 10);
      renderTaxiModalContent();
    });
    document.getElementById('btn-copy-taxi-cn').addEventListener('click', () => {
      const cur = state.taxiModalItems[state.taxiModalIndex];
      if (!cur) return;
      const txt = cur.address ? `${cur.cn} ${cur.address}` : cur.cn;
      copyText(txt, `Kopierade: ${cur.cn}`);
    });

    // Phrase card -> open fullscreen in taxi modal!
    document.getElementById('guide-phrases-list').addEventListener('click', e => {
      const btn = e.target.closest('[data-phrase-idx]');
      if (!btn) return;
      const p = DATA.phraseCards[parseInt(btn.dataset.phraseIdx, 10)];
      if (!p) return;
      openTaxiModal([{ label: p.sv, cn: p.cn, pinyin: p.pinyin, address: '' }], `PEKA & VISA • ${p.category.toUpperCase()}`);
    });

    // FX converter interactions
    document.getElementById('fx-cny-input').addEventListener('input', e => updateFxFromCny(parseFloat(e.target.value)));
    document.getElementById('fx-sek-input').addEventListener('input', e => updateFxFromSek(parseFloat(e.target.value)));
    document.getElementById('fx-quick-chips').addEventListener('click', e => {
      const btn = e.target.closest('[data-fxcny]');
      if (!btn) return;
      const v = parseFloat(btn.dataset.fxcny);
      document.getElementById('fx-cny-input').value = v;
      updateFxFromCny(v);
    });

    // Map provider switchers
    document.getElementById('map-provider-toggle').addEventListener('click', e => {
      const btn = e.target.closest('[data-mapapp]');
      if (btn) setMapApp(btn.dataset.mapapp);
    });
    document.getElementById('schedule-mapapp-select').addEventListener('change', e => setMapApp(e.target.value));

    // .ics export buttons
    document.getElementById('btn-export-ics-overview').addEventListener('click', exportDeadlinesIcs);
    document.getElementById('btn-export-ics-chk').addEventListener('click', exportDeadlinesIcs);
    document.getElementById('btn-copy-chk-code').addEventListener('click', shareChecklistCode);
    document.getElementById('btn-import-chk-code').addEventListener('click', importChecklistCode);

    // Schedule controls
    document.getElementById('schedule-search').addEventListener('input', e => {
      state.scheduleSearch = e.target.value;
      renderSchedule();
    });
    document.getElementById('schedule-traveler-filter').addEventListener('change', e => {
      state.scheduleTraveler = e.target.value;
      renderSchedule();
    });
    document.getElementById('schedule-critical-only').addEventListener('change', e => {
      state.scheduleCriticalOnly = e.target.checked;
      renderSchedule();
    });
    document.getElementById('schedule-city-chips').addEventListener('click', e => {
      const btn = e.target.closest('[data-scity]');
      if (!btn) return;
      state.scheduleCity = btn.dataset.scity;
      renderSchedule();
    });
    document.getElementById('timeline-list').addEventListener('click', e => {
      const taxiBtn = e.target.closest('[data-day-taxi]');
      if (taxiBtn) {
        const dNum = parseInt(taxiBtn.dataset.dayTaxi, 10);
        const dayObj = DATA.days.find(d => d.day === dNum);
        if (dayObj) openTaxiModal(getTaxiCardsForDay(dayObj), `DAG ${dayObj.day} • VISA FÖR CHAUFFÖREN`);
        return;
      }
      const hdr = e.target.closest('.day-header');
      if (!hdr) return;
      const card = hdr.closest('.day-card');
      const day = card.dataset.day;
      const nowCollapsed = !card.classList.contains('collapsed');
      card.classList.toggle('collapsed', nowCollapsed);
      hdr.setAttribute('aria-expanded', String(!nowCollapsed));
      state.collapsedDays[day] = nowCollapsed;
      saveJson(STORAGE_KEYS.collapsed, state.collapsedDays);
    });
    document.getElementById('btn-expand-all').addEventListener('click', () => {
      state.collapsedDays = {};
      saveJson(STORAGE_KEYS.collapsed, state.collapsedDays);
      renderSchedule();
    });
    document.getElementById('btn-collapse-all').addEventListener('click', () => {
      DATA.days.forEach(d => { state.collapsedDays[d.day] = true; });
      saveJson(STORAGE_KEYS.collapsed, state.collapsedDays);
      renderSchedule();
    });

    // Budget view toggle & detail tabs
    document.getElementById('budget-view-toggle').addEventListener('click', e => {
      const btn = e.target.closest('[data-bview]');
      if (!btn) return;
      state.budgetView = btn.dataset.bview;
      document.querySelectorAll('#budget-view-toggle .seg-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderBudget();
    });
    document.querySelector('.detail-tab-bar').addEventListener('click', e => {
      const btn = e.target.closest('[data-dtab]');
      if (!btn) return;
      state.activeDetailTab = btn.dataset.dtab;
      document.querySelectorAll('.dtab').forEach(b => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.dtab-panel').forEach(p => p.classList.toggle('active', p.id === `dtab-${state.activeDetailTab}`));
    });
    document.getElementById('act-region-chips').addEventListener('click', e => {
      const btn = e.target.closest('[data-areg]');
      if (!btn) return;
      state.activityRegion = btn.dataset.areg;
      renderBudget();
    });

    // Simulator inputs
    const syncSimInputs = () => {
      document.getElementById('sim-room').value = state.sim.roomModeOdd;
      document.getElementById('sim-fx').value = state.sim.exchangeRate;
      document.getElementById('sim-food').value = state.sim.foodPerDayCny;
      document.getElementById('sim-local').value = state.sim.localTransportDayCny;
      document.getElementById('sim-buffer').value = state.sim.bufferPct;
      document.getElementById('sim-arn').value = state.sim.arlandaTransferSek;
    };
    syncSimInputs();

    document.getElementById('sim-room').addEventListener('change', e => { state.sim.roomModeOdd = e.target.value; renderBudget(); });
    document.getElementById('sim-fx').addEventListener('input', e => { const v = parseFloat(e.target.value); if (v > 0) { state.sim.exchangeRate = v; renderBudget(); } });
    document.getElementById('sim-food').addEventListener('input', e => { const v = parseFloat(e.target.value); if (!isNaN(v) && v >= 0) { state.sim.foodPerDayCny = v; renderBudget(); } });
    document.getElementById('sim-local').addEventListener('input', e => { const v = parseFloat(e.target.value); if (!isNaN(v) && v >= 0) { state.sim.localTransportDayCny = v; renderBudget(); } });
    document.getElementById('sim-buffer').addEventListener('input', e => { const v = parseFloat(e.target.value); if (!isNaN(v) && v >= 0) { state.sim.bufferPct = v; renderBudget(); } });
    document.getElementById('sim-arn').addEventListener('input', e => { const v = parseFloat(e.target.value); if (!isNaN(v) && v >= 0) { state.sim.arlandaTransferSek = v; renderBudget(); } });
    document.getElementById('btn-reset-sim').addEventListener('click', () => {
      state.sim = {
        roomModeOdd: DATA.params.roomModeOdd,
        exchangeRate: DATA.params.exchangeRate,
        foodPerDayCny: DATA.params.foodPerDayCny,
        localTransportDayCny: DATA.params.localTransportDayCny,
        bufferPct: Math.round(DATA.params.bufferPct * 100),
        arlandaTransferSek: 0,
      };
      syncSimInputs();
      renderBudget();
    });

    // Checklist interactions
    document.getElementById('checklist-groups').addEventListener('change', e => {
      const cb = e.target.closest('[data-chk-id]');
      if (!cb) return;
      state.checklistDone[cb.dataset.chkId] = cb.checked;
      saveJson(STORAGE_KEYS.checklist, state.checklistDone);
      renderChecklist();
    });
    document.getElementById('chk-status-filter').addEventListener('click', e => {
      const btn = e.target.closest('[data-cstatus]');
      if (!btn) return;
      state.chkStatusFilter = btn.dataset.cstatus;
      document.querySelectorAll('#chk-status-filter .seg-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderChecklist();
    });
    document.getElementById('chk-who-filter').addEventListener('change', e => { state.chkWhoFilter = e.target.value; renderChecklist(); });
    document.getElementById('chk-cat-filter').addEventListener('change', e => { state.chkCatFilter = e.target.value; renderChecklist(); });
    document.getElementById('btn-reset-checklist').addEventListener('click', () => {
      if (!confirm('Nollställa alla avbockningar i checklistan?')) return;
      state.checklistDone = {};
      DATA.checklist.forEach(i => { state.checklistDone[i.id] = !!i.defaultDone; });
      saveJson(STORAGE_KEYS.checklist, state.checklistDone);
      renderChecklist();
    });

    // Packlist interactions
    document.getElementById('packlist-groups').addEventListener('change', e => {
      const cb = e.target.closest('[data-pck-chk]');
      if (cb) {
        state.packStatus[cb.dataset.pckChk] = cb.checked ? 'Packad' : 'Ej packad';
        saveJson(STORAGE_KEYS.packlist, state.packStatus);
        renderPacklist();
        return;
      }
      const sel = e.target.closest('[data-pck-sel]');
      if (sel) {
        state.packStatus[sel.dataset.pckSel] = sel.value;
        saveJson(STORAGE_KEYS.packlist, state.packStatus);
        renderPacklist();
      }
    });
    document.getElementById('pck-status-filter').addEventListener('click', e => {
      const btn = e.target.closest('[data-pstatus]');
      if (!btn) return;
      state.pckStatusFilter = btn.dataset.pstatus;
      document.querySelectorAll('#pck-status-filter .seg-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderPacklist();
    });
    document.getElementById('pck-prio-filter').addEventListener('change', e => { state.pckPrioFilter = e.target.value; renderPacklist(); });
    document.getElementById('btn-reset-packlist').addEventListener('click', () => {
      if (!confirm('Återställa packlistan till standardläget?')) return;
      state.packStatus = {};
      DATA.packlist.forEach(i => { state.packStatus[i.id] = i.defaultStatus || 'Ej packad'; });
      saveJson(STORAGE_KEYS.packlist, state.packStatus);
      renderPacklist();
    });
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
      return; // Skip silently when opened via file://
    }
    navigator.serviceWorker.register('./sw.js')
      .then(() => {
        const badge = document.getElementById('pwa-status-badge');
        if (badge) badge.style.display = 'inline-flex';
      })
      .catch(() => { /* ignore */ });
  }

  // ==========================================================================
  // BOOT
  // ==========================================================================
  renderOverviewStatic();
  renderOfflineGuide();
  populateChecklistCategoryFilter();
  bindEvents();
  initMap();
  setMapApp(state.mapApp);
  renderChecklist();
  renderPacklist();
  updateCountdown();
  setInterval(updateCountdown, 30000);
  registerServiceWorker();

  const initialHash = window.location.hash.replace('#', '');
  if (VALID_TABS.includes(initialHash)) {
    switchTab(initialHash, false);
  }
})();
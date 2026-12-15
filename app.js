// ============================================================================
// KINA 2027 – REN APP-LOGIK (läser all data från window.TRIP_DATA i data.js)
// ============================================================================

(function () {
  'use strict';

  const DATA = window.TRIP_DATA;
  if (!DATA) {
    document.body.innerHTML = '<p style="padding:32px;font-family:sans-serif">Kunde inte läsa <code>data.js</code>.</p>';
    return;
  }

  const STORAGE_KEYS = {
    checklist: 'kina2027_checklist_v2',
    packlist:  'kina2027_packlist_v2',
    collapsed: 'kina2027_collapsed_days_v2',
    mapApp:    'kina2027_mapapp_v1',
    theme:     'kina2027_theme_v1',
  };

  const state = {
    activeTab: 'oversikt',
    mapApp: loadJson(STORAGE_KEYS.mapApp, 'google'),
    scheduleCity: 'Alla',
    scheduleTraveler: 'all',
    scheduleSearch: '',
    scheduleFixedOnly: false,
    collapsedDays: loadJson(STORAGE_KEYS.collapsed, {}),
    budgetView: 'main',
    activeDetailTab: 'activities',
    activityRegion: 'Alla',
    sim: {
      roomModeOdd: DATA.params.roomModeOdd,
      exchangeRate: DATA.params.exchangeRate,
      foodPerDayCny: DATA.params.foodPerDayCny,
      bufferPct: Math.round(DATA.params.bufferPct * 100),
    },
    checklistDone: initChecklistState(),
    chkStatusFilter: 'all',
    chkWhoFilter: 'all',
    chkCatFilter: 'all',
    packStatus: initPacklistState(),
    pckStatusFilter: 'all',
    pckPrioFilter: 'all',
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
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2400);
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
      prompt('Kopiera texten:', text);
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

  function fmtSek(n) { return `${Math.round(n).toLocaleString('sv-SE')} kr`; }
  function fmtCny(n) { return `${Math.round(n).toLocaleString('sv-SE')} CNY`; }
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

  // --- Kartapp-länkar (Google / Apple / Amap) ---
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
    if (state.mapApp === 'apple') return `https://maps.apple.com/?q=${encodeURIComponent(q)}`;
    if (state.mapApp === 'amap') return `https://uri.amap.com/search?keyword=${encodeURIComponent(cnKeyword || q)}&callnative=1`;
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
    renderSchedule();
    renderBudget();
    refreshMapPopupLinks();
  }

  // ==========================================================================
  // BUDGET ENGINE
  // ==========================================================================
  function computeBudget() {
    const p = DATA.params;
    const fx = state.sim.exchangeRate;
    const bufPct = state.sim.bufferPct / 100;
    const foodDay = state.sim.foodPerDayCny;
    const localDay = p.localTransportDayCny;
    const roomMode = state.sim.roomModeOdd;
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

    const preRows = DATA.budget.pretravelAndRunning.map(item => ({
      ...item,
      calcMainSek: item.cnyFixed ? item.cnyFixed * fx : item.mainSek,
      calcFriendSek: item.cnyFixed ? item.cnyFixed * fx : item.friendSek,
    }));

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
      { key: 'flights',   name: 'Internationella Open-jaw-flyg',     desc: 'ARN→BJS & KMG→ARN (huvudgrupp) resp. ARN→CKG & KMG→ARN (kompis), inkl. bagage', color: '#c44536', main: p.flightMainSek, friend: p.flightFriendSek },
      { key: 'food',      name: 'Mat & Dryck',                       desc: `${foodDay} CNY/dag × 30 resp. 13 dgr i Kina`,                                   color: '#d97706', main: foodMain,        friend: foodFriend },
      { key: 'hotels',    name: 'Boende (3★ hotellkedjor)',          desc: `29 nätter huvudgrupp / 12 nätter kompis (${roomMode} vid 3 pers)`,              color: '#2f5568', main: hotelMain,       friend: hotelFriend },
      { key: 'pretravel', name: 'Före avresa & Vacciner',            desc: 'Twinrix + Tyfoid, eSIM, apotek, 3C-powerbank, försäkring',                      color: '#6b5b95', main: preTravelMain,   friend: preTravelFriend },
      { key: 'activities',name: 'Aktiviteter & Guidelines',          desc: 'Fullpris på alla 26 punkter inkl. valfria dagsturer (Leshan, Dazu, Sanxingdui)',color: '#246a4e', main: actMain,         friend: actFriend },
      { key: 'domestic',  name: 'Snabbtåg i Kina (100 % tåg)',       desc: 'Samtliga 11 tågsträckor (inkl. valfria dagsturer) via Railway12306',            color: '#4c7c89', main: domMain,         friend: domFriend },
      { key: 'local',     name: 'Lokal transport (metro/DiDi)',      desc: `${localDay} CNY/dag × 30 resp. 13 dgr`,                                         color: '#8c6d46', main: localMain,       friend: localFriend },
      { key: 'running',   name: 'Tvätt, Diamox & Betalavgifter',     desc: 'Hotelltvätt, ev. Diamox & kortavgifter (0,8 %)',                                color: '#7a746c', main: runningMain,     friend: runningFriend },
    ].map(c => ({ ...c, group: c.main * nMain + c.friend * nFriend }));

    const subMain = categories.reduce((s, c) => s + c.main, 0);
    const subFriend = categories.reduce((s, c) => s + c.friend, 0);
    const subGroup = subMain * nMain + subFriend * nFriend;

    const bufMain = subMain * bufPct;
    const bufFriend = subFriend * bufPct;
    const bufGroup = subGroup * bufPct;

    return {
      categories,
      hotelRows,
      weightedAvgTwinCny,
      transportRows,
      activityRows,
      preRows,
      payFeeMain,
      payFeeFriend,
      main:   { sub: subMain,   buf: bufMain,   total: subMain + bufMain,     margin: p.maxBudgetCapSek - (subMain + bufMain), avgNight: hotelMain / p.mainNights },
      friend: { sub: subFriend, buf: bufFriend, total: subFriend + bufFriend, avgNight: hotelFriend / p.friendNights },
      group:  { sub: subGroup,  buf: bufGroup,  total: subGroup + bufGroup },
      cap: p.maxBudgetCapSek,
    };
  }

  // ==========================================================================
  // NAVIGATION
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
    state.scheduleFixedOnly = false;
    document.getElementById('schedule-search').value = '';
    document.getElementById('schedule-traveler-filter').value = 'all';
    document.getElementById('schedule-fixed-only').checked = false;
    renderSchedule();
    switchTab('schema');
  }

  // ==========================================================================
  // 1. OVERVIEW & MAP
  // ==========================================================================
  function renderOverviewStatic() {
    document.getElementById('brand-title').textContent = DATA.meta.title;
    document.getElementById('hero-title').textContent = DATA.meta.title;
    document.getElementById('hero-subtitle').textContent = DATA.meta.subtitle;
    document.getElementById('hero-group-summary').textContent = DATA.meta.groupSummary;
    document.getElementById('info-visa-text').textContent = DATA.meta.visaSummary;
    document.getElementById('info-baggage-text').textContent = DATA.meta.trainBaggageRule;
    document.getElementById('pack-baggage-banner').textContent = DATA.meta.trainBaggageRule;
    document.getElementById('footer-source').textContent = DATA.meta.sourceFile;

    const routeLink = DATA.usefulLinks.find(l => l.tag === 'Karta');
    if (routeLink) document.getElementById('open-full-route-maps').href = routeLink.url;

    document.getElementById('useful-links-list').innerHTML = DATA.usefulLinks.map(l => `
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
    const topoLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', { attribution: 'Tiles &copy; Esri', maxZoom: 18 });
    const streetLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', { attribution: 'Tiles &copy; Esri', maxZoom: 18 });
    const satLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { attribution: 'Tiles &copy; Esri', maxZoom: 18 });

    topoLayer.addTo(leafletMap);
    L.control.layers({ 'Topografi': topoLayer, 'Karta': streetLayer, 'Satellit': satLayer }, null, { position: 'topright' }).addTo(leafletMap);

    const allBoundsCoords = [];

    (DATA.routeLegs || []).forEach(leg => {
      leg.path.forEach(pt => allBoundsCoords.push(pt));
      L.polyline(leg.path, { color: '#ffffff', weight: 6, opacity: 0.72, interactive: false }).addTo(leafletMap);
      const line = L.polyline(leg.path, { color: '#c44536', weight: 3.2, opacity: 0.92, lineJoin: 'round', lineCap: 'round' }).addTo(leafletMap);
      const tooltipHtml = `
        <div style="font-family:system-ui,sans-serif;line-height:1.35;color:var(--text)">
          <strong>🚄 ${esc(leg.label)}</strong><br/>
          <span style="font-size:12px;color:var(--text-muted)">${esc(leg.day)} • ${esc(leg.duration)}</span><br/>
          <span style="font-size:11.5px;color:var(--text-light)">${esc(leg.via)}</span>
        </div>
      `;
      line.bindTooltip(tooltipHtml, { sticky: true, direction: 'top', opacity: 0.96 });
      line.on('mouseover', () => line.setStyle({ weight: 5.4, opacity: 1 }));
      line.on('mouseout', () => line.setStyle({ weight: 3.2, opacity: 0.92 }));
    });

    (DATA.waypoints || []).forEach(wp => {
      const wpIcon = L.divIcon({ className: '', html: '<div class="waypoint-marker"></div>', iconSize: [14, 14], iconAnchor: [7, 7] });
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
      const icon = L.divIcon({ className: '', html: `<div class="china-marker">${idx + 1}</div>`, iconSize: [26, 26], iconAnchor: [13, 13] });
      c._marker = L.marker([c.lat, c.lng], { icon, zIndexOffset: 500 }).addTo(leafletMap).bindPopup(buildCityPopupHtml(c, idx));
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
      document.getElementById('cd-days').textContent = `Dag ${Math.floor((now - target) / 86400000)}`;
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
    document.getElementById('cd-days').textContent = String(Math.floor(diff / 86400000));
    document.getElementById('cd-hours').textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
    document.getElementById('cd-mins').textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
  }

  // ==========================================================================
  // 2. SCHEDULE (Fasta måsten vs Fri tid / Guidelines)
  // ==========================================================================
  function getTaxiCardsForDay(dayObj) {
    return (DATA.taxiCards || []).filter(t => t.day === dayObj.day).map(t => ({
      label: t.label, cn: t.cn, pinyin: t.pinyin,
    }));
  }

  function renderScheduleCityChips() {
    const cities = ['Alla', 'Beijing', "Xi'an", 'Chengdu', 'Chongqing', 'Yunnan', 'Dali', 'Lijiang', 'Shangri-La', 'Kunming'];
    document.getElementById('schedule-city-chips').innerHTML = cities.map(city => `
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
      if (state.scheduleFixedOnly && d.dayType !== 'fixed') return false;
      if (q) {
        const hay = `${d.day} ${d.date} ${d.weekday} ${d.title} ${d.hotelCity} ${d.transport} ${d.activities} ${d.practical} ${d.foodToTry}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    document.getElementById('schedule-count-info').textContent = `Visar ${filtered.length} av ${DATA.days.length} dagar`;
    const listEl = document.getElementById('timeline-list');

    if (filtered.length === 0) {
      listEl.innerHTML = '<div class="empty-state">Inga dagar matchar dina filter.</div>';
      return;
    }

    listEl.innerHTML = filtered.map(d => {
      const collapsed = !!state.collapsedDays[d.day];
      const isFixed = d.dayType === 'fixed';
      const typeBadge = isFixed
        ? '<span class="badge badge-amber">🔒 Fast / Boka</span>'
        : '<span class="badge badge-jade">🍺 Fri dag / Guideline</span>';
      const friendBadge = d.friendStatus === 'Ja'
        ? '<span class="badge badge-slate">4 pers</span>'
        : (d.friendStatus === 'Flyg ARN' ? '<span class="badge badge-neutral">Kompis flyger ARN</span>' : '');
      const nightsBadge = d.nightsBookedHere > 0
        ? `<span class="badge badge-terra">Incheckning • ${d.nightsBookedHere} n</span>`
        : '';

      const dayTaxi = getTaxiCardsForDay(d);
      const taxiBtnHtml = dayTaxi.length > 0
        ? `<button type="button" class="taxi-btn" data-day-taxi="${d.day}">🚕 Taxi-kort (中文)</button>`
        : '';

      const placeLinks = (d.places || []).map(p => `
        <a class="map-chip" href="${esc(getMapUrl(p.mapsUrl, p.label))}" target="_blank" rel="noopener noreferrer">📍 ${esc(p.label)} ↗</a>
      `).join('');

      const foodHtml = (d.foodToTry && d.foodToTry !== '-')
        ? `<span class="food-tag">🍜 ${esc(d.foodToTry)}</span>`
        : '';

      return `
        <article class="day-card ${isFixed ? 'critical' : 'guideline'} ${collapsed ? 'collapsed' : ''}" data-day="${d.day}">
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
                  <span><strong>${esc(d.hotelCity)}</strong></span>
                  <span>•</span>
                  <span>${esc(d.transport)}</span>
                </div>
              </div>
            </div>
            <div class="day-header-right">
              ${typeBadge}
              ${nightsBadge}
              ${friendBadge}
              <span class="chevron" aria-hidden="true">▾</span>
            </div>
          </button>

          <div class="day-body">
            <div class="day-detail-grid">
              <div>
                <div class="day-section-lbl">${isFixed ? 'Program' : 'Guidelines &amp; Förslag'}</div>
                <p class="day-program">${esc(d.activities)}</p>
              </div>
              <div>
                <div class="day-section-lbl">Praktiskt</div>
                <div class="day-practical ${isFixed ? 'alert' : ''}">${esc(d.practical)}</div>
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
  // 3. BUDGET
  // ==========================================================================
  function renderBudget() {
    const b = computeBudget();
    const view = state.budgetView;
    const fx = state.sim.exchangeRate;

    const fxRateEl = document.getElementById('fx-rate-display');
    if (fxRateEl) fxRateEl.textContent = fx.toFixed(2).replace('.', ',');

    const kpiCapBadge = document.getElementById('kpi-cap-badge');
    const inCap = b.main.margin >= 0;
    kpiCapBadge.textContent = inCap ? 'INOM TAK' : 'ÖVER TAK';
    kpiCapBadge.className = `badge ${inCap ? 'badge-jade' : 'badge-terra'}`;
    document.getElementById('kpi-main-total').textContent = fmtSek(b.main.total);
    document.getElementById('kpi-main-sub').textContent = `Delsumma ${fmtSek(b.main.sub)} • ${inCap ? '+' : ''}${fmtSek(b.main.margin)} till taket`;
    document.getElementById('kpi-friend-total').textContent = fmtSek(b.friend.total);
    document.getElementById('kpi-friend-sub').textContent = `Delsumma ${fmtSek(b.friend.sub)} • ${DATA.params.friendNights} nätter`;

    const activeObj = view === 'main' ? b.main : (view === 'friend' ? b.friend : b.group);
    const labelMap = {
      main:   'Huvudgrupp (30 dgr i Kina) – Totalt ALL-IN',
      friend: 'Kompis (13 dgr i Kina) – Totalt ALL-IN',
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

    const sortedCats = [...b.categories].sort((a, c) => c[view] - a[view]);
    const totalDenom = activeObj.total || 1;
    document.getElementById('budget-category-bars').innerHTML = sortedCats.map(c => {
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
          <span class="cat-name">Säkerhetsbuffert / Ölkassa (${state.sim.bufferPct} %)</span>
          <span><span class="cat-amount">${fmtSek(activeObj.buf)}</span><span class="cat-pct">${((activeObj.buf / totalDenom) * 100).toFixed(1)} %</span></span>
        </div>
        <div class="cat-desc">Uteliv, SJ-tåg Östersund↔ARN &amp; oförutsett</div>
        <div class="cat-track"><div class="cat-fill" style="width:${(activeObj.buf / totalDenom) * 100}%;background:#a8a29e"></div></div>
      </div>
    `;

    renderActivitiesTable(b);

    document.getElementById('hotels-intro').textContent =
      `Utlänningsvänliga 3★ kedjor (Hanting, Home Inn). Rumsval vid 3 pers: ${state.sim.roomModeOdd}. Snitt/natt: Huvudgrupp ${fmtSek(b.main.avgNight)} | Kompis ${fmtSek(b.friend.avgNight)}.`;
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
        <td colspan="3">Totalt snabbtåg</td>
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
        <td><strong>Kort- &amp; betalavgifter (Alipay/WeChat)</strong><span class="td-sub">Köp ≤200 CNY = 0 % avgift!</span></td>
        <td><span class="badge badge-slate">Löpande</span></td>
        <td>Effektiv avgift (${(DATA.params.paymentFeePct * 100).toFixed(1)} %) på lokala utgifter</td>
        <td class="num">${fmtSek(b.payFeeMain)}</td>
        <td class="num">${fmtSek(b.payFeeFriend)}</td>
      </tr>
      <tr class="total-row">
        <td colspan="3">Totalt Före avresa &amp; Övrigt</td>
        <td class="num">${fmtSek(b.preRows.reduce((s, r) => s + r.calcMainSek, 0) + b.payFeeMain)}</td>
        <td class="num">${fmtSek(b.preRows.reduce((s, r) => s + r.calcFriendSek, 0) + b.payFeeFriend)}</td>
      </tr>
    `;
  }

  function renderActivitiesTable(b) {
    const regions = ['Alla', ...Array.from(new Set(DATA.activities.map(a => a.region)))];
    document.getElementById('act-region-chips').innerHTML = regions.map(reg => `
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
        <td><strong>${esc(a.name)}</strong><span class="td-sub">${esc(a.notes)}</span></td>
        <td><span class="badge ${a.friendIncluded ? 'badge-slate' : 'badge-neutral'}">${a.friendIncluded ? 'Ja' : 'Nej'}</span></td>
        <td class="num">${a.entryCny > 0 ? fmtCny(a.entryCny) : 'Gratis'}</td>
        <td class="num">${a.extraCny > 0 ? fmtCny(a.extraCny) : '–'}</td>
        <td class="num"><strong>${fmtSek(a.totalSek)}</strong><span class="td-sub">${fmtCny(a.totalCny)}</span></td>
        <td><a class="map-chip" href="${esc(getMapUrl(a.mapsUrl, a.name))}" target="_blank" rel="noopener noreferrer">${esc(getMapAppLabel())} ↗</a></td>
      </tr>
    `).join('');
  }

  // ==========================================================================
  // 4. CHECKLIST
  // ==========================================================================
  function populateChecklistCategoryFilter() {
    const sel = document.getElementById('chk-cat-filter');
    Array.from(new Set(DATA.checklist.map(c => c.category))).forEach(c => {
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
      container.innerHTML = '<div class="empty-state">Inga punkter matchar filtret.</div>';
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

  // ==========================================================================
  // 5. PACKLIST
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
    document.getElementById('pck-progress-sub').textContent = `${buyCount} pryl(ar) markerade ”Köps i Kina”`;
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
      container.innerHTML = '<div class="empty-state">Inga prylar matchar filtret.</div>';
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
          const prioBadge = item.priority === 'KRITISKT' ? 'badge-terra' : (item.priority === 'Måste' ? 'badge-amber' : 'badge-neutral');
          return `
            <div class="check-item ${isPacked ? 'is-done' : ''}">
              <input class="check-box" type="checkbox" id="${esc(item.id)}" data-pck-chk="${esc(item.id)}" ${isPacked ? 'checked' : ''} />
              <div class="check-body">
                <div class="check-top">
                  <label class="check-title" for="${esc(item.id)}">${esc(item.item)}</label>
                  <div class="check-badges">
                    <span class="badge ${prioBadge}">${esc(item.priority)}</span>
                    <select class="status-select" data-pck-sel="${esc(item.id)}" aria-label="Packstatus">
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
  // 6. MODALS (Taxi-kort, Valutaomvandlare & Nödguide)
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
  }

  function updateFxFromCny(cnyVal) {
    const fx = state.sim.exchangeRate;
    const sekInput = document.getElementById('fx-sek-input');
    const warnBox = document.getElementById('fx-200-warning');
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
      document.getElementById('fx-200-text').textContent =
        `Alipay/WeChat tar 3 % avgift över 200 CNY (+ca ${feeSek} kr). Dela betalningen i ${splits} delar ≤ 200 CNY så blir avgiften 0 kr!`;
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
    document.getElementById('fx-sek-input').value = sekVal;
  }

  function renderOfflineGuide() {
    document.getElementById('guide-emergency-list').innerHTML = (DATA.emergencyContacts || []).map(c => `
      <a class="emergency-card" href="tel:${esc(c.number)}">
        <span class="emergency-num">${esc(c.number)}</span>
        <span class="emergency-lbl">${esc(c.label)}</span>
        <span class="emergency-note">${esc(c.note)}</span>
      </a>
    `).join('');

    document.getElementById('guide-phrases-list').innerHTML = (DATA.phraseCards || []).map((p, idx) => `
      <button type="button" class="phrase-card" data-phrase-idx="${idx}">
        <span class="phrase-sv">${esc(p.sv)}</span>
        <span class="phrase-cn">${esc(p.cn)}</span>
        <span class="phrase-py">${esc(p.pinyin)}</span>
      </button>
    `).join('');
  }

  // ==========================================================================
  // EVENTS & SERVICE WORKER
  // ==========================================================================
  function bindEvents() {
    document.querySelectorAll('[data-tab]').forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));
    document.querySelectorAll('[data-nav]').forEach(link => link.addEventListener('click', e => { e.preventDefault(); switchTab(link.dataset.nav); }));
    document.querySelectorAll('[data-jump]').forEach(card => card.addEventListener('click', () => switchTab(card.dataset.jump)));
    window.addEventListener('hashchange', () => {
      const h = window.location.hash.replace('#', '');
      if (VALID_TABS.includes(h)) switchTab(h, false);
    });

    // Dark / Light mode
    function applyTheme(theme) {
      const isDark = theme === 'dark';
      if (isDark) document.documentElement.dataset.theme = 'dark';
      else delete document.documentElement.dataset.theme;
      const ico = document.getElementById('theme-ico');
      if (ico) ico.textContent = isDark ? '☀️' : '🌙';
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) metaTheme.setAttribute('content', isDark ? '#121110' : '#c44536');
      try { localStorage.setItem(STORAGE_KEYS.theme, isDark ? 'dark' : 'light'); } catch { /* ignore */ }
    }
    applyTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
    document.getElementById('btn-toggle-theme').addEventListener('click', () => {
      applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
    });

    // Topbar modals
    document.getElementById('btn-open-fx').addEventListener('click', () => {
      openModal('modal-fx');
      const inp = document.getElementById('fx-cny-input');
      if (!inp.value) { inp.value = 180; updateFxFromCny(180); }
      setTimeout(() => inp.focus(), 60);
    });
    document.getElementById('btn-open-guide').addEventListener('click', () => openModal('modal-guide'));
    document.querySelectorAll('[data-close-modal]').forEach(btn => btn.addEventListener('click', closeAllModals));
    document.querySelectorAll('.modal-backdrop').forEach(bd => bd.addEventListener('click', e => { if (e.target === bd) closeAllModals(); }));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAllModals(); });

    // Taxi modal
    document.getElementById('taxi-card-switcher').addEventListener('click', e => {
      const btn = e.target.closest('[data-taxi-idx]');
      if (!btn) return;
      state.taxiModalIndex = parseInt(btn.dataset.taxiIdx, 10);
      renderTaxiModalContent();
    });
    document.getElementById('btn-copy-taxi-cn').addEventListener('click', () => {
      const cur = state.taxiModalItems[state.taxiModalIndex];
      if (cur) copyText(cur.cn, `Kopierade: ${cur.cn}`);
    });
    document.getElementById('guide-phrases-list').addEventListener('click', e => {
      const btn = e.target.closest('[data-phrase-idx]');
      if (!btn) return;
      const p = DATA.phraseCards[parseInt(btn.dataset.phraseIdx, 10)];
      if (p) openTaxiModal([{ label: p.sv, cn: p.cn, pinyin: p.pinyin }], `PEKA & VISA • ${p.category.toUpperCase()}`);
    });

    // FX converter
    document.getElementById('fx-cny-input').addEventListener('input', e => updateFxFromCny(parseFloat(e.target.value)));
    document.getElementById('fx-sek-input').addEventListener('input', e => updateFxFromSek(parseFloat(e.target.value)));
    document.getElementById('fx-quick-chips').addEventListener('click', e => {
      const btn = e.target.closest('[data-fxcny]');
      if (!btn) return;
      const v = parseFloat(btn.dataset.fxcny);
      document.getElementById('fx-cny-input').value = v;
      updateFxFromCny(v);
    });

    // Map provider
    document.getElementById('map-provider-toggle').addEventListener('click', e => {
      const btn = e.target.closest('[data-mapapp]');
      if (btn) setMapApp(btn.dataset.mapapp);
    });

    // Schedule controls
    document.getElementById('schedule-search').addEventListener('input', e => { state.scheduleSearch = e.target.value; renderSchedule(); });
    document.getElementById('schedule-traveler-filter').addEventListener('change', e => { state.scheduleTraveler = e.target.value; renderSchedule(); });
    document.getElementById('schedule-fixed-only').addEventListener('change', e => { state.scheduleFixedOnly = e.target.checked; renderSchedule(); });
    document.getElementById('schedule-city-chips').addEventListener('click', e => {
      const btn = e.target.closest('[data-scity]');
      if (btn) { state.scheduleCity = btn.dataset.scity; renderSchedule(); }
    });
    document.getElementById('timeline-list').addEventListener('click', e => {
      const taxiBtn = e.target.closest('[data-day-taxi]');
      if (taxiBtn) {
        const dayObj = DATA.days.find(d => d.day === parseInt(taxiBtn.dataset.dayTaxi, 10));
        if (dayObj) openTaxiModal(getTaxiCardsForDay(dayObj), `DAG ${dayObj.day} • VISA FÖR CHAUFFÖREN`);
        return;
      }
      const hdr = e.target.closest('.day-header');
      if (!hdr) return;
      const card = hdr.closest('.day-card');
      const nowCollapsed = !card.classList.contains('collapsed');
      card.classList.toggle('collapsed', nowCollapsed);
      hdr.setAttribute('aria-expanded', String(!nowCollapsed));
      state.collapsedDays[card.dataset.day] = nowCollapsed;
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

    // Budget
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
      if (btn) { state.activityRegion = btn.dataset.areg; renderBudget(); }
    });

    const syncSimInputs = () => {
      document.getElementById('sim-room').value = state.sim.roomModeOdd;
      document.getElementById('sim-fx').value = state.sim.exchangeRate;
      document.getElementById('sim-food').value = state.sim.foodPerDayCny;
      document.getElementById('sim-buffer').value = state.sim.bufferPct;
    };
    syncSimInputs();
    document.getElementById('sim-room').addEventListener('change', e => { state.sim.roomModeOdd = e.target.value; renderBudget(); });
    document.getElementById('sim-fx').addEventListener('input', e => { const v = parseFloat(e.target.value); if (v > 0) { state.sim.exchangeRate = v; renderBudget(); } });
    document.getElementById('sim-food').addEventListener('input', e => { const v = parseFloat(e.target.value); if (!isNaN(v) && v >= 0) { state.sim.foodPerDayCny = v; renderBudget(); } });
    document.getElementById('sim-buffer').addEventListener('input', e => { const v = parseFloat(e.target.value); if (!isNaN(v) && v >= 0) { state.sim.bufferPct = v; renderBudget(); } });
    document.getElementById('btn-reset-sim').addEventListener('click', () => {
      state.sim = {
        roomModeOdd: DATA.params.roomModeOdd,
        exchangeRate: DATA.params.exchangeRate,
        foodPerDayCny: DATA.params.foodPerDayCny,
        bufferPct: Math.round(DATA.params.bufferPct * 100),
      };
      syncSimInputs();
      renderBudget();
    });

    // Checklist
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

    // Packlist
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
    if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') return;
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // BOOT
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
  if (VALID_TABS.includes(initialHash)) switchTab(initialHash, false);
})();

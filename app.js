// ============================================================================
// KINA 2027 – APP-LOGIK Final-1.1 (v22) (Sammankopplad Ruttkarta ↔ Höjdprofil, 2-vägsbokning, .ics-export & PDF-läge)
// ============================================================================

(function () {
  'use strict';

  const DATA = window.TRIP_DATA;
  if (!DATA) {
    document.body.innerHTML = '<p style="padding:32px;font-family:sans-serif">Kunde inte läsa <code>data.js</code>.</p>';
    return;
  }

  const SVG = {
    sun: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
    moon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    copy: '<svg class="ico-copy" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check: '<svg class="ico-check" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    car: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h2"/><circle cx="6.5" cy="16.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/></svg>',
    train: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="15" rx="2"/><path d="M4 11h16"/><path d="M12 3v8"/><path d="m8 19-2 3"/><path d="m18 22-2-3"/><path d="M8 15h.01"/><path d="M16 15h.01"/></svg>',
    chevronDown: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>',
    expand: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
  };

  const STORAGE_KEYS = {
    checklist: 'kina2027_checklist_v3',
    expanded:  'kina2027_expanded_days_v3',
    theme:     'kina2027_theme_v1',
    sim:       'kina2027_sim_v2',
  };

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

  const defaultSim = {
    exchangeRate: DATA.params.exchangeRate,
    foodPerDayCny: DATA.params.foodPerDayCny,
    bufferPct: Math.round(DATA.params.bufferPct * 100),
  };

  const state = {
    activeTab: 'oversikt',
    scheduleCity: 'Alla',
    scheduleTraveler: 'all',
    scheduleSearch: '',
    scheduleFixedOnly: false,
    expandedDays: loadJson(STORAGE_KEYS.expanded, {}),
    budgetView: 'main',
    activeDetailTab: 'activities',
    activityRegion: 'Alla',
    sim: { ...defaultSim, ...loadJson(STORAGE_KEYS.sim, {}) },
    checklistDone: loadJson(STORAGE_KEYS.checklist, {}),
    chkFilter: 'all',
    taxiModalItems: [],
    taxiModalIndex: 0,
    taxiIsPhrase: false,
    taxiFromGuide: false,
    cityViewClosed: {},
    cityPhotoIdx: {},
    lightboxItems: [],
    lightboxIdx: 0,
  };

  let leafletMap = null;
  let allMapBounds = null;
  let toastTimer = null;
  let toastUndoFn = null;
  let lastFocusedBeforeModal = null;

  const prefersReducedMotion = () =>
    !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function showToast(msg, onUndo = null) {
    const el = document.getElementById('toast');
    const msgEl = document.getElementById('toast-msg');
    const undoBtn = document.getElementById('toast-undo');
    if (!el || !msgEl) return;
    msgEl.textContent = msg;
    toastUndoFn = onUndo;
    if (undoBtn) undoBtn.hidden = !onUndo;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
      toastUndoFn = null;
    }, onUndo ? 5200 : 2200);
  }

  function flashCopied(btn) {
    if (!btn) return;
    btn.classList.add('is-copied');
    const iconSlot = btn.querySelector('.copy-ico-slot');
    if (iconSlot) iconSlot.innerHTML = SVG.check;
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => {
      btn.classList.remove('is-copied');
      if (iconSlot) iconSlot.innerHTML = SVG.copy;
    }, 1400);
  }

  function copyText(text, successMsg, sourceBtn) {
    const onDone = () => {
      flashCopied(sourceBtn);
      showToast(successMsg);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onDone).catch(() => fallbackCopy(text, onDone));
    } else {
      fallbackCopy(text, onDone);
    }
  }
  function fallbackCopy(text, onDone) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      onDone();
    } catch {
      prompt('Kopiera texten:', text);
    }
    document.body.removeChild(ta);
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

  // ==========================================================================
  // BUDGET ENGINE
  // ==========================================================================
  function computeBudget() {
    const p = DATA.params;
    const fx = state.sim.exchangeRate;
    const bufPct = state.sim.bufferPct / 100;
    const foodDay = state.sim.foodPerDayCny;
    const localDay = p.localTransportDayCny;
    const feePct = p.paymentFeePct;
    const nMain = p.mainGroupCount;
    const nFriend = p.friendCount;

    const hotelRows = DATA.budget.hotels.map(h => {
      const travelers = h.friendIncluded ? (nMain + nFriend) : nMain;
      let perPersSek = 0;
      if (travelers > 0) {
        const rooms = Math.ceil(travelers / 2);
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

    const categories = [
      { key: 'flights',   name: 'Internationella Open-jaw-flyg', descMain: 'ARN→BJS & KMG→ARN, inkl. incheckat bagage', descFriend: 'ARN→CKG & KMG→ARN, inkl. incheckat bagage', descGroup: 'Open-jaw för 3 + 1 pers inkl. bagage', color: '#e25f4d', main: p.flightMainSek, friend: p.flightFriendSek },
      { key: 'food',      name: 'Mat & Dryck',                   descMain: `${foodDay} CNY/dag × ${p.mainDaysInChina} dgr i Kina`, descFriend: `${foodDay} CNY/dag × ${p.friendDaysInChina} dgr i Kina`, descGroup: `${foodDay} CNY/dag × 30 resp. 13 dgr`, color: '#e59a3a', main: foodMain, friend: foodFriend },
      { key: 'hotels',    name: 'Boende (3★ hotellkedjor)',      descMain: `${p.mainNights} nätter (2 rum hela vägen)`, descFriend: `${p.friendNights} nätter (2 twin-rum / 4 pers)`, descGroup: `${p.mainNights} n huvudgrupp / ${p.friendNights} n kompis`, color: '#5b95ae', main: hotelMain, friend: hotelFriend },
      { key: 'pretravel', name: 'Före avresa & Vacciner',        descMain: 'Twinrix + Tyfoid, eSIM, apotek, 3C-powerbank, försäkring', descFriend: 'Twinrix + Tyfoid, 15-dgr eSIM, apotek, 3C-powerbank, försäkring', descGroup: 'Vaccinationer, eSIM, apotek, 3C-powerbank & försäkring', color: '#8f7ec4', main: preTravelMain, friend: preTravelFriend },
      { key: 'activities',name: 'Aktiviteter & utflykter',       descMain: `Alla ${activityRows.length} aktiviteter inkl. valfria dagsturer`, descFriend: `Kompisens ${activityRows.filter(a => a.friendIncluded).length} aktiviteter (Chongqing–Kunming)`, descGroup: 'Alla aktiviteter inkl. valfria dagsturer', color: '#46b583', main: actMain, friend: actFriend },
      { key: 'domestic',  name: 'Snabbtåg i Kina',               descMain: 'Alla 11 tågsträckor inkl. dagsturer (12306)', descFriend: '4 tågsträckor i Yunnan (Chongqing → Kunming)', descGroup: 'Alla tågsträckor via Railway12306 (0 % avgift)', color: '#5ca3b0', main: domMain, friend: domFriend },
      { key: 'local',     name: 'Lokal transport (metro/DiDi)',  descMain: `${localDay} CNY/dag × ${p.mainDaysInChina} dgr`, descFriend: `${localDay} CNY/dag × ${p.friendDaysInChina} dgr`, descGroup: `${localDay} CNY/dag × 30 resp. 13 dgr`, color: '#b48d5c', main: localMain, friend: localFriend },
      { key: 'running',   name: 'Tvätt, Diamox & Betalavgifter', descMain: 'Hotelltvätt, ev. Diamox & kortavgifter (0,8 %)', descFriend: 'Hotelltvätt, ev. Diamox & kortavgifter (0,8 %)', descGroup: 'Hotelltvätt, ev. Diamox & kortavgifter (0,8 %)', color: '#8f887d', main: runningBaseMain + payFeeMain, friend: runningBaseFriend + payFeeFriend },
    ].map(c => ({ ...c, group: c.main * nMain + c.friend * nFriend }));

    const subMain = categories.reduce((s, c) => s + c.main, 0);
    const subFriend = categories.reduce((s, c) => s + c.friend, 0);
    const subGroup = subMain * nMain + subFriend * nFriend;

    const bufMain = subMain * bufPct;
    const bufFriend = subFriend * bufPct;
    const bufGroup = subGroup * bufPct;

    const onSiteMain = subMain - p.flightMainSek - preTravelMain;
    const onSiteFriend = subFriend - p.flightFriendSek - preTravelFriend;

    return {
      categories,
      hotelRows,
      weightedAvgTwinCny,
      transportRows,
      activityRows,
      preRows,
      payFeeMain,
      payFeeFriend,
      main:   { sub: subMain,   buf: bufMain,   total: subMain + bufMain,     avgNight: hotelMain / p.mainNights,     totalDay: (subMain + bufMain) / p.mainDaysInChina,     onSiteDay: onSiteMain / p.mainDaysInChina },
      friend: { sub: subFriend, buf: bufFriend, total: subFriend + bufFriend, avgNight: hotelFriend / p.friendNights, totalDay: (subFriend + bufFriend) / p.friendDaysInChina, onSiteDay: onSiteFriend / p.friendDaysInChina },
      group:  { sub: subGroup,  buf: bufGroup,  total: subGroup + bufGroup,   perPersonAvg: (subGroup + bufGroup) / (nMain + nFriend) },
    };
  }

  // ==========================================================================
  // NAVIGATION
  // ==========================================================================
  const VALID_TABS = ['oversikt', 'schema', 'budget', 'checklista'];

  function switchTab(tab, updateHash = true, skipScroll = false) {
    if (!VALID_TABS.includes(tab)) tab = 'oversikt';
    state.activeTab = tab;

    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === `tab-${tab}`));
    document.querySelectorAll('.nav-pill, .mnav-btn').forEach(btn => {
      const isAct = btn.dataset.tab === tab;
      btn.classList.toggle('active', isAct);
      if (isAct) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });

    if (updateHash && window.location.hash !== `#${tab}`) {
      history.replaceState(null, '', `#${tab}`);
    }
    if (tab === 'oversikt' && leafletMap) {
      setTimeout(() => leafletMap.invalidateSize(), 60);
    }
    if (!skipScroll) {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  }

  function jumpToCityInSchedule(cityName) {
    state.scheduleCity = cityName;
    state.scheduleTraveler = 'all';
    state.scheduleSearch = '';
    state.scheduleFixedOnly = false;
    state.cityViewClosed = {};
    document.getElementById('schedule-search').value = '';
    document.getElementById('schedule-traveler-filter').value = 'all';
    document.getElementById('schedule-fixed-only').checked = false;
    renderSchedule();
    switchTab('schema');
  }

  function jumpToDayInSchedule(dayNum) {
    const dayObj = DATA.days.find(d => d.day === dayNum);
    if (!dayObj) return;
    state.scheduleCity = 'Alla';
    state.scheduleTraveler = 'all';
    state.scheduleSearch = '';
    state.scheduleFixedOnly = false;
    document.getElementById('schedule-search').value = '';
    document.getElementById('schedule-traveler-filter').value = 'all';
    document.getElementById('schedule-fixed-only').checked = false;
    state.expandedDays[dayNum] = true;
    saveJson(STORAGE_KEYS.expanded, state.expandedDays);
    renderSchedule();
    switchTab('schema', true, true);
    setTimeout(() => {
      const el = document.querySelector(`.day-row[data-day="${dayNum}"]`);
      if (el) el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
    }, 80);
  }

  // ==========================================================================
  // 1. OVERVIEW, CITY GUIDES & MAP
  // ==========================================================================
  function renderBarSplitBtn(b, extraClass = '') {
    return `
      <button type="button" class="bar-split ${extraClass}" data-copy-cn="${esc(b.cn)}" title="Kopiera ${esc(b.cn)} för Amap/DiDi">
        <span class="bar-split-name">${esc(b.name)}</span>
        <span class="bar-split-cn">
          <span class="cn-inline">${esc(b.cn)}</span>
          <span class="copy-ico-slot">${SVG.copy}</span>
        </span>
      </button>
    `;
  }

  let activeElevSchemaAction = null;

  function setActiveMapPill(cityId) {
    const pillsEl = document.getElementById('map-city-pills');
    if (!pillsEl) return;
    pillsEl.querySelectorAll('.city-pill').forEach(b => {
      const match = cityId ? b.dataset.cityFocus === cityId : b.hasAttribute('data-city-reset');
      b.classList.toggle('active', match);
    });
  }

  function selectRouteFocus(kind, id, opts = {}) {
    const chartEl = document.getElementById('elevation-chart');
    const readout = document.getElementById('elev-readout');
    const schemaBtn = document.getElementById('elev-open-schema');

    if (chartEl) {
      chartEl.querySelectorAll('.elev-node, .elev-wp').forEach(n => n.classList.remove('is-active'));
    }

    if (!kind || !id) {
      setActiveMapPill(null);
      if (readout) {
        readout.textContent = '8 städer (43–3 280 m) • 6 utflykter (upp till 4 680 m)';
        readout.classList.remove('is-wp');
      }
      activeElevSchemaAction = null;
      if (schemaBtn) schemaBtn.hidden = true;
      return;
    }

    if (kind === 'city') {
      const idx = DATA.cities.findIndex(c => c.id === id);
      const city = DATA.cities[idx];
      if (!city) return;
      setActiveMapPill(city.id);
      if (chartEl) {
        const node = chartEl.querySelector(`.elev-node[data-elev-city="${city.id}"]`);
        if (node) node.classList.add('is-active');
      }
      if (readout) {
        readout.textContent = `${String(idx + 1).padStart(2, '0')} ${city.name} · ${city.elevation} · ${city.temp}`;
        readout.classList.remove('is-wp');
      }
      activeElevSchemaAction = () => jumpToCityInSchedule(city.name);
      if (schemaBtn) {
        schemaBtn.textContent = `Öppna ${city.name} i schema →`;
        schemaBtn.hidden = false;
      }
      if (opts.flyMap && leafletMap && city._marker) {
        leafletMap.flyTo([city.lat, city.lng], 7, { duration: prefersReducedMotion() ? 0 : 0.6 });
        city._marker.openPopup();
      }
      return;
    }

    if (kind === 'waypoint') {
      const wp = (DATA.waypoints || []).find(w => w.id === id);
      if (!wp) return;
      setActiveMapPill(wp.cityId || null);
      if (chartEl) {
        const node = chartEl.querySelector(`.elev-wp[data-elev-wp="${wp.id}"]`);
        if (node) node.classList.add('is-active');
      }
      if (readout) {
        const elevStr = wp.elevationM ? `${wp.elevationM.toLocaleString('sv-SE')} möh` : '';
        readout.textContent = `◆ ${wp.name} · ${elevStr} · ${wp.date}`;
        readout.classList.add('is-wp');
      }
      activeElevSchemaAction = () => (wp.day !== undefined ? jumpToDayInSchedule(wp.day) : jumpToCityInSchedule(wp.filterKey));
      if (schemaBtn) {
        schemaBtn.textContent = wp.day !== undefined ? `Öppna Dag ${wp.day} i schema →` : 'Öppna i schema →';
        schemaBtn.hidden = false;
      }
      if (opts.flyMap && leafletMap && wp._marker) {
        leafletMap.flyTo([wp.lat, wp.lng], 8, { duration: prefersReducedMotion() ? 0 : 0.6 });
        wp._marker.openPopup();
      }
    }
  }

  function renderElevationProfile() {
    const el = document.getElementById('elevation-chart');
    if (!el) return;

    const cities = DATA.cities.map(c => ({
      id: c.id,
      label: c.name,
      elev: parseInt(String(c.elevation || '0').replace(/\s+/g, ''), 10) || 0,
      temp: c.temp,
    }));

    const W = 920, H = 212, padL = 52, padR = 52, padT = 30, baseY = 162, maxElev = 5000;
    const toY = m => +(baseY - (m / maxElev) * (baseY - padT)).toFixed(1);

    const coords = cities.map((c, i) => ({
      ...c,
      x: +(padL + (i / (cities.length - 1)) * (W - padL - padR)).toFixed(1),
      y: toY(c.elev),
    }));
    const cityById = new Map(coords.map(c => [c.id, c]));

    const waypoints = (DATA.waypoints || []).map(wp => {
      const host = cityById.get(wp.cityId);
      if (!host || !wp.elevationM) return null;
      const dx = 28;
      return {
        ...wp,
        hostX: host.x,
        hostY: host.y,
        x: +(host.x + dx).toFixed(1),
        y: toY(wp.elevationM),
        showPeakLabel: wp.elevationM >= 3500,
      };
    }).filter(Boolean);

    const y3000 = toY(3000);
    const linePts = coords.map(c => `${c.x},${c.y}`).join(' ');
    const areaPts = `${coords[0].x},${baseY} ${linePts} ${coords[coords.length - 1].x},${baseY}`;

    el.innerHTML = `
      <svg class="elev-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Höjdprofil för 8 övernattningsstäder och 6 utflykter från Beijing 43 m upp till Jade Dragon 4 680 m">
        <defs>
          <linearGradient id="elevFillGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--terra)" stop-opacity="0.24"/>
            <stop offset="100%" stop-color="var(--terra)" stop-opacity="0.02"/>
          </linearGradient>
        </defs>
        <rect x="${padL - 12}" y="${padT - 12}" width="${W - padL - padR + 24}" height="${y3000 - (padT - 12)}" class="elev-high-zone" pointer-events="none" />
        <line x1="${padL - 12}" y1="${y3000}" x2="${W - padR + 12}" y2="${y3000}" class="elev-threshold" pointer-events="none" />
        <text x="${padL - 8}" y="${y3000 - 5}" class="elev-thresh-lbl" pointer-events="none">3 000 m · HÖGHÖJDSZON</text>
        <line x1="${padL - 12}" y1="${baseY}" x2="${W - padR + 12}" y2="${baseY}" class="elev-baseline" pointer-events="none" />
        <polygon points="${areaPts}" fill="url(#elevFillGrad)" pointer-events="none" />
        <polyline points="${linePts}" class="elev-line" fill="none" pointer-events="none" />

        ${coords.map((c, idx) => `
          <g class="elev-node" data-elev-city="${esc(c.id)}" tabindex="0" role="button" aria-label="${esc(c.label)}, ${c.elev.toLocaleString('sv-SE')} meter över havet, ${esc(c.temp)}">
            <rect x="${(c.x - 30).toFixed(1)}" y="${baseY - 40}" width="60" height="86" fill="transparent" />
            <circle cx="${c.x}" cy="${c.y}" r="16" fill="transparent" />
            <line x1="${c.x}" y1="${c.y}" x2="${c.x}" y2="${baseY}" class="elev-drop" pointer-events="none" />
            <circle cx="${c.x}" cy="${c.y}" r="5" class="elev-dot" pointer-events="none" />
            <text x="${c.x}" y="${c.y - 10}" text-anchor="middle" class="elev-val" pointer-events="none">${c.elev.toLocaleString('sv-SE')} m</text>
            <text x="${c.x}" y="${baseY + 18}" text-anchor="middle" class="elev-city" pointer-events="none">${esc(c.label)}</text>
            <text x="${c.x}" y="${baseY + 32}" text-anchor="middle" class="elev-temp" pointer-events="none">${esc(c.temp)}</text>
          </g>
        `).join('')}

        ${waypoints.map(wp => `
          <g class="elev-wp" data-elev-wp="${esc(wp.id)}" tabindex="0" role="button" aria-label="Utflykt: ${esc(wp.name)}, ${wp.elevationM.toLocaleString('sv-SE')} meter över havet, ${esc(wp.date)}">
            <line x1="${wp.hostX}" y1="${wp.hostY}" x2="${wp.x}" y2="${wp.y}" class="elev-wp-link" pointer-events="none" />
            <circle cx="${wp.x}" cy="${wp.y}" r="18" fill="transparent" />
            <polygon points="${wp.x},${(wp.y - 5.8).toFixed(1)} ${(wp.x + 5.8).toFixed(1)},${wp.y} ${wp.x},${(wp.y + 5.8).toFixed(1)} ${(wp.x - 5.8).toFixed(1)},${wp.y}" class="elev-diamond" pointer-events="none" />
            ${wp.showPeakLabel ? `<text x="${wp.x}" y="${wp.y - 10}" text-anchor="middle" class="elev-wp-lbl">${esc(wp.id === 'jadedragon' ? 'Jade Dragon 4 680 m' : 'Pudacuo 3 800 m')}</text>` : ''}
          </g>
        `).join('')}
      </svg>
    `;

    const schemaBtn = document.getElementById('elev-open-schema');
    if (schemaBtn) {
      schemaBtn.addEventListener('click', () => {
        if (typeof activeElevSchemaAction === 'function') activeElevSchemaAction();
      });
    }

    const handlePreview = target => {
      const wpEl = target.closest('[data-elev-wp]');
      if (wpEl) { selectRouteFocus('waypoint', wpEl.dataset.elevWp, { flyMap: false }); return; }
      const cEl = target.closest('[data-elev-city]');
      if (cEl) selectRouteFocus('city', cEl.dataset.elevCity, { flyMap: false });
    };
    const handleSelect = target => {
      const wpEl = target.closest('[data-elev-wp]');
      if (wpEl) { selectRouteFocus('waypoint', wpEl.dataset.elevWp, { flyMap: true }); return; }
      const cEl = target.closest('[data-elev-city]');
      if (cEl) selectRouteFocus('city', cEl.dataset.elevCity, { flyMap: true });
    };

    el.addEventListener('mouseover', e => handlePreview(e.target));
    el.addEventListener('focusin', e => handlePreview(e.target));
    el.addEventListener('click', e => handleSelect(e.target));
    el.addEventListener('keydown', e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      if (!e.target.closest('[data-elev-wp], [data-elev-city]')) return;
      e.preventDefault();
      handleSelect(e.target);
    });
  }

  function renderOverviewStatic() {
    document.getElementById('brand-title').textContent = DATA.meta.title;
    document.getElementById('hero-title').textContent = DATA.meta.title;
    const subEl = document.getElementById('hero-subtitle');
    subEl.innerHTML = DATA.cities.map((c, idx) =>
      `${idx > 0 ? '<span class="hero-route-sep" aria-hidden="true">→</span>' : ''}<button type="button" class="hero-route-btn" data-open-city="${esc(c.name)}">${esc(c.name)}</button>`
    ).join('');
    subEl.addEventListener('click', e => {
      const btn = e.target.closest('[data-open-city]');
      if (btn) jumpToCityInSchedule(btn.dataset.openCity);
    });
    document.getElementById('hero-group-summary').textContent = DATA.meta.groupSummary;
    const heroImg = document.getElementById('hero-bg-img');
    if (heroImg && DATA.meta.heroImage) heroImg.src = DATA.meta.heroImage;
    document.getElementById('info-visa-text').textContent = DATA.meta.visaSummary;
    document.getElementById('info-baggage-text').textContent = DATA.meta.trainBaggageRule;
    document.getElementById('info-maps-text').textContent = DATA.meta.chinaMapsTip;
    document.getElementById('footer-source').textContent = DATA.meta.sourceFile;

    const routeLink = DATA.usefulLinks.find(l => l.tag === 'Karta');
    if (routeLink) document.getElementById('open-full-route-maps').href = routeLink.url;

    document.getElementById('useful-links-list').innerHTML = DATA.usefulLinks.map(l => `
      <a class="ext-link-item" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">
        <span>${esc(l.label)}</span>
        <span class="ext-link-tag mono">${esc(l.tag)} ↗</span>
      </a>
    `).join('');

    const pillsEl = document.getElementById('map-city-pills');
    pillsEl.innerHTML = `<button class="city-pill active" data-city-reset title="Visa hela rutten i Kina">Hela rutten</button>` + DATA.cities.map((c, idx) => `
      <button class="city-pill" data-city-focus="${esc(c.id)}" title="${esc(c.dates)} • ${esc(c.temp)}">
        <span class="num">${String(idx + 1).padStart(2, '0')}</span>
        <span>${esc(c.name)}</span>
        <span class="muted">${esc(c.cn)}</span>
      </button>
    `).join('');

    pillsEl.addEventListener('click', e => {
      const resetBtn = e.target.closest('[data-city-reset]');
      if (resetBtn) {
        selectRouteFocus(null, null);
        if (leafletMap && allMapBounds) {
          leafletMap.closePopup();
          leafletMap.fitBounds(allMapBounds, { padding: [30, 30], animate: !prefersReducedMotion() });
        }
        return;
      }
      const btn = e.target.closest('[data-city-focus]');
      if (!btn) return;
      const city = DATA.cities.find(c => c.id === btn.dataset.cityFocus);
      if (!city) return;
      if (leafletMap && city._marker) {
        selectRouteFocus('city', city.id, { flyMap: true });
      } else {
        selectRouteFocus('city', city.id, { flyMap: false });
        window.open(city.mapsUrl, '_blank', 'noopener');
      }
    });

    const gridEl = document.getElementById('city-guides-grid');
    gridEl.innerHTML = DATA.cities.map((c, idx) => {
      const gal = (c.gallery && c.gallery.length) ? c.gallery : [{ src: c.image, caption: c.name, pos: c.imagePos || 'center' }];
      const first = gal[0];
      const hasMulti = gal.length > 1;
      return `
      <article class="city-guide-card" data-open-city="${esc(c.name)}" data-city-id="${esc(c.id)}">
        <div class="cg-media" data-open-city-gallery="${esc(c.id)}">
          ${first.src ? `<img class="cg-img" src="${esc(first.src)}" alt="${esc(first.caption || c.name)}" loading="lazy" style="object-position:${esc(first.pos || 'center')}" />` : ''}
          <div class="cg-media-scrim" aria-hidden="true"></div>
          <div class="cg-media-top">
            <div class="cg-media-top-l">
              <span class="cg-num">${String(idx + 1).padStart(2, '0')}</span>
              ${hasMulti ? `
                <div class="cg-gal-dots" role="tablist" aria-label="Bilder för ${esc(c.name)}">
                  ${gal.map((g, gi) => `<button type="button" class="cg-gal-dot ${gi === 0 ? 'active' : ''}" role="tab" aria-selected="${gi === 0}" data-gal-idx="${gi}" data-gal-city="${esc(c.id)}" aria-label="Bild ${gi + 1}: ${esc(g.caption || c.name)}"><span class="cg-gal-dot-bar" aria-hidden="true"></span></button>`).join('')}
                </div>
              ` : ''}
            </div>
            <div class="cg-media-top-r">
              <span class="cg-media-tag mono">${esc(c.dates)} • ${c.nights} N</span>
              <button type="button" class="cg-expand-btn" data-open-city-gallery="${esc(c.id)}" title="Visa bilder i helskärm" aria-label="Visa bilder för ${esc(c.name)} i helskärm">${SVG.expand}</button>
            </div>
          </div>
          ${hasMulti ? `
            <button type="button" class="cg-gal-nav prev" data-gal-dir="-1" data-gal-city="${esc(c.id)}" aria-label="Föregående bild för ${esc(c.name)}">‹</button>
            <button type="button" class="cg-gal-nav next" data-gal-dir="1" data-gal-city="${esc(c.id)}" aria-label="Nästa bild för ${esc(c.name)}">›</button>
          ` : ''}
          <div class="cg-media-bottom">
            <h3 class="cg-name">${esc(c.name)} <span class="cg-cn">${esc(c.cn)}</span></h3>
            <span class="cg-temp mono">${esc(c.temp)} • ${esc(c.elevation)}</span>
          </div>
        </div>

        <div class="cg-body">
          <p class="cg-vibe">${esc(c.vibe)}</p>

          <div class="cg-rows">
            <div class="cg-row"><span class="cg-lbl">Måsten</span><span>${esc(c.mustDo)}</span></div>
            <div class="cg-row"><span class="cg-lbl">Mat</span><span>${esc(c.mustEat)}</span></div>
            <div class="cg-row cg-bars-row">
              <span class="cg-lbl">Barer</span>
              <span class="cg-bar-chips">
                ${(c.bars || []).map(b => renderBarSplitBtn(b)).join('')}
              </span>
            </div>
          </div>

          <div class="cg-foot">
            <span class="cg-travelers ${c.travelers.includes('Hela') ? 'is-all' : ''}">${esc(c.travelers)}</span>
            <button type="button" class="cg-cta" data-open-city="${esc(c.name)}" aria-label="Öppna ${esc(c.name)} i schemat">Schema →</button>
          </div>
        </div>
      </article>
    `;
    }).join('');

    function setCityCardPhoto(cityId, nextIdx) {
      const city = DATA.cities.find(c => c.id === cityId);
      if (!city || !city.gallery || !city.gallery.length) return;
      const len = city.gallery.length;
      const idx = ((nextIdx % len) + len) % len;
      state.cityPhotoIdx[cityId] = idx;
      const card = gridEl.querySelector(`.city-guide-card[data-city-id="${cityId}"]`);
      if (!card) return;
      const img = card.querySelector('.cg-img');
      const item = city.gallery[idx];
      if (img && item) {
        img.src = item.src;
        img.alt = item.caption || city.name;
        img.style.objectPosition = item.pos || 'center';
      }
      card.querySelectorAll('.cg-gal-dot').forEach((d, di) => {
        const isAct = di === idx;
        d.classList.toggle('active', isAct);
        d.setAttribute('aria-selected', String(isAct));
      });
    }

    gridEl.addEventListener('click', e => {
      const galDir = e.target.closest('[data-gal-dir]');
      if (galDir) {
        e.stopPropagation();
        const cid = galDir.dataset.galCity;
        const cur = state.cityPhotoIdx[cid] || 0;
        setCityCardPhoto(cid, cur + parseInt(galDir.dataset.galDir, 10));
        return;
      }
      const galDot = e.target.closest('[data-gal-idx]');
      if (galDot) {
        e.stopPropagation();
        setCityCardPhoto(galDot.dataset.galCity, parseInt(galDot.dataset.galIdx, 10));
        return;
      }
      const openGal = e.target.closest('[data-open-city-gallery]');
      if (openGal) {
        e.stopPropagation();
        const cid = openGal.dataset.openCityGallery;
        const city = DATA.cities.find(c => c.id === cid);
        if (city) {
          const gal = (city.gallery && city.gallery.length) ? city.gallery : [{ src: city.image, caption: city.name }];
          openLightbox(gal.map(g => ({ src: g.src, caption: `${city.name} – ${g.caption || city.name}` })), state.cityPhotoIdx[cid] || 0);
        }
        return;
      }
      const copyBtn = e.target.closest('[data-copy-cn]');
      if (copyBtn) {
        e.stopPropagation();
        const cn = copyBtn.dataset.copyCn;
        copyText(cn, `Kopierade ${cn}`, copyBtn);
        return;
      }
      const card = e.target.closest('[data-open-city]');
      if (card) jumpToCityInSchedule(card.dataset.openCity);
    });
  }

  function initMap() {
    const mapEl = document.getElementById('trip-map');
    if (typeof window.L === 'undefined') {
      mapEl.innerHTML = `<div class="map-fallback">${DATA.cities.map((c, i) => `
        <a class="ext-link-item" href="${esc(c.mapsUrl)}" target="_blank" rel="noopener noreferrer">
          <div><strong>${i + 1}. ${esc(c.name)}</strong><span class="td-sub">${esc(c.dates)} • ${esc(c.temp)}</span></div>
          <span>↗</span>
        </a>
      `).join('')}</div>`;
      return;
    }

    leafletMap = L.map(mapEl, { scrollWheelZoom: false });
    const topoLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', { attribution: 'Tiles &copy; Esri', maxZoom: 18 });
    const streetLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', { attribution: 'Tiles &copy; Esri', maxZoom: 18 });
    const satLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { attribution: 'Tiles &copy; Esri', maxZoom: 18 });

    const offlineNote = document.getElementById('map-offline-note');
    [topoLayer, streetLayer, satLayer].forEach(layer => {
      layer.on('tileerror', () => { if (offlineNote) offlineNote.hidden = false; });
      layer.on('load', () => { if (offlineNote) offlineNote.hidden = true; });
    });

    topoLayer.addTo(leafletMap);
    L.control.layers({ 'Topografi': topoLayer, 'Karta': streetLayer, 'Satellit': satLayer }, null, { position: 'topright' }).addTo(leafletMap);

    const allBoundsCoords = [];

    (DATA.routeLegs || []).forEach(leg => {
      leg.path.forEach(pt => allBoundsCoords.push(pt));
      L.polyline(leg.path, { color: '#ffffff', weight: 5.5, opacity: 0.72, interactive: false }).addTo(leafletMap);
      const line = L.polyline(leg.path, { color: '#d84f3e', weight: 3.2, opacity: 0.94, lineJoin: 'round', lineCap: 'round' }).addTo(leafletMap);
      const tooltipHtml = `
        <div style="font-family:system-ui,sans-serif;line-height:1.35;color:var(--text)">
          <strong>${esc(leg.label)}</strong><br/>
          <span style="font-size:12px;color:var(--text-muted)">${esc(leg.day)} • ${esc(leg.duration)}</span><br/>
          <span style="font-size:11.5px;color:var(--text-light)">${esc(leg.via)}</span>
        </div>
      `;
      line.bindTooltip(tooltipHtml, { sticky: true, direction: 'top', opacity: 0.96 });
      line.bindPopup(tooltipHtml);
      line.on('mouseover', () => line.setStyle({ weight: 5.2, opacity: 1 }));
      line.on('mouseout', () => line.setStyle({ weight: 3.2, opacity: 0.94 }));
    });

    const wpOverviewOffsets = {
      jinshanling: [6, -6],
      terracotta:  [16, -6],
      leshan:      [-10, 6],
      dazu:        [-8, -10],
      jadedragon:  [22, 4],
      pudacuo:     [22, -16],
    };

    const makeWpIcon = (wp, isOverview) => {
      const [dx, dy] = isOverview ? (wpOverviewOffsets[wp.id] || [0, 0]) : [0, 0];
      return L.divIcon({
        className: '',
        html: `<div class="waypoint-marker" aria-label="Utflykt: ${esc(wp.name)}"></div>`,
        iconSize: [16, 16],
        iconAnchor: [8 - dx, 8 - dy],
        popupAnchor: [dx, dy - 8],
      });
    };

    (DATA.waypoints || []).forEach(wp => {
      const elevBit = wp.elevationM ? ` • ${wp.elevationM.toLocaleString('sv-SE')} möh` : '';
      const wpImgHtml = wp.photo
        ? `<img class="wp-popup-img" src="${esc(wp.photo)}" alt="${esc(wp.name)}" />`
        : '';
      const wpPopup = `
        <div style="font-family:system-ui,sans-serif;min-width:205px;color:var(--text)">
          ${wpImgHtml}
          <div style="font-weight:700;font-size:13.5px;margin-bottom:2px">◆ ${esc(wp.name)} <span style="color:var(--text-muted);font-weight:500">${esc(wp.cn)}</span></div>
          <div style="font-size:12px;color:var(--text-muted);margin-bottom:6px">${esc(wp.date)}${elevBit} • ${esc(wp.note)}</div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <a href="${esc(wp.mapsUrl)}" target="_blank" rel="noopener" style="font-size:12px;font-weight:600;color:var(--slate)">Google Maps ↗</a>
            <a href="#schema" ${wp.day !== undefined ? `data-popup-day="${wp.day}"` : `data-popup-city="${esc(wp.filterKey)}"`} style="font-size:12px;font-weight:600;color:var(--terra)">Visa i schema →</a>
          </div>
        </div>
      `;
      wp._marker = L.marker([wp.lat, wp.lng], {
        icon: makeWpIcon(wp, true),
        title: `Utflykt: ${wp.name}`,
        alt: `Utflykt: ${wp.name}`,
        zIndexOffset: 620,
        riseOnHover: true,
      }).addTo(leafletMap).bindPopup(wpPopup);
      wp._marker.on('click', () => selectRouteFocus('waypoint', wp.id, { flyMap: false }));
    });

    DATA.cities.forEach((c, idx) => {
      allBoundsCoords.push([c.lat, c.lng]);
      const icon = L.divIcon({ className: '', html: `<div class="china-marker">${idx + 1}</div>`, iconSize: [22, 22], iconAnchor: [11, 11] });
      const popupHtml = `
        <div style="font-family:system-ui,sans-serif;min-width:200px;color:var(--text)">
          <div style="font-weight:700;font-size:14px;margin-bottom:2px">${String(idx + 1).padStart(2, '0')} ${esc(c.name)} <span style="color:var(--text-muted);font-weight:500">${esc(c.cn)}</span></div>
          <div style="font-size:12px;color:var(--text-muted);margin-bottom:4px">${esc(c.dates)} • ${c.nights} n • ${esc(c.elevation)} • ${esc(c.temp)}</div>
          <div style="font-size:12px;margin-bottom:8px">${esc(c.vibe)}</div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <a href="${esc(c.mapsUrl)}" target="_blank" rel="noopener" style="font-size:12px;font-weight:600;color:var(--slate)">Google Maps ↗</a>
            <a href="#schema" data-popup-city="${esc(c.name)}" style="font-size:12px;font-weight:600;color:var(--terra)">Öppna i schema →</a>
          </div>
        </div>
      `;
      c._marker = L.marker([c.lat, c.lng], {
        icon,
        title: c.name,
        alt: c.name,
        zIndexOffset: 500 + idx * 10,
        riseOnHover: true,
      }).addTo(leafletMap).bindPopup(popupHtml);
      c._marker.on('click', () => selectRouteFocus('city', c.id, { flyMap: false }));
    });

    allMapBounds = L.latLngBounds(allBoundsCoords);
    leafletMap.fitBounds(allMapBounds, { padding: [30, 30] });

    let lastOverviewZoom = null;
    const syncOverviewZoomClass = () => {
      const isOverview = leafletMap.getZoom() <= 6;
      mapEl.classList.toggle('is-overview-zoom', isOverview);
      if (isOverview !== lastOverviewZoom) {
        lastOverviewZoom = isOverview;
        (DATA.waypoints || []).forEach(wp => {
          if (wp._marker) wp._marker.setIcon(makeWpIcon(wp, isOverview));
        });
      }
    };
    leafletMap.on('zoomend', syncOverviewZoomClass);
    syncOverviewZoomClass();

    mapEl.addEventListener('click', e => {
      const dayLink = e.target.closest('[data-popup-day]');
      if (dayLink) {
        e.preventDefault();
        jumpToDayInSchedule(parseInt(dayLink.dataset.popupDay, 10));
        return;
      }
      const link = e.target.closest('[data-popup-city]');
      if (!link) return;
      e.preventDefault();
      jumpToCityInSchedule(link.dataset.popupCity);
    });
  }

  let currentTripDay = null;

  function updateCountdown() {
    // Count down to Swedish departure day (11 jun CEST), then use China time (+08:00) for Dag 1–30
    const depSe    = new Date(DATA.meta.departureIso || '2027-06-11T00:00:00+02:00').getTime();
    const day1Cn   = new Date('2027-06-12T00:00:00+08:00').getTime();
    const endCn    = new Date(`${DATA.meta.endDate || '2027-07-11'}T23:59:59+08:00`).getTime();
    const now      = Date.now();
    const lbl      = document.getElementById('countdown-label');
    const todayBtn = document.getElementById('btn-jump-today');
    const hrsUnit  = document.getElementById('cd-hours-unit');
    const minUnit  = document.getElementById('cd-mins-unit');

    if (now >= depSe && now <= endCn) {
      const dayIdx = now < day1Cn ? 0 : Math.min(30, 1 + Math.floor((now - day1Cn) / 86400000));
      currentTripDay = dayIdx;
      const dayObj = DATA.days.find(d => d.day === dayIdx);
      lbl.textContent = 'PÅGÅR NU';
      document.getElementById('cd-days').textContent = `DAG ${String(dayIdx).padStart(2, '0')}`;
      document.getElementById('cd-days-lbl').textContent = dayObj ? dayObj.hotelCity : 'Kina';
      if (hrsUnit) hrsUnit.hidden = true;
      if (minUnit) minUnit.hidden = true;
      document.getElementById('cd-sep-1').hidden = true;
      document.getElementById('cd-sep-2').hidden = true;
      if (todayBtn) {
        todayBtn.textContent = `Hoppa till Dag ${dayIdx} →`;
        todayBtn.hidden = false;
      }
      return;
    }

    currentTripDay = null;
    if (todayBtn) todayBtn.hidden = true;
    if (hrsUnit) hrsUnit.hidden = false;
    if (minUnit) minUnit.hidden = false;
    document.getElementById('cd-sep-1').hidden = false;
    document.getElementById('cd-sep-2').hidden = false;
    document.getElementById('cd-days-lbl').textContent = 'dgr';
    document.getElementById('cd-hours-lbl').textContent = 'tim';
    document.getElementById('cd-mins-lbl').textContent = 'min';

    if (now > endCn) {
      lbl.textContent = 'RESAN KLAR';
      document.getElementById('cd-days').textContent = '0';
      document.getElementById('cd-hours').textContent = '00';
      document.getElementById('cd-mins').textContent = '00';
      return;
    }

    const diff = depSe - now;
    document.getElementById('cd-days').textContent = String(Math.floor(diff / 86400000));
    document.getElementById('cd-hours').textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
    document.getElementById('cd-mins').textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
  }

  // ==========================================================================
  // 2. SCHEDULE – ÖPPEN TIDSLINJE, TÅGBRYGGOR & SAMMANSATTA PLATSER
  // ==========================================================================
  function getTaxiCardsForDay(dayObj) {
    return (DATA.taxiCards || []).filter(t => t.day === dayObj.day).map(t => ({
      label: t.label, cn: t.cn, pinyin: t.pinyin,
    }));
  }

  function renderScheduleCityChips() {
    const items = [
      { key: 'Alla', label: 'Alla' },
      ...DATA.cities.map((c, idx) => ({ key: c.name, label: `${String(idx + 1).padStart(2, '0')} ${c.name}` })),
    ];
    document.getElementById('schedule-city-chips').innerHTML = items.map(it => `
      <button class="city-tab ${state.scheduleCity === it.key ? 'active' : ''}" data-scity="${esc(it.key)}" role="tab" aria-selected="${state.scheduleCity === it.key}">
        ${esc(it.label)}
      </button>
    `).join('');
  }

  function matchesCityFilter(day, filter) {
    if (filter === 'Alla') return true;
    const cityObj = DATA.cities.find(c => c.id === day.cityId);
    return (cityObj && cityObj.name === filter) || day.hotelCity === filter;
  }

  function renderTransitStrip(t) {
    if (!t) return '';
    return `
      <div class="transit-strip">
        <button type="button" class="transit-station" data-copy-cn="${esc(t.fromCn)}" title="Kopiera ${esc(t.fromCn)} för Amap/DiDi">
          <span class="ts-name">${esc(t.from)}</span>
          <span class="ts-cn cn-inline">${esc(t.fromCn)}</span>
          <span class="copy-ico-slot">${SVG.copy}</span>
        </button>
        <div class="transit-line">
          <span class="transit-dash"></span>
          <span class="transit-pill mono">${SVG.train} ${esc(t.code)} · ${esc(t.duration)}</span>
          <span class="transit-dash"></span>
        </div>
        <button type="button" class="transit-station" data-copy-cn="${esc(t.toCn)}" title="Kopiera ${esc(t.toCn)} för Amap/DiDi">
          <span class="ts-name">${esc(t.to)}</span>
          <span class="ts-cn cn-inline">${esc(t.toCn)}</span>
          <span class="copy-ico-slot">${SVG.copy}</span>
        </button>
      </div>
    `;
  }

  function renderSchedule() {
    renderScheduleCityChips();
    const q = state.scheduleSearch.trim().toLowerCase();

    const filtered = DATA.days.filter(d => {
      if (!matchesCityFilter(d, state.scheduleCity)) return false;
      if (state.scheduleTraveler === 'main-only' && d.friendStatus === 'Ja') return false;
      if (state.scheduleTraveler === 'with-friend' && d.friendStatus !== 'Ja') return false;
      if (state.scheduleFixedOnly && d.dayType !== 'fixed' && !d.bookingAlert) return false;
      if (q) {
        const placesHay = (d.places || []).map(p => `${p.label || ''} ${p.cn || ''}`).join(' ');
        const hay = `${d.day} ${d.date} ${d.weekday} ${d.title} ${d.hotelCity} ${d.transport} ${d.activities} ${d.practical} ${d.foodToTry} ${placesHay}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    document.getElementById('schedule-count-info').textContent = `${filtered.length} / ${DATA.days.length} dagar`;
    const listEl = document.getElementById('timeline-list');

    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <p style="margin-bottom:10px">Inga dagar matchar dina filter.</p>
          <button type="button" class="btn btn-sm" id="btn-clear-schedule-filters">Återställ filter</button>
        </div>
      `;
      return;
    }

    const groups = [];
    const groupMap = new Map();
    filtered.forEach(d => {
      const key = d.cityId || 'other';
      if (!groupMap.has(key)) {
        const city = DATA.cities.find(c => c.id === key);
        const grp = { city, days: [] };
        groupMap.set(key, grp);
        groups.push(grp);
      }
      groupMap.get(key).days.push(d);
    });

    const isSearching = q.length > 0;

    listEl.innerHTML = groups.map(grp => {
      const c = grp.city;
      const cityIdx = c ? (DATA.cities.findIndex(x => x.id === c.id) + 1) : '';
      const cityHeaderHtml = c ? `
        <div class="city-section-head">
          ${c.image ? `<img class="csh-bg-img" src="${esc(c.image)}" alt="${esc(c.name)}" loading="lazy" style="object-position:${esc(c.imagePos || 'center')}" />` : ''}
          <div class="csh-scrim" aria-hidden="true"></div>
          <div class="csh-content">
            <div class="csh-top">
              <div class="csh-title-wrap">
                <span class="cg-num">${String(cityIdx).padStart(2, '0')}</span>
                <div>
                  <h2 class="csh-title">${esc(c.name)} <span class="cg-cn">${esc(c.cn)}</span></h2>
                  <div class="csh-meta mono"><span class="nowrap">${esc(c.dates)}</span> • <span class="nowrap">${c.nights} ${c.nights === 1 ? 'natt' : 'nätter'}</span> • <span class="nowrap">${esc(c.elevation)}</span> • <span class="nowrap">${esc(c.temp)}</span></div>
                </div>
              </div>
              <span class="csh-travelers-tag">${esc(c.travelers)}</span>
            </div>
            <div class="csh-vibe-bar">
              <span><strong>Mat:</strong> ${esc(c.mustEat)}</span>
              <span class="csh-bars">
                <strong>Barer:</strong>
                ${(c.bars || []).map(b => renderBarSplitBtn(b, 'on-photo')).join('')}
              </span>
            </div>
          </div>
        </div>
      ` : '';

      const isSingleCity = state.scheduleCity !== 'Alla';

      const daysHtml = grp.days.map(d => {
        const isOpen = isSearching || (isSingleCity ? !state.cityViewClosed[d.day] : !!state.expandedDays[d.day]);
        const isFixed = d.dayType === 'fixed';
        const hasAlert = !!d.bookingAlert;
        const linkedIds = d.bookingChecklistIds || [];
        const alertDone = hasAlert && linkedIds.length > 0 && linkedIds.every(id => !!state.checklistDone[id]);
        const isTransit = !!d.transit;

        const statusFlags = [];
        if (hasAlert) {
          statusFlags.push(alertDone
            ? '<span class="status-flag is-booked"><span class="flag-dot"></span>Bokat</span>'
            : '<span class="status-flag is-alert"><span class="flag-dot"></span>Förboka</span>');
        }
        if (d.friendStatus === 'Ja') statusFlags.push('<span class="status-flag is-group">4 pers</span>');
        else if (d.friendStatus === 'Flyg ARN') statusFlags.push('<span class="status-flag is-group">Kompis flyger</span>');

        const dayTaxi = getTaxiCardsForDay(d);
        const quickTaxiBtn = dayTaxi.length > 0
          ? `<button type="button" class="day-taxi-quick" data-day-taxi="${d.day}" title="Öppna kinesiskt taxi-kort för Dag ${d.day}" aria-label="Taxi-kort Dag ${d.day}">${SVG.car}</button>`
          : '';
        const bodyTaxiBtn = dayTaxi.length > 0
          ? `<button type="button" class="taxi-btn" data-day-taxi="${d.day}">${SVG.car}<span>Taxi-kort (中文)</span></button>`
          : '';

        // Joined split location components: [ Plats ↗ | 中文 copy ]
        const placeLinks = (d.places || []).map(p => `
          <span class="place-split">
            <a class="place-split-map" href="${esc(p.mapsUrl)}" target="_blank" rel="noopener noreferrer" title="Öppna ${esc(p.label)} i Google Maps">
              <span>${esc(p.label)}</span><span class="ext-arrow" aria-hidden="true">↗</span>
            </a>
            ${p.cn ? `
              <button type="button" class="place-split-copy" data-copy-cn="${esc(p.cn)}" title="Kopiera ${esc(p.cn)} för Amap/DiDi">
                <span class="cn-inline">${esc(p.cn)}</span>
                <span class="copy-ico-slot">${SVG.copy}</span>
              </button>
            ` : ''}
          </span>
        `).join('');

        const foodHtml = (d.foodToTry && d.foodToTry !== '-')
          ? `<span class="food-inline"><span class="food-lbl mono">MAT</span><span>${esc(d.foodToTry)}</span></span>`
          : '';

        const hasPractical = !!(d.practical && d.practical.trim());
        const bookingActionsHtml = (hasAlert && linkedIds.length > 0) ? `
          <div class="day-book-actions">
            ${linkedIds.map(id => {
              const item = DATA.checklist.find(c => c.id === id);
              if (!item) return '';
              const isDone = !!state.checklistDone[id];
              return `
                <button type="button" class="day-book-toggle ${isDone ? 'is-booked' : ''}" data-toggle-chk="${esc(id)}" aria-pressed="${isDone}">
                  <span class="day-book-box" aria-hidden="true">${isDone ? SVG.check : ''}</span>
                  <span>${isDone ? 'Bokat' : 'Markera bokat'}: ${esc(item.task)}</span>
                </button>
              `;
            }).join('')}
          </div>
        ` : '';

        return `
          <article class="day-row ${isFixed ? 'is-fixed' : ''} ${isTransit ? 'is-transit' : ''} ${isOpen ? 'is-open' : 'collapsed'}" data-day="${d.day}">
            <div class="day-header-wrap">
              <button class="day-header" type="button" aria-expanded="${isOpen}">
                <div class="day-rail-col mono">
                  <span class="rail-dot ${isFixed ? 'amber' : (hasAlert ? (alertDone ? 'jade' : 'terra') : '')}"></span>
                  <span class="d-num">DAG ${String(d.day).padStart(2, '0')}</span>
                  <span class="d-date">${esc(d.weekday)} ${esc(fmtDateShort(d.date))}</span>
                </div>
                <div class="day-title-wrap">
                  <div class="day-title">${esc(d.title)}</div>
                  <div class="day-subline">${esc(d.transport)}</div>
                </div>
                <div class="day-header-right">
                  ${statusFlags.join('')}
                  <span class="chevron" aria-hidden="true">${SVG.chevronDown}</span>
                </div>
              </button>
              ${quickTaxiBtn}
            </div>

            ${isTransit ? renderTransitStrip(d.transit) : ''}

            <div class="day-body">
              <div class="day-body-main ${d.photo ? 'has-photo' : ''}">
                <div class="day-detail-grid ${(hasPractical || bookingActionsHtml) ? '' : 'single-col'}">
                  <div>
                    <div class="day-section-lbl">${isFixed ? 'Program' : 'Förslag'}</div>
                    <p class="day-program">${esc(d.activities)}</p>
                  </div>
                  ${(hasPractical || bookingActionsHtml) ? `
                  <div>
                    <div class="day-section-lbl">Bokning &amp; Praktiskt</div>
                    ${hasPractical ? `<div class="day-practical ${(isFixed || hasAlert) ? 'alert' : ''}">${esc(d.practical)}</div>` : ''}
                    ${bookingActionsHtml}
                  </div>` : ''}
                </div>
                ${d.photo ? `
                  <button type="button" class="day-photo-card" data-open-day-photo="${d.day}" aria-label="Visa bild: ${esc(d.photo.caption)}">
                    <img class="day-photo-img" src="${esc(d.photo.src)}" alt="${esc(d.photo.caption)}" loading="lazy" style="object-position:${esc(d.photo.pos || 'center')}" />
                    <span class="day-photo-scrim" aria-hidden="true"></span>
                    <span class="day-photo-cap">
                      <span>${esc(d.photo.caption)}</span>
                      <span class="day-photo-ico" aria-hidden="true">${SVG.expand}</span>
                    </span>
                  </button>
                ` : ''}
              </div>
              <div class="day-meta-strip">
                <div class="maps-link-row">
                  ${bodyTaxiBtn}
                  ${placeLinks}
                </div>
                ${foodHtml}
              </div>
            </div>
          </article>
        `;
      }).join('');

      return `<section class="city-schedule-group">${cityHeaderHtml}<div class="timeline-list">${daysHtml}</div></section>`;
    }).join('');
  }

  // ==========================================================================
  // 3. BUDGET
  // ==========================================================================
  function renderBudget() {
    const b = computeBudget();
    const view = state.budgetView;
    const fx = state.sim.exchangeRate;

    const fxRateInp = document.getElementById('fx-rate-input');
    if (fxRateInp && document.activeElement !== fxRateInp) fxRateInp.value = fx.toFixed(2);

    const bBannerSub = document.getElementById('b-banner-sub');
    if (bBannerSub) {
      bBannerSub.textContent = `Räknat på kurs ${fx.toFixed(2).replace('.', ',')}, ${state.sim.bufferPct} % buffert och fullpris på alla aktiviteter och dagsturer.`;
    }
    const bCatSub = document.getElementById('b-cat-sub');
    if (bCatSub) {
      bCatSub.textContent = `Inkl. ${state.sim.bufferPct} % buffert`;
    }

    const heroMainTotal = document.getElementById('hero-main-total');
    if (heroMainTotal) heroMainTotal.textContent = fmtSek(b.main.total);
    const heroMainSub = document.getElementById('hero-main-sub');
    if (heroMainSub) heroMainSub.textContent = `Delsumma ${fmtSek(b.main.sub)} + ${state.sim.bufferPct} % buffert`;
    const heroFriendTotal = document.getElementById('hero-friend-total');
    if (heroFriendTotal) heroFriendTotal.textContent = fmtSek(b.friend.total);
    const heroFriendSub = document.getElementById('hero-friend-sub');
    if (heroFriendSub) heroFriendSub.textContent = `29 jun – 11 jul • ${DATA.params.friendNights} nätter`;

    const activeObj = view === 'main' ? b.main : (view === 'friend' ? b.friend : b.group);
    const labelMap = {
      main:   'Huvudgrupp (30 dgr) – Totalt',
      friend: 'Kompis (13 dgr) – Totalt',
      group:  `Hela gänget (${DATA.params.mainGroupCount} + ${DATA.params.friendCount} pers) – Totalt`,
    };
    document.getElementById('b-hero-label').textContent = labelMap[view];
    document.getElementById('b-hero-total').textContent = fmtSek(activeObj.total);
    document.getElementById('b-hero-sub').textContent = fmtSek(activeObj.sub);
    document.getElementById('b-hero-buf').textContent = fmtSek(activeObj.buf);
    document.getElementById('b-hero-bufpct').textContent = state.sim.bufferPct;

    const perDayEl = document.getElementById('b-perday-row');
    if (perDayEl) {
      if (view === 'group') {
        perDayEl.innerHTML = `
          <span class="perday-item"><span class="perday-lbl mono">SNITT / PERS</span><strong class="mono">${fmtSek(b.group.perPersonAvg)}</strong></span>
          <span class="perday-item"><span class="perday-lbl mono">HUVUDGRUPP (3)</span><strong class="mono">${fmtSek(b.main.total * DATA.params.mainGroupCount)}</strong></span>
          <span class="perday-item"><span class="perday-lbl mono">KOMPIS (1)</span><strong class="mono">${fmtSek(b.friend.total)}</strong></span>
        `;
      } else {
        const obj = view === 'friend' ? b.friend : b.main;
        perDayEl.innerHTML = `
          <span class="perday-item"><span class="perday-lbl mono">TOTALT / DAG</span><strong class="mono">${fmtSek(obj.totalDay)}/dag</strong></span>
          <span class="perday-item"><span class="perday-lbl mono">PÅ PLATS / DAG</span><strong class="mono">${fmtSek(obj.onSiteDay)}/dag</strong><span class="perday-note">exkl. flyg &amp; före avresa</span></span>
          <span class="perday-item"><span class="perday-lbl mono">SNITT HOTELL</span><strong class="mono">${fmtSek(obj.avgNight)}/natt</strong></span>
        `;
      }
    }

    const sortedCats = [...b.categories].sort((a, c) => c[view] - a[view]);
    const totalDenom = activeObj.total || 1;
    const descKey = view === 'friend' ? 'descFriend' : (view === 'group' ? 'descGroup' : 'descMain');
    document.getElementById('budget-category-bars').innerHTML = sortedCats.map(c => {
      const val = c[view];
      const pct = (val / totalDenom) * 100;
      return `
        <div class="cat-row">
          <div class="cat-row-top">
            <span class="cat-name"><span class="cat-dot" style="background:${c.color}"></span>${esc(c.name)}</span>
            <span><span class="cat-amount">${fmtSek(val)}</span><span class="cat-pct">${pct.toFixed(1)} %</span></span>
          </div>
          <div class="cat-desc">${esc(c[descKey])}</div>
          <div class="cat-track"><div class="cat-fill" style="width:${Math.max(1.5, pct)}%;background:${c.color}"></div></div>
        </div>
      `;
    }).join('') + `
      <div class="cat-row">
        <div class="cat-row-top">
          <span class="cat-name"><span class="cat-dot" style="background:#8f887d"></span>Säkerhetsbuffert (${state.sim.bufferPct} %)</span>
          <span><span class="cat-amount">${fmtSek(activeObj.buf)}</span><span class="cat-pct">${((activeObj.buf / totalDenom) * 100).toFixed(1)} %</span></span>
        </div>
        <div class="cat-desc">Uteliv, lokala inköp &amp; oförutsett</div>
        <div class="cat-track"><div class="cat-fill" style="width:${(activeObj.buf / totalDenom) * 100}%;background:#8f887d"></div></div>
      </div>
    `;

    // Sync view class on all 4 detail tables (column highlighting + hiding redundant Kompis column)
    const isFriendView = view === 'friend';
    const viewCls = isFriendView ? 'view-friend' : (view === 'main' ? 'view-main' : 'view-group');
    ['activities-table', 'hotels-table', 'transport-table', 'pretravel-table'].forEach(id => {
      const tbl = document.getElementById(id);
      if (tbl) {
        tbl.classList.remove('view-main', 'view-friend', 'view-group');
        tbl.classList.add(viewCls);
      }
    });

    renderActivitiesTable(b);

    const visibleHotels = isFriendView ? b.hotelRows.filter(h => h.friendIncluded) : b.hotelRows;
    const hotelsBtn = document.getElementById('dtab-btn-hotels');
    if (hotelsBtn) hotelsBtn.textContent = `Boende (${visibleHotels.length})`;
    const sumHotelNights = visibleHotels.reduce((s, r) => s + r.nights, 0);
    const weightedTwinVis = sumHotelNights > 0
      ? visibleHotels.reduce((s, r) => s + r.twinNightCny * r.nights, 0) / sumHotelNights
      : 0;

    document.getElementById('hotels-intro').textContent = isFriendView
      ? `3★ hotellkedjor (Hanting, Home Inn) • 12 nätter i Chongqing–Kunming (4 pers / 2 twin-rum). Snitt/natt: ${fmtSek(b.friend.avgNight)}.`
      : `3★ hotellkedjor (Hanting, Home Inn) • 2 separata rum hela vägen. Snitt/natt: Huvudgrupp ${fmtSek(b.main.avgNight)} | Kompis ${fmtSek(b.friend.avgNight)}.`;
    document.getElementById('hotels-tbody').innerHTML = visibleHotels.map(h => `
      <tr>
        <td><strong>${esc(h.label)}</strong></td>
        <td class="num">${fmtCny(h.twinNightCny)}</td>
        <td class="num">${h.nights}</td>
        <td class="num">${h.travelers}</td>
        <td class="num col-main">${fmtSek(h.mainSek)}</td>
        <td class="num col-friend">${h.friendIncluded ? fmtSek(h.friendSek) : '–'}</td>
      </tr>
    `).join('') + `
      <tr class="total-row">
        <td>${isFriendView ? 'Totalt boende (Kompis, 12 nätter)' : 'Totalt boende (29 n huvudgrupp / 12 n kompis)'}</td>
        <td class="num">${fmtCny(weightedTwinVis)}</td>
        <td class="num">${sumHotelNights}</td>
        <td class="num">–</td>
        <td class="num col-main">${fmtSek(visibleHotels.reduce((s, r) => s + r.mainSek, 0))}</td>
        <td class="num col-friend">${fmtSek(visibleHotels.reduce((s, r) => s + r.friendSek, 0))}</td>
      </tr>
    `;

    const visibleTransport = isFriendView ? b.transportRows.filter(t => t.friendIncluded) : b.transportRows;
    const transportBtn = document.getElementById('dtab-btn-transport');
    if (transportBtn) transportBtn.textContent = `Snabbtåg (${visibleTransport.length})`;

    document.getElementById('transport-tbody').innerHTML = visibleTransport.map(t => `
      <tr>
        <td><strong>${esc(t.route)}</strong></td>
        <td>${esc(t.mode)}</td>
        <td class="muted col-kompis">${t.friendIncluded ? 'Ja' : 'Nej'}</td>
        <td class="num">${fmtCny(t.priceCny)}</td>
        <td class="num col-main">${fmtSek(t.mainSek)}</td>
        <td class="num col-friend">${t.friendIncluded ? fmtSek(t.friendSek) : '–'}</td>
      </tr>
    `).join('') + `
      <tr class="total-row">
        <td colspan="${isFriendView ? 2 : 3}">${isFriendView ? 'Totalt snabbtåg (Kompis, 4 sträckor)' : 'Totalt snabbtåg'}</td>
        <td class="num">${fmtCny(visibleTransport.reduce((s, r) => s + r.priceCny, 0))}</td>
        <td class="num col-main">${fmtSek(visibleTransport.reduce((s, r) => s + r.mainSek, 0))}</td>
        <td class="num col-friend">${fmtSek(visibleTransport.reduce((s, r) => s + r.friendSek, 0))}</td>
      </tr>
    `;

    document.getElementById('pretravel-tbody').innerHTML = b.preRows.map(r => `
      <tr>
        <td><strong>${esc(r.name)}</strong>${r.note ? `<span class="td-sub">${esc(r.note)}</span>` : ''}</td>
        <td class="muted">${esc(r.type)}</td>
        <td>${esc(r.details)}</td>
        <td class="num col-main">${fmtSek(r.calcMainSek)}</td>
        <td class="num col-friend">${fmtSek(r.calcFriendSek)}</td>
      </tr>
    `).join('') + `
      <tr>
        <td><strong>Kort- &amp; betalavgifter (Alipay/WeChat)</strong><span class="td-sub">Köp ≤200 CNY = 0 % avgift</span></td>
        <td class="muted">Löpande</td>
        <td>Effektiv avgift (${(DATA.params.paymentFeePct * 100).toFixed(1)} %) på lokala utgifter</td>
        <td class="num col-main">${fmtSek(b.payFeeMain)}</td>
        <td class="num col-friend">${fmtSek(b.payFeeFriend)}</td>
      </tr>
      <tr class="total-row">
        <td colspan="3">Totalt Före avresa &amp; Övrigt</td>
        <td class="num col-main">${fmtSek(b.preRows.reduce((s, r) => s + r.calcMainSek, 0) + b.payFeeMain)}</td>
        <td class="num col-friend">${fmtSek(b.preRows.reduce((s, r) => s + r.calcFriendSek, 0) + b.payFeeFriend)}</td>
      </tr>
    `;
  }

  function renderActivitiesTable(b) {
    const isFriendView = state.budgetView === 'friend';
    const baseRows = isFriendView ? b.activityRows.filter(a => a.friendIncluded) : b.activityRows;

    const actBtn = document.getElementById('dtab-btn-activities');
    if (actBtn) actBtn.textContent = `Aktiviteter (${baseRows.length})`;

    const regions = ['Alla', ...Array.from(new Set(baseRows.map(a => a.region)))];
    if (!regions.includes(state.activityRegion)) state.activityRegion = 'Alla';

    document.getElementById('act-region-chips').innerHTML = regions.map(reg => `
      <button class="chip ${state.activityRegion === reg ? 'active' : ''}" data-areg="${esc(reg)}">${esc(reg)}</button>
    `).join('');

    const rows = state.activityRegion === 'Alla'
      ? baseRows
      : baseRows.filter(a => a.region === state.activityRegion);

    const sumEntry = rows.reduce((s, a) => s + a.entryCny, 0);
    const sumExtra = rows.reduce((s, a) => s + a.extraCny, 0);
    const sumCny = rows.reduce((s, a) => s + a.totalCny, 0);
    const sumSek = rows.reduce((s, a) => s + a.totalSek, 0);
    document.getElementById('act-sum-label').textContent =
      `${rows.length} poster${isFriendView ? ' (Kompis)' : ''} • ${fmtCny(sumCny)} (${fmtSek(sumSek)})`;

    document.getElementById('activities-tbody').innerHTML = rows.map(a => `
      <tr>
        <td class="muted">${esc(a.region)}</td>
        <td><strong>${esc(a.name)}</strong><span class="td-sub">${esc(a.notes)}</span></td>
        <td class="muted col-kompis">${a.friendIncluded ? 'Ja' : 'Nej'}</td>
        <td class="num">${a.entryCny > 0 ? fmtCny(a.entryCny) : 'Gratis'}</td>
        <td class="num">${a.extraCny > 0 ? fmtCny(a.extraCny) : '–'}</td>
        <td class="num"><strong>${fmtSek(a.totalSek)}</strong><span class="td-sub">${fmtCny(a.totalCny)}</span></td>
        <td><a class="table-link" href="${esc(a.mapsUrl)}" target="_blank" rel="noopener noreferrer">Maps ↗</a></td>
      </tr>
    `).join('') + `
      <tr class="total-row">
        <td colspan="${isFriendView ? 2 : 3}">Totalt (${rows.length} poster)</td>
        <td class="num">${fmtCny(sumEntry)}</td>
        <td class="num">${fmtCny(sumExtra)}</td>
        <td class="num">${fmtSek(sumSek)}<span class="td-sub">${fmtCny(sumCny)}</span></td>
        <td></td>
      </tr>
    `;
  }

  // ==========================================================================
  // 4. CHECKLIST (ÖPPEN REDAKTIONELL LISTA MED DIREKTLÄNKAR)
  // ==========================================================================
  function renderChecklist() {
    const total = DATA.checklist.length;
    const doneCount = DATA.checklist.filter(c => !!state.checklistDone[c.id]).length;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;

    document.getElementById('nav-check-count').textContent = `${doneCount}/${total}`;
    document.getElementById('chk-progress-title').textContent = `${doneCount} av ${total} klara`;
    document.getElementById('chk-progress-pct').textContent = `${pct}%`;
    document.getElementById('chk-progress-bar').style.width = `${pct}%`;

    const resetBtn = document.getElementById('btn-reset-checklist');
    if (resetBtn) resetBtn.disabled = doneCount === 0;

    // Proactive "Next action" highlight (first chronologically unchecked item, respecting Kompis filter)
    const nextBox = document.getElementById('chk-next-box');
    const nextPool = state.chkFilter === 'kompis'
      ? DATA.checklist.filter(c => c.appliesTo === 'Kompis' || c.appliesTo === 'Alla')
      : DATA.checklist;
    const nextItem = nextPool.find(c => !state.checklistDone[c.id]);
    if (nextBox) {
      if (nextItem) {
        const nextLink = nextItem.url
          ? `<a class="chk-inline-link" href="${esc(nextItem.url)}" target="_blank" rel="noopener noreferrer">${esc(nextItem.urlLabel || 'Öppna')} ↗</a>`
          : '';
        nextBox.hidden = false;
        nextBox.innerHTML = `
          <span class="chk-next-tag mono">NÄSTA</span>
          <input class="check-box" type="checkbox" id="next-${esc(nextItem.id)}" data-chk-id="${esc(nextItem.id)}" />
          <label class="chk-next-title" for="next-${esc(nextItem.id)}">${esc(nextItem.task)}</label>
          ${nextLink}
          <span class="chk-next-dl mono">${esc(nextItem.deadline)}</span>
        `;
      } else {
        nextBox.hidden = true;
        nextBox.innerHTML = '';
      }
    }

    const filtered = DATA.checklist.filter(item => {
      const isDone = !!state.checklistDone[item.id];
      if (state.chkFilter === 'todo') return !isDone;
      if (state.chkFilter === 'done') return isDone;
      if (state.chkFilter === 'kompis') return item.appliesTo === 'Kompis' || item.appliesTo === 'Alla';
      return true;
    });

    const container = document.getElementById('checklist-groups');
    if (filtered.length === 0) {
      container.innerHTML = '<div class="empty-state">Allt klart här!</div>';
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
        <section class="chk-group">
          <div class="chk-group-head">
            <h3>${esc(cat)}</h3>
            <span class="mono small muted">${catDone} / ${items.length}</span>
          </div>
          <div class="chk-list">
            ${items.map(item => {
              const done = !!state.checklistDone[item.id];
              const isSharp = item.timezone === 'CN' || item.timezone === 'CEST';
              const dlClass = item.timezone === 'CN' ? 'is-cn' : (item.timezone === 'CEST' ? 'is-cest' : '');
              const whoTag = item.appliesTo !== 'Alla' ? `<span class="chk-who ${item.appliesTo === 'Kompis' ? 'is-kompis' : ''}">${esc(item.appliesTo)}</span>` : '';
              const linkHtml = item.url
                ? ` <a class="chk-inline-link" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${esc(item.urlLabel || 'Öppna')} ↗</a>`
                : '';
              return `
                <div class="check-item ${done ? 'is-done' : ''}">
                  <input class="check-box" type="checkbox" id="${esc(item.id)}" data-chk-id="${esc(item.id)}" ${done ? 'checked' : ''} />
                  <div class="check-body">
                    <div class="check-top">
                      <label class="check-title" for="${esc(item.id)}">${esc(item.task)}</label>
                      <div class="check-meta">
                        ${whoTag}
                        <span class="chk-deadline mono ${isSharp ? 'is-sharp' : ''} ${dlClass}">${esc(item.deadline)}</span>
                      </div>
                    </div>
                    <p class="check-desc">${esc(item.details)}${linkHtml}</p>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </section>
      `;
    }).join('');
  }

  // ==========================================================================
  // 5. MODALS
  // ==========================================================================
  function closeAllModals(restoreFocus = true) {
    document.querySelectorAll('.modal-backdrop').forEach(m => { m.hidden = true; });
    document.body.style.overflow = '';
    if (restoreFocus && lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      lastFocusedBeforeModal.focus();
      lastFocusedBeforeModal = null;
    }
  }

  function getModalFocusables(modalEl) {
    if (!modalEl) return [];
    const sel = 'button:not([disabled]):not([hidden]), a[href]:not([hidden]), input:not([disabled]):not([hidden]), select:not([disabled]):not([hidden]), [tabindex]:not([tabindex="-1"]):not([hidden])';
    return Array.from(modalEl.querySelectorAll(sel)).filter(el => el.offsetParent !== null);
  }

  function openModal(id) {
    const anyOpen = Array.from(document.querySelectorAll('.modal-backdrop')).some(m => !m.hidden);
    if (!anyOpen) lastFocusedBeforeModal = document.activeElement;
    closeAllModals(false);
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    document.body.style.overflow = 'hidden';
    const focusables = getModalFocusables(el);
    if (focusables.length > 0) focusables[0].focus();
  }

  function openTaxiModal(items, badgeText = 'VISA FÖR CHAUFFÖREN', opts = {}) {
    if (!items || items.length === 0) return;
    state.taxiModalItems = items;
    state.taxiModalIndex = 0;
    state.taxiIsPhrase = !!opts.isPhrase;
    state.taxiFromGuide = !!opts.fromGuide;
    document.getElementById('taxi-modal-badge').textContent = badgeText;
    document.getElementById('btn-taxi-back').hidden = !state.taxiFromGuide;
    document.getElementById('taxi-modal-prompt').hidden = state.taxiIsPhrase;
    document.getElementById('btn-copy-taxi-label').textContent = state.taxiIsPhrase
      ? 'Kopiera kinesisk text'
      : 'Kopiera för Amap / DiDi';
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

  function openLightbox(items, startIdx = 0) {
    if (!items || items.length === 0) return;
    state.lightboxItems = items;
    state.lightboxIdx = Math.max(0, Math.min(items.length - 1, startIdx));
    renderLightbox();
    openModal('modal-lightbox');
  }

  function stepLightbox(delta) {
    const len = state.lightboxItems.length;
    if (len <= 1) return;
    state.lightboxIdx = ((state.lightboxIdx + delta) % len + len) % len;
    renderLightbox();
  }

  function renderLightbox() {
    const items = state.lightboxItems;
    const cur = items[state.lightboxIdx] || items[0];
    if (!cur) return;
    const img = document.getElementById('lightbox-img');
    const cap = document.getElementById('lightbox-caption');
    const cnt = document.getElementById('lightbox-counter');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    if (img) { img.src = cur.src; img.alt = cur.caption || ''; }
    if (cap) cap.textContent = cur.caption || '';
    if (cnt) cnt.textContent = `${state.lightboxIdx + 1} / ${items.length}`;
    if (prevBtn) prevBtn.hidden = items.length <= 1;
    if (nextBtn) nextBtn.hidden = items.length <= 1;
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
        `Alipay/WeChat tar 3 % avgift över 200 CNY (+ca ${feeSek} kr). Dela betalningen i ${splits} delar ≤ 200 CNY så blir avgiften 0 kr.`;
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
        <span class="phrase-cat mono">${esc(p.category)}</span>
        <span class="phrase-sv">${esc(p.sv)}</span>
        <span class="phrase-cn">${esc(p.cn)}</span>
        <span class="phrase-py">${esc(p.pinyin)}</span>
      </button>
    `).join('');

    const printEl = document.getElementById('print-emergency-sheet');
    if (printEl) {
      printEl.innerHTML = `
        <div class="print-sheet-head">
          <h2>${esc(DATA.meta.title)} – Utskrift &amp; Nödnummer</h2>
          <p class="mono">${esc(DATA.meta.subtitle)} • 11 jun – 11 jul 2027</p>
        </div>
        <div class="print-info-grid">
          <div><strong>Visum &amp; marginal:</strong> ${esc(DATA.meta.visaSummary)}</div>
          <div><strong>Tåg &amp; bagage:</strong> ${esc(DATA.meta.trainBaggageRule)}</div>
        </div>
        <div class="print-emerg-grid">
          ${(DATA.emergencyContacts || []).map(c => `
            <div class="print-emerg-item">
              <strong class="mono">${esc(c.number)}</strong>
              <span>${esc(c.label)}</span>
              <span class="print-emerg-note">${esc(c.note)}</span>
            </div>
          `).join('')}
        </div>
      `;
    }
  }

  function icsEsc(str) {
    return String(str ?? '')
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\r?\n/g, '\\n');
  }

  function formatUtcIcs(dateObj) {
    const pad = n => String(n).padStart(2, '0');
    return `${dateObj.getUTCFullYear()}${pad(dateObj.getUTCMonth() + 1)}${pad(dateObj.getUTCDate())}T${pad(dateObj.getUTCHours())}${pad(dateObj.getUTCMinutes())}${pad(dateObj.getUTCSeconds())}Z`;
  }

  function nextDayYmd(y, m, d) {
    const dt = new Date(Date.UTC(y, m - 1, d + 1));
    const pad = n => String(n).padStart(2, '0');
    return `${dt.getUTCFullYear()}${pad(dt.getUTCMonth() + 1)}${pad(dt.getUTCDate())}`;
  }

  function buildBookingIcs(items) {
    const dtstamp = formatUtcIcs(new Date());
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Kina 2027//Reseplan Final-1.1//SV',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'X-WR-CALNAME:Kina 2027 – Biljettsläpp',
    ];

    items.forEach(item => {
      const m = String(item.deadline || '').match(/(\d{4})-(\d{2})-(\d{2})(?:\s+(\d{2}):(\d{2}))?/);
      if (!m) return;
      const y = parseInt(m[1], 10);
      const mo = parseInt(m[2], 10);
      const da = parseInt(m[3], 10);
      const hasTime = m[4] !== undefined && m[5] !== undefined;
      const descParts = [
        item.details,
        `Gäller: ${item.appliesTo}`,
        `Deadline: ${item.deadline}`,
      ];
      if (item.url) descParts.push(item.url);

      lines.push('BEGIN:VEVENT');
      lines.push(`UID:kina2027-${item.id}@le0325.github.io`);
      lines.push(`DTSTAMP:${dtstamp}`);

      if (hasTime) {
        const hh = parseInt(m[4], 10);
        const mm = parseInt(m[5], 10);
        const tzOffsetHours = item.timezone === 'CN' ? 8 : 2; // CN = UTC+8, CEST = UTC+2
        const startUtc = new Date(Date.UTC(y, mo - 1, da, hh - tzOffsetHours, mm, 0));
        const endUtc = new Date(startUtc.getTime() + 30 * 60000);
        lines.push(`DTSTART:${formatUtcIcs(startUtc)}`);
        lines.push(`DTEND:${formatUtcIcs(endUtc)}`);
        lines.push(`SUMMARY:${icsEsc(`Kina 2027: ${item.task}`)}`);
        lines.push(`DESCRIPTION:${icsEsc(descParts.join('\n'))}`);
        lines.push('BEGIN:VALARM');
        lines.push('TRIGGER:-PT30M');
        lines.push('ACTION:DISPLAY');
        lines.push(`DESCRIPTION:${icsEsc(`Biljettsläpp om 30 min: ${item.task}`)}`);
        lines.push('END:VALARM');
        lines.push('BEGIN:VALARM');
        lines.push('TRIGGER:-PT15M');
        lines.push('ACTION:DISPLAY');
        lines.push(`DESCRIPTION:${icsEsc(`Biljettsläpp om 15 min: ${item.task}`)}`);
        lines.push('END:VALARM');
      } else {
        const ymd = `${m[1]}${m[2]}${m[3]}`;
        lines.push(`DTSTART;VALUE=DATE:${ymd}`);
        lines.push(`DTEND;VALUE=DATE:${nextDayYmd(y, mo, da)}`);
        lines.push(`SUMMARY:${icsEsc(`Kina 2027: ${item.task}`)}`);
        lines.push(`DESCRIPTION:${icsEsc(descParts.join('\n'))}`);
        lines.push('BEGIN:VALARM');
        lines.push('TRIGGER:PT8H');
        lines.push('ACTION:DISPLAY');
        lines.push(`DESCRIPTION:${icsEsc(`Idag: ${item.task}`)}`);
        lines.push('END:VALARM');
      }

      lines.push('END:VEVENT');
    });

    lines.push('END:VCALENDAR');
    return `${lines.join('\r\n')}\r\n`;
  }

  function exportBookingCalendarIcs() {
    const isKompis = state.chkFilter === 'kompis';
    const items = DATA.checklist.filter(item => {
      const isRelease = item.category.startsWith('4.') || item.category.startsWith('5.');
      if (!isRelease) return false;
      if (isKompis) return item.appliesTo === 'Kompis' || item.appliesTo === 'Alla';
      return true;
    });
    const ics = buildBookingIcs(items);
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = isKompis ? 'kina-2027-biljettslapp-kompis.ics' : 'kina-2027-biljettslapp.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(isKompis
      ? `Laddade ner ${items.length} biljettsläpp för Kompis (.ics)`
      : `Laddade ner ${items.length} biljettsläpp (.ics)`);
  }

  // ==========================================================================
  // EVENTS
  // ==========================================================================
  function bindEvents() {
    document.querySelectorAll('[data-tab]').forEach(btn => btn.addEventListener('click', () => {
      switchTab(btn.dataset.tab);
    }));
    const undoBtn = document.getElementById('toast-undo');
    if (undoBtn) {
      undoBtn.addEventListener('click', () => {
        if (typeof toastUndoFn === 'function') {
          const fn = toastUndoFn;
          toastUndoFn = null;
          fn();
        }
        document.getElementById('toast').hidden = true;
      });
    }
    document.querySelectorAll('[data-nav]').forEach(link => link.addEventListener('click', e => {
      e.preventDefault();
      switchTab(link.dataset.nav);
    }));
    document.querySelectorAll('[data-jump]').forEach(card => card.addEventListener('click', () => {
      if (card.dataset.jumpBview) {
        state.budgetView = card.dataset.jumpBview;
        document.querySelectorAll('#budget-view-toggle .seg-btn').forEach(b => {
          const isAct = b.dataset.bview === state.budgetView;
          b.classList.toggle('active', isAct);
          b.setAttribute('aria-selected', String(isAct));
        });
        renderBudget();
      }
      switchTab(card.dataset.jump);
    }));
    const todayBtn = document.getElementById('btn-jump-today');
    if (todayBtn) {
      todayBtn.addEventListener('click', () => {
        if (currentTripDay !== null) jumpToDayInSchedule(currentTripDay);
      });
    }
    window.addEventListener('hashchange', () => {
      const h = window.location.hash.replace('#', '');
      if (VALID_TABS.includes(h)) switchTab(h, false);
    });

    function applyTheme(theme) {
      const isDark = theme === 'dark';
      if (isDark) document.documentElement.dataset.theme = 'dark';
      else delete document.documentElement.dataset.theme;
      const ico = document.getElementById('theme-ico');
      if (ico) ico.innerHTML = isDark ? SVG.sun : SVG.moon;
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) metaTheme.setAttribute('content', isDark ? '#0e0e0d' : '#f6f4ef');
      try { localStorage.setItem(STORAGE_KEYS.theme, isDark ? 'dark' : 'light'); } catch { /* ignore */ }
    }
    applyTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
    document.getElementById('btn-toggle-theme').addEventListener('click', () => {
      applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
    });

    document.getElementById('btn-open-fx').addEventListener('click', () => {
      openModal('modal-fx');
      document.getElementById('fx-rate-input').value = state.sim.exchangeRate.toFixed(2);
      const inp = document.getElementById('fx-cny-input');
      if (!inp.value) { inp.value = 180; updateFxFromCny(180); }
      else updateFxFromCny(parseFloat(inp.value));
      setTimeout(() => inp.focus(), 60);
    });
    document.getElementById('btn-open-guide').addEventListener('click', () => openModal('modal-guide'));
    document.getElementById('btn-taxi-back').addEventListener('click', () => openModal('modal-guide'));
    document.querySelectorAll('[data-close-modal]').forEach(btn => btn.addEventListener('click', closeAllModals));
    document.querySelectorAll('.modal-backdrop').forEach(bd => bd.addEventListener('click', e => { if (e.target === bd) closeAllModals(); }));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { closeAllModals(); return; }
      const openModalEl = Array.from(document.querySelectorAll('.modal-backdrop')).find(m => !m.hidden);
      if (openModalEl && e.key === 'Tab') {
        const focusables = getModalFocusables(openModalEl);
        if (focusables.length > 0) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && (document.activeElement === first || !openModalEl.contains(document.activeElement))) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && (document.activeElement === last || !openModalEl.contains(document.activeElement))) {
            e.preventDefault();
            first.focus();
          }
        }
        return;
      }
      const lbModal = document.getElementById('modal-lightbox');
      if (lbModal && !lbModal.hidden && state.lightboxItems.length > 1) {
        if (e.key === 'ArrowRight') { stepLightbox(1); return; }
        if (e.key === 'ArrowLeft')  { stepLightbox(-1); return; }
      }
      const taxiModal = document.getElementById('modal-taxi');
      if (taxiModal && !taxiModal.hidden && state.taxiModalItems.length > 1) {
        if (e.key === 'ArrowRight') {
          state.taxiModalIndex = (state.taxiModalIndex + 1) % state.taxiModalItems.length;
          renderTaxiModalContent();
        } else if (e.key === 'ArrowLeft') {
          state.taxiModalIndex = (state.taxiModalIndex - 1 + state.taxiModalItems.length) % state.taxiModalItems.length;
          renderTaxiModalContent();
        }
      }
    });

    const lbPrev = document.getElementById('lightbox-prev');
    const lbNext = document.getElementById('lightbox-next');
    if (lbPrev) lbPrev.addEventListener('click', () => stepLightbox(-1));
    if (lbNext) lbNext.addEventListener('click', () => stepLightbox(1));
    const lbEl = document.getElementById('modal-lightbox');
    if (lbEl) {
      let touchX = 0;
      lbEl.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
      lbEl.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 45) stepLightbox(dx < 0 ? 1 : -1);
      }, { passive: true });
    }

    document.getElementById('taxi-card-switcher').addEventListener('click', e => {
      const btn = e.target.closest('[data-taxi-idx]');
      if (!btn) return;
      state.taxiModalIndex = parseInt(btn.dataset.taxiIdx, 10);
      renderTaxiModalContent();
    });
    document.getElementById('btn-copy-taxi-cn').addEventListener('click', () => {
      const cur = state.taxiModalItems[state.taxiModalIndex];
      if (cur) copyText(cur.cn, `Kopierade ${cur.cn}`);
    });
    document.getElementById('guide-phrases-list').addEventListener('click', e => {
      const btn = e.target.closest('[data-phrase-idx]');
      if (!btn) return;
      const p = DATA.phraseCards[parseInt(btn.dataset.phraseIdx, 10)];
      if (p) openTaxiModal([{ label: p.sv, cn: p.cn, pinyin: p.pinyin }], `PEKA & VISA • ${p.category.toUpperCase()}`, { isPhrase: true, fromGuide: true });
    });

    document.getElementById('fx-cny-input').addEventListener('input', e => updateFxFromCny(parseFloat(e.target.value)));
    document.getElementById('fx-sek-input').addEventListener('input', e => updateFxFromSek(parseFloat(e.target.value)));
    document.getElementById('fx-rate-input').addEventListener('input', e => {
      const v = parseFloat(e.target.value);
      if (v > 0.5 && v < 5) {
        state.sim.exchangeRate = v;
        saveJson(STORAGE_KEYS.sim, state.sim);
        document.getElementById('sim-fx').value = v;
        renderBudget();
        const cny = parseFloat(document.getElementById('fx-cny-input').value);
        if (!isNaN(cny) && cny > 0) updateFxFromCny(cny);
      }
    });
    document.getElementById('fx-quick-chips').addEventListener('click', e => {
      const btn = e.target.closest('[data-fxcny]');
      if (!btn) return;
      const v = parseFloat(btn.dataset.fxcny);
      document.getElementById('fx-cny-input').value = v;
      updateFxFromCny(v);
    });

    // Schedule
    document.getElementById('schedule-search').addEventListener('input', e => { state.scheduleSearch = e.target.value; renderSchedule(); });
    document.getElementById('schedule-traveler-filter').addEventListener('change', e => { state.scheduleTraveler = e.target.value; renderSchedule(); });
    document.getElementById('schedule-fixed-only').addEventListener('change', e => { state.scheduleFixedOnly = e.target.checked; renderSchedule(); });
    document.getElementById('schedule-city-chips').addEventListener('click', e => {
      const btn = e.target.closest('[data-scity]');
      if (!btn) return;
      state.scheduleCity = btn.dataset.scity;
      state.cityViewClosed = {};
      renderSchedule();
      const bar = document.querySelector('.schedule-bar');
      if (bar) {
        const y = Math.max(0, bar.getBoundingClientRect().top + window.scrollY - 70);
        if (window.scrollY > y + 40) {
          window.scrollTo({ top: y, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        }
      }
    });
    document.getElementById('timeline-list').addEventListener('click', e => {
      if (e.target.closest('#btn-clear-schedule-filters')) {
        state.scheduleCity = 'Alla';
        state.scheduleTraveler = 'all';
        state.scheduleSearch = '';
        state.scheduleFixedOnly = false;
        document.getElementById('schedule-search').value = '';
        document.getElementById('schedule-traveler-filter').value = 'all';
        document.getElementById('schedule-fixed-only').checked = false;
        renderSchedule();
        return;
      }
      const dayPhotoBtn = e.target.closest('[data-open-day-photo]');
      if (dayPhotoBtn) {
        e.stopPropagation();
        const dayNum = parseInt(dayPhotoBtn.dataset.openDayPhoto, 10);
        const dayObj = DATA.days.find(d => d.day === dayNum);
        if (dayObj && dayObj.photo) {
          const cityDays = DATA.days.filter(d => d.cityId === dayObj.cityId && d.photo);
          const startIdx = Math.max(0, cityDays.findIndex(d => d.day === dayNum));
          openLightbox(cityDays.map(d => ({
            src: d.photo.src,
            caption: `Dag ${d.day} · ${d.photo.caption}`,
          })), startIdx);
        }
        return;
      }
      const toggleChk = e.target.closest('[data-toggle-chk]');
      if (toggleChk) {
        e.stopPropagation();
        const id = toggleChk.dataset.toggleChk;
        const nextVal = !state.checklistDone[id];
        state.checklistDone[id] = nextVal;
        saveJson(STORAGE_KEYS.checklist, state.checklistDone);
        renderChecklist();
        renderSchedule();
        const item = DATA.checklist.find(c => c.id === id);
        if (item) showToast(nextVal ? `Bokat: ${item.task}` : `Avbockad: ${item.task}`);
        return;
      }
      const copyBtn = e.target.closest('[data-copy-cn]');
      if (copyBtn) {
        e.stopPropagation();
        copyText(copyBtn.dataset.copyCn, `Kopierade ${copyBtn.dataset.copyCn}`, copyBtn);
        return;
      }
      const taxiBtn = e.target.closest('[data-day-taxi]');
      if (taxiBtn) {
        e.stopPropagation();
        const dayObj = DATA.days.find(d => d.day === parseInt(taxiBtn.dataset.dayTaxi, 10));
        if (dayObj) openTaxiModal(getTaxiCardsForDay(dayObj), `DAG ${dayObj.day} • VISA FÖR CHAUFFÖREN`, { isPhrase: false, fromGuide: false });
        return;
      }
      const hdr = e.target.closest('.day-header');
      if (!hdr) return;
      const row = hdr.closest('.day-row');
      const willOpen = row.classList.contains('collapsed');
      row.classList.toggle('collapsed', !willOpen);
      row.classList.toggle('is-open', willOpen);
      hdr.setAttribute('aria-expanded', String(willOpen));
      if (state.scheduleCity !== 'Alla') {
        state.cityViewClosed[row.dataset.day] = !willOpen;
      } else {
        state.expandedDays[row.dataset.day] = willOpen;
        saveJson(STORAGE_KEYS.expanded, state.expandedDays);
      }
    });
    document.getElementById('btn-expand-all').addEventListener('click', () => {
      if (state.scheduleCity !== 'Alla') {
        state.cityViewClosed = {};
      } else {
        DATA.days.forEach(d => { state.expandedDays[d.day] = true; });
        saveJson(STORAGE_KEYS.expanded, state.expandedDays);
      }
      renderSchedule();
    });
    document.getElementById('btn-collapse-all').addEventListener('click', () => {
      if (state.scheduleCity !== 'Alla') {
        DATA.days.forEach(d => { state.cityViewClosed[d.day] = true; });
      } else {
        state.expandedDays = {};
        saveJson(STORAGE_KEYS.expanded, state.expandedDays);
      }
      renderSchedule();
    });
    const printBtn = document.getElementById('btn-print-pdf');
    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }

    // Budget
    document.getElementById('budget-view-toggle').addEventListener('click', e => {
      const btn = e.target.closest('[data-bview]');
      if (!btn) return;
      state.budgetView = btn.dataset.bview;
      document.querySelectorAll('#budget-view-toggle .seg-btn').forEach(b => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      renderBudget();
    });
    document.querySelector('.detail-tab-bar').addEventListener('click', e => {
      const btn = e.target.closest('[data-dtab]');
      if (!btn) return;
      state.activeDetailTab = btn.dataset.dtab;
      document.querySelectorAll('.dtab').forEach(b => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      document.querySelectorAll('.dtab-panel').forEach(p => p.classList.toggle('active', p.id === `dtab-${state.activeDetailTab}`));
    });
    document.getElementById('act-region-chips').addEventListener('click', e => {
      const btn = e.target.closest('[data-areg]');
      if (btn) { state.activityRegion = btn.dataset.areg; renderBudget(); }
    });

    const syncSimInputs = () => {
      document.getElementById('sim-fx').value = state.sim.exchangeRate;
      document.getElementById('sim-food').value = state.sim.foodPerDayCny;
      document.getElementById('sim-buffer').value = state.sim.bufferPct;
    };
    syncSimInputs();
    document.getElementById('sim-fx').addEventListener('input', e => { const v = parseFloat(e.target.value); if (v > 0) { state.sim.exchangeRate = v; saveJson(STORAGE_KEYS.sim, state.sim); renderBudget(); } });
    document.getElementById('sim-food').addEventListener('input', e => { const v = parseFloat(e.target.value); if (!isNaN(v) && v >= 0) { state.sim.foodPerDayCny = v; saveJson(STORAGE_KEYS.sim, state.sim); renderBudget(); } });
    document.getElementById('sim-buffer').addEventListener('input', e => { const v = parseFloat(e.target.value); if (!isNaN(v) && v >= 0) { state.sim.bufferPct = v; saveJson(STORAGE_KEYS.sim, state.sim); renderBudget(); } });
    document.getElementById('btn-reset-sim').addEventListener('click', () => {
      state.sim = { ...defaultSim };
      saveJson(STORAGE_KEYS.sim, state.sim);
      syncSimInputs();
      renderBudget();
    });

    // Checklist (+ live sync to Schema!)
    const handleChecklistToggle = e => {
      const cb = e.target.closest('[data-chk-id]');
      if (!cb) return;
      state.checklistDone[cb.dataset.chkId] = cb.checked;
      saveJson(STORAGE_KEYS.checklist, state.checklistDone);
      renderChecklist();
      renderSchedule();
    };
    document.getElementById('checklist-groups').addEventListener('change', handleChecklistToggle);
    document.getElementById('chk-next-box').addEventListener('change', handleChecklistToggle);
    document.getElementById('chk-filter-bar').addEventListener('click', e => {
      const btn = e.target.closest('[data-cfilter]');
      if (!btn) return;
      state.chkFilter = btn.dataset.cfilter;
      document.querySelectorAll('#chk-filter-bar .seg-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderChecklist();
    });
    const icsBtn = document.getElementById('btn-export-ics');
    if (icsBtn) {
      icsBtn.addEventListener('click', exportBookingCalendarIcs);
    }
    document.getElementById('btn-reset-checklist').addEventListener('click', () => {
      const prev = { ...state.checklistDone };
      if (Object.values(prev).filter(Boolean).length === 0) return;
      state.checklistDone = {};
      saveJson(STORAGE_KEYS.checklist, state.checklistDone);
      renderChecklist();
      renderSchedule();
      showToast('Checklista nollställd', () => {
        state.checklistDone = prev;
        saveJson(STORAGE_KEYS.checklist, state.checklistDone);
        renderChecklist();
        renderSchedule();
      });
    });
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') return;
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // BOOT
  renderOverviewStatic();
  renderElevationProfile();
  renderOfflineGuide();
  bindEvents();
  initMap();
  renderSchedule();
  renderBudget();
  renderChecklist();
  updateCountdown();
  setInterval(updateCountdown, 30000);
  registerServiceWorker();

  const initialHash = window.location.hash.replace('#', '');
  switchTab(VALID_TABS.includes(initialHash) ? initialHash : 'oversikt', false, true);
})();

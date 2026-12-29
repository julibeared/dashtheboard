'use strict';
{

    /* =====================================================================
     * 1. CURRICULUM & DATA
     * ===================================================================== */
    const DAXAM_FILES = {
      photoshop: {
        fileName: 'PHOTOSHOP.FILE',
        sector: 'IMAGING SECTOR',
        color: '#74bd9c',
        title: 'Adobe Photoshop',
        overview: 'Master layers, masks, selections, typography, retouching, and digital compositing.',
        objectives: [
          'Navigate the Photoshop workspace and non-destructive workflow.',
          'Create accurate selections, layer masks, and clean composites.',
          'Apply typography and color grading for polished visuals.'
        ],
        officialUrl: 'https://helpx.adobe.com/photoshop/tutorials.html',
        chapters: [
          { name: 'Chapter 01 — Interface & Workspace', lessons: [
            { id: 'ps1', title: 'Workspace Basics & Tools', desc: 'Customize panels, shortcuts, and document setup.', link: 'https://helpx.adobe.com/photoshop/using/workspace-basics.html' },
            { id: 'ps2', title: 'Resolution & Color Modes', desc: 'RGB vs CMYK for digital and print output.', link: 'https://helpx.adobe.com/photoshop/tutorials.html' }
          ]},
          { name: 'Chapter 02 — Layers, Masks & Selections', lessons: [
            { id: 'ps3', title: 'Layers & Layer Masks', desc: 'Non-destructive blending and masking workflows.', link: 'https://helpx.adobe.com/photoshop/using/masking-layers.html' },
            { id: 'ps4', title: 'Selection Tools & Refine Edge', desc: 'Object Selection, Pen Tool, and fine hair masking.', link: 'https://helpx.adobe.com/photoshop/using/making-selections.html' }
          ]},
          { name: 'Chapter 03 — Typography & Compositing', lessons: [
            { id: 'ps5', title: 'Photo Editing & Retouching', desc: 'Curves, Levels, Healing Brush, and Dodge & Burn.', link: 'https://helpx.adobe.com/photoshop/tutorials.html' },
            { id: 'ps6', title: 'Typography & Layout', desc: 'Hierarchy, kerning, and stylized title design.', link: 'https://helpx.adobe.com/photoshop/tutorials.html' },
            { id: 'ps7', title: 'Advanced Compositing', desc: 'Matching lighting, shadows, and atmospheric depth.', link: 'https://helpx.adobe.com/photoshop/tutorials.html' }
          ]}
        ],
        practice: 'Minimalist DC Blueprint Wallpaper & Technical Poster',
        finalProject: 'Complete 3-piece visual identity & composite portfolio'
      },
      aftereffects: {
        fileName: 'AFTER_EFFECTS.FILE',
        sector: 'MOTION SECTOR',
        color: '#4b8dff',
        title: 'Adobe After Effects',
        overview: 'Build motion graphics, kinetic typography, HUD constructs, and visual effects.',
        objectives: [
          'Organize compositions, pre-comps, and timelines cleanly.',
          'Control motion smoothly using keyframes and the Graph Editor.',
          'Produce animated titles, transitions, and compositing shots.'
        ],
        officialUrl: 'https://helpx.adobe.com/after-effects/tutorials.html',
        chapters: [
          { name: 'Chapter 01 — Compositions & Keyframes', lessons: [
            { id: 'ae1', title: 'Composition Setup & Timeline', desc: 'Frame rates, resolution, and layer hierarchy.', link: 'https://helpx.adobe.com/after-effects/tutorials.html' },
            { id: 'ae2', title: 'Keyframes & Graph Editor', desc: 'Easy Ease and speed curve interpolation.', link: 'https://helpx.adobe.com/after-effects/using/animation-basics.html' }
          ]},
          { name: 'Chapter 02 — Motion Graphics & Text', lessons: [
            { id: 'ae3', title: 'Shape Layers & Trim Paths', desc: 'Create holographic blueprint line animations.', link: 'https://helpx.adobe.com/after-effects/tutorials.html' },
            { id: 'ae4', title: 'Kinetic Text Animation', desc: 'Range selectors and crisp title reveals.', link: 'https://helpx.adobe.com/after-effects/tutorials.html' }
          ]},
          { name: 'Chapter 03 — VFX & Transitions', lessons: [
            { id: 'ae5', title: 'Tracking & Masking', desc: 'Motion tracking and basic compositing.', link: 'https://helpx.adobe.com/after-effects/tutorials.html' },
            { id: 'ae6', title: 'Transitions & Render Queue', desc: 'Smooth transitions and high-quality exports.', link: 'https://helpx.adobe.com/after-effects/tutorials.html' }
          ]}
        ],
        practice: 'Animated Green Lantern Sector J5807 HUD Loop',
        finalProject: '30-second motion graphics showcase reel'
      },
      premiere: {
        fileName: 'PREMIERE_PRO.FILE',
        sector: 'CINEMA SECTOR',
        color: '#e6b85c',
        title: 'Adobe Premiere Pro',
        overview: 'Cut, sequence, mix audio, and color grade cinematic video stories.',
        objectives: [
          'Build an organized timeline with bins and proxies.',
          'Edit with strong pacing, J/L cuts, and rhythmic sequencing.',
          'Mix clean audio and grade footage with Lumetri Color.'
        ],
        officialUrl: 'https://helpx.adobe.com/premiere-pro/tutorials.html',
        chapters: [
          { name: 'Chapter 01 — Workspace & Cutting', lessons: [
            { id: 'pr1', title: 'Workspace, Bins & Sequences', desc: 'Ingesting footage and timeline setup.', link: 'https://helpx.adobe.com/premiere-pro/tutorials.html' },
            { id: 'pr2', title: 'Cutting & Pacing', desc: 'Fast ripple edits with J/K/L shortcuts.', link: 'https://helpx.adobe.com/premiere-pro/tutorials.html' }
          ]},
          { name: 'Chapter 02 — Audio & Color', lessons: [
            { id: 'pr3', title: 'Audio Editing & Mixing', desc: 'Essential Sound panel, ducking, and clarity.', link: 'https://helpx.adobe.com/premiere-pro/using/editing-audio.html' },
            { id: 'pr4', title: 'Color Correction & Grading', desc: 'Lumetri Scopes and cinematic color looks.', link: 'https://helpx.adobe.com/premiere-pro/using/color-workflows.html' }
          ]},
          { name: 'Chapter 03 — Cinematic Delivery', lessons: [
            { id: 'pr5', title: 'Effects & Transitions', desc: 'Intentional match cuts and speed ramps.', link: 'https://helpx.adobe.com/premiere-pro/tutorials.html' },
            { id: 'pr6', title: 'Exporting Final Projects', desc: 'Bitrate settings for web and portfolio.', link: 'https://helpx.adobe.com/premiere-pro/tutorials.html' }
          ]}
        ],
        practice: '60-Second Aviation Study Montage',
        finalProject: '2-minute cinematic short with full grade and audio mix'
      }
    };

    const FACTS = [
      { text: 'The Wright brothers’ first powered, controlled flight on December 17, 1903 lasted 12 seconds and covered 120 feet.', category: 'History' },
      { text: 'The Philippines consists of over 7,600 islands, historically central to Austronesian navigation and trade.', category: 'Philippine History' },
      { text: 'Jet engines operate on the Brayton thermodynamic cycle: intake, compression, combustion, and exhaust.', category: 'Science' },
      { text: 'The Antikythera mechanism (c. 100 BCE) is an ancient Greek analog computer designed to predict eclipses.', category: 'Ancient Civilizations' },
      { text: 'The SR-71 Blackbird stretched several inches in supersonic flight due to intense aerodynamic heating.', category: 'Science' },
      { text: 'A day on Venus is longer than its year.', category: 'Science' },
      { text: 'José Rizal published Noli Me Tángere in Berlin in 1887.', category: 'Philippine History' },
      { text: 'Amelia Earhart became the first woman to fly solo across the Atlantic in 1932.', category: 'History' },
      { text: 'A commercial jet wing is built to flex noticeably in flight.', category: 'Science' },
      { text: 'Octopuses have three hearts and blue blood.', category: 'General Knowledge' },
      { text: 'The word aviation derives from the Latin "avis", meaning bird.', category: 'General Knowledge' }
    ];

    const DEFAULT_STATE = {
      accent: 'emerald',
      profileName: 'JULS',
      semBreakMode: false,
      widgets: { factWidget: true, calPreview: true, todoWidget: true, habitWidget: true, routineWidget: true, progressWidget: true, notesWidget: true, dailyWord: true, mandarinWidget: true },
      events: [
        { id: 1, title: 'AMT Powerplant Review', date: todayStr(), time: '14:00', category: 'amt', kind: 'EVENT' },
        { id: 2, title: 'After Effects Keyframes Drill', date: addDaysStr(1), time: '18:30', category: 'creative', kind: 'REMINDER' }
      ],
      tasks: [
        { id: 11, text: 'Review turbine Brayton cycle notes', done: false, priority: 'CRITICAL', category: 'amt', due: todayStr() },
        { id: 12, text: 'Practice Photoshop masking lesson', done: false, priority: 'HIGH', category: 'creative', due: '' },
        { id: 13, text: '30-minute workout & mobility', done: false, priority: 'NORMAL', category: 'fitness', due: '' }
      ],
      habits: [
        { id: 'workout', name: 'Workout' },
        { id: 'studying', name: 'Studying' },
        { id: 'journaling', name: 'Physical Journaling' },
        { id: 'reading', name: 'Reading' },
        { id: 'writing', name: 'Writing' },
        { id: 'creative', name: 'Creative Learning' },
        { id: 'general', name: 'General Learning' }
      ],
      habitLogs: {},
      routine: {
        morning: 'Hydrate, stretch 10 min, review ARGO schedule.',
        afternoon: 'AMT study block, DAXAM Adobe module, workout.',
        evening: 'Physical journal, reading session, wind down.'
      },
      quickNote: '',
      reminders: { workout:'17:00', studying:'19:00', journaling:'21:00', reading:'21:30', writing:'20:30', creative:'15:00', general:'12:00' },
      litWords: [],
      layout: { order: ['factWidget','calPreview','todoWidget','habitWidget','routineWidget','progressWidget','notesWidget','dailyWord','mandarinWidget'], size: { factWidget:12, calPreview:8, todoWidget:4, habitWidget:8, routineWidget:4, progressWidget:12, notesWidget:12, dailyWord:6, mandarinWidget:6 } },
      training: { done: {}, notes: { photoshop: '', aftereffects: '', premiere: '' }, finalDone: {} },
      amtEntries: [
        { id: 'a1', title: 'Pitot-Static System', category: 'Aircraft Systems', body: 'Provides ram and static air pressure to the airspeed indicator, altimeter, and VSI.' },
        { id: 'a2', title: 'Turbofan Bypass Ratio', category: 'Engines', body: 'Ratio of cold bypass air mass to core air mass. Higher ratios improve fuel efficiency.' }
      ],
      amtNotes: '',
      archive: [
        { id: 'r1', text: 'La Solidaridad was the principal newspaper of the Philippine Propaganda Movement in Spain.', category: 'Philippine History' }
      ],
      library: [
        { id: 'b1', title: 'Dune', author: 'Frank Herbert', shelf: 'currently-reading', progress: 45 },
        { id: 'b2', title: 'The Wright Brothers', author: 'David McCullough', shelf: 'to-read', progress: 0 },
        { id: 'b3', title: 'Green Lantern: Secret Origin', author: 'Geoff Johns', shelf: 'read', progress: 100 }
      ]
    };

    /* =====================================================================
     * 2. STATE & PERSISTENCE
     * ===================================================================== */
    const STORE_KEY = 'dc_blueprint_command_v3';
    function todayStr() {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    }
    function addDaysStr(days) {
      const d = new Date();
      d.setDate(d.getDate() + days);
      return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    }
    function loadState() {
      try {
        const raw = localStorage.getItem(STORE_KEY);
        if (!raw) return structuredClone(DEFAULT_STATE);
        const p = JSON.parse(raw);
        return { ...structuredClone(DEFAULT_STATE), ...p, widgets: { ...DEFAULT_STATE.widgets, ...(p.widgets||{}) } };
      } catch {
        return structuredClone(DEFAULT_STATE);
      }
    }
    let state = loadState();
    try { if (!state.litWords.length) state.litWords = JSON.parse(localStorage.getItem('dc-lit-words') || '[]'); } catch {}
    let calCursor = new Date(); calCursor.setDate(1);
    let calView = 'month';
    let shelfFilter = 'ALL';
    let factIdx = Math.floor(Date.now() / 86400000) % FACTS.length;
    let activeDaxamFile = null;

    /* === Planet symbols (original art) === */
    /* Line-art planets: wireframe globes, each with its own surface and orbit */
    const lat = '<ellipse cx="32" cy="32" rx="20" ry="7"/><path d="M15 21q17 7 34 0M15 43q17 7 34 0"/>';
    const lon = '<ellipse cx="32" cy="32" rx="9" ry="20"/><path d="M32 12v40"/>';
    const ring = (deg, ry = 8) => `<ellipse cx="32" cy="32" rx="30" ry="${ry}" transform="rotate(${deg} 32 32)"/>`;
    const moon = (x, y) => `<circle cx="${x}" cy="${y}" r="3" fill="#0b141a"/>`;
    const PLANETS = {
      argo:    { c:'#86b8a4', g: lat + ring(-20) + moon(54, 13) },
      earth:   { c:'#82a9c4', g: lat + lon },
      daxam:   { c:'#bda27c', g:'<path d="M14 24h36M12 30h40M13 37h38M17 44h30"/>' + ring(14, 6) },
      krypton: { c:'#bd858c', g:'<path d="M32 12L20 27l12 25 14-23-14-17M20 27l26 2M12 32l8-5M52 32l-6-3"/>' },
      rann:    { c:'#83b4bd', g: lat + ring(28, 7) + ring(-28, 7) },
      literature:{ c:'#83b4bd', g: lon + ring(0, 6) + moon(10, 14) },
      languages:{ c:'#a49bc0', g: lon + lat + moon(53, 50) },
      kandor:  { c:'#a49bc0', g:'<path d="M15 44h34M20 44V31h6v13M29 44V19h6v25M38 44V27h6v17"/>' },
      oa:      { c:'#86b8a4', g:'<circle cx="32" cy="32" r="13"/><circle cx="32" cy="32" r="6"/><path d="M32 12v7M32 45v7M12 32h7M45 32h7"/>' },
      fortress:{ c:'#a9bfca', g:'<path d="M15 44l9-23 6 16 5-24 7 27 4-12 4 16M14 46h36"/>' },
      photoshop:    { c:'#86b8a4', label:'Ps' },
      aftereffects: { c:'#939fc4', label:'Ae' },
      premiere:     { c:'#bda27c', label:'Pr' }
    };
    function planetSvg(name, size) {
      const p = PLANETS[name] || PLANETS.argo;
      const inner = p.label ? ring(-18) + `<text x="32" y="38" text-anchor="middle" font-family="Rajdhani, sans-serif" font-weight="700" font-size="18" fill="${p.c}" stroke="none">${p.label}</text>` : p.g;
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="${p.c}" stroke-width="1.3" stroke-linecap="round"><circle cx="32" cy="32" r="20" stroke-width="1.8"/>${inner}</svg>`;
    }
    function drawOrbs(root = document) {
      root.querySelectorAll('[data-orb]').forEach(el => { el.innerHTML = planetSvg(el.dataset.orb, el.dataset.size); });
    }
    function addTitleOrbs() {
      document.querySelectorAll('section[id^="planet-"]').forEach(sec => {
        const name = sec.id.slice(7); if (name === 'argo') return; const h = sec.querySelector('h1');
        const target = h || sec.querySelector('.badge');
        if (target) target.insertAdjacentHTML('beforebegin', `<span class="orb orb-title" data-orb="${name}" data-size="60"></span>`);
      });
      drawOrbs();
    }

    /* === Private cross-device sync === */
    let store = null, synced = false, saveTimer = null, writing = false, again = false;
    const lastSent = {};
    const CHUNK = 60000;

    function setStatus(short, long) {
      $('syncIndicatorText').textContent = short;
      $('fortressSyncStatus').textContent = long;
    }
    function save() {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
      if (!synced) return;
      setStatus('Saving…', 'Saving your latest change…');
      clearTimeout(saveTimer);
      saveTimer = setTimeout(flush, 600);
    }
    async function flush() {
      if (!synced) return;
      if (writing) { again = true; return; }
      writing = true;
      try {
        for (const key of Object.keys(DEFAULT_STATE)) {
          const json = JSON.stringify(state[key]);
          if (json === undefined || json === lastSent[key]) continue;
          const before = lastSent[key], s = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
          const n = Math.ceil(json.length / CHUNK);
          lastSent[key] = json;
          try {
            for (let i = 0; i < n; i++) await store.doc(i ? `${key}~${i}` : key).set({ data: json.slice(i * CHUNK, (i + 1) * CHUNK), n, s });
          } catch (e) { lastSent[key] = before; throw e; }
        }
        setStatus('Synced', 'Synced. Changes appear on any device signed in to your Claude account.');
      } catch (e) {
        setStatus('Not saved', 'The last change did not sync. Keep this page open; it retries on your next edit. Export a JSON backup if this continues.');
        toast('Sync failed. Your change is not saved to the cloud yet.');
      }
      writing = false;
      if (again) { again = false; flush(); }
    }

    function applyRemote(snap) {
      if (snap.metadata.fromCache || snap.metadata.hasPendingWrites) return;
      const docs = new Map(snap.docs.map(d => [d.id, d.data()]));
      let changed = false;
      for (const key of Object.keys(DEFAULT_STATE)) {
        const first = docs.get(key);
        if (!first) { if (!synced) lastSent[key] = JSON.stringify(DEFAULT_STATE[key]); continue; }
        const parts = Array.from({ length: first.n }, (_, i) => docs.get(i ? `${key}~${i}` : key));
        if (parts.some(p => !p || p.s !== first.s)) continue;
        const json = parts.map(p => p.data).join('');
        if (json === lastSent[key]) continue;
        if (synced && JSON.stringify(state[key]) !== lastSent[key]) continue; // unsaved local edit wins
        try { state[key] = JSON.parse(json); } catch { continue; }
        lastSent[key] = json;
        changed = true;
      }
      const wasSynced = synced;
      synced = true;
      $('loadVeil').hidden = true;
      if (!wasSynced) { setStatus('Synced', 'Synced. Changes appear on any device signed in to your Claude account.'); save(); }
      if (changed) {
        try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
        renderAll();
      }
    }

    function localOnly() {
      $('loadVeil').hidden = true;
      setStatus('This device only', 'Sync is not available in this view. Changes are kept in this browser only.');
    }

    async function initSync() {
      const slow = setTimeout(() => { $('loadVeilText').textContent = 'Still trying to reach your saved data. Check your connection.'; }, 10000);
      try {
        const [db, user] = window.claude?.use ? await Promise.all([claude.use('db'), claude.use('user')]) : [null, null];
        const uid = db && user ? await user.id() : null;
        if (!uid) { clearTimeout(slow); return localOnly(); }
        store = db.collection('data/users/' + uid);
        store.onSnapshot(s => { if (!s.metadata.fromCache) clearTimeout(slow); applyRemote(s); }, () => {
          clearTimeout(slow); synced = false; localOnly();
        });
      } catch (e) { clearTimeout(slow); localOnly(); }
    }
    document.addEventListener('visibilitychange', () => { if (document.hidden) { clearTimeout(saveTimer); flush(); } });

    async function downloadFile(filename, data, done) {
      try {
        const dl = window.claude?.use ? await claude.use('downloads') : null;
        if (!dl) { // normal website: use the browser's own download
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([data], { type: filename.endsWith('.ics') ? 'text/calendar' : 'text/plain' }));
          a.download = filename; a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 1000);
          if (done) toast(done);
          return;
        }
        await dl.save({ filename, data });
        if (done) toast(done);
      } catch (e) { if (e?.code !== 'declined') toast('Could not save the file.'); }
    }
    const setVal = (id, v) => { const el = $(id); if (el && document.activeElement !== el) el.value = v; };

    /* =====================================================================
     * 3. HELPERS
     * ===================================================================== */
    const $ = id => document.getElementById(id);
    const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
    const toast = msg => {
      const el = $('bpToast');
      el.textContent = msg;
      el.classList.remove('hidden');
      clearTimeout(window._t);
      window._t = setTimeout(() => el.classList.add('hidden'), 2600);
    };
    const openModal = (title, body, foot) => {
      $('bpModalTitle').textContent = title;
      $('bpModalBody').innerHTML = body;
      $('bpModalFoot').innerHTML = foot;
      $('bpModal').classList.remove('hidden');
    };
    const closeModal = () => $('bpModal').classList.add('hidden');
    $('bpModalClose').onclick = closeModal;
    $('bpModal').onclick = e => { if (e.target === $('bpModal')) closeModal(); };

    function getHabitStats(habitId) {
      const year = String(new Date().getFullYear());
      let totalYear = 0, breakDays = 0, busy = 0, lazy = 0, longest = 0, run = 0;
      const keys = Object.keys(state.habitLogs).sort();
      keys.forEach(k => {
        const val = state.habitLogs[k]?.[habitId];
        if (k.startsWith(year)) {
          if (val === true || val === 'DONE') totalYear++;
          if (val === 'BREAK') breakDays++;
          if (val === 'BUSY') busy++;
          if (val === 'LAZY') lazy++;
        }
        // BREAK / Sem Break preserves streak momentum without resetting it
        if (val === true || val === 'DONE') { run++; longest = Math.max(longest, run); }
        else if (val === 'BREAK') { longest = Math.max(longest, run); }
        else { run = 0; }
      });
      // Current streak (BREAK does not break the streak)
      let cur = 0;
      const d = new Date();
      for (let i = 0; i < 365; i++) {
        const key = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
        const val = state.habitLogs[key]?.[habitId];
        if (val === true || val === 'DONE') cur++;
        else if (val === 'BREAK') { /* preserved during sem break */ }
        else if (i > 0) break;
        d.setDate(d.getDate() - 1);
      }
      const denom = totalYear + breakDays + busy + lazy;
      const pct = denom ? Math.round(((totalYear + breakDays) / denom) * 100) : 0;
      return { totalYear, breakDays, busy, lazy, cur, longest, pct };
    }

    function getGlobalStreak() {
      let streak = 0;
      const d = new Date();
      for (let i = 0; i < 365; i++) {
        const key = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
        const vals = Object.values(state.habitLogs[key] || {});
        if (vals.some(v => v === true || v === 'DONE')) streak++;
        else if (vals.some(v => v === 'BREAK')) { /* sem break keeps active */ }
        else if (i > 0) break;
        d.setDate(d.getDate() - 1);
      }
      return streak;
    }

    const HABIT_ICONS = {
      done: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5.5"/></svg>`,
      break: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>`,
      busy: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
      lazy: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>`
    };

    /* === Apple Calendar (.ics) and Goodreads (.csv) === */
    const pad2 = n => String(n).padStart(2, '0');
    const ymd = d => `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`;
    const icsUnescape = s => s.replace(/\\([\\;,nN])/g, (_, c) => (c === 'n' || c === 'N') ? ' ' : c);
    const icsEscape = s => String(s ?? '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

    function icsDate(value) {
      const m = String(value || '').match(/^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)(\d\d)?(Z)?)?/);
      if (!m) return null;
      const [, y, mo, d, h, mi, , z] = m;
      const date = z ? new Date(Date.UTC(+y, mo - 1, +d, +h, +mi)) : new Date(+y, mo - 1, +d, +(h || 0), +(mi || 0));
      return { date, time: h ? `${pad2(date.getHours())}:${pad2(date.getMinutes())}` : '' };
    }

    // Dates of a repeating event, limited to [from, to]
    function expandRule(start, rule, from, to) {
      const p = Object.fromEntries(rule.split(';').map(x => x.split('=')));
      const every = +p.INTERVAL || 1, max = +p.COUNT || Infinity;
      const until = p.UNTIL ? ymd(icsDate(p.UNTIL).date) : '9999-99-99';
      const names = ['SU','MO','TU','WE','TH','FR','SA'];
      const days = p.BYDAY ? p.BYDAY.split(',') : [names[start.getDay()]];
      const weekOf = d => Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate() - d.getDay())) / 6048e5);
      const out = [];
      let count = 0;
      const d = new Date(start);
      for (let i = 0; i < 20000 && count < max; i++, d.setDate(d.getDate() + 1)) {
        const key = ymd(d);
        if (key > until || d > to) break;
        const months = (d.getFullYear() - start.getFullYear()) * 12 + d.getMonth() - start.getMonth();
        let hit = false;
        if (p.FREQ === 'DAILY') hit = i % every === 0 && (!p.BYDAY || days.includes(names[d.getDay()]));
        else if (p.FREQ === 'WEEKLY') hit = (weekOf(d) - weekOf(start)) % every === 0 && days.includes(names[d.getDay()]);
        else if (p.FREQ === 'MONTHLY') {
          if (months % every === 0) {
            if (p.BYDAY) {
              const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
              hit = days.some(x => {
                const n = parseInt(x, 10);
                if (x.slice(-2) !== names[d.getDay()]) return false;
                if (!n) return true;
                return n > 0 ? Math.ceil(d.getDate() / 7) === n : Math.ceil((last - d.getDate() + 1) / 7) === -n;
              });
            } else hit = d.getDate() === start.getDate();
          }
        } else if (p.FREQ === 'YEARLY') hit = months % (12 * every) === 0 && d.getDate() === start.getDate();
        if (hit) { count++; if (d >= from) out.push(key); }
      }
      return out;
    }

    function parseIcs(text, now = new Date()) {
      const lines = String(text).replace(/\r?\n[ \t]/g, '').split(/\r?\n/);
      const blocks = [];
      let cur = null, nested = 0;
      for (const line of lines) {
        const b = line.match(/^BEGIN:(\w+)/i), e = line.match(/^END:(\w+)/i);
        if (b) {
          if (!cur && /^(VEVENT|VTODO)$/i.test(b[1])) cur = { type: b[1].toUpperCase(), ex: [] };
          else if (cur) nested++;
          continue;
        }
        if (e) {
          if (cur && nested) nested--;
          else if (cur) { blocks.push(cur); cur = null; }
          continue;
        }
        if (!cur || nested) continue;
        const m = line.match(/^([A-Za-z-]+)(?:;(?:"[^"]*"|[^:"])*)?:(.*)$/);
        if (!m) continue;
        const k = m[1].toUpperCase();
        if (k === 'EXDATE') cur.ex.push(...m[2].split(',').map(v => icsDate(v)).filter(Boolean).map(x => ymd(x.date)));
        else cur[k] = m[2];
      }
      const from = new Date(now); from.setDate(from.getDate() - 31); from.setHours(0,0,0,0);
      const to = new Date(now); to.setFullYear(to.getFullYear() + 1);
      const moved = new Set(blocks.filter(b => b['RECURRENCE-ID']).map(b => {
        const r = icsDate(b['RECURRENCE-ID']); return r ? `${b.UID}|${ymd(r.date)}` : '';
      }));
      const items = [], series = new Set();
      blocks.forEach((b, i) => {
        const start = icsDate(b.DTSTART || b.DUE);
        const title = icsUnescape(b.SUMMARY || '').trim();
        if (!title || /@dc-habit$/.test(b.UID || '')) return;
        const uid = b.UID || `${title}|${b.DTSTART || b.DUE || ''}`;
        const base = { title, time: start ? start.time : '', kind: (b.type === 'VTODO' || b['X-DC-KIND'] === 'REMINDER') ? 'REMINDER' : 'EVENT' };
        const cancelled = b.STATUS === 'CANCELLED';
        const rid = b['RECURRENCE-ID'] && icsDate(b['RECURRENCE-ID']);
        if (rid) {
          if (!cancelled && start) items.push({ ...base, date: ymd(start.date), uid: `${uid}|${ymd(rid.date)}`, series: uid });
        } else if (b.RRULE && start) {
          series.add(uid);
          if (cancelled) return;
          expandRule(start.date, b.RRULE, from, to).forEach(date => {
            if (!b.ex.includes(date) && !moved.has(`${b.UID}|${date}`)) items.push({ ...base, date, uid: `${uid}|${date}`, series: uid });
          });
        } else if (!cancelled) {
          items.push({ ...base, date: start ? ymd(start.date) : ymd(now), uid });
        }
      });
      return { items, series };
    }

    // Re-importing updates matching items instead of duplicating them
    function mergeEvents(existing, parsed) {
      const keyOf = e => e.uid || `${e.id}@dc-command`;
      const old = new Map(existing.map(e => [keyOf(e), e]));
      const events = existing.filter(e => !parsed.series.has(e.series));
      const at = new Map(events.map((e, i) => [keyOf(e), i]));
      let added = 0, updated = 0;
      parsed.items.forEach((item, n) => {
        const prev = old.get(item.uid);
        const next = { category: 'personal', ...prev, ...item, id: prev ? prev.id : Date.now() + n };
        prev ? updated++ : added++;
        if (at.has(item.uid)) events[at.get(item.uid)] = next;
        else { at.set(item.uid, events.length); events.push(next); }
      });
      return { events, added, updated };
    }

    function buildIcs(events, now = new Date()) {
      const stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
      const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//DC Command Center//Juls//EN'];
      events.forEach(e => {
        const day = e.date.replaceAll('-', '');
        lines.push('BEGIN:VEVENT', `UID:${e.uid || e.id + '@dc-command'}`, `DTSTAMP:${stamp}`, `SUMMARY:${icsEscape(e.title)}`);
        if (e.time) lines.push(`DTSTART:${day}T${e.time.replace(':', '')}00`, 'DURATION:PT1H');
        else lines.push(`DTSTART;VALUE=DATE:${day}`);
        if (e.kind === 'REMINDER') lines.push('X-DC-KIND:REMINDER', 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${icsEscape(e.title)}`, e.time ? 'TRIGGER:PT0M' : 'TRIGGER:PT9H', 'END:VALARM');
        lines.push('END:VEVENT');
      });
      lines.push('END:VCALENDAR');
      return lines.join('\r\n') + '\r\n';
    }

    function parseCsv(text) {
      const rows = [];
      let row = [], cell = '', quoted = false;
      const s = String(text).replace(/^\uFEFF/, '');
      for (let i = 0; i < s.length; i++) {
        const c = s[i];
        if (quoted) {
          if (c === '"') { if (s[i+1] === '"') { cell += '"'; i++; } else quoted = false; }
          else cell += c;
        } else if (c === '"') quoted = true;
        else if (c === ',') { row.push(cell); cell = ''; }
        else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
        else if (c !== '\r') cell += c;
      }
      if (cell || row.length) { row.push(cell); rows.push(row); }
      return rows;
    }

    function mergeGoodreads(library, text) {
      const rows = parseCsv(text);
      const head = (rows[0] || []).map(x => x.trim().toLowerCase());
      const col = name => head.indexOf(name);
      const ti = col('title'), ai = col('author'), si = col('exclusive shelf'), ii = col('book id');
      if (ti < 0 || si < 0) return null;
      const norm = (t, a) => `${t}|${a}`.toLowerCase().replace(/\s+/g, ' ');
      const out = library.map(b => ({ ...b }));
      const byId = new Map(out.filter(b => b.grId).map(b => [b.grId, b]));
      const byName = new Map(out.map(b => [norm(b.title, b.author), b]));
      let added = 0, updated = 0;
      rows.slice(1).forEach((c, i) => {
        const title = (c[ti] || '').trim();
        if (!title) return;
        const author = (c[ai] || '').trim() || 'Unknown';
        const grId = ii >= 0 ? (c[ii] || '').trim() : '';
        const raw = (c[si] || '').trim();
        const shelf = ['currently-reading', 'to-read', 'read'].includes(raw) ? raw : 'to-read';
        let book = (grId && byId.get(grId)) || byName.get(norm(title, author));
        if (book) {
          if (book.shelf !== shelf) { book.shelf = shelf; if (shelf === 'read') book.progress = 100; updated++; }
          book.grId = grId;
        } else {
          book = { id: `gr_${grId || Date.now() + '_' + i}`, grId, title, author, shelf, progress: shelf === 'read' ? 100 : 0 };
          out.push(book); byName.set(norm(title, author), book); added++;
        }
      });
      return { library: out, added, updated };
    }

    /* =====================================================================
     * 4. NAVIGATION
     * ===================================================================== */
    function goPlanet(planet) {
      document.querySelectorAll('[id^="planet-"]').forEach(el => el.classList.toggle('hidden', el.id !== `planet-${planet}`));
      document.querySelectorAll('aside .planet-nav-btn').forEach(b => b.classList.toggle('active', b.dataset.planet === planet));
      document.querySelectorAll('.mobile-bottom-nav button').forEach(b => {
        const a = b.dataset.planet === planet;
        b.classList.toggle('text-[var(--accent-active)]', a);
        b.classList.toggle('text-[var(--text-muted)]', !a);
      });
      renderAll();
    }
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-planet]');
      if (b) goPlanet(b.dataset.planet);
    });

    /* =====================================================================
     * 5. RENDERERS
     * ===================================================================== */
    function updateClock() {
      const now = new Date();
      $('liveClock').textContent = now.toLocaleTimeString();
      const h = now.getHours();
      const p = h < 12 ? 'GOOD MORNING' : h < 18 ? 'GOOD AFTERNOON' : 'GOOD EVENING';
      $('argoGreeting').textContent = `${p}, ${(state.profileName || 'JULS').toUpperCase()}.`;
      $('argoDateLine').textContent = `${now.toLocaleDateString(undefined,{weekday:'long'}).toUpperCase()} // ${now.toLocaleDateString(undefined,{month:'long',day:'numeric',year:'numeric'}).toUpperCase()}`;
    }

    function renderArgo() {
      // Widget visibility
      Object.entries(state.widgets || {}).forEach(([k, vis]) => {
        const el = document.querySelector(`[data-widget="${k}"]`);
        if (el) el.classList.toggle('hidden', !vis);
      });

      const semOn = !!state.semBreakMode;
      $('semBreakLabel').textContent = semOn ? 'SEM BREAK: ON' : 'SEM BREAK: OFF';
      $('semBreakToggleBtn').className = semOn
        ? 'btn-bp min-h-[48px] px-3.5 border-[#e5be5c] bg-[#e5be5c]/20 text-[#f6dc93]'
        : 'btn-bp-ghost min-h-[48px] px-3.5 border-[#e5be5c]/50 text-[#e5be5c]';

      $('argoFactText').textContent = FACTS[factIdx].text;
      $('argoFactCat').textContent = FACTS[factIdx].category;

      $('argoMainStreak').textContent = getGlobalStreak();
      $('miniReadYr').textContent = getHabitStats('reading').totalYear;
      $('miniWriteYr').textContent = getHabitStats('writing').totalYear;
      $('miniLearnYr').textContent = getHabitStats('general').totalYear;

      // 7-day strip
      const tStr = todayStr();
      const s = new Date(); s.setDate(s.getDate() - s.getDay());
      $('argoWeekStrip').innerHTML = Array.from({ length: 7 }, (_, i) => {
        const d = new Date(s); d.setDate(s.getDate() + i);
        const k = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
        const has = state.events.some(e => e.date === k);
        const isT = k === tStr;
        return `<div class="rounded-lg border p-2 text-center ${isT ? 'border-[var(--accent-active)] bg-[var(--accent-active-dim)]' : 'border-[var(--wire-border-dim)] bg-[#050914]/60'}">
          <div class="font-mono-tech text-[9px] uppercase text-[var(--text-muted)]">${d.toLocaleDateString(undefined,{weekday:'short'})}</div>
          <div class="font-heading text-lg font-bold ${isT ? 'text-[var(--accent-active)]' : ''}">${d.getDate()}</div>
          <div class="h-1.5 flex justify-center">${has ? '<span class="w-1.5 h-1.5 rounded-full bg-[#e6b85c]"></span>' : ''}</div>
        </div>`;
      }).join('');

      const tEv = state.events.filter(e => e.date === tStr).sort((a,b) => (a.time||'').localeCompare(b.time||''));
      $('argoTodayEvents').innerHTML = tEv.length
        ? tEv.map(e => `<div class="flex justify-between gap-2 py-1 border-b border-[var(--wire-border-dim)]/50 last:border-0"><span class="truncate"><b class="font-mono-tech text-[10px] text-[#74bd9c] mr-1">${esc(e.time||'ALL DAY')}</b>${esc(e.title)}</span><span class="badge cat-${esc(e.category)}">${esc(e.kind||'EV')}</span></div>`).join('')
        : '<div class="font-mono-tech text-[11px] text-[var(--text-muted)]">No events today.</div>';

      const upEv = state.events.filter(e => e.date > tStr).sort((a,b) => a.date.localeCompare(b.date)).slice(0, 4);
      $('argoUpcomingEvents').innerHTML = upEv.length
        ? upEv.map(e => `<div class="flex justify-between gap-2 py-1 border-b border-[var(--wire-border-dim)]/50 last:border-0"><span class="truncate"><b class="font-mono-tech text-[10px] text-[#e6b85c] mr-1">${esc(e.date.slice(5))}</b>${esc(e.title)}</span><span class="badge cat-${esc(e.category)}">${esc(e.category)}</span></div>`).join('')
        : '<div class="font-mono-tech text-[11px] text-[var(--text-muted)]">No upcoming deadlines.</div>';

      // Tasks
      $('todoCountBadge').textContent = `${state.tasks.filter(t => !t.done).length} LEFT`;
      $('todoList').innerHTML = state.tasks.map(t => `
        <div class="bp-subcard p-2.5 flex items-start gap-2.5 ${t.done ? 'opacity-60' : ''}">
          <input type="checkbox" class="chk-bp mt-0.5" data-t-toggle="${t.id}" ${t.done ? 'checked' : ''} />
          <div class="flex-1 min-w-0">
            <div class="text-sm ${t.done ? 'line-through text-[var(--text-muted)]' : ''}">${esc(t.text)}</div>
            <div class="flex flex-wrap gap-1.5 mt-1">
              <span class="badge ${t.priority==='CRITICAL'?'cat-personal':t.priority==='HIGH'?'cat-creative':'cat-organization'}">${esc(t.priority)}</span>
              <span class="badge cat-${esc(t.category)}">${esc(t.category)}</span>
              ${t.due ? `<span class="font-mono-tech text-[10px] text-[var(--text-muted)]">DUE ${esc(t.due)}</span>` : ''}
            </div>
          </div>
          <button class="text-[var(--text-muted)] hover:text-[#f0828f] text-xs" data-t-del="${t.id}">✕</button>
        </div>`).join('');
      // Habits with LARGE tactile symbol pills (DONE / BREAK / BUSY / LAZY)
      const tLog = state.habitLogs[tStr] || {};
      const activeCount = state.habits.filter(h => tLog[h.id] === true || tLog[h.id] === 'DONE' || tLog[h.id] === 'BREAK').length;
      const pct = state.habits.length ? Math.round((activeCount / state.habits.length) * 100) : 0;
      $('argoHabitPct').textContent = `${pct}%`;
      $('argoHabitBar').style.width = `${pct}%`;
      $('argoHabitList').innerHTML = state.habits.map(h => {
        const v = tLog[h.id];
        const isDone = v === true || v === 'DONE';
        const isBreak = v === 'BREAK';
        const isBusy = v === 'BUSY';
        const isLazy = v === 'LAZY';
        return `<div class="bp-subcard p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div class="font-medium text-sm ${isDone ? 'text-[#8ee88a]' : isBreak ? 'text-[#f6dc93]' : ''}">${esc(h.name)}</div>
          <div class="grid grid-cols-4 gap-1.5 shrink-0">
            <button type="button" class="habit-pill ${isDone ? 'active-done' : ''}" data-h-set="${h.id}:DONE" title="Done">${HABIT_ICONS.done}<span>DONE</span></button>
            <button type="button" class="habit-pill ${isBreak ? 'active-break' : ''}" data-h-set="${h.id}:BREAK" title="Sem Break">${HABIT_ICONS.break}<span>BREAK</span></button>
            <button type="button" class="habit-pill ${isBusy ? 'active-busy' : ''}" data-h-set="${h.id}:BUSY" title="Busy">${HABIT_ICONS.busy}<span>BUSY</span></button>
            <button type="button" class="habit-pill ${isLazy ? 'active-lazy' : ''}" data-h-set="${h.id}:LAZY" title="Lazy">${HABIT_ICONS.lazy}<span>LAZY</span></button>
          </div>
        </div>`;
      }).join('');

      // Routine & Scratchpad
      setVal('rtMorning', state.routine.morning || '');
      setVal('rtAfternoon', state.routine.afternoon || '');
      setVal('rtEvening', state.routine.evening || '');
      setVal('quickScratch', state.quickNote || '');

      // Quick Progress
      const wDone = (tLog.workout === true || tLog.workout === 'DONE') ? 100 : 35;
      $('qpFitVal').textContent = `${wDone}%`; $('qpFitBar').style.width = `${wDone}%`;
      $('qpAvVal').textContent = state.amtEntries.length; $('qpAvBar').style.width = `${Math.min(100, state.amtEntries.length * 12)}%`;
      const totL = Object.values(DAXAM_FILES).reduce((s, f) => s + f.chapters.reduce((a, c) => a + c.lessons.length, 0), 0);
      const doneL = Object.values(state.training.done).filter(Boolean).length;
      const cPct = totL ? Math.round((doneL / totL) * 100) : 0;
      $('qpCrVal').textContent = `${cPct}%`; $('qpCrBar').style.width = `${cPct}%`;
      const rd = state.library.filter(b => b.shelf === 'read').length;
      $('qpRdVal').textContent = rd; $('qpRdBar').style.width = `${Math.min(100, rd * 25)}%`;
    }

    function renderEarth() {
      $('calHeaderTitle').textContent = calCursor.toLocaleDateString(undefined, { month: 'long', year: 'numeric' }).toUpperCase();
      document.querySelectorAll('.cal-view-btn').forEach(b => b.className = b.dataset.cview === calView ? 'cal-view-btn btn-bp' : 'cal-view-btn btn-bp-ghost');
      const v = $('earthCalendarView');

      if (calView === 'month') {
        const y = calCursor.getFullYear(), m = calCursor.getMonth();
        const first = new Date(y, m, 1).getDay(), dim = new Date(y, m + 1, 0).getDate();
        let h = `<div class="grid grid-cols-7 gap-1.5 text-center font-mono-tech text-[10px] uppercase text-[var(--text-muted)] mb-2"><div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div></div><div class="grid grid-cols-7 gap-1.5">`;
        for (let i = 0; i < first; i++) h += `<div class="min-h-[76px] sm:min-h-[90px] rounded-lg border border-[var(--wire-border-dim)]/30 bg-[#050914]/30"></div>`;
        for (let d = 1; d <= dim; d++) {
          const k = `${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
          const isT = k === todayStr();
          const evs = state.events.filter(e => e.date === k);
          h += `<div class="min-h-[76px] sm:min-h-[90px] rounded-lg p-1.5 border ${isT ? 'border-[var(--accent-active)] bg-[var(--accent-active-dim)]' : 'border-[var(--wire-border-dim)] bg-[#091321]/70'} flex flex-col gap-1 overflow-hidden">
            <div class="font-mono-tech text-[11px] ${isT ? 'text-[var(--accent-active)] font-bold' : 'text-[var(--text-secondary)]'}">${d}</div>
            ${evs.slice(0,2).map(e => `<div class="truncate badge cat-${esc(e.category)} cursor-pointer" data-ev-edit="${e.id}">${esc(e.title)}</div>`).join('')}
            ${evs.length > 2 ? `<div class="font-mono-tech text-[9px] text-[var(--text-muted)]">+${evs.length - 2}</div>` : ''}
          </div>`;
        }
        v.innerHTML = h + '</div>';
      } else if (calView === 'week') {
        const s = new Date(); s.setDate(s.getDate() - s.getDay());
        v.innerHTML = `<div class="grid grid-cols-1 sm:grid-cols-7 gap-3">${Array.from({length:7}, (_,i) => {
          const d = new Date(s); d.setDate(s.getDate() + i);
          const k = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
          const evs = state.events.filter(e => e.date === k);
          return `<div class="bp-subcard p-3 min-h-[140px]">
            <div class="font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">${d.toLocaleDateString(undefined,{weekday:'short'})}</div>
            <div class="font-heading text-xl font-bold mb-2 ${k===todayStr()?'text-[var(--accent-active)]':''}">${d.getDate()}</div>
            <div class="space-y-1.5">${evs.map(e => `<div class="p-1.5 rounded border border-[var(--wire-border-dim)] bg-[#050914]/70 text-xs cursor-pointer" data-ev-edit="${e.id}"><div class="font-mono-tech text-[9px] text-[#74bd9c]">${esc(e.time||'ALL DAY')} · ${esc(e.kind||'EVENT')}</div>${esc(e.title)}</div>`).join('') || '<span class="text-[10px] text-[var(--text-muted)]">—</span>'}</div>
          </div>`;
        }).join('')}</div>`;
      } else {
        const sorted = [...state.events].sort((a,b) => a.date.localeCompare(b.date));
        v.innerHTML = sorted.length
          ? `<div class="space-y-2">${sorted.map(e => `<div class="bp-subcard p-3 flex flex-wrap justify-between items-center gap-2"><div><div class="font-mono-tech text-[10px] text-[#74bd9c]">${esc(e.date)} ${esc(e.time||'')} · ${esc(e.kind||'EVENT')}</div><div class="text-sm font-medium">${esc(e.title)}</div></div><div class="flex gap-2 items-center"><span class="badge cat-${esc(e.category)}">${esc(e.category)}</span><button class="btn-bp-ghost px-2 py-1 text-[10px]" data-ev-edit="${e.id}">Edit</button><button class="btn-bp-ghost px-2 py-1 text-[10px] text-[#f0828f]" data-ev-del="${e.id}">Del</button></div></div>`).join('')}</div>`
          : '<div class="font-mono-tech text-xs text-[var(--text-muted)] py-6 text-center">No events or reminders yet.</div>';
      }
    }

    function openEventModal(ev = null) {
      openModal(ev ? 'EDIT EVENT / REMINDER' : 'NEW EVENT / REMINDER', `
        <input id="mEvTitle" class="input-bp w-full" placeholder="Title" value="${esc(ev?.title||'')}" />
        <div class="grid grid-cols-2 gap-2">
          <input id="mEvDate" type="date" class="input-bp" value="${esc(ev?.date||todayStr())}" />
          <input id="mEvTime" type="time" class="input-bp" value="${esc(ev?.time||'')}" />
        </div>
        <div class="grid grid-cols-2 gap-2">
          <select id="mEvCat" class="input-bp">
            ${['amt','fitness','creative','personal','reading','organization'].map(c => `<option value="${c}" ${ev?.category===c?'selected':''}>${c.toUpperCase()}</option>`).join('')}
          </select>
          <select id="mEvKind" class="input-bp">
            <option value="EVENT" ${ev?.kind==='EVENT'?'selected':''}>EVENT (Apple Cal)</option>
            <option value="REMINDER" ${ev?.kind==='REMINDER'?'selected':''}>REMINDER (VTODO)</option>
          </select>
        </div>
      `, `<button class="btn-bp-ghost" onclick="document.getElementById('bpModal').classList.add('hidden')">Cancel</button><button class="btn-bp" id="mEvSave">Save</button>`);
      $('mEvSave').onclick = () => {
        const title = $('mEvTitle').value.trim();
        if (!title) return;
        const item = { id: ev?.id || Date.now(), title, date: $('mEvDate').value || todayStr(), time: $('mEvTime').value || '', category: $('mEvCat').value, kind: $('mEvKind').value };
        state.events = ev ? state.events.map(x => x.id === ev.id ? item : x) : [...state.events, item];
        save(); closeModal(); renderAll(); toast('Saved to Earth calendar.');
      };
    }

    function exportIcs() {
      downloadFile('dc-command-apple-sync.ics', buildIcs(state.events), 'Calendar file saved.');
    }

    function renderDaxam() {
      // Update progress bars on folder cards
      const calc = id => {
        const ls = DAXAM_FILES[id].chapters.flatMap(c => c.lessons);
        const dn = ls.filter(l => state.training.done[l.id]).length;
        return ls.length ? Math.round((dn / ls.length) * 100) : 0;
      };
      const ps = calc('photoshop'), ae = calc('aftereffects'), pr = calc('premiere');
      $('daxPsPct').textContent = ps+'%'; $('daxPsBar').style.width = ps+'%';
      $('daxAePct').textContent = ae+'%'; $('daxAeBar').style.width = ae+'%';
      $('daxPrPct').textContent = pr+'%'; $('daxPrBar').style.width = pr+'%';

      if (!activeDaxamFile) {
        $('daxamFolderIndex').classList.remove('hidden');
        $('daxamFileView').classList.add('hidden');
        return;
      }

      if (document.activeElement?.id === 'daxNotesArea') return;
      const f = DAXAM_FILES[activeDaxamFile];
      const allL = f.chapters.flatMap(c => c.lessons);
      const dn = allL.filter(l => state.training.done[l.id]).length;
      const pct = Math.round((dn / allL.length) * 100);

      $('daxamFolderIndex').classList.add('hidden');
      $('daxamFileView').classList.remove('hidden');
      $('daxamFileView').innerHTML = `
        <div class="bp-card p-5 space-y-4" style="border-color:${f.color}88">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <button id="backToDaxamBtn" class="btn-bp-ghost">← Back to the star system</button>
            <a href="${f.officialUrl}" target="_blank" rel="noopener" class="btn-bp">Official Adobe Learn ↗</a>
          </div>
          <div>
            <span class="orb" data-orb="${activeDaxamFile}" data-size="84"></span>
            <div class="font-mono-tech text-xs mt-2" style="color:${f.color}">${f.fileName} // ${f.sector}</div>
            <h1 class="font-heading text-3xl font-bold mt-0.5">${f.title}</h1>
            <p class="text-sm text-[var(--text-secondary)] mt-1">${f.overview}</p>
          </div>
          <div>
            <div class="flex justify-between font-mono-tech text-xs mb-1"><span>PROGRESS</span><span style="color:${f.color}">${dn}/${allL.length} (${pct}%)</span></div>
            <div class="prog-track"><div class="prog-fill" style="width:${pct}%; background:${f.color}"></div></div>
          </div>
        </div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-5">
          <div class="bp-card p-5 xl:col-span-8 space-y-4">
            ${f.chapters.map(ch => `
              <div class="bp-subcard p-4">
                <div class="font-mono-tech text-xs uppercase mb-3" style="color:${f.color}">${ch.name}</div>
                <div class="space-y-2.5">
                  ${ch.lessons.map(l => {
                    const ck = !!state.training.done[l.id];
                    return `<div class="flex items-start gap-3 p-2.5 rounded-lg border border-[var(--wire-border-dim)] bg-[#050914]/60">
                      <input type="checkbox" class="chk-bp mt-0.5" data-dax-lesson="${l.id}" ${ck?'checked':''} />
                      <div class="flex-1"><div class="text-sm font-medium ${ck?'line-through text-[var(--text-muted)]':''}">${esc(l.title)}</div><div class="text-xs text-[var(--text-secondary)]">${esc(l.desc)}</div></div>
                      <a href="${l.link}" target="_blank" rel="noopener" class="font-mono-tech text-[10px] uppercase shrink-0" style="color:${f.color}">Open ↗</a>
                    </div>`;
                  }).join('')}
                </div>
              </div>`).join('')}
          </div>
          <div class="xl:col-span-4 space-y-5">
            <div class="bp-card p-5">
              <h3 class="font-heading text-lg font-bold mb-2">OBJECTIVES</h3>
              <ul class="text-xs text-[var(--text-secondary)] space-y-1.5 list-disc list-inside">${f.objectives.map(o => `<li>${esc(o)}</li>`).join('')}</ul>
            </div>
            <div class="bp-card p-5 space-y-2">
              <h3 class="font-heading text-lg font-bold">PROJECTS</h3>
              <div class="bp-subcard p-2.5 text-xs"><b class="font-mono-tech text-[9px] text-[var(--solar-gold)] block">PRACTICE</b>${esc(f.practice)}</div>
              <label class="bp-subcard p-2.5 flex items-start gap-2 text-xs cursor-pointer"><input type="checkbox" class="chk-bp mt-0.5" data-dax-final="${activeDaxamFile}" ${state.training.finalDone[activeDaxamFile]?'checked':''}/><span><b class="font-mono-tech text-[9px] text-[#74bd9c] block">FINAL PROJECT</b>${esc(f.finalProject)}</span></label>
            </div>
            <div class="bp-card p-5">
              <h3 class="font-heading text-lg font-bold mb-2">LESSON NOTES</h3>
              <textarea id="daxNotesArea" rows="5" class="input-bp w-full font-mono-tech text-xs">${esc(state.training.notes[activeDaxamFile]||'')}</textarea>
            </div>
          </div>
        </div>`;
      drawOrbs($('daxamFileView'));
      $('backToDaxamBtn').onclick = () => { activeDaxamFile = null; renderDaxam(); };
      $('daxNotesArea').addEventListener('input', e => { state.training.notes[activeDaxamFile] = e.target.value; save(); });
    }

    function renderKrypton() {
      const q = ($('amtSearch').value || '').toLowerCase(), cat = $('amtFilter').value;
      const list = state.amtEntries.filter(a => (cat === 'ALL' || a.category === cat) && (!q || a.title.toLowerCase().includes(q) || a.body.toLowerCase().includes(q)));
      $('amtGrid').innerHTML = list.map(a => `<div class="bp-subcard p-4"><div class="flex justify-between mb-2"><span class="badge cat-amt">${esc(a.category)}</span><button class="text-[var(--text-muted)] hover:text-[#f0828f] text-xs" data-amt-del="${a.id}">✕</button></div><h3 class="font-heading text-lg font-bold">${esc(a.title)}</h3><p class="text-xs text-[var(--text-secondary)] mt-1">${esc(a.body)}</p></div>`).join('') || '<div class="col-span-full text-center font-mono-tech text-xs text-[var(--text-muted)] py-6">No records found.</div>';
      setVal('amtNotesArea', state.amtNotes || '');
    }

    function renderRann() {
      const f = FACTS[factIdx];
      $('rannFactText').textContent = f.text;
      $('rannFactCat').textContent = f.category;
      const cat = $('rannFilter').value;
      const list = state.archive.filter(a => cat === 'ALL' || a.category === cat);
      $('rannList').innerHTML = list.map(a => `<div class="bp-subcard p-3 flex justify-between gap-2"><div><span class="badge cat-fitness mb-1">${esc(a.category)}</span><p class="text-sm">${esc(a.text)}</p></div><button class="text-[var(--text-muted)] hover:text-[#f0828f] text-xs" data-rann-del="${a.id}">✕</button></div>`).join('');
    }

    function renderKandor() {
      document.querySelectorAll('.k-shelf-btn').forEach(b => b.className = b.dataset.shelf === shelfFilter ? 'k-shelf-btn btn-bp' : 'k-shelf-btn btn-bp-ghost');
      const list = state.library.filter(b => shelfFilter === 'ALL' || b.shelf === shelfFilter);
      $('kandorGrid').innerHTML = list.map(b => `
        <div class="bp-card p-4 flex gap-3.5">
          <div class="w-14 h-20 rounded border border-[var(--wire-border)] bg-[#050914] flex items-center justify-center p-1 text-center shrink-0"><span class="font-heading text-xs font-bold line-clamp-3">${esc(b.title)}</span></div>
          <div class="flex-1 min-w-0 flex flex-col justify-between">
            <div><div class="flex justify-between gap-2"><h3 class="font-heading text-base font-bold truncate">${esc(b.title)}</h3><button class="text-[var(--text-muted)] hover:text-[#f0828f] text-xs" data-bk-del="${b.id}">✕</button></div><div class="text-xs text-[var(--text-secondary)]">${esc(b.author)}</div></div>
            <select class="input-bp py-1 text-[11px] mt-2" data-bk-shelf="${b.id}">
              <option value="currently-reading" ${b.shelf==='currently-reading'?'selected':''}>Currently Reading</option>
              <option value="to-read" ${b.shelf==='to-read'?'selected':''}>To-Read</option>
              <option value="read" ${b.shelf==='read'?'selected':''}>Read</option>
            </select>
          </div>
        </div>`).join('') || '<div class="col-span-full text-center font-mono-tech text-xs text-[var(--text-muted)] py-6">No books on this shelf.</div>';
    }

    function renderOa() {
      $('oaReadTotal').textContent = getHabitStats('reading').totalYear;
      $('oaWriteTotal').textContent = getHabitStats('writing').totalYear;
      $('oaLearnTotal').textContent = getHabitStats('general').totalYear;

      // 12-month blueprint heatmap (last 84 days compact view for clean mobile/desktop fit)
      const cells = [];
      const d = new Date(); d.setDate(d.getDate() - 83);
      for (let i = 0; i < 84; i++) {
        const k = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
        const log = state.habitLogs[k] || {};
        const count = Object.values(log).filter(v => v === true || v === 'DONE').length;
        const bg = count === 0 ? 'bg-[#091321] border-[#1f6f58]/30' : count <= 2 ? 'bg-[#1f6f58]/50 border-[#27a878]' : count <= 4 ? 'bg-[#27a878]/80 border-[#74bd9c]' : 'bg-[#74bd9c] border-[#e6b85c]';
        cells.push(`<div title="${k}: ${count} habits" class="w-4 h-4 rounded-[3px] border ${bg}"></div>`);
        d.setDate(d.getDate() + 1);
      }
      $('oaHeatmap').innerHTML = `<div class="grid grid-flow-col grid-rows-7 gap-1.5 w-max">${cells.join('')}</div>`;

      $('oaHabitsBreakdown').innerHTML = state.habits.map(h => {
        const st = getHabitStats(h.id);
        return `<div class="bp-subcard p-4 space-y-2.5">
          <div class="flex justify-between items-center"><h3 class="font-heading text-lg font-bold">${esc(h.name)}</h3><span class="badge cat-amt">${st.pct}%</span></div>
          <div class="grid grid-cols-3 gap-2 text-center">
            <div class="rounded bg-[#050914]/70 p-2"><div class="font-mono-tech text-[9px] text-[var(--text-muted)]">YEAR TOTAL</div><div class="font-heading text-xl font-bold text-[#74bd9c]">${st.totalYear}</div></div>
            <div class="rounded bg-[#050914]/70 p-2"><div class="font-mono-tech text-[9px] text-[var(--text-muted)]">STREAK</div><div class="font-heading text-xl font-bold text-[#e5be5c]">${st.cur}d</div></div>
            <div class="rounded bg-[#050914]/70 p-2"><div class="font-mono-tech text-[9px] text-[var(--text-muted)]">LONGEST</div><div class="font-heading text-xl font-bold text-[#4b94ff]">${st.longest}d</div></div>
          </div>
          <div class="flex flex-wrap justify-between font-mono-tech text-[10px] text-[var(--text-secondary)]">
            <span>BREAK: <b class="text-[#f6dc93]">${st.breakDays}</b></span>
            <span>BUSY: <b class="text-[#5ca2f2]">${st.busy}</b></span>
            <span>LAZY: <b class="text-[#f0828f]">${st.lazy}</b></span>
          </div>
        </div>`;
      }).join('');
    }

    function renderFortress() {
      document.body.setAttribute('data-accent', state.accent || 'emerald');
      $('setAccentSel').value = state.accent || 'emerald';
      setVal('setCmdName', state.profileName || 'JULS');
      if (!$('habitEditor').contains(document.activeElement)) $('habitEditor').innerHTML = state.habits.map(h => `<div class="flex gap-2"><input class="input-bp flex-1 min-w-0" id="hab_${esc(h.id)}" data-habit-name="${esc(h.id)}" value="${esc(h.name)}" /><button type="button" class="btn-bp-ghost" data-habit-del="${esc(h.id)}">Remove</button></div>`).join('');
      const labels = {
        factWidget: 'Daily Fact',
        calPreview: 'Calendar Preview',
        todoWidget: 'To-Do & Reminders',
        habitWidget: 'Daily Habit Check-In',
        routineWidget: 'Daily Routine',
        progressWidget: 'Quick Progress Overview',
        notesWidget: 'Scratchpad & Mimipoot',
        dailyWord: 'Word of the Day',
        mandarinWidget: 'Mandarin Phrase'
      };
      $('fortressWidgetsList').innerHTML = Object.entries(labels).map(([k, lbl]) => `
        <label class="bp-subcard px-3 py-2 flex items-center gap-2.5 cursor-pointer text-xs">
          <input type="checkbox" class="chk-bp" data-fw-toggle="${k}" ${state.widgets[k] !== false ? 'checked' : ''} />
          <span>${lbl}</span>
        </label>`).join('');
    }

    function renderAll() {
      updateClock();
      renderArgo();
      renderEarth();
      renderDaxam();
      renderKrypton();
      renderRann();
      renderKandor();
      renderOa();
      renderFortress();
      renderReminders();
      applyLayout();
      renderLiterature();
    }

    /* === Argo layout editor === */
    const WIDGET_NAMES = { factWidget:'Daily Fact', calPreview:'Calendar', todoWidget:'To-Do', habitWidget:'Habits', routineWidget:'Routine', progressWidget:'Progress', notesWidget:'Notes & Mimipoot', dailyWord:'Word of the Day', mandarinWidget:'Mandarin' };
    let editing = false, dragId = null;
    const widgetEl = id => document.querySelector(`#argoGrid [data-widget="${id}"]`);
    function layoutOrder() {
      const saved = (state.layout?.order || []).filter(id => WIDGET_NAMES[id]);
      return [...saved, ...Object.keys(WIDGET_NAMES).filter(id => !saved.includes(id))];
    }
    function applyLayout() {
      const order = layoutOrder(), shown = order.filter(id => state.widgets[id] !== false);
      order.forEach((id, i) => {
        const el = widgetEl(id); if (!el) return;
        const span = state.layout?.size?.[id] || DEFAULT_STATE.layout.size[id];
        el.style.order = i;
        el.style.setProperty('--span', span);
        el.classList.toggle('hidden', !shown.includes(id));
        el.draggable = editing;
        let bar = el.querySelector(':scope > .w-tools');
        if (!editing) { bar?.remove(); return; }
        if (!bar) { bar = document.createElement('div'); bar.className = 'w-tools'; el.prepend(bar); }
        if (bar.contains(document.activeElement) && document.activeElement.tagName === 'SELECT') document.activeElement.blur();
        bar.innerHTML = `<b>☰ ${WIDGET_NAMES[id]}</b><button type="button" class="btn-bp-ghost" data-move="${id}:-1" aria-label="Move earlier">↑</button><button type="button" class="btn-bp-ghost" data-move="${id}:1" aria-label="Move later">↓</button><select class="input-bp" data-size-for="${id}" aria-label="Width">${[[4,'Small'],[6,'Half'],[8,'Wide'],[12,'Full']].map(([v, l]) => `<option value="${v}" ${v === span ? 'selected' : ''}>${l}</option>`).join('')}</select><button type="button" class="btn-bp-ghost" data-hide="${id}">Hide</button>`;
      });
      $('layoutBtn').textContent = editing ? 'Done arranging' : 'Customize layout';
      $('layoutBar').classList.toggle('hidden', !editing);
      const off = order.filter(id => state.widgets[id] === false);
      $('layoutBar').innerHTML = `<p class="mb-2">Use ↑ and ↓ to move a widget (or drag it on a computer), choose its width, or hide it. Widths apply on iPad landscape and computers.</p><div class="flex flex-wrap gap-2">${off.map(id => `<button type="button" class="btn-bp-ghost" data-show="${id}">+ ${WIDGET_NAMES[id]}</button>`).join('')}<button type="button" class="btn-bp-ghost" data-reset-layout="1">Reset layout</button></div>`;
    }
    function setLayout(patch) { state.layout = { order: layoutOrder(), size: { ...state.layout?.size }, ...patch }; save(); applyLayout(); }
    function moveWidget(id, target) {
      const order = layoutOrder(), from = order.indexOf(id), to = order.indexOf(target);
      if (from < 0 || to < 0 || from === to) return;
      order.splice(to, 0, ...order.splice(from, 1)); setLayout({ order });
    }
    $('layoutBtn').onclick = () => { editing = !editing; applyLayout(); };
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-move],[data-hide],[data-show],[data-reset-layout]'); if (!b) return;
      if (b.dataset.move) {
        const [id, dir] = b.dataset.move.split(':');
        const shown = layoutOrder().filter(x => state.widgets[x] !== false);
        const next = shown[shown.indexOf(id) + Number(dir)];
        if (next) { moveWidget(id, next); widgetEl(id).scrollIntoView({ block: 'nearest' }); }
      } else if (b.dataset.resetLayout) {
        state.widgets = { ...DEFAULT_STATE.widgets }; state.layout = structuredClone(DEFAULT_STATE.layout); save(); applyLayout(); renderFortress();
      } else {
        const id = b.dataset.hide || b.dataset.show;
        state.widgets = { ...state.widgets, [id]: !!b.dataset.show }; save(); applyLayout(); renderFortress();
      }
    });
    document.addEventListener('change', e => {
      const id = e.target.dataset.sizeFor; if (id) setLayout({ size: { ...state.layout?.size, [id]: Number(e.target.value) } });
    });
    $('argoGrid').addEventListener('dragstart', e => { const w = e.target.closest?.('[data-widget]'); if (editing && w) { dragId = w.dataset.widget; e.dataTransfer.setData('text/plain', dragId); } });
    $('argoGrid').addEventListener('dragover', e => { if (dragId) e.preventDefault(); });
    $('argoGrid').addEventListener('drop', e => { const w = e.target.closest('[data-widget]'); if (dragId && w) { e.preventDefault(); moveWidget(dragId, w.dataset.widget); } dragId = null; });
    $('argoGrid').addEventListener('dragend', () => { dragId = null; });

    function renderReminders() {
      const box = $('reminderList');
      if (box.contains(document.activeElement)) return;
      box.innerHTML = state.habits.map(h => `<label class="bp-subcard px-3 py-2 flex items-center justify-between gap-2 text-sm"><span class="truncate">${esc(h.name)}</span><input type="time" class="input-bp" data-remind="${esc(h.id)}" value="${esc(state.reminders?.[h.id] || '')}" /></label>`).join('');
    }
    function buildReminderIcs(habits, times, now = new Date()) {
      const stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
      const day = ymd(now).replaceAll('-', '');
      const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//DC Command Center//Juls//EN'];
      habits.filter(h => times[h.id]).forEach(h => lines.push('BEGIN:VEVENT', `UID:${h.id}@dc-habit`, `DTSTAMP:${stamp}`, `SUMMARY:${icsEscape('Habit: ' + h.name)}`, `DTSTART:${day}T${times[h.id].replace(':', '')}00`, 'DURATION:PT10M', 'RRULE:FREQ=DAILY', 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${icsEscape(h.name)}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT'));
      lines.push('END:VCALENDAR');
      return lines.join('\r\n') + '\r\n';
    }
    $('reminderIcsBtn').onclick = () => {
      if (!state.habits.some(h => state.reminders?.[h.id])) return toast('Set at least one time first.');
      downloadFile('habit-reminders.ics', buildReminderIcs(state.habits, state.reminders), 'Reminder file saved.');
    };
    document.addEventListener('change', e => {
      const id = e.target.dataset.remind; if (!id) return;
      state.reminders = { ...state.reminders, [id]: e.target.value }; save();
    });

    /* =====================================================================
     * 6. EVENTS & HANDLERS
     * ===================================================================== */
    const todoAddBtn = $('todoAddBtn');
    if (todoAddBtn) {
      todoAddBtn.onclick = () => {
        const text = $('todoTextIn').value.trim(); if (!text) return;
        const due = $('todoDueIn') ? $('todoDueIn').value : '';
        state.tasks.unshift({ id: Date.now(), text, done: false, priority: $('todoPrioIn').value, category: $('todoCatIn').value, due: due || '' });
        $('todoTextIn').value = ''; save(); renderArgo();
      };
    }
    if ($('todoTextIn')) {
      $('todoTextIn').onkeydown = e => { if (e.key === 'Enter' && todoAddBtn) todoAddBtn.click(); };
    }

    if ($('rtMorning')) $('rtMorning').oninput = e => { state.routine.morning = e.target.value; save(); };
    if ($('rtAfternoon')) $('rtAfternoon').oninput = e => { state.routine.afternoon = e.target.value; save(); };
    if ($('rtEvening')) $('rtEvening').oninput = e => { state.routine.evening = e.target.value; save(); };
    if ($('quickScratch')) $('quickScratch').oninput = e => { state.quickNote = e.target.value; save(); };
    if ($('amtNotesArea')) $('amtNotesArea').oninput = e => { state.amtNotes = e.target.value; save(); };

    if ($('mimiBtn')) {
      $('mimiBtn').onclick = () => {
        const q = ($('mimiIn').value || '').trim();
        if (!q) return;
        const low = q.toLowerCase();
        let reply = 'Standing by. Focus on one small step and keep the Emerald Fire burning.';
        if (low.includes('streak')) reply = `Your current Emerald Fire streak is ${getGlobalStreak()} days. Reading: ${getHabitStats('reading').totalYear}, Writing: ${getHabitStats('writing').totalYear}.`;
        else if (low.includes('task') || low.includes('todo')) reply = `You have ${state.tasks.filter(t => !t.done).length} tasks remaining on ARGO.`;
        else if (low.includes('habit')) reply = `Use the large DONE, BREAK, BUSY, or LAZY pills on ARGO—BREAK protects your streak during sem break.`;
        $('mimiReply').textContent = reply;
        $('mimiIn').value = '';
      };
    }
    if ($('mimiIn')) $('mimiIn').onkeydown = e => { if (e.key === 'Enter' && $('mimiBtn')) $('mimiBtn').click(); };

    if ($('argoQuickEventBtn')) $('argoQuickEventBtn').onclick = () => openEventModal();
    if ($('earthNewEventBtn')) $('earthNewEventBtn').onclick = () => openEventModal();
    if ($('calPrev')) $('calPrev').onclick = () => { calCursor.setMonth(calCursor.getMonth() - 1); renderEarth(); };
    if ($('calNext')) $('calNext').onclick = () => { calCursor.setMonth(calCursor.getMonth() + 1); renderEarth(); };
    if ($('calToday')) $('calToday').onclick = () => { calCursor = new Date(); calCursor.setDate(1); renderEarth(); };
    document.querySelectorAll('.cal-view-btn').forEach(b => b.onclick = () => { calView = b.dataset.cview; renderEarth(); });

    if ($('exportIcsBtn')) $('exportIcsBtn').onclick = exportIcs;
    if ($('fExportIcs')) $('fExportIcs').onclick = exportIcs;
    if ($('importIcsIn')) {
      $('importIcsIn').onchange = async e => {
        const f = e.target.files[0]; if (!f) return;
        const parsed = parseIcs(await f.text());
        e.target.value = '';
        if (!parsed.items.length) return toast('No events found in that file.');
        const r = mergeEvents(state.events, parsed);
        state.events = r.events;
        save(); renderAll(); toast(`Calendar: ${r.added} added, ${r.updated} updated.`);
      };
    }

    $('amtSearch').oninput = renderKrypton;
    $('amtFilter').onchange = renderKrypton;
    $('addAmtBtn').onclick = () => {
      openModal('NEW AMT ENTRY', `<input id="mAmtT" class="input-bp w-full" placeholder="Title"/><select id="mAmtC" class="input-bp w-full"><option>Aircraft Systems</option><option>Engines</option><option>Components</option><option>Terminology</option><option>Aircraft Profiles</option><option>History</option><option>Pioneers</option><option>Maintenance Concepts</option><option>Saved References</option></select><textarea id="mAmtB" rows="3" class="input-bp w-full" placeholder="Technical notes..."></textarea>`, `<button class="btn-bp-ghost" onclick="document.getElementById('bpModal').classList.add('hidden')">Cancel</button><button class="btn-bp" id="mAmtSave">Save</button>`);
      $('mAmtSave').onclick = () => {
        const title = $('mAmtT').value.trim(); if (!title) return;
        state.amtEntries.unshift({ id: 'a_'+Date.now(), title, category: $('mAmtC').value, body: $('mAmtB').value.trim() });
        save(); closeModal(); renderAll();
      };
    };

    $('rannNextFactBtn').onclick = () => { factIdx = (factIdx+1)%FACTS.length; renderRann(); };
    $('rannSaveFactBtn').onclick = () => { state.archive.unshift({ id: 'r_'+Date.now(), ...FACTS[factIdx] }); save(); renderRann(); toast('Saved to Rann archive.'); };
    $('rannAddBtn').onclick = () => { const text = $('rannInput').value.trim(); if (!text) return; state.archive.unshift({ id: 'r_'+Date.now(), text, category: $('rannCatIn').value }); $('rannInput').value = ''; save(); renderRann(); };
    $('rannFilter').onchange = renderRann;
    $('argoNextFactBtn').onclick = () => { $('rannNextFactBtn').click(); renderArgo(); };
    $('argoSaveFactBtn').onclick = () => $('rannSaveFactBtn').click();

    document.querySelectorAll('.k-shelf-btn').forEach(b => b.onclick = () => { shelfFilter = b.dataset.shelf; renderKandor(); });
    $('kandorLogSessionBtn').onclick = () => {
      const k = todayStr(); state.habitLogs[k] = state.habitLogs[k] || {}; state.habitLogs[k].reading = true;
      save(); renderAll(); toast('Reading session logged for today!');
    };
    $('kandorAddBookBtn').onclick = () => {
      openModal('ADD BOOK', `<input id="mBkT" class="input-bp w-full" placeholder="Title"/><input id="mBkA" class="input-bp w-full" placeholder="Author"/><select id="mBkS" class="input-bp w-full"><option value="currently-reading">Currently Reading</option><option value="to-read">To-Read</option><option value="read">Read</option></select>`, `<button class="btn-bp-ghost" onclick="document.getElementById('bpModal').classList.add('hidden')">Cancel</button><button class="btn-bp" id="mBkSave">Add</button>`);
      $('mBkSave').onclick = () => { const t = $('mBkT').value.trim(); if (!t) return; state.library.unshift({ id: 'b_'+Date.now(), title: t, author: $('mBkA').value.trim()||'Unknown', shelf: $('mBkS').value, progress: $('mBkS').value==='read'?100:0 }); save(); closeModal(); renderAll(); };
    };
    $('grCsvIn').onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      const r = mergeGoodreads(state.library, await f.text());
      e.target.value = '';
      if (!r) return toast('That file is not a Goodreads library export.');
      state.library = r.library;
      save(); renderAll(); toast(`Goodreads: ${r.added} added, ${r.updated} moved shelves.`);
    };

    // OA Exports
    $('oaExportJsonBtn').onclick = () => {
      const report = { year: new Date().getFullYear(), habits: state.habits.map(h => ({ name: h.name, ...getHabitStats(h.id) })) };
      downloadFile(`oa-habit-report-${report.year}.json`, JSON.stringify(report, null, 2));
    };
    $('oaExportCsvBtn').onclick = () => {
      const rows = ['Habit,Year Total,Current Streak,Longest Streak,Completion %,Sem Break Days,Missed BUSY,Missed LAZY'];
      state.habits.forEach(h => { const s = getHabitStats(h.id); rows.push(`"${h.name}",${s.totalYear},${s.cur},${s.longest},${s.pct}%,${s.breakDays},${s.busy},${s.lazy}`); });
      downloadFile(`oa-habit-report-${new Date().getFullYear()}.csv`, rows.join('\n'));
    };

    // Sem Break Mode Toggle & Bulk Mark
    $('semBreakToggleBtn').onclick = () => {
      state.semBreakMode = !state.semBreakMode;
      save(); renderArgo();
      toast(state.semBreakMode ? 'Sem Break Mode enabled — rest protected.' : 'Sem Break Mode off.');
    };
    $('markAllBreakBtn').onclick = () => {
      const k = todayStr();
      state.habitLogs[k] = state.habitLogs[k] || {};
      state.habits.forEach(h => { state.habitLogs[k][h.id] = 'BREAK'; });
      save(); renderAll();
      toast('All habits set to BREAK (Sem Break) for today.');
    };

    // Fortress Controls
    $('saveFortressBtn').onclick = () => { state.accent = $('setAccentSel').value; state.profileName = $('setCmdName').value.trim()||'JULS'; save(); renderAll(); toast('Fortress preferences saved.'); };
    if ($('fExportJson')) {
      $('fExportJson').onclick = () => {
        downloadFile(`dc-command-backup-${todayStr()}.json`, JSON.stringify(state, null, 2), 'Backup saved.');
      };
    }
    if ($('fImportJson')) {
      $('fImportJson').onchange = e => {
        const f = e.target.files[0]; if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          try {
            const parsed = JSON.parse(String(r.result || '{}'));
            state = { ...structuredClone(DEFAULT_STATE), ...parsed, widgets: { ...DEFAULT_STATE.widgets, ...(parsed.widgets || {}) } };
            save(); renderAll(); toast('Backup restored successfully.');
          } catch {
            toast('Invalid JSON backup file.');
          }
        };
        r.readAsText(f);
      };
    }
    if ($('fResetBtn')) {
      $('fResetBtn').onclick = () => {
        openModal('RESET DASHBOARD', '<p class="text-[var(--text-secondary)]">This will erase all locally saved data and restore the default DC Command Center blueprint. Export a JSON backup first if you want to keep your records.</p>', `<button class="btn-bp-ghost" onclick="document.getElementById('bpModal').classList.add('hidden')">Cancel</button><button class="btn-bp bg-[#c93b4b] border-[#c93b4b] text-white" id="confirmResetBtn">Reset All Data</button>`);
        $('confirmResetBtn').onclick = () => {
          state = structuredClone(DEFAULT_STATE);
          save(); closeModal(); renderAll(); toast('Dashboard reset to defaults.');
        };
      };
    }
    document.addEventListener('click', e => {
      const el = e.target.closest('button, [data-open-file], [data-ev-edit], [data-ev-del], [data-t-del], [data-amt-del], [data-rann-del], [data-bk-del], [data-quick-log], [data-h-set], [data-h-miss]');
      if (!el) return;
      if (el.dataset.openFile) { activeDaxamFile = el.dataset.openFile; renderDaxam(); }
      if (el.dataset.evEdit) { const ev = state.events.find(x => String(x.id) === el.dataset.evEdit); if (ev) openEventModal(ev); }
      if (el.dataset.evDel) { state.events = state.events.filter(x => String(x.id) !== el.dataset.evDel); save(); renderAll(); }
      if (el.dataset.tDel) { state.tasks = state.tasks.filter(x => String(x.id) !== el.dataset.tDel); save(); renderArgo(); }
      if (el.dataset.amtDel) { state.amtEntries = state.amtEntries.filter(x => x.id !== el.dataset.amtDel); save(); renderAll(); }
      if (el.dataset.rannDel) { state.archive = state.archive.filter(x => x.id !== el.dataset.rannDel); save(); renderRann(); }
      if (el.dataset.bkDel) { state.library = state.library.filter(x => x.id !== el.dataset.bkDel); save(); renderKandor(); }
      if (el.dataset.quickLog) {
        const k = todayStr(); state.habitLogs[k] = state.habitLogs[k] || {}; state.habitLogs[k][el.dataset.quickLog] = true;
        save(); renderAll(); toast('Session logged!');
      }
      if (el.dataset.hSet) {
        const [id, status] = el.dataset.hSet.split(':');
        const k = todayStr();
        state.habitLogs[k] = state.habitLogs[k] || {};
        if (state.habitLogs[k][id] === status || (status === 'DONE' && state.habitLogs[k][id] === true)) {
          delete state.habitLogs[k][id];
        } else {
          state.habitLogs[k][id] = status;
        }
        save(); renderAll();
      }
      if (el.dataset.hMiss) {
        const id = el.dataset.hMiss, k = todayStr(); state.habitLogs[k] = state.habitLogs[k] || {};
        openModal('MISSED HABIT REASON', '<p class="text-[var(--text-secondary)]">Select why this habit was missed today:</p>', `<button class="btn-bp-ghost" id="missBusy">BUSY</button><button class="btn-bp bg-[#c93b4b] border-[#c93b4b] text-white" id="missLazy">LAZY</button>`);
        $('missBusy').onclick = () => { state.habitLogs[k][id] = 'BUSY'; save(); closeModal(); renderAll(); };
        $('missLazy').onclick = () => { state.habitLogs[k][id] = 'LAZY'; save(); closeModal(); renderAll(); };
      }
    });

    document.addEventListener('change', e => {
      const t = e.target;
      if (t.dataset.tToggle) { const x = state.tasks.find(a => String(a.id) === t.dataset.tToggle); if (x) x.done = t.checked; save(); renderArgo(); }
      if (t.dataset.hToggle) {
        const id = t.dataset.hToggle, k = todayStr(); state.habitLogs[k] = state.habitLogs[k] || {};
        if (t.checked) { state.habitLogs[k][id] = true; save(); renderAll(); }
        else {
          openModal('MISSED HABIT REASON', '<p class="text-[var(--text-secondary)]">Log the reason for unchecking today’s habit:</p>', `<button class="btn-bp-ghost" id="uBusy">BUSY</button><button class="btn-bp bg-[#c93b4b] border-[#c93b4b] text-white" id="uLazy">LAZY</button>`);
          $('uBusy').onclick = () => { state.habitLogs[k][id] = 'BUSY'; save(); closeModal(); renderAll(); };
          $('uLazy').onclick = () => { state.habitLogs[k][id] = 'LAZY'; save(); closeModal(); renderAll(); };
        }
      }
      if (t.dataset.daxLesson) { state.training.done[t.dataset.daxLesson] = t.checked; save(); renderDaxam(); renderArgo(); }
      if (t.dataset.daxFinal) { state.training.finalDone[t.dataset.daxFinal] = t.checked; save(); }
      if (t.dataset.bkShelf) { const b = state.library.find(x => x.id === t.dataset.bkShelf); if (b) { b.shelf = t.value; if (b.shelf==='read') b.progress=100; save(); renderAll(); } }
      if (t.dataset.fwToggle) { state.widgets[t.dataset.fwToggle] = t.checked; save(); renderArgo(); applyLayout(); }
    });

    function addHabit() {
      const name = $('newHabitIn').value.trim(); if (!name) return;
      state.habits = [...state.habits, { id: 'h' + Date.now(), name }];
      $('newHabitIn').value = ''; save(); renderAll();
    }
    $('newHabitBtn').onclick = addHabit;
    $('newHabitIn').onkeydown = e => { if (e.key === 'Enter') addHabit(); };
    document.addEventListener('change', e => {
      const id = e.target.dataset.habitName; if (!id) return;
      const name = e.target.value.trim(); if (!name) return;
      state.habits = state.habits.map(h => h.id === id ? { ...h, name } : h); save(); renderArgo(); renderOa();
    });
    document.addEventListener('click', e => {
      const del = e.target.closest('[data-habit-del]'); if (!del) return;
      state.habits = state.habits.filter(h => h.id !== del.dataset.habitDel); save(); del.blur(); renderAll();
    });

    // Literature and Mandarin learning widgets (local browser storage).
    const LIT_WORDS = [
      {w:'Sonder',p:'SON-der',d:'The realization that every passerby has a life as vivid and complex as your own.',e:'On the train, she felt sonder as she watched strangers carry their own quiet stories.'},
      {w:'Ephemeral',p:'ih-FEM-er-uhl',d:'Lasting for a very short time; fleeting.',e:'The golden light was ephemeral, disappearing as the sun slipped below the horizon.'},
      {w:'Ineffable',p:'in-EF-uh-buhl',d:'Too great, beautiful, or intense to be expressed in words.',e:'There was an ineffable sense of relief when she finally arrived home.'},
      {w:'Petrichor',p:'PET-ri-kor',d:'The pleasant, earthy smell after rain.',e:'Petrichor rose from the pavement after the afternoon storm.'},
      {w:'Solace',p:'SOL-iss',d:'Comfort or consolation during a difficult time.',e:'She found solace in the familiar pages of her favorite novel.'},
      {w:'Resilience',p:'ri-ZIL-yuhns',d:'The ability to recover, adapt, and continue after difficulty.',e:'Her resilience showed in the way she began again after every setback.'},
      {w:'Liminal',p:'LIM-ih-nuhl',d:'Relating to a threshold or a state of transition.',e:'The quiet airport at dawn felt like a liminal space between two chapters.'},
      {w:'Mellifluous',p:'muh-LIF-loo-us',d:'Pleasantly smooth and musical to hear.',e:'The narrator had a mellifluous voice that made the audiobook soothing.'}
    ];
    const MANDARIN = [
      {h:'你好',p:'nǐ hǎo',m:'Hello.',u:'A common greeting. Literally, “you good.”'},
      {h:'谢谢',p:'xièxie',m:'Thank you.',u:'A polite way to show appreciation.'},
      {h:'再见',p:'zàijiàn',m:'Goodbye.',u:'Used when parting; literally, “again see.”'},
      {h:'请问',p:'qǐngwèn',m:'Excuse me / May I ask…?',u:'A polite phrase to begin a question.'},
      {h:'对不起',p:'duìbuqǐ',m:'I’m sorry.',u:'Use it to apologize or acknowledge a mistake.'},
      {h:'没关系',p:'méi guānxi',m:'It’s okay / No problem.',u:'A natural response when someone apologizes.'},
      {h:'我听不懂',p:'wǒ tīng bù dǒng',m:'I don’t understand (what I hear).',u:'Useful when you cannot understand spoken Mandarin.'},
      {h:'你会说英语吗？',p:'nǐ huì shuō Yīngyǔ ma?',m:'Can you speak English?',u:'A practical question when asking for language help.'},
      {h:'这个多少钱？',p:'zhège duōshao qián?',m:'How much is this?',u:'Useful when shopping or asking about a price.'},
      {h:'我想学习中文',p:'wǒ xiǎng xuéxí Zhōngwén',m:'I want to learn Chinese.',u:'A simple way to explain that you are learning Mandarin.'}
    ];
    const litToday = new Date(); const litDayKey = new Date(litToday.getFullYear(),litToday.getMonth(),litToday.getDate()).getTime(); let litIndex = Math.floor(litDayKey/86400000) % LIT_WORDS.length;
    let mandarinIndex = 0;
    function renderLiterature() {
      const w=LIT_WORDS[litIndex];
      ['litWord','argoWord'].forEach(id=>{if($(id)) $(id).textContent=w.w;});
      if($('litPronunciation')) $('litPronunciation').textContent='PRONUNCIATION // '+w.p;
      if($('litDefinition')) $('litDefinition').textContent=w.d;
      if($('litExample')) $('litExample').textContent='“'+w.e+'”';
      if($('argoWordMeta')) $('argoWordMeta').textContent=w.p+' · WORD OF THE DAY';
      if($('argoWordDef')) $('argoWordDef').textContent=w.d;
      const saved=state.litWords||[];
      if($('litSavedList')) $('litSavedList').innerHTML=saved.slice(0,12).map(x=>`<div class="bp-subcard p-3"><div class="font-heading text-lg">${esc(x.word)}</div><div class="text-xs text-[var(--text-secondary)]">${esc(x.note||x.definition)}</div></div>`).join('')||'<p class="text-xs text-[var(--text-muted)]">Your saved words will appear here.</p>';
    }
    function renderMandarin() {
      const x=MANDARIN[mandarinIndex];
      ['mandarinHan','argoMandarinHan'].forEach(id=>{if($(id)) $(id).textContent=x.h;});
      ['mandarinPinyin','argoMandarinPinyin'].forEach(id=>{if($(id)) $(id).textContent=x.p;});
      ['mandarinMeaning','argoMandarinMeaning'].forEach(id=>{if($(id)) $(id).textContent=x.m;});
      if($('mandarinUsage')) $('mandarinUsage').textContent=x.u;
      if($('mandarinCount')) $('mandarinCount').textContent=String(mandarinIndex+1).padStart(2,'0')+' / '+MANDARIN.length;
    }
    if($('litAnotherBtn')) $('litAnotherBtn').onclick=()=>{litIndex=(litIndex+1)%LIT_WORDS.length;renderLiterature();};
    if($('litSaveBtn')) $('litSaveBtn').onclick=()=>{const w=LIT_WORDS[litIndex], saved=[...(state.litWords||[])];if(!saved.some(x=>x.word===w.w)){saved.unshift({word:w.w,definition:w.d,note:$('litNote').value.trim()});state.litWords=saved;save();} $('litNote').value='';renderLiterature();toast('Word saved to your personal word bank.');};
    if($('mandarinNext')) $('mandarinNext').onclick=()=>{mandarinIndex=(mandarinIndex+1)%MANDARIN.length;renderMandarin();};
    if($('mandarinPrev')) $('mandarinPrev').onclick=()=>{mandarinIndex=(mandarinIndex+MANDARIN.length-1)%MANDARIN.length;renderMandarin();};

    window.onload = () => {
      addTitleOrbs();
      renderLiterature();
      renderMandarin();
      renderAll();
      setInterval(updateClock, 1000);
      initSync();
    };
  
}

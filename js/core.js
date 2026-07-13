/* VELVET core — router, store, helpers. Contract: DESIGN.md §5. */
(function () {
  const V = (window.VELVET = window.VELVET || {});
  V.views = V.views || {};

  /* ---------- icons ---------- */
  const P = (d, extra) => `<path d="${d}"${extra || ''}/>`;
  const ICONS = {
    spark: P('M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z'),
    wave: P('M8 3l1.2 3.2 3.3 1.3-3.3 1.2L8 12 6.8 8.7 3.5 7.5l3.3-1.3L8 3zM17 11l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1 1-2.6z'),
    ticket: P('M4 7h16v3.5a2.5 2.5 0 0 0 0 5V19H4v-3.5a2.5 2.5 0 0 0 0-5V7z') + P('M13.5 7v2.2M13.5 11v2M13.5 15v2'),
    plus: P('M12 5v14M5 12h14'),
    circles: P('M17 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2') + '<circle cx="9.5" cy="7" r="4"/>' + P('M22 21v-2a4 4 0 0 0-3-3.87') + P('M15.5 3.13a4 4 0 0 1 0 7.75'),
    users: P('M17 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2') + '<circle cx="9.5" cy="7" r="4"/>' + P('M22 21v-2a4 4 0 0 0-3-3.87') + P('M15.5 3.13a4 4 0 0 1 0 7.75'),
    chat: P('M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-3-.4-4.2-1.1L3 20l1.1-5.3A8.5 8.5 0 1 1 21 11.5z'),
    heart: P('M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z'),
    heartFill: `<path fill="currentColor" stroke="none" d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>`,
    x: P('M18 6L6 18M6 6l12 12'),
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/>' + P('M8 11V7a4 4 0 0 1 8 0v4'),
    unlock: '<rect x="5" y="11" width="14" height="10" rx="2"/>' + P('M8 11V7a4 4 0 0 1 7.9-.9'),
    shield: P('M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'),
    check: P('M20 6L9 17l-5-5'),
    chevronR: P('m9 18 6-6-6-6'),
    chevronL: P('m15 18-6-6 6-6'),
    pin: P('M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z') + '<circle cx="12" cy="10" r="3"/>',
    calendar: '<rect x="3" y="4" width="18" height="17" rx="2"/>' + P('M16 2v4M8 2v4M3 10h18'),
    clock: '<circle cx="12" cy="12" r="10"/>' + P('M12 6v6l4 2'),
    star: P('M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2z'),
    gear: P('M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6'),
    camera: P('M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z') + '<circle cx="12" cy="13" r="4"/>',
    send: P('M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z'),
    search: '<circle cx="11" cy="11" r="8"/>' + P('M21 21l-4.35-4.35'),
    filter: P('M22 3H2l8 9.46V19l4 2v-8.54L22 3z'),
    back: P('M19 12H5M12 19l-7-7 7-7'),
    share: P('M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13'),
    dots: '<circle cx="12" cy="5" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.4" fill="currentColor" stroke="none"/>',
    verified: P('M12 2l2.4 2.4 3.4-.5 1 3.3 3 1.7-1.3 3.1 1.3 3.1-3 1.7-1 3.3-3.4-.5L12 22l-2.4-2.4-3.4.5-1-3.3-3-1.7L3.5 12 2.2 8.9l3-1.7 1-3.3 3.4.5L12 2z') + P('M9 12l2 2 4-4'),
    flag: P('M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z') + P('M4 22v-7'),
    ban: '<circle cx="12" cy="12" r="10"/>' + P('M4.9 4.9l14.2 14.2'),
    eye: P('M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z') + '<circle cx="12" cy="12" r="3"/>',
    eyeOff: P('M17.9 17.9A10.9 10.9 0 0 1 12 20c-7 0-11-8-11-8a20.3 20.3 0 0 1 5.1-6M9.9 4.2A10.9 10.9 0 0 1 12 4c7 0 11 8 11 8a20.4 20.4 0 0 1-3.1 4.2M1 1l22 22M9.9 9.9a3 3 0 0 0 4.2 4.2'),
    edit: P('M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7') + P('M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z'),
    glass: P('M4 3h16l-8 9-8-9zM12 12v7M8 21h8'),
    crown: P('M3 8l4 3.5L12 5l5 6.5L21 8l-1.5 12h-15L3 8z'),
    moon: P('M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z'),
    qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>' + P('M14 14h3v3h-3zM20 14h1v1h-1zM14 20h1v1h-1zM18 18h3v3h-3z'),
    bell: P('M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9') + P('M13.7 21a2 2 0 0 1-3.4 0'),
    info: '<circle cx="12" cy="12" r="10"/>' + P('M12 16v-4M12 8h.01'),
    minus: P('M5 12h14'),
    logout: P('M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9'),
  };
  V.icon = function (name, size) {
    size = size || 20;
    const body = ICONS[name] || ICONS.info;
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  };

  /* ---------- store ---------- */
  const STORE_KEY = 'velvet.store.v1';
  const defaults = () => ({
    onboarded: false,
    me: {
      id: 'me', type: 'couple', names: ['Jordan', 'Rae'], ages: [36, 34],
      city: 'Dallas', area: 'Deep Ellum', distanceMi: 0,
      vibe: 'New here, social first',
      bio: 'Finding our people. Slow burn, good drinks, better conversation.',
      tags: ['Newbies welcome', 'Drinks first', 'Club nights'],
      boundaries: 'Drinks first, always together.',
      verified: false, gradientIdx: 10, photoCount: 2, privateCount: 0,
      discreet: false, lastActive: new Date().toISOString(),
    },
    likes: [], passes: [], matches: [], blocked: [],
    tickets: [], joinedGroups: [], requestedGroups: [],
    hostedEvents: [], groupPosts: {}, postLikes: [],
    sentMsgs: {}, extraConvos: [], readConvos: [],
  });
  let store;
  try { store = Object.assign(defaults(), JSON.parse(localStorage.getItem(STORE_KEY) || '{}')); }
  catch (e) { store = defaults(); }
  V.store = store;
  V.save = function () { try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) {} };

  /* ---------- tiny helpers ---------- */
  V.esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };
  V.uid = function (p) { return (p || 'id') + '-' + Math.random().toString(36).slice(2, 8); };
  V.ticketCode = function () {
    const chars = 'ABCDEFGHJKMNPQRSTVWXYZ23456789';
    const seg = n => Array.from({ length: n }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
    return 'VLV-' + seg(4) + '-' + seg(4);
  };
  V.money = function (n) { return n === 0 ? 'Free' : '$' + (Number.isInteger(n) ? n : n.toFixed(2)); };
  V.fmtDate = function (iso) {
    const d = new Date(iso + (iso.length === 10 ? 'T12:00:00' : ''));
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };
  V.fmtTime = function (hhmm) {
    const [h, m] = hhmm.split(':').map(Number);
    const ap = h >= 12 ? 'PM' : 'AM';
    const hr = ((h + 11) % 12) + 1;
    return hr + (m ? ':' + String(m).padStart(2, '0') : '') + ' ' + ap;
  };
  V.timeAgo = function (iso) {
    const s = (Date.now() - new Date(iso).getTime()) / 1000;
    if (s < 90) return 'now';
    if (s < 3600) return Math.round(s / 60) + 'm';
    if (s < 86400) return Math.round(s / 3600) + 'h';
    if (s < 604800) return Math.round(s / 86400) + 'd';
    return Math.round(s / 604800) + 'w';
  };
  V.grad = function (i) { return `var(--g${((i % 12) + 12) % 12})`; };
  V.haptic = function () { if (navigator.vibrate) navigator.vibrate(8); };

  /* ---------- data accessors ---------- */
  const D = () => V.data || { profiles: [], events: [], groups: [], conversations: [], likesYou: [], tags: [] };
  V.me = function () { return store.me; };
  V.profileById = function (id) {
    if (id === 'me') return store.me;
    return D().profiles.find(p => p.id === id) || null;
  };
  V.eventById = function (id) { return V.allEvents().find(e => e.id === id) || null; };
  V.groupById = function (id) { return D().groups.find(g => g.id === id) || null; };
  V.convoById = function (id) { return V.allConvos().find(c => c.id === id) || null; };
  V.allEvents = function () { return D().events.concat(store.hostedEvents); };
  V.allGroups = function () { return D().groups; };
  V.allConvos = function () {
    return D().conversations.concat(store.extraConvos)
      .filter(c => !store.blocked.includes(c.profileId));
  };
  V.visibleProfiles = function () { return D().profiles.filter(p => !store.blocked.includes(p.id)); };
  V.convoMsgs = function (convo) { return (convo.msgs || []).concat(store.sentMsgs[convo.id] || []); };

  /* ---------- like / match ---------- */
  V.isLiked = id => store.likes.includes(id);
  V.isPassed = id => store.passes.includes(id);
  V.isMatched = id => store.matches.includes(id);
  V.like = function (id) {
    if (!store.likes.includes(id)) store.likes.push(id);
    store.passes = store.passes.filter(x => x !== id);
    let matched = false;
    if (D().likesYou.includes(id) && !store.matches.includes(id)) {
      store.matches.push(id);
      V.convoForProfile(id);
      matched = true;
    }
    V.save();
    return { matched };
  };
  V.unlike = function (id) {
    store.likes = store.likes.filter(x => x !== id);
    V.save();
  };
  V.pass = function (id) {
    if (!store.passes.includes(id)) store.passes.push(id);
    store.likes = store.likes.filter(x => x !== id);
    V.save();
  };
  V.convoForProfile = function (profileId) {
    let c = V.allConvos().find(c => c.profileId === profileId);
    if (!c) {
      c = { id: V.uid('c'), profileId, msgs: [], unread: 0 };
      store.extraConvos.push(c);
      V.save();
    }
    return c;
  };
  V.unreadCount = function () {
    return V.allConvos().reduce((n, c) => n + (store.readConvos.includes(c.id) ? 0 : (c.unread || 0)), 0);
  };

  /* ---------- avatar & pane (signature) ---------- */
  function initials(profile) {
    return (profile.names || ['?']).map(n => (n || '?')[0].toUpperCase()).join(' & ');
  }
  V.avatar = function (profile, size) {
    size = size || 44;
    return `<span class="avatar g${(profile.gradientIdx || 0) % 12}" style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.36)}px"><span style="position:relative;z-index:1">${V.esc(initials(profile))}</span></span>`;
  };
  V.pane = function (profile, opts) {
    opts = opts || {};
    const locked = opts.locked !== undefined ? opts.locked : false;
    const h = opts.h || 220;
    const names = (profile.names || []).join(' & ');
    const meta = [
      (profile.ages || []).join(' & '),
      profile.area || profile.city,
      profile.distanceMi != null && profile.id !== 'me' ? profile.distanceMi + ' mi' : '',
    ].filter(Boolean).join(' · ');
    const body = opts.bare ? '' : `
      <div class="pane-body">
        <div class="pane-name">${V.esc(names)}${profile.verified ? ` <span style="color:var(--champagne)">${V.icon('verified', 15)}</span>` : ''}</div>
        <div class="pane-meta">${V.esc(meta)}</div>
      </div>`;
    return `
      <div class="pane ${locked ? 'locked' : 'pane-open'}" style="height:${h}px">
        <div class="pane-bg g${(profile.gradientIdx || 0) % 12}"></div>
        <div class="pane-initials">${V.esc(initials(profile))}</div>
        <div class="pane-shade"></div>
        ${locked ? `<span class="pane-lock">${V.icon('lock', 11)} match to see</span>` : ''}
        ${body}
      </div>`;
  };

  /* decorative seeded door-code block (not a scannable QR) */
  V.qrSvg = function (code, size) {
    size = size || 80;
    let seed = 0;
    for (let i = 0; i < code.length; i++) seed = (seed * 31 + code.charCodeAt(i)) >>> 0;
    const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    const n = 13, cell = size / n;
    let rects = '';
    const finder = (x, y) => {
      rects += `<rect x="${x * cell}" y="${y * cell}" width="${cell * 3}" height="${cell * 3}" fill="none" stroke="#1A1410" stroke-width="${cell * 0.8}"/>`;
      rects += `<rect x="${(x + 1) * cell + cell * 0.15}" y="${(y + 1) * cell + cell * 0.15}" width="${cell * 0.7}" height="${cell * 0.7}" fill="#1A1410"/>`;
    };
    finder(0.5, 0.5); finder(n - 3.5, 0.5); finder(0.5, n - 3.5);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const inFinder = (x < 4 && y < 4) || (x > n - 5 && y < 4) || (x < 4 && y > n - 5);
      if (!inFinder && rnd() > 0.55) rects += `<rect x="${x * cell}" y="${y * cell}" width="${cell * 0.85}" height="${cell * 0.85}" fill="#1A1410"/>`;
    }
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">${rects}</svg>`;
  };

  /* ---------- sheets, toast, ask ---------- */
  const openSheets = [];
  V.sheet = function (html, opts) {
    opts = opts || {};
    const bd = document.createElement('div'); bd.className = 'sheet-backdrop';
    const sh = document.createElement('div'); sh.className = 'sheet';
    sh.innerHTML = '<div class="sheet-grab"></div>' + html;
    document.body.append(bd, sh);
    let closed = false;
    const close = () => {
      if (closed) return; closed = true;
      sh.classList.add('closing'); sh.classList.remove('open'); bd.classList.remove('open');
      setTimeout(() => { sh.remove(); bd.remove(); }, 300);
      const i = openSheets.indexOf(api); if (i >= 0) openSheets.splice(i, 1);
      if (opts.onClose) opts.onClose();
    };
    const api = { el: sh, close };
    openSheets.push(api);
    bd.addEventListener('click', close);
    requestAnimationFrame(() => requestAnimationFrame(() => { bd.classList.add('open'); sh.classList.add('open'); }));
    if (opts.onMount) opts.onMount(sh, close);
    return api;
  };
  V.closeSheets = function () { openSheets.slice().forEach(s => s.close()); };

  let toastEl = null, toastTimer = null;
  V.toast = function (msg, iconName) {
    if (toastEl) { toastEl.remove(); clearTimeout(toastTimer); }
    const t = document.createElement('div');
    t.className = 'toast';
    t.setAttribute('role', 'status');
    t.innerHTML = (iconName ? V.icon(iconName, 17) : '') + `<span>${V.esc(msg)}</span>`;
    document.body.appendChild(t);
    toastEl = t;
    requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('open')));
    toastTimer = setTimeout(() => {
      t.classList.remove('open');
      setTimeout(() => { t.remove(); if (toastEl === t) toastEl = null; }, 350);
    }, 2600);
  };

  V.ask = function (msg, opts) {
    opts = opts || {};
    return new Promise(resolve => {
      const s = V.sheet(`
        ${opts.title ? `<div class="section-title">${V.esc(opts.title)}</div>` : ''}
        <p class="muted" style="margin-bottom:22px">${V.esc(msg)}</p>
        <div class="grid-2">
          <button class="btn" data-a="no">Cancel</button>
          <button class="btn ${opts.danger ? 'btn-danger' : 'btn-rouge'}" data-a="yes">${V.esc(opts.confirm || 'Confirm')}</button>
        </div>`, {
        onMount(el, close) {
          el.querySelector('[data-a="no"]').addEventListener('click', () => { close(); resolve(false); });
          el.querySelector('[data-a="yes"]').addEventListener('click', () => { close(); resolve(true); });
        },
        onClose() { resolve(false); },
      });
    });
  };

  V.report = async function (label) {
    const ok = await V.ask(`Report this ${label}? Our hosts review every report within 24 hours.`, { confirm: 'Report', danger: true, title: 'Report' });
    if (ok) V.toast('Thank you. Our hosts are on it.', 'shield');
    return ok;
  };
  V.block = async function (profileId) {
    const p = V.profileById(profileId);
    const who = p ? p.names.join(' & ') : 'this member';
    const ok = await V.ask(`Block ${who}? They won't see you, you won't see them.`, { confirm: 'Block', danger: true, title: 'Block' });
    if (ok) {
      if (!store.blocked.includes(profileId)) store.blocked.push(profileId);
      V.save();
      V.closeSheets();
      V.toast('Blocked. You are in control here.', 'ban');
      V.refresh();
    }
    return ok;
  };

  /* Gate write actions behind onboarding, which carries the required
     community-guidelines agreement. Returns true if the member may proceed. */
  V.gate = function (msg) {
    if (store.onboarded) return true;
    V.closeSheets();
    V.toast(msg || 'Join to take part. It only takes a minute.', 'spark');
    V.go('/onboarding');
    return false;
  };

  /* ---------- shared full-profile sheet ---------- */
  V.openProfile = function (id) {
    if (id === 'me') { V.go('/profile'); return; }   // your own profile is not a prospect
    if (V.store.blocked.includes(id)) return;          // blocked members never reopen
    const p = V.profileById(id);
    if (!p) return;
    const render = () => {
      const m = V.isMatched(id);
      const liked = V.isLiked(id);
      return `
      ${V.pane(p, { h: 300 })}
      <div class="spread" style="margin-top:16px">
        <div>
          <div class="row" style="gap:8px">
            <span class="display" style="font-size:26px;font-weight:600">${V.esc(p.names.join(' & '))}</span>
            ${p.verified ? `<span class="badge-verified">${V.icon('verified', 14)} verified</span>` : ''}
          </div>
          <div class="muted small" style="margin-top:2px">${V.esc([p.type === 'couple' ? 'Couple' : 'Single', (p.ages || []).join(' & '), p.area, p.distanceMi + ' mi'].filter(Boolean).join(' · '))}</div>
        </div>
        ${V.avatar(p, 46)}
      </div>
      ${p.vibe ? `<p class="display" style="font-size:19px;font-style:italic;color:var(--champagne-bright);margin:14px 0 4px">&ldquo;${V.esc(p.vibe)}&rdquo;</p>` : ''}
      <p style="margin:12px 0 16px">${V.esc(p.bio || '')}</p>
      <div class="chiprow" style="margin-bottom:16px">${(p.tags || []).map(t => `<span class="chip">${V.esc(t)}</span>`).join('')}</div>
      ${p.boundaries ? `
        <div class="card" style="margin-bottom:16px">
          <div class="eyebrow gold" style="margin-bottom:6px">Their pace</div>
          <div style="font-size:14.5px">${V.esc(p.boundaries)}</div>
        </div>` : ''}
      <div class="list-row" style="border-top:1px solid rgba(216,178,110,.07)">
        <span style="color:var(--champagne-dim)">${V.icon(m ? 'unlock' : 'lock', 18)}</span>
        <div class="grow">
          <div class="name">${p.privateCount || 0} private photos</div>
          <div class="sub">${m ? 'You two matched.' : 'Waiting on a mutual like.'}</div>
        </div>
      </div>
      <div style="height:18px"></div>
      ${m ? `
        <button class="btn btn-rouge btn-block press" data-a="message">${V.icon('chat', 17)} Say hello</button>
      ` : liked ? `
        <div class="row" style="justify-content:center;gap:8px;color:var(--champagne-bright);padding:11px 0">
          ${V.icon('check', 16)} <span>Liked. If it comes back, you match.</span>
        </div>
        <button class="btn btn-block press" data-a="unlike">Undo like</button>
      ` : `
        <div class="grid-2">
          <button class="btn press" data-a="pass">${V.icon('x', 16)} Pass</button>
          <button class="btn btn-rouge press" data-a="like">${V.icon('heart', 16)} Like</button>
        </div>`}
      <div class="row" style="justify-content:center;gap:22px;margin-top:18px">
        <button class="chip" data-a="report">${V.icon('flag', 13)} Report</button>
        <button class="chip" data-a="block">${V.icon('ban', 13)} Block</button>
      </div>`;
    };
    const s = V.sheet(`<div data-profile-sheet>${render()}</div>`, {
      onMount(el, close) {
        el.addEventListener('click', async ev => {
          const btn = ev.target.closest('[data-a]');
          if (!btn) return;
          const a = btn.dataset.a;
          if (a === 'like') {
            if (!V.gate('Join to like and match. It only takes a minute.')) { close(); return; }
            V.haptic();
            const r = V.like(id);
            el.querySelector('[data-profile-sheet]').innerHTML = render();
            V.toast(r.matched ? "It's mutual. Say hello." : 'Liked. If it comes back, you match.', r.matched ? 'heartFill' : 'heart');
            V.refresh();
          } else if (a === 'unlike') {
            V.unlike(id);
            el.querySelector('[data-profile-sheet]').innerHTML = render();
            V.refresh();
          } else if (a === 'pass') {
            V.pass(id); close(); V.refresh();
          } else if (a === 'message') {
            const c = V.convoForProfile(id);
            close();
            V.go('/messages/' + c.id);
          } else if (a === 'report') {
            V.report('profile');
          } else if (a === 'block') {
            V.block(id);
          }
        });
      },
    });
    return s;
  };

  /* ---------- age gate (app shell) ---------- */
  const AGE_KEY = 'velvet.age18';
  function ageGate() {
    if (localStorage.getItem(AGE_KEY) === '1') return;
    const el = document.createElement('div');
    el.style.cssText = 'position:fixed;inset:0;z-index:500;background:var(--noir);display:flex;align-items:center;justify-content:center;padding:32px;text-align:center';
    el.innerHTML = `
      <div style="max-width:340px">
        <div class="wordmark" style="font-size:26px;margin-bottom:26px">VEL<span class="vk">V</span>ET</div>
        <div class="display" style="font-size:34px;margin-bottom:12px">A private club, <em>for adults.</em></div>
        <p class="muted" style="margin-bottom:28px">VELVET is an 18+ community for consenting adults in the lifestyle. By entering you confirm your age.</p>
        <button class="btn btn-gold btn-block press" data-enter>I'm 18 or older</button>
        <p class="muted small" style="margin-top:16px">Not yet? Come back when you are.</p>
      </div>`;
    document.body.appendChild(el);
    el.querySelector('[data-enter]').addEventListener('click', () => {
      localStorage.setItem(AGE_KEY, '1');
      el.style.transition = 'opacity .4s ease';
      el.style.opacity = '0';
      setTimeout(() => el.remove(), 420);
    });
  }

  /* ---------- router ---------- */
  V.go = function (path) { location.hash = '#' + (path.startsWith('/') ? path : '/' + path); };
  V.back = function () {
    if (history.length > 1 && document.referrer !== '') history.back();
    else if (history.length > 1) history.back();
    else V.go('/discover');
  };
  let current = { name: 'discover', params: { parts: [] } };
  function parse() {
    const raw = location.hash.replace(/^#\/?/, '');
    const parts = raw.split('/').filter(Boolean);
    const name = parts.shift() || 'discover';
    return { name: V.views[name] ? name : 'discover', params: { parts } };
  }
  V.refresh = function () { render(false); };
  function render(isNav) {
    const old = document.getElementById('view');
    if (!old) return;
    const view = V.views[current.name];
    if (!view) return;
    // Replace the node each render: view mount() listeners bind to #view, and
    // reusing the element would stack duplicates on every refresh.
    const viewEl = document.createElement('main');
    viewEl.id = 'view';
    viewEl.setAttribute('aria-live', 'polite');
    if (!isNav) viewEl.style.animation = 'none'; // entrance animation only on navigation
    old.replaceWith(viewEl);
    viewEl.innerHTML = view.render(current.params);
    if (isNav) { viewEl.scrollTop = 0; window.scrollTo(0, 0); }
    if (view.mount) view.mount(viewEl, current.params);
    // topbar
    const titleEl = document.getElementById('bar-title');
    if (titleEl) {
      const t = typeof view.title === 'function' ? view.title(current.params) : view.title;
      titleEl.innerHTML = t === 'VELVET'
        ? '<span class="wordmark">VEL<span class="vk">V</span>ET</span>'
        : `<span class="bar-title">${V.esc(t || '')}</span>`;
    }
    const backBtn = document.getElementById('bar-back');
    if (backBtn) backBtn.style.visibility = (current.params.parts.length > 0 || !view.tab) ? 'visible' : 'hidden';
    // tabs
    document.querySelectorAll('.tab[data-tab]').forEach(el => {
      el.classList.toggle('on', el.dataset.tab === view.tab);
    });
    const dot = document.getElementById('chat-dot');
    if (dot) dot.style.display = V.unreadCount() > 0 ? 'block' : 'none';
  }
  function onRoute() {
    V.closeSheets();
    current = parse();
    render(true);
  }
  V.boot = function () {
    ageGate();
    if (!location.hash) location.hash = '#/discover';
    window.addEventListener('hashchange', onRoute);
    onRoute();
  };
})();

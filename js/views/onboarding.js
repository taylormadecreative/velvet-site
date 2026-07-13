/* VELVET view: onboarding — the membership request flow. Six steps, warm and unhurried. */
(function () {
  const V = window.VELVET;

  const TOTAL = 6;

  /* module draft state: survives V.refresh() between steps */
  let step = 1;
  const draft = {
    type: 'couple',
    names: ['', ''],
    dob: ['', ''],
    city: 'Dallas',
    area: '',
    vibe: '',
    bio: '',
    tags: [],
    boundaries: '',
    discreet: false,
    agreed: false,
    gradientIdx: Math.floor(Math.random() * 12),
  };

  function partySize() { return draft.type === 'couple' ? 2 : 1; }

  /* age from a YYYY-MM-DD date of birth, accounting for month and day */
  function ageFromDob(dob) {
    if (!dob) return NaN;
    const d = new Date(dob + 'T00:00:00');
    if (isNaN(d.getTime())) return NaN;
    const now = new Date();
    let age = now.getFullYear() - d.getFullYear();
    const m = now.getMonth() - d.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < d.getDate())) age--;
    return age;
  }

  function buildProfile() {
    const n = partySize();
    const dob = draft.dob.slice(0, n);
    return {
      id: 'me',
      type: draft.type,
      names: draft.names.slice(0, n).map(s => s.trim() || 'Guest'),
      ages: dob.map(d => { const a = ageFromDob(d); return Number.isFinite(a) ? a : 21; }),
      dob: dob.slice(),
      city: draft.city.trim() || 'Dallas',
      area: draft.area.trim() || draft.city.trim() || 'Dallas',
      distanceMi: 0,
      vibe: draft.vibe.trim(),
      bio: draft.bio.trim(),
      tags: draft.tags.slice(),
      boundaries: draft.boundaries.trim(),
      verified: false,
      host: false,
      gradientIdx: draft.gradientIdx,
      photoCount: 0,
      privateCount: 0,
      discreet: draft.discreet,
      lastActive: new Date().toISOString(),
    };
  }

  /* ---------- pieces ---------- */

  function bars() {
    let b = '';
    for (let i = 1; i <= TOTAL; i++) b += `<div class="wizard-bar${i <= step ? ' on' : ''}"></div>`;
    return `<div class="wizard-bars" aria-hidden="true">${b}</div>`;
  }

  function head(eyebrow, title, gold) {
    return `
      <div class="eyebrow${gold ? ' gold' : ''}" style="margin-bottom:6px">${eyebrow}</div>
      <h1 class="display" style="font-size:31px;margin-bottom:10px">${title}</h1>`;
  }

  function footer() {
    return `
      <div class="grid-2" style="margin-top:26px">
        <button class="btn press" data-ob-back>Back</button>
        <button class="btn btn-rouge press" data-ob-next>Continue</button>
      </div>`;
  }

  /* ---------- steps ---------- */

  function step1() {
    return `
      ${head('Request membership', 'Come as <em>you are.</em>', true)}
      <p class="muted" style="margin-bottom:24px">Two minutes, six questions. Your full profile shows to every member from day one.</p>
      <div class="field">
        <label>Who's joining</label>
        <div class="seg" role="group" aria-label="Who's joining">
          <button class="press${draft.type === 'couple' ? ' on' : ''}" data-ob-type="couple">We're a couple</button>
          <button class="press${draft.type === 'single' ? ' on' : ''}" data-ob-type="single">It's just me</button>
        </div>
      </div>
      ${footer()}
      <div class="center" style="margin-top:20px">
        <a class="muted small press" href="#/discover" style="display:inline-block;padding:4px 2px;border-bottom:1px solid var(--hairline)">Explore the club first</a>
      </div>`;
  }

  function step2() {
    const couple = draft.type === 'couple';
    const today = new Date().toISOString().slice(0, 10);
    const nameInput = i => `<input class="input" data-ob="name" data-i="${i}" value="${V.esc(draft.names[i])}" placeholder="${i === 0 ? 'Jules' : 'Nia'}" autocomplete="off">`;
    const dobLabel = i => (i === 0 ? 'Date of birth' : "Partner's date of birth");
    const dobField = i => `
      <div class="field" style="margin-bottom:0">
        <label>${dobLabel(i)}</label>
        <input class="input" type="date" max="${today}" data-ob="dob" data-i="${i}" value="${V.esc(draft.dob[i])}" aria-label="${dobLabel(i)}">
      </div>`;
    return `
      ${head('Step 2 of 6', couple ? 'Introduce <em>yourselves.</em>' : 'Introduce <em>yourself.</em>')}
      <div class="field">
        <label>${couple ? 'Your names' : 'Your name'}</label>
        ${couple ? `<div class="grid-2">${nameInput(0)}${nameInput(1)}</div>` : nameInput(0)}
        <span class="hint">First names or scene names. Real IDs stay at the door, where they belong.</span>
      </div>
      <div class="field">
        ${couple ? `<div class="grid-2">${dobField(0)}${dobField(1)}</div>` : dobField(0)}
        <span class="hint">18+ only. We check the date, not just a number.</span>
      </div>
      ${footer()}`;
  }

  function step3() {
    const couple = draft.type === 'couple';
    return `
      ${head('Step 3 of 6', 'Set the <em>scene.</em>')}
      <div class="grid-2">
        <div class="field">
          <label>City</label>
          <input class="input" data-ob="city" value="${V.esc(draft.city)}" placeholder="Dallas" autocomplete="off">
        </div>
        <div class="field">
          <label>Neighborhood</label>
          <input class="input" data-ob="area" value="${V.esc(draft.area)}" placeholder="Deep Ellum" autocomplete="off">
        </div>
      </div>
      <div class="field">
        <label>Your vibe, one line</label>
        <input class="input" data-ob="vibe" maxlength="60" value="${V.esc(draft.vibe)}" placeholder="The couple your favorite couple warned you about." autocomplete="off">
        <div class="spread">
          <span class="hint">Short and true beats clever.</span>
          <span class="hint" data-ob-count>${draft.vibe.length} / 60</span>
        </div>
      </div>
      <div class="field">
        <label>${couple ? 'About you two' : 'About you'}</label>
        <textarea class="textarea" data-ob="bio" placeholder="Tell the room something true. How you found your way here, what a good night looks like, the question you wish more people would ask.">${V.esc(draft.bio)}</textarea>
      </div>
      ${footer()}`;
  }

  function step4() {
    const tags = (V.data && V.data.tags) || [];
    const n = draft.tags.length;
    return `
      ${head('Step 4 of 6', 'What you&#39;re <em>into.</em>')}
      <p class="muted" style="margin-bottom:18px">Pick what pulls you in. Two minimum, the room reads these first.</p>
      <div class="chiprow stagger">
        ${tags.map(t => `<button class="chip press${draft.tags.includes(t) ? ' chip-on' : ''}" data-ob-tag="${V.esc(t)}">${V.esc(t)}</button>`).join('')}
      </div>
      <div class="small muted" style="margin-top:14px" data-ob-tagcount>${n === 0 ? 'Nothing picked yet' : n + ' picked'}</div>
      ${footer()}`;
  }

  function step5() {
    return `
      ${head('Step 5 of 6', 'Your pace, <em>your rules.</em>')}
      <div class="field">
        <label>Your pace</label>
        <textarea class="textarea" data-ob="boundaries" placeholder="Drinks first, always. We decide together and we never rush.">${V.esc(draft.boundaries)}</textarea>
        <span class="hint">In your words. This shows on your profile and people here actually read it.</span>
      </div>
      <div class="card">
        <div class="row" style="align-items:flex-start">
          <span style="color:var(--champagne);margin-top:2px">${V.icon('camera', 18)}</span>
          <div>
            <div class="eyebrow gold" style="margin-bottom:4px">Photo rules</div>
            <p class="small" style="color:var(--mauve)">When photo uploads open: fully clothed in public photos. No nudity anywhere, including private albums.</p>
          </div>
        </div>
      </div>
      ${footer()}`;
  }

  function step6() {
    const p = buildProfile();
    const rules = [
      'Consent first. Ask every time.',
      '18+ only. No exceptions, no favors.',
      'Discretion is mutual. Protect each other like we protect you.',
      'Report tools are two taps away. Use them.',
    ];
    return `
      ${head('Step 6 of 6', 'The <em>agreement.</em>')}
      <div class="eyebrow gold" style="margin-bottom:10px">Your profile</div>
      ${V.pane(p, { h: 220, locked: false })}
      ${p.vibe ? `<p class="display" style="font-size:18px;font-style:italic;color:var(--champagne-bright);margin:12px 0 0">&ldquo;${V.esc(p.vibe)}&rdquo;</p>` : ''}
      ${p.tags.length ? `<div class="chiprow" style="margin-top:12px">${p.tags.map(t => `<span class="chip">${V.esc(t)}</span>`).join('')}</div>` : ''}
      <p class="muted small" style="margin-top:10px">Shown in full to every member. What they see is exactly this.</p>
      <div class="divider-rope"><span class="eyebrow">one last thing</span></div>
      <div class="card">
        <div class="row" style="margin-bottom:10px">
          <span style="color:var(--champagne)">${V.icon('shield', 18)}</span>
          <span class="eyebrow gold">The house rules</span>
        </div>
        <div class="stagger">
          ${rules.map(line => `
            <div class="row" style="align-items:flex-start;padding:6px 0">
              <span style="color:var(--champagne-dim);flex-shrink:0;margin-top:3px">${V.icon('check', 15)}</span>
              <span class="small">${line}</span>
            </div>`).join('')}
        </div>
        <div class="spread" style="margin-top:14px;padding-top:14px;border-top:1px solid var(--hairline-soft)">
          <span class="small">I agree to the <a class="gold-text press" href="#/profile/guidelines" style="text-decoration:underline;text-underline-offset:3px">community guidelines</a></span>
          <button class="toggle press${draft.agreed ? ' on' : ''}" data-ob-agree role="switch" aria-checked="${draft.agreed}" aria-label="I agree to the community guidelines"></button>
        </div>
      </div>
      <button class="btn btn-gold btn-block press" data-ob-join style="margin-top:24px">Take my place inside</button>
      <button class="btn btn-ghost btn-block press" data-ob-back style="margin-top:10px">Back</button>`;
  }

  const STEPS = [step1, step2, step3, step4, step5, step6];

  /* ---------- flow control ---------- */

  function goStep(n) {
    step = Math.min(TOTAL, Math.max(1, n));
    V.haptic();
    V.refresh();
    window.scrollTo(0, 0);
  }

  function next() {
    if (step === 2) {
      const n = partySize();
      for (let i = 0; i < n; i++) {
        if (!draft.names[i].trim()) { V.toast('Add a name for everyone joining.', 'edit'); return; }
      }
      for (let i = 0; i < n; i++) {
        const a = ageFromDob(draft.dob[i]);
        if (!Number.isFinite(a) || a < 18) { V.toast('VELVET is an 18+ club.', 'lock'); return; }
        if (a > 120) { V.toast('Check the dates, something looks off.', 'info'); return; }
      }
    }
    if (step === 3 && !draft.city.trim()) {
      V.toast('Tell us your city, nights here stay local.', 'pin');
      return;
    }
    if (step === 4 && draft.tags.length < 2) {
      V.toast('Pick at least two, it helps the room find you.', 'spark');
      return;
    }
    goStep(step + 1);
  }

  function back() {
    if (step === 1) { V.back(); return; }
    goStep(step - 1);
  }

  function complete() {
    if (!draft.agreed) {
      V.toast('The guidelines need your yes first.', 'shield');
      return;
    }
    Object.assign(V.store.me, buildProfile());
    V.store.onboarded = true;
    V.save();
    step = 1;
    V.toast('Welcome to VELVET. The room is yours.', 'spark');
    V.go('/discover');
  }

  /* ---------- delegated handlers (bound once, survive refreshes) ---------- */

  function onInput(ev) {
    const f = ev.target.closest('[data-ob]');
    if (!f) return;
    const k = f.dataset.ob;
    if (k === 'name') draft.names[+f.dataset.i] = f.value;
    else if (k === 'dob') draft.dob[+f.dataset.i] = f.value;
    else if (Object.prototype.hasOwnProperty.call(draft, k)) draft[k] = f.value;
    if (k === 'vibe') {
      const c = document.querySelector('[data-ob-count]');
      if (c) c.textContent = f.value.length + ' / 60';
    }
  }

  function onClick(ev) {
    const typeBtn = ev.target.closest('[data-ob-type]');
    if (typeBtn) { draft.type = typeBtn.dataset.obType; V.refresh(); return; }
    const tagBtn = ev.target.closest('[data-ob-tag]');
    if (tagBtn) {
      const t = tagBtn.dataset.obTag;
      const i = draft.tags.indexOf(t);
      if (i >= 0) draft.tags.splice(i, 1); else draft.tags.push(t);
      tagBtn.classList.toggle('chip-on', i < 0);
      const c = document.querySelector('[data-ob-tagcount]');
      if (c) c.textContent = draft.tags.length === 0 ? 'Nothing picked yet' : draft.tags.length + ' picked';
      return;
    }
    if (ev.target.closest('[data-ob-agree]')) { draft.agreed = !draft.agreed; V.refresh(); return; }
    if (ev.target.closest('[data-ob-back]')) { back(); return; }
    if (ev.target.closest('[data-ob-next]')) { next(); return; }
    if (ev.target.closest('[data-ob-join]')) { complete(); return; }
  }

  /* ---------- view ---------- */

  V.views.onboarding = {
    title: 'Join',
    tab: null,
    render() {
      return `
        ${bars()}
        ${STEPS[step - 1]()}`;
    },
    mount(root) {
      /* the #view element persists across refreshes; bind delegation exactly once */
      if (root.dataset.obBound) return;
      root.dataset.obBound = '1';
      root.addEventListener('input', onInput);
      root.addEventListener('click', onClick);
    },
  };
})();

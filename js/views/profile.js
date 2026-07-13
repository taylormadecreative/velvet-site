/* VELVET view: profile — you, edit, privacy, guidelines. Contract: DESIGN.md §5 + §7. */
(function () {
  const V = window.VELVET;

  /* working copy for the edit form; rebuilt on every navigation into /profile/edit */
  let draft = null;

  /* ---------- root: your card ---------- */
  function renderRoot() {
    draft = null;
    const me = V.me();
    const typeLabel = me.type === 'couple' ? 'Couple' : 'Single';
    const metaLine = [typeLabel, (me.ages || []).join(' & '), me.area || me.city]
      .filter(Boolean).join(' · ');
    const matches = (V.store.matches || []).filter(id => !(V.store.blocked || []).includes(id)).length;
    const passes = (V.store.tickets || []).length;
    const circles = (V.store.joinedGroups || []).length;

    const invite = V.store.onboarded ? '' : `
      <div class="card" style="margin-top:20px">
        <div class="eyebrow gold" style="margin-bottom:6px">Welcome in</div>
        <p style="margin-bottom:14px">This is the demo profile. Make it yours.</p>
        <button class="btn btn-gold btn-block press" data-a="onboard">Set up your profile</button>
      </div>`;

    const menuLinks = [
      ['edit', 'Edit profile', '#/profile/edit'],
      ['eyeOff', 'Privacy & discretion', '#/profile/privacy'],
      ['ticket', 'My passes', '#/events/mine'],
      ['shield', 'Community guidelines', '#/profile/guidelines'],
    ].map(([ic, label, href]) => `
      <a class="list-row press" href="${href}">
        <span style="color:var(--champagne-dim)">${V.icon(ic, 18)}</span>
        <div class="grow"><div class="name">${label}</div></div>
        <span style="color:var(--mauve-dim)">${V.icon('chevronR', 16)}</span>
      </a>`).join('');

    return `
      ${V.pane(me, { h: 280 })}
      <div style="margin-top:16px">
        <div class="row" style="gap:8px">
          <span class="display" style="font-size:27px;font-weight:600">${V.esc((me.names || []).join(' & '))}</span>
          ${me.verified ? `<span class="badge-verified">${V.icon('verified', 14)} verified</span>` : ''}
        </div>
        <div class="muted small" style="margin-top:2px">${V.esc(metaLine)}</div>
      </div>
      ${me.vibe ? `<p class="display" style="font-size:19px;font-style:italic;color:var(--champagne-bright);margin:14px 0 4px">&ldquo;${V.esc(me.vibe)}&rdquo;</p>` : ''}
      ${me.bio ? `<p style="margin:12px 0 16px">${V.esc(me.bio)}</p>` : ''}
      <div class="chiprow" style="margin-bottom:16px">
        ${(me.tags || []).map(t => `<span class="chip">${V.esc(t)}</span>`).join('')}
      </div>
      ${me.boundaries ? `
        <div class="card">
          <div class="eyebrow gold" style="margin-bottom:6px">Your pace</div>
          <div style="font-size:14.5px">${V.esc(me.boundaries)}</div>
        </div>` : ''}
      ${invite}
      <div class="card" style="margin-top:20px;display:grid;grid-template-columns:repeat(3,1fr);text-align:center">
        <div class="stat" style="align-items:center"><span class="stat-n">${matches}</span><span class="stat-l">Matches</span></div>
        <div class="stat" style="align-items:center"><span class="stat-n">${passes}</span><span class="stat-l">Passes</span></div>
        <div class="stat" style="align-items:center"><span class="stat-n">${circles}</span><span class="stat-l">Circles</span></div>
      </div>
      <div class="stagger" style="margin-top:14px">
        ${menuLinks}
        <button class="list-row press" data-a="support" style="width:100%">
          <span style="color:var(--champagne-dim)">${V.icon('chat', 18)}</span>
          <div class="grow" style="text-align:left"><div class="name">Support</div></div>
          <span style="color:var(--mauve-dim)">${V.icon('chevronR', 16)}</span>
        </button>
        <button class="list-row press" data-a="delete" style="width:100%;border-bottom:none">
          <span style="color:var(--danger)">${V.icon('x', 18)}</span>
          <div class="grow" style="text-align:left"><div class="name" style="color:var(--danger)">Delete account</div></div>
        </button>
      </div>
      <div class="center small" style="color:var(--mauve-dim);margin-top:26px;letter-spacing:.08em">VELVET · 18+ · Coast to coast</div>
    `;
  }

  /* ---------- edit ---------- */
  function renderEdit() {
    draft = JSON.parse(JSON.stringify(V.store.me));
    draft.names = draft.names || [];
    draft.ages = draft.ages || [];
    draft.tags = draft.tags || [];
    const count = draft.type === 'couple' ? 2 : 1;

    const nameFields = Array.from({ length: count }, (_, i) => `
      <div class="field">
        <label>${count === 2 ? (i === 0 ? 'Your name' : 'Partner&#39;s name') : 'Your name'}</label>
        <input class="input" data-name="${i}" value="${V.esc(draft.names[i] || '')}" maxlength="24" autocomplete="off">
      </div>`).join('');

    const ageFields = Array.from({ length: count }, (_, i) => `
      <div class="field">
        <label>${count === 2 ? (i === 0 ? 'Your age' : 'Partner&#39;s age') : 'Your age'}</label>
        <input class="input" type="number" min="21" max="99" inputmode="numeric" data-age="${i}" value="${V.esc(draft.ages[i] != null ? draft.ages[i] : '')}">
      </div>`).join('');

    return `
      <div class="eyebrow gold" style="margin-bottom:4px">Your profile</div>
      <h1 class="display" style="font-size:30px;margin-bottom:20px">Say it <em>your way.</em></h1>
      <form data-editform novalidate>
        ${nameFields}
        <div class="${count === 2 ? 'grid-2' : ''}">${ageFields}</div>
        <div class="field">
          <label>Area</label>
          <input class="input" data-field="area" value="${V.esc(draft.area || '')}" maxlength="32" placeholder="Deep Ellum" autocomplete="off">
          <div class="hint">Your neighborhood, never your address.</div>
        </div>
        <div class="field">
          <label style="display:flex;justify-content:space-between;align-items:baseline"><span>Vibe</span><span data-vibe-count style="letter-spacing:.02em">${(draft.vibe || '').length}/60</span></label>
          <input class="input" data-field="vibe" maxlength="60" value="${V.esc(draft.vibe || '')}" placeholder="One line that sounds like you" autocomplete="off">
        </div>
        <div class="field">
          <label>About you</label>
          <textarea class="textarea" data-field="bio" maxlength="400" placeholder="Who you are, what you're looking for, how you like a night to go.">${V.esc(draft.bio || '')}</textarea>
        </div>
        <div class="field">
          <label>Into</label>
          <div class="chiprow" data-tagrow>
            ${(V.data.tags || []).map(t => `<button type="button" class="chip press ${draft.tags.includes(t) ? 'chip-on' : ''}" data-tag="${V.esc(t)}">${V.esc(t)}</button>`).join('')}
          </div>
          <div class="hint">Pick at least one.</div>
        </div>
        <div class="field">
          <label>Your pace</label>
          <textarea class="textarea" data-field="boundaries" maxlength="220" placeholder="Your boundaries, in your words. They lead every conversation.">${V.esc(draft.boundaries || '')}</textarea>
        </div>
        <div class="card" style="margin-bottom:20px">
          <div class="row" style="align-items:flex-start">
            <span style="color:var(--champagne-dim);flex-shrink:0;margin-top:2px">${V.icon('camera', 20)}</span>
            <p class="small" style="color:var(--mauve)">Photos upload when VELVET goes live. Public photos: fully clothed. No nudity anywhere, including private albums.</p>
          </div>
        </div>
        <button type="submit" class="btn btn-rouge btn-block press">Save profile</button>
      </form>
    `;
  }

  function saveEdit() {
    if (!draft) return;
    const count = draft.type === 'couple' ? 2 : 1;
    const names = (draft.names || []).slice(0, count).map(n => String(n || '').trim());
    while (names.length < count) names.push('');
    if (names.some(n => !n)) { V.toast('Add your name.'); return; }
    const ages = (draft.ages || []).slice(0, count).map(a => parseInt(a, 10));
    while (ages.length < count) ages.push(NaN);
    if (ages.some(a => !Number.isFinite(a) || a < 21 || a > 99)) { V.toast('Enter an age from 21 to 99.'); return; }
    const tags = (draft.tags || []).filter(t => (V.data.tags || []).includes(t));
    if (!tags.length) { V.toast('Pick at least one tag.'); return; }
    draft.names = names;
    draft.ages = ages;
    draft.tags = tags;
    draft.vibe = String(draft.vibe || '').trim().slice(0, 60);
    draft.area = String(draft.area || '').trim() || draft.city || 'Dallas';
    draft.bio = String(draft.bio || '').trim();
    draft.boundaries = String(draft.boundaries || '').trim();
    Object.assign(V.store.me, draft);
    V.save();
    draft = null;
    V.toast('Profile saved.', 'check');
    V.go('/profile');
  }

  /* ---------- privacy ---------- */
  function privacyState(key) {
    const me = V.store.me;
    if (key === 'hideDistance') return !!me.hideDistance;
    return me[key] !== false; /* readReceipts defaults on */
  }

  function renderPrivacy() {
    draft = null;
    const rows = [
      ['hideDistance', 'Hide distance', 'Show your area, never the miles.'],
      ['readReceipts', 'Read receipts', 'Matches can see when you have read them.'],
    ].map(([key, name, sub]) => {
      const on = privacyState(key);
      return `
        <div class="list-row press" data-t="${key}" role="switch" aria-checked="${on}" tabindex="0" style="cursor:pointer">
          <div class="grow">
            <div class="name">${name}</div>
            <div class="sub" style="white-space:normal">${sub}</div>
          </div>
          <span class="toggle ${on ? 'on' : ''}" aria-hidden="true"></span>
        </div>`;
    }).join('');

    return `
      <div class="eyebrow gold" style="margin-bottom:4px">Privacy & discretion</div>
      <h1 class="display" style="font-size:30px;margin-bottom:8px">Quiet, <em>by design.</em></h1>
      <div class="stagger">${rows}</div>
      <div class="card" style="margin-top:22px">
        <div class="row" style="margin-bottom:10px">
          <span style="color:var(--champagne)">${V.icon('shield', 18)}</span>
          <div class="name" style="font-weight:400">What discretion means here</div>
        </div>
        ${[
          'Your full profile shows to members inside the club, never to the public.',
          'Event addresses stay hidden until you hold a pass.',
          'No screenshots is the culture, and report tools are always two taps away.',
        ].map(line => `
          <div class="row" style="align-items:flex-start;padding:5px 0">
            <span style="color:var(--champagne-dim);flex-shrink:0;margin-top:3px">${V.icon('check', 13)}</span>
            <span class="small" style="color:var(--mauve)">${line}</span>
          </div>`).join('')}
      </div>
    `;
  }

  function flipToggle(row) {
    const key = row.dataset.t;
    const next = !privacyState(key);
    V.store.me[key] = next;
    V.save();
    V.haptic();
    row.setAttribute('aria-checked', String(next));
    const tg = row.querySelector('.toggle');
    if (tg) tg.classList.toggle('on', next);
  }

  /* ---------- guidelines ---------- */
  function renderGuidelines() {
    draft = null;
    const secs = [
      ['Consent', 'Ask every time. No means no, once. An enthusiastic yes is the only invitation that counts, and it can be taken back at any moment, no explanation owed.'],
      ['Age', 'VELVET is 18+ only. Every member, every plus-one, every event. IDs are checked at the door and there are no exceptions.'],
      ['Photos', 'Public photos are fully clothed. No nudity anywhere on VELVET, including private albums. Leave something to the imagination, that is the whole art.'],
      ['Discretion', 'What happens at VELVET stays at VELVET. No screenshots, no names in group chats, no outing anyone, anywhere, ever.'],
      ['Respect', 'Harassment is one strike. Pressure after a no, guilt trips, and unwanted messages all count. There is no second strike.'],
      ['Safety', 'Report and block are always two taps away, on every profile, post, and event. Our hosts review every report within 24 hours and act on what they find.'],
      ['Hosts', 'Hosts vet their lists, post house rules, staff their doors, and answer for their rooms. If a host lets the standard slip, the event comes down.'],
    ];
    return `
      <style>
        .gl-sec { display:flex; gap:16px; padding:18px 0; border-bottom:1px solid var(--hairline-soft); }
        .gl-sec:last-child { border-bottom:none; }
        .gl-num { font-size:30px; font-style:italic; color:var(--champagne-dim); line-height:1.1; min-width:44px; }
        .gl-sec p { font-size:14.5px; margin-top:2px; }
      </style>
      <div class="eyebrow gold" style="margin-bottom:4px">Community guidelines</div>
      <h1 class="display" style="font-size:34px;margin-bottom:10px">The <em>house rules.</em></h1>
      <p class="muted" style="margin-bottom:8px">Seven rules, kept warmly and enforced firmly. Every member agrees to them, every host answers for them.</p>
      <div class="stagger">
        ${secs.map(([label, body], i) => `
          <div class="gl-sec">
            <div class="gl-num display">${String(i + 1).padStart(2, '0')}</div>
            <div>
              <div class="eyebrow gold" style="margin-bottom:4px">${label}</div>
              <p>${body}</p>
            </div>
          </div>`).join('')}
      </div>
      <div class="card center" style="margin-top:22px">
        <div style="display:flex;justify-content:center;color:var(--champagne);margin-bottom:10px">${V.icon('flag', 24)}</div>
        <div class="display" style="font-size:22px;margin-bottom:6px">See something? Say something.</div>
        <p class="muted small" style="max-width:34ch;margin:0 auto 16px">Every report reaches a human host and is reviewed within 24 hours.</p>
        <button class="btn btn-block press" data-a="concern">${V.icon('flag', 15)} Report a concern</button>
      </div>
    `;
  }

  /* ---------- support sheet ---------- */
  function openSupportSheet() {
    V.sheet(`
      <div class="eyebrow gold" style="margin-bottom:6px">Support</div>
      <div class="section-title">At <em>your service.</em></div>
      <p class="muted" style="margin-bottom:18px">Verification, passes, billing, or anything in between. Write to us and a real host replies.</p>
      <div class="card" style="margin-bottom:18px">
        <div class="row">
          <span style="color:var(--champagne)">${V.icon('send', 18)}</span>
          <div>
            <div style="font-weight:400">concierge@velvet.club</div>
            <div class="muted small">We answer within a day.</div>
          </div>
        </div>
      </div>
      <a class="btn btn-gold btn-block press" href="mailto:concierge@velvet.club">Email the concierge</a>
    `);
  }

  /* ---------- delete account ---------- */
  async function deleteAccount() {
    const ok = await V.ask('Delete your account and erase everything on this device?', { confirm: 'Delete account', danger: true });
    if (!ok) return;
    /* Scoped wipe: this origin is shared, so only remove VELVET's own keys. */
    try {
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const key = localStorage.key(i);
        if (key && key.indexOf('velvet.') === 0) localStorage.removeItem(key);
      }
    } catch (e) {}
    location.href = 'index.html';
  }

  /* ---------- view ---------- */
  V.views.profile = {
    title(params) {
      const sub = (params.parts || [])[0];
      if (sub === 'edit') return 'Edit profile';
      if (sub === 'privacy') return 'Settings';
      if (sub === 'guidelines') return 'Guidelines';
      return 'You';
    },
    tab: null,
    render(params) {
      const sub = (params.parts || [])[0];
      if (sub === 'edit') return renderEdit();
      if (sub === 'privacy') return renderPrivacy();
      if (sub === 'guidelines') return renderGuidelines();
      return renderRoot();
    },
    mount(root, params) {
      const sub = (params.parts || [])[0] || '';

      root.addEventListener('click', ev => {
        const act = ev.target.closest('[data-a]');
        if (act) {
          const a = act.dataset.a;
          if (a === 'onboard') { V.go('/onboarding'); return; }
          if (a === 'support') { openSupportSheet(); return; }
          if (a === 'delete') { deleteAccount(); return; }
          if (a === 'concern') { V.report('concern'); return; }
        }
        const trow = ev.target.closest('[data-t]');
        if (trow) { flipToggle(trow); return; }
        const tag = ev.target.closest('[data-tag]');
        if (tag && draft) {
          const t = tag.dataset.tag;
          const i = draft.tags.indexOf(t);
          if (i >= 0) draft.tags.splice(i, 1); else draft.tags.push(t);
          tag.classList.toggle('chip-on', i < 0);
        }
      });

      if (sub === 'privacy') {
        root.addEventListener('keydown', ev => {
          if (ev.key !== 'Enter' && ev.key !== ' ') return;
          const trow = ev.target.closest('[data-t]');
          if (trow) { ev.preventDefault(); flipToggle(trow); }
        });
      }

      if (sub === 'edit') {
        root.addEventListener('input', ev => {
          if (!draft) return;
          const t = ev.target;
          if (t.hasAttribute('data-name')) { draft.names[+t.dataset.name] = t.value; return; }
          if (t.hasAttribute('data-age')) { draft.ages[+t.dataset.age] = t.value; return; }
          if (t.hasAttribute('data-field')) {
            draft[t.dataset.field] = t.value;
            if (t.dataset.field === 'vibe') {
              const c = root.querySelector('[data-vibe-count]');
              if (c) c.textContent = t.value.length + '/60';
            }
          }
        });
        const form = root.querySelector('[data-editform]');
        if (form) form.addEventListener('submit', ev => { ev.preventDefault(); saveEdit(); });
      }
    },
  };
})();

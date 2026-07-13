/* VELVET view: host — my hosted events + the create-an-event wizard. */
(function () {
  const V = window.VELVET;

  /* ---------- wizard draft (module-level, reset after publish) ---------- */
  const DEFAULT_RULES = '18+ with ID, no exceptions\nAsk before you touch, every time\nNo phones on the floor';
  const KINDS = [
    ['club', 'Club night'],
    ['hotel', 'Hotel takeover'],
    ['private', 'House party'],
    ['rooftop', 'Rooftop social'],
    ['pool', 'Pool social'],
  ];
  const blankTier = () => ({ name: '', price: '', note: '', qty: '' });
  const newDraft = () => ({
    step: 1,
    title: '', tag: '', desc: '', kind: 'club',
    venueName: '', area: '', date: '', start: '', end: '', dress: '',
    tiers: [blankTier()],
    rules: DEFAULT_RULES,
    agree: false,
  });
  let draft = newDraft();

  function todayStr() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function kindLabel(k) {
    const hit = KINDS.find(([key]) => key === k);
    return hit ? hit[1] : 'Club night';
  }
  function ruleLines() {
    return draft.rules.split('\n').map(s => s.trim()).filter(Boolean);
  }

  /* ---------- validation (first problem per step) ---------- */
  function validate(step) {
    if (step === 1) {
      if (!draft.title.trim()) return 'Give your night a name.';
      if (!draft.tag.trim()) return 'Add a one-line tagline.';
      if (!draft.desc.trim()) return 'Tell them what the night is.';
    }
    if (step === 2) {
      if (!draft.venueName.trim()) return 'Name the venue.';
      if (!draft.area.trim()) return 'Add the area or neighborhood.';
      if (!draft.date) return 'Pick a date.';
      if (draft.date < todayStr()) return "Pick a date that hasn't passed.";
      if (!draft.start) return 'Set a start time.';
      if (!draft.end) return 'Set an end time.';
    }
    if (step === 3) {
      for (const t of draft.tiers) {
        if (!t.name.trim()) return 'Name every ticket tier.';
        const price = parseFloat(t.price);
        if (t.price === '' || isNaN(price) || price < 0) return 'Set a price for every tier, $0 is fine.';
        const qty = parseInt(t.qty, 10);
        if (isNaN(qty) || qty < 1) return 'Give every tier a ticket quantity.';
      }
    }
    if (step === 4) {
      if (!ruleLines().length) return 'Add at least one house rule.';
      if (!draft.agree) return 'Agree to the host standards to publish.';
    }
    return '';
  }

  /* ---------- publish ---------- */
  function publish() {
    if (!V.gate('Join to host and sell tickets. It only takes a minute.')) return;
    for (let s = 1; s <= 4; s++) {
      const err = validate(s);
      if (err) {
        if (draft.step !== s) { draft.step = s; V.refresh(); }
        V.toast(err);
        return;
      }
    }
    const tiers = draft.tiers.map((t, i) => {
      const qty = parseInt(t.qty, 10);
      return {
        id: 't' + (i + 1),
        name: t.name.trim(),
        price: Math.round((parseFloat(t.price) || 0) * 100) / 100,
        note: t.note.trim(),
        left: qty,
      };
    });
    const ev = {
      id: V.uid('ev'),
      title: draft.title.trim(),
      tag: draft.tag.trim(),
      hostId: 'me',
      venue: { kind: draft.kind, name: draft.venueName.trim(), area: draft.area.trim() },
      date: draft.date, start: draft.start, end: draft.end,
      gradientIdx: Math.floor(Math.random() * 12),
      featured: false,
      desc: draft.desc.trim(),
      dress: draft.dress.trim() || 'Come as you are.',
      perks: [],
      rules: ruleLines(),
      tiers,
      goingIds: [], interested: 0,
    };
    V.store.hostedEvents.push(ev);
    V.save();
    V.haptic();
    draft = newDraft();
    V.toast('Your event is live.', 'glass');
    V.go('/events/' + ev.id);
  }

  /* ---------- root: intro or my events ---------- */
  function valueRow(icon, text) {
    return `
      <div class="list-row">
        <span style="color:var(--champagne-dim)">${V.icon(icon, 20)}</span>
        <div class="grow"><div class="name">${V.esc(text)}</div></div>
      </div>`;
  }

  function intro() {
    return `
      <div style="padding-top:8px">
        <div class="eyebrow gold" style="margin-bottom:8px">Become a host</div>
        <h1 class="display" style="font-size:36px;margin-bottom:10px">Throw the night <em>they talk about.</em></h1>
        <p class="muted" style="max-width:36ch">The best rooms in this club are member-thrown. Set the tone, work the door, keep the take.</p>
      </div>
      <div class="stagger" style="margin:16px 0 4px">
        ${valueRow('glass', 'Your party, your rules, your door list')}
        ${valueRow('ticket', 'Sell tiered tickets, payouts weekly')}
        ${valueRow('shield', 'Host tools: vetting, check-in, incident support')}
      </div>
      <button class="btn btn-gold btn-block press" data-start style="margin-top:22px">Start hosting</button>
      <p class="muted small center" style="margin-top:14px">Hosts agree to the host standards in our guidelines.</p>`;
  }

  function myEvents() {
    const mine = V.store.hostedEvents;
    return `
      <div style="margin-bottom:6px">
        <div class="eyebrow gold" style="margin-bottom:4px">Your events</div>
        <h1 class="display" style="font-size:30px">The nights <em>you run.</em></h1>
      </div>
      <div class="stagger" style="margin-top:10px">
        ${mine.map(e => `
          <a class="list-row press" href="#/events/${V.esc(e.id)}">
            <span class="g${(e.gradientIdx || 0) % 12}" style="width:46px;height:46px;border-radius:12px;flex-shrink:0;border:1px solid var(--hairline-soft)"></span>
            <div class="grow">
              <div class="name">${V.esc(e.title)}</div>
              <div class="sub">${V.esc(V.fmtDate(e.date) + ' · ' + e.venue.name)}</div>
            </div>
            <span class="badge-gold">live</span>
            <span style="color:var(--mauve-dim)">${V.icon('chevronR', 16)}</span>
          </a>`).join('')}
      </div>
      <button class="btn btn-gold btn-block press" data-start style="margin-top:22px">Host a new event</button>`;
  }

  /* ---------- wizard steps ---------- */
  function step1() {
    return `
      <div class="field">
        <label>Event title</label>
        <input class="input" data-f="title" value="${V.esc(draft.title)}" maxlength="60" placeholder="Velvet Hour">
      </div>
      <div class="field">
        <label>Tagline</label>
        <input class="input" data-f="tag" value="${V.esc(draft.tag)}" maxlength="70" placeholder="One line that sets the tone">
      </div>
      <div class="field">
        <label>Description</label>
        <textarea class="textarea" data-f="desc" placeholder="The room, the music, the pace of the night. Who it's for and why they'll remember it.">${V.esc(draft.desc)}</textarea>
      </div>
      <div class="field">
        <label>The vibe</label>
        <select class="select" data-f="kind">
          ${KINDS.map(([k, label]) => `<option value="${k}"${draft.kind === k ? ' selected' : ''}>${label}</option>`).join('')}
        </select>
      </div>`;
  }

  function step2() {
    return `
      <div class="field">
        <label>Venue name</label>
        <input class="input" data-f="venueName" value="${V.esc(draft.venueName)}" maxlength="60" placeholder="The venue or a code name">
      </div>
      <div class="field">
        <label>Area or neighborhood</label>
        <input class="input" data-f="area" value="${V.esc(draft.area)}" maxlength="40" placeholder="Deep Ellum">
        <div class="hint">Exact address is never public. It goes only to pass holders, 24 hours before doors.</div>
      </div>
      <div class="field">
        <label>Date</label>
        <input class="input" type="date" data-f="date" value="${V.esc(draft.date)}" min="${todayStr()}" style="color-scheme:dark">
      </div>
      <div class="grid-2">
        <div class="field">
          <label>Start time</label>
          <input class="input" type="time" data-f="start" value="${V.esc(draft.start)}" style="color-scheme:dark">
        </div>
        <div class="field">
          <label>End time</label>
          <input class="input" type="time" data-f="end" value="${V.esc(draft.end)}" style="color-scheme:dark">
        </div>
      </div>
      <div class="field">
        <label>Dress code</label>
        <input class="input" data-f="dress" value="${V.esc(draft.dress)}" maxlength="80" placeholder="Cocktail sharp, all black encouraged">
      </div>`;
  }

  function tierCard(t, i) {
    return `
      <div class="card" style="margin-bottom:12px">
        <div class="spread" style="margin-bottom:10px">
          <span class="eyebrow gold">Tier ${i + 1}</span>
          ${draft.tiers.length > 1 ? `<button class="iconbtn press" data-removetier="${i}" aria-label="Remove tier ${i + 1}" style="width:32px;height:32px">${V.icon('x', 14)}</button>` : ''}
        </div>
        <div class="field">
          <label>Tier name</label>
          <input class="input" data-tf="name" data-i="${i}" value="${V.esc(t.name)}" maxlength="40" placeholder="Couples">
        </div>
        <div class="grid-2">
          <div class="field">
            <label>Price</label>
            <input class="input" type="number" min="0" step="1" inputmode="decimal" data-tf="price" data-i="${i}" value="${V.esc(t.price)}" placeholder="95">
          </div>
          <div class="field">
            <label>Quantity</label>
            <input class="input" type="number" min="1" step="1" inputmode="numeric" data-tf="qty" data-i="${i}" value="${V.esc(t.qty)}" placeholder="40">
          </div>
        </div>
        <div class="field" style="margin-bottom:0">
          <label>Note</label>
          <input class="input" data-tf="note" data-i="${i}" value="${V.esc(t.note)}" maxlength="60" placeholder="Admits two">
        </div>
      </div>`;
  }

  function step3() {
    return `
      <p class="muted small" style="margin:-8px 0 16px">Price a tier at $0 and it shows as Free.</p>
      ${draft.tiers.map(tierCard).join('')}
      ${draft.tiers.length < 4 ? `<button class="btn btn-ghost btn-block press" data-addtier style="margin-bottom:6px">${V.icon('plus', 16)} Add another tier</button>` : ''}`;
  }

  function reviewRow(icon, text) {
    return `
      <div class="row" style="gap:10px;padding:6px 0;align-items:flex-start">
        <span style="color:var(--champagne-dim);flex-shrink:0;margin-top:2px">${V.icon(icon, 15)}</span>
        <span class="small">${V.esc(text)}</span>
      </div>`;
  }

  function reviewCard() {
    const nRules = ruleLines().length;
    const when = (draft.date ? V.fmtDate(draft.date) : '') +
      (draft.start && draft.end ? ' · ' + V.fmtTime(draft.start) + ' to ' + V.fmtTime(draft.end) : '');
    return `
      <div class="card" style="margin-bottom:18px">
        <div class="eyebrow gold" style="margin-bottom:8px">Review your night</div>
        <div class="display" style="font-size:24px;font-weight:600;line-height:1.1">${V.esc(draft.title)}</div>
        ${draft.tag.trim() ? `<div class="muted small" style="font-style:italic;margin:3px 0 10px">${V.esc(draft.tag)}</div>` : '<div style="height:10px"></div>'}
        ${reviewRow('glass', kindLabel(draft.kind))}
        ${reviewRow('pin', draft.venueName + ' · ' + draft.area)}
        ${reviewRow('calendar', when)}
        ${draft.dress.trim() ? reviewRow('star', draft.dress) : ''}
        ${reviewRow('shield', nRules + ' house rule' + (nRules === 1 ? '' : 's') + ', shown before anyone buys')}
        <div style="margin-top:10px;border-top:1px solid var(--hairline-soft);padding-top:8px">
          ${draft.tiers.map(t => {
            const qty = parseInt(t.qty, 10) || 0;
            return `
              <div class="spread" style="padding:5px 0;gap:12px">
                <span class="small">${V.esc(t.name)}${t.note.trim() ? ` <span class="muted">· ${V.esc(t.note)}</span>` : ''}</span>
                <span class="small" style="color:var(--champagne-bright);white-space:nowrap">${V.money(parseFloat(t.price) || 0)} · ${qty} ${qty === 1 ? 'ticket' : 'tickets'}</span>
              </div>`;
          }).join('')}
        </div>
      </div>`;
  }

  function step4() {
    return `
      <div class="field">
        <label>House rules</label>
        <textarea class="textarea" data-f="rules" style="min-height:130px">${V.esc(draft.rules)}</textarea>
        <div class="hint">One rule per line. Guests see them before they buy.</div>
      </div>
      ${reviewCard()}
      <div class="spread" style="gap:14px;margin-bottom:20px">
        <span class="small" style="flex:1">I've read the host standards and my event follows the community guidelines</span>
        <button class="toggle press ${draft.agree ? 'on' : ''}" data-agree role="switch" aria-checked="${draft.agree}" aria-label="Agree to the host standards"></button>
      </div>`;
  }

  function nav() {
    if (draft.step === 4) {
      return `
        <button class="btn btn-gold btn-block press" data-publish>Publish event</button>
        <button class="btn btn-ghost btn-block press" data-back style="margin-top:10px">Back</button>`;
    }
    return `
      <div class="grid-2" style="margin-top:6px">
        <button class="btn press" data-back>${draft.step === 1 ? 'Cancel' : 'Back'}</button>
        <button class="btn btn-rouge press" data-next>Next</button>
      </div>`;
  }

  function wizard() {
    const names = ['The basics', 'Where &amp; when', 'Tickets', 'House rules &amp; review'];
    const steps = [step1, step2, step3, step4];
    return `
      <div class="wizard-bars">
        ${[1, 2, 3, 4].map(n => `<div class="wizard-bar${n <= draft.step ? ' on' : ''}"></div>`).join('')}
      </div>
      <div class="eyebrow gold" style="margin-bottom:4px">Step ${draft.step} of 4</div>
      <h1 class="display" style="font-size:30px;margin-bottom:18px">${names[draft.step - 1]}</h1>
      ${steps[draft.step - 1]()}
      ${nav()}`;
  }

  /* ---------- view registration ---------- */
  V.views.host = {
    title: 'Host',
    tab: 'host',
    render(params) {
      if (params.parts[0] === 'new') return wizard();
      return V.store.hostedEvents.length ? myEvents() : intro();
    },
    mount(root, params) {
      if (params.parts[0] !== 'new') {
        // The "Start hosting" / "Host a new event" entry gates on onboarding.
        root.addEventListener('click', ev => {
          if (!ev.target.closest('[data-start]')) return;
          if (!V.gate('Join to host and sell tickets. It only takes a minute.')) return;
          V.go('/host/new');
        });
        return;
      }

      // Reaching the wizard requires onboarding (it carries the guidelines agreement).
      if (!V.gate('Join to host and sell tickets. It only takes a minute.')) return;

      const onField = ev => {
        const f = ev.target.closest('[data-f]');
        if (f) { draft[f.dataset.f] = f.value; return; }
        const tf = ev.target.closest('[data-tf]');
        if (tf) {
          const t = draft.tiers[Number(tf.dataset.i)];
          if (t) t[tf.dataset.tf] = tf.value;
        }
      };
      root.addEventListener('input', onField);
      root.addEventListener('change', onField);

      root.addEventListener('click', ev => {
        const rm = ev.target.closest('[data-removetier]');
        if (rm) {
          draft.tiers.splice(Number(rm.dataset.removetier), 1);
          V.refresh();
          return;
        }
        if (ev.target.closest('[data-addtier]')) {
          if (draft.tiers.length < 4) { draft.tiers.push(blankTier()); V.refresh(); }
          return;
        }
        const agree = ev.target.closest('[data-agree]');
        if (agree) {
          draft.agree = !draft.agree;
          agree.classList.toggle('on', draft.agree);
          agree.setAttribute('aria-checked', String(draft.agree));
          return;
        }
        if (ev.target.closest('[data-back]')) {
          if (draft.step > 1) { draft.step--; V.refresh(); window.scrollTo(0, 0); }
          else V.go('/host');
          return;
        }
        if (ev.target.closest('[data-next]')) {
          const err = validate(draft.step);
          if (err) { V.toast(err); return; }
          draft.step++;
          V.refresh();
          window.scrollTo(0, 0);
          return;
        }
        if (ev.target.closest('[data-publish]')) publish();
      });
    },
  };
})();

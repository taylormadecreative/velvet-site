/* VELVET view: events — list, detail, ticket checkout, my passes. Contract: DESIGN.md. */
(function () {
  const V = window.VELVET;

  const KIND_LABEL = {
    club: 'Club night', hotel: 'Hotel takeover', rooftop: 'Rooftop',
    private: 'Private venue', pool: 'Poolside',
  };
  const kindLabel = k => KIND_LABEL[k] || 'Private venue';

  function sortedEvents() {
    return V.allEvents().slice().sort((a, b) =>
      ((a.date || '') + (a.start || '')).localeCompare((b.date || '') + (b.start || '')));
  }

  function monthDay(iso) {
    const d = new Date(iso + (iso.length === 10 ? 'T12:00:00' : ''));
    return { mo: d.toLocaleDateString('en-US', { month: 'short' }), day: d.getDate() };
  }

  function cheapestLabel(ev) {
    const prices = (ev.tiers || []).map(t => t.price);
    if (!prices.length) return '';
    const min = Math.min.apply(null, prices);
    return min === 0 ? 'Free' : 'from ' + V.money(min);
  }

  /* ---------- list ---------- */

  function heroCard(ev) {
    const going = (ev.goingIds || []).length;
    const interested = ev.interested || 0;
    const venue = ev.venue || {};
    return `
      <div class="pane press" data-ev="${V.esc(ev.id)}" role="button" tabindex="0"
        style="height:200px;margin-bottom:14px;cursor:pointer">
        <div class="pane-bg g${(ev.gradientIdx || 0) % 12}"></div>
        <div class="pane-shade"></div>
        <div class="pane-body">
          <div class="eyebrow gold" style="margin-bottom:5px">${V.esc(V.fmtDate(ev.date))} · ${V.esc(V.fmtTime(ev.start))}</div>
          <div class="display" style="font-size:27px;font-weight:600">${V.esc(ev.title)}</div>
          <div class="pane-meta">${V.esc(kindLabel(venue.kind))} · ${V.esc(venue.area || '')}</div>
          <div class="pane-meta">${going} going · ${interested} interested</div>
        </div>
      </div>`;
  }

  function listRow(ev) {
    const md = monthDay(ev.date);
    const venue = ev.venue || {};
    const price = cheapestLabel(ev);
    return `
      <div class="list-row press" data-ev="${V.esc(ev.id)}" role="button" tabindex="0" style="cursor:pointer">
        <div style="width:46px;flex-shrink:0;text-align:center">
          <div class="eyebrow" style="font-size:10px">${V.esc(md.mo)}</div>
          <div style="font-family:var(--font-display);font-size:25px;font-weight:600;line-height:1.1;color:var(--champagne)">${md.day}</div>
        </div>
        <div class="grow">
          <div class="name">${V.esc(ev.title)}</div>
          <div class="sub">${V.esc([venue.name, venue.area].filter(Boolean).join(' · '))}</div>
        </div>
        ${price ? `<div style="font-family:var(--font-display);font-size:17px;font-weight:600;color:var(--bone);flex-shrink:0">${V.esc(price)}</div>` : ''}
        <span style="color:var(--mauve-dim)">${V.icon('chevronR', 16)}</span>
      </div>`;
  }

  function renderList() {
    const events = sortedEvents();
    const featured = events.filter(e => e.featured);
    const rest = events.filter(e => !e.featured);
    const passCount = V.store.tickets.length;
    const head = `
      <div class="spread" style="align-items:flex-start;margin-bottom:18px">
        <div>
          <div class="eyebrow gold" style="margin-bottom:4px">Near you · July</div>
          <h1 class="display" style="font-size:32px">Nights <em>worth dressing for.</em></h1>
        </div>
        <a class="chip press" href="#/events/mine" style="flex-shrink:0;margin-top:6px">
          ${V.icon('ticket', 13)} My passes${passCount ? ' · ' + passCount : ''}
        </a>
      </div>`;
    if (!events.length) {
      return head + `
        <div class="empty">
          ${V.icon('calendar', 34)}
          <div class="empty-title">Nothing on the books.</div>
          <p>The calendar is catching its breath. Or start something yourself.</p>
          <a class="btn btn-sm press" href="#/host">Host a night</a>
        </div>`;
    }
    return `
      ${head}
      <div class="stagger">${featured.map(heroCard).join('')}</div>
      ${rest.length ? `
        <div class="eyebrow" style="margin:22px 0 6px">Coming up</div>
        <div class="stagger">${rest.map(listRow).join('')}</div>` : ''}
    `;
  }

  /* ---------- my passes ---------- */

  function passCard(t) {
    const ev = V.eventById(t.eventId);
    const venue = (ev && ev.venue) || {};
    const when = ev ? `${V.fmtDate(ev.date)} · ${V.fmtTime(ev.start)}` : 'Date on your confirmation';
    return `
      <div class="ticket-pass">
        <div class="eyebrow gold" style="margin-bottom:5px">${V.esc(when)}</div>
        <div class="pass-title">${V.esc(ev ? ev.title : 'A private night')}</div>
        <div class="small muted" style="margin-top:5px">${V.esc(t.tierName)} · ${t.qty} ${t.qty === 1 ? 'pass' : 'passes'}</div>
        <div class="ticket-tear"></div>
        <div class="row" style="gap:16px;align-items:flex-start">
          <div class="qr" style="width:104px;height:104px;flex-shrink:0">${V.qrSvg(t.code, 88)}</div>
          <div style="min-width:0">
            <div class="pass-code" style="margin-bottom:7px">${V.esc(t.code)}</div>
            <p class="small muted" style="margin-bottom:9px">Exact address unlocked. Check your email 24h before doors.</p>
            ${venue.name ? `
              <div class="row small" style="gap:6px;color:var(--mauve)">
                <span style="color:var(--champagne-dim)">${V.icon('pin', 13)}</span>
                <span>${V.esc([venue.name, venue.area].filter(Boolean).join(' · '))}</span>
              </div>` : ''}
          </div>
        </div>
      </div>`;
  }

  function renderMine() {
    const tickets = V.store.tickets;
    if (!tickets.length) {
      return `
        <div class="empty">
          ${V.icon('ticket', 34)}
          <div class="empty-title">No passes yet.</div>
          <p>The best nights start with a ticket.</p>
          <a class="btn btn-sm press" href="#/events">Browse events</a>
        </div>`;
    }
    return `
      <p class="muted small" style="margin:2px 0 16px">Show the code at the door. A screenshot works.</p>
      <div class="stagger" style="display:flex;flex-direction:column;gap:16px">
        ${tickets.slice().reverse().map(passCard).join('')}
      </div>`;
  }

  /* ---------- detail ---------- */

  function metaRow(iconName, main, sub) {
    return `
      <div class="row" style="align-items:flex-start;gap:12px;padding:11px 0;border-bottom:1px solid var(--hairline-soft)">
        <span style="color:var(--champagne-dim);margin-top:2px">${V.icon(iconName, 18)}</span>
        <div class="grow">
          <div style="font-size:14.5px">${main}</div>
          ${sub ? `<div class="small muted" style="margin-top:2px">${sub}</div>` : ''}
        </div>
      </div>`;
  }

  function tierCard(t) {
    const sold = t.left != null && t.left <= 0;
    const scarce = t.left != null && t.left > 0 && t.left <= 8;
    return `
      <div class="card spread" style="margin-bottom:10px;padding:15px 18px${sold ? ';opacity:.5' : ''}">
        <div class="grow" style="min-width:0">
          <div style="font-size:15px">${V.esc(t.name)}</div>
          ${t.note ? `<div class="small muted">${V.esc(t.note)}</div>` : ''}
          ${t.left != null ? `<div class="small" style="color:${scarce ? 'var(--champagne)' : 'var(--mauve-dim)'}">${sold ? 'Sold out' : t.left + ' left'}</div>` : ''}
        </div>
        <div class="row" style="gap:14px;flex-shrink:0">
          <span style="font-family:var(--font-display);font-size:23px;font-weight:600">${V.esc(V.money(t.price))}</span>
          ${sold
            ? `<button class="btn btn-sm" disabled style="opacity:.5;pointer-events:none">Sold out</button>`
            : `<button class="btn btn-sm press" data-select="${V.esc(t.id)}">Select</button>`}
        </div>
      </div>`;
  }

  function renderDetail(id) {
    const ev = V.eventById(id);
    if (!ev) {
      return `
        <div class="empty">
          ${V.icon('moon', 34)}
          <div class="empty-title">That night is gone.</div>
          <p>This event is no longer on the calendar.</p>
          <a class="btn btn-sm press" href="#/events">Back to events</a>
        </div>`;
    }
    const venue = ev.venue || {};
    const host = V.store.blocked.includes(ev.hostId) ? null : V.profileById(ev.hostId);
    const going = (ev.goingIds || []).filter(pid => !V.store.blocked.includes(pid));
    const tiers = ev.tiers || [];
    const allSold = tiers.length > 0 && tiers.every(t => t.left != null && t.left <= 0);
    const timeLine = `${V.esc(V.fmtDate(ev.date))} · ${V.esc(V.fmtTime(ev.start))}${ev.end ? ' to ' + V.esc(V.fmtTime(ev.end)) : ''}`;
    return `
      <div class="pane" style="height:240px;margin-bottom:18px">
        <div class="pane-bg g${(ev.gradientIdx || 0) % 12}"></div>
        <div class="pane-shade"></div>
        <div class="pane-body" style="padding:16px">
          <div class="display" style="font-size:34px;font-weight:600">${V.esc(ev.title)}</div>
          ${ev.tag ? `<div class="display" style="font-style:italic;font-size:17px;color:var(--champagne-bright);margin-top:6px">${V.esc(ev.tag)}</div>` : ''}
        </div>
      </div>

      ${metaRow('calendar', timeLine, 'Doors are kind, arrivals are staggered')}
      ${metaRow('pin', V.esc([venue.name, venue.area].filter(Boolean).join(' · ')) || 'Venue with your pass',
        `<span class="row" style="gap:5px;display:inline-flex"><span style="color:var(--champagne-dim)">${V.icon('lock', 12)}</span> Exact address revealed with your pass</span>`)}
      ${ev.dress ? metaRow('crown', V.esc(ev.dress), 'Dress code') : ''}

      ${ev.hostId === 'me' ? `
        <a class="list-row press" href="#/profile" style="cursor:pointer">
          ${V.avatar(V.me(), 44)}
          <div class="grow">
            <div class="name">Hosted by you</div>
            <div class="sub">Tap to see your profile</div>
          </div>
          <span style="color:var(--mauve-dim)">${V.icon('chevronR', 16)}</span>
        </a>`
      : host ? `
        <div class="list-row press" data-host="${V.esc(ev.hostId)}" role="button" tabindex="0" style="cursor:pointer">
          ${V.avatar(host, 44)}
          <div class="grow">
            <div class="name">Hosted by ${V.esc((host.names || []).join(' & '))}
              ${host.verified ? `<span class="badge-verified" style="margin-left:6px">${V.icon('verified', 13)} verified</span>` : ''}
            </div>
            <div class="sub">Tap to see their profile</div>
          </div>
          <span style="color:var(--mauve-dim)">${V.icon('chevronR', 16)}</span>
        </div>` : ''}

      ${ev.desc ? `<p style="margin:18px 0 4px">${V.esc(ev.desc)}</p>` : ''}

      ${(ev.perks || []).length ? `
        <div class="eyebrow gold" style="margin:20px 0 10px">Included</div>
        <div class="chiprow">
          ${ev.perks.map(p => `<span class="chip">${V.icon('star', 12)} ${V.esc(p)}</span>`).join('')}
        </div>` : ''}

      ${(ev.rules || []).length ? `
        <div class="card" style="margin:20px 0 4px">
          <div class="row" style="gap:8px;margin-bottom:10px">
            <span style="color:var(--champagne)">${V.icon('shield', 16)}</span>
            <span class="eyebrow gold">House rules</span>
          </div>
          ${ev.rules.map(r => `
            <div class="row" style="align-items:flex-start;gap:9px;padding:5px 0">
              <span style="color:var(--champagne-dim);margin-top:3px">${V.icon('check', 13)}</span>
              <span style="font-size:14px">${V.esc(r)}</span>
            </div>`).join('')}
        </div>` : ''}

      ${going.length || ev.interested ? `
        <div class="eyebrow gold" style="margin:20px 0 10px">Who's going</div>
        <div class="row" style="gap:9px;flex-wrap:wrap">
          ${going.map(pid => {
            const p = V.profileById(pid);
            if (!p) return '';
            return `<button class="press" data-open="${V.esc(pid)}" style="border-radius:50%">${V.avatar(p, 40)}</button>`;
          }).join('')}
          ${ev.interested ? `<span class="muted small">+${ev.interested} interested</span>` : ''}
        </div>` : ''}

      ${tiers.length ? `
        <div class="eyebrow gold" style="margin:24px 0 10px">Passes</div>
        <div class="stagger">${tiers.map(tierCard).join('')}</div>
        <div style="position:sticky;bottom:calc(var(--tabbar-h) + env(safe-area-inset-bottom) + 14px);z-index:10;margin-top:18px">
          ${allSold
            ? `<button class="btn btn-block" disabled style="opacity:.5;pointer-events:none">Sold out</button>`
            : `<button class="btn btn-rouge btn-block press" data-checkout>${V.icon('ticket', 17)} Get tickets</button>`}
        </div>` : ''}

      <div class="row" style="justify-content:center;margin-top:20px">
        <button class="chip press" data-report>${V.icon('flag', 13)} Report event</button>
      </div>
    `;
  }

  /* ---------- checkout sheet ---------- */

  function openCheckout(ev, tierId) {
    const tiers = ev.tiers || [];
    if (!tiers.length) return;
    const available = t => t.left == null || t.left > 0;
    const capFor = t => Math.min(4, t.left != null ? t.left : 4);
    const firstOpen = tiers.find(available) || tiers[0];
    let selId = tierId && tiers.some(t => t.id === tierId && available(t)) ? tierId : firstOpen.id;
    let qty = 1;

    const body = () => {
      const sel = tiers.find(t => t.id === selId);
      const cap = capFor(sel);
      const total = sel.price * qty;
      return `
        <div class="section-title">Get <em>tickets</em></div>
        <div class="muted small" style="margin:-8px 0 16px">${V.esc(ev.title)} · ${V.esc(V.fmtDate(ev.date))}</div>
        <div>
          ${tiers.map(t => {
            const on = t.id === selId;
            const sold = t.left != null && t.left <= 0;
            if (sold) {
              return `
                <div class="card" style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 17px;margin-bottom:8px;opacity:.5">
                  <span style="min-width:0">
                    <span style="display:block;font-size:14.5px">${V.esc(t.name)}</span>
                    <span class="small muted" style="display:block">Sold out</span>
                  </span>
                  <span style="font-family:var(--font-display);font-size:20px;font-weight:600;flex-shrink:0">${V.esc(V.money(t.price))}</span>
                </div>`;
            }
            return `
              <button class="card press" data-tier="${V.esc(t.id)}"
                style="width:100%;text-align:left;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 17px;margin-bottom:8px;${on ? 'border-color:rgba(216,178,110,.5);background:rgba(216,178,110,.06)' : ''}">
                <span style="min-width:0">
                  <span style="display:block;font-size:14.5px;${on ? 'color:var(--champagne-bright)' : ''}">${V.esc(t.name)}</span>
                  ${t.note ? `<span class="small muted" style="display:block">${V.esc(t.note)}</span>` : ''}
                </span>
                <span style="font-family:var(--font-display);font-size:20px;font-weight:600;flex-shrink:0;${on ? 'color:var(--champagne-bright)' : ''}">${V.esc(V.money(t.price))}</span>
              </button>`;
          }).join('')}
        </div>
        <div class="spread" style="margin:16px 0 4px">
          <span class="eyebrow">How many</span>
          <div class="row" style="gap:14px">
            <button class="iconbtn press" data-minus ${qty <= 1 ? 'style="opacity:.4;pointer-events:none"' : ''}>${V.icon('minus', 16)}</button>
            <span style="font-family:var(--font-display);font-size:25px;font-weight:600;min-width:24px;text-align:center">${qty}</span>
            <button class="iconbtn press" data-plus ${qty >= cap ? 'style="opacity:.4;pointer-events:none"' : ''}>${V.icon('plus', 16)}</button>
          </div>
        </div>
        <div class="spread" style="margin:16px 0 4px;padding-top:16px;border-top:1px solid var(--hairline-soft)">
          <span class="eyebrow">Total</span>
          <span style="font-family:var(--font-display);font-size:31px;font-weight:600">${V.esc(V.money(total))}</span>
        </div>
        <p class="muted small" style="margin:6px 0 18px">Card checkout runs through our secure partner when VELVET goes live. Demo passes are free tonight.</p>
        <button class="btn btn-gold btn-block press" data-confirm>Confirm · ${V.esc(V.money(total))}</button>
      `;
    };

    V.sheet(`<div data-checkout-body>${body()}</div>`, {
      onMount(el, close) {
        el.addEventListener('click', e => {
          const wrap = el.querySelector('[data-checkout-body]');
          const tierBtn = e.target.closest('[data-tier]');
          if (tierBtn) {
            selId = tierBtn.dataset.tier;
            const sel = tiers.find(t => t.id === selId);
            qty = Math.max(1, Math.min(qty, capFor(sel)));
            wrap.innerHTML = body();
            return;
          }
          if (e.target.closest('[data-minus]')) {
            if (qty > 1) { qty -= 1; wrap.innerHTML = body(); }
            return;
          }
          if (e.target.closest('[data-plus]')) {
            const sel = tiers.find(t => t.id === selId);
            if (qty < capFor(sel)) { qty += 1; wrap.innerHTML = body(); }
            return;
          }
          if (e.target.closest('[data-confirm]')) {
            if (!V.gate('Join to reserve your spot. It only takes a minute.')) return;
            const sel = tiers.find(t => t.id === selId);
            V.store.tickets.push({
              id: V.uid('tk'), eventId: ev.id, tierId: sel.id, tierName: sel.name,
              qty, price: sel.price, code: V.ticketCode(),
              purchasedAt: new Date().toISOString(),
            });
            if (sel.left != null) sel.left = Math.max(0, sel.left - qty);
            V.save();
            V.haptic();
            close();
            V.toast("You're on the list.", 'ticket');
            V.go('/events/mine');
          }
        });
      },
    });
  }

  /* ---------- view registration ---------- */

  V.views.events = {
    title(params) {
      return (params.parts || [])[0] === 'mine' ? 'My passes' : 'Events';
    },
    tab: 'events',
    render(params) {
      const parts = params.parts || [];
      if (!parts.length) return renderList();
      if (parts[0] === 'mine') return renderMine();
      return renderDetail(parts[0]);
    },
    mount(root, params) {
      const parts = params.parts || [];
      root.addEventListener('click', e => {
        const evRow = e.target.closest('[data-ev]');
        if (evRow) { V.go('/events/' + evRow.dataset.ev); return; }
        const hostRow = e.target.closest('[data-host]');
        if (hostRow) { V.openProfile(hostRow.dataset.host); return; }
        const open = e.target.closest('[data-open]');
        if (open) { V.openProfile(open.dataset.open); return; }
        const select = e.target.closest('[data-select]');
        if (select) {
          const ev = V.eventById(parts[0]);
          if (ev) openCheckout(ev, select.dataset.select);
          return;
        }
        if (e.target.closest('[data-checkout]')) {
          const ev = V.eventById(parts[0]);
          if (ev) openCheckout(ev, null);
          return;
        }
        if (e.target.closest('[data-report]')) { V.report('event'); }
      });
    },
  };
})();

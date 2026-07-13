/* VELVET view: discover — the browse grid. EXEMPLAR for all other views. */
(function () {
  const V = window.VELVET;

  /* session-only filter state (not persisted on purpose) */
  const filters = { kind: 'all', verified: false, tags: [] };

  function filtered() {
    return V.visibleProfiles().filter(p => {
      if (filters.kind !== 'all' && p.type !== filters.kind) return false;
      if (filters.verified && !p.verified) return false;
      if (filters.tags.length && !filters.tags.some(t => (p.tags || []).includes(t))) return false;
      return true;
    }).sort((a, b) => (V.isPassed(a.id) ? 1 : 0) - (V.isPassed(b.id) ? 1 : 0));
  }

  function likesYouRow() {
    const waiting = (V.data.likesYou || []).filter(id => !V.isMatched(id) && !V.isPassed(id) && !V.store.blocked.includes(id));
    if (!waiting.length) return '';
    return `
      <div class="spread" style="margin:4px 0 10px">
        <span class="eyebrow gold">${waiting.length} like${waiting.length === 1 ? 's' : ''} you</span>
        <span class="eyebrow">like back to match</span>
      </div>
      <div class="chiprow-scroll" style="margin-bottom:22px">
        ${waiting.map(id => {
          const p = V.profileById(id);
          if (!p) return '';
          return `<div class="press" data-open="${p.id}" role="button" tabindex="0" style="width:110px;flex-shrink:0;cursor:pointer">${V.pane(p, { h: 140, bare: true })}
            <div class="small" style="margin-top:6px;text-align:center;color:var(--mauve)">${V.esc(p.names[0])}${p.names[1] ? ' +1' : ''}</div></div>`;
        }).join('')}
      </div>`;
  }

  function chipBar() {
    const seg = [
      ['all', 'Everyone'], ['couple', 'Couples'], ['single', 'Singles'],
    ].map(([k, label]) =>
      `<button class="chip press ${filters.kind === k ? 'chip-on' : ''}" data-kind="${k}">${label}</button>`
    ).join('');
    const extra = filters.tags.length + (filters.verified ? 1 : 0);
    return `
      <div class="chiprow-scroll" style="margin-bottom:18px">
        ${seg}
        <button class="chip press ${extra ? 'chip-on' : ''}" data-filters>
          ${V.icon('filter', 13)} Filters${extra ? ' · ' + extra : ''}
        </button>
      </div>`;
  }

  function grid() {
    const list = filtered();
    if (!list.length) {
      return `
        <div class="empty">
          ${V.icon('moon', 34)}
          <div class="empty-title">Quiet night.</div>
          <p>Loosen a filter or two and see who's out.</p>
          <button class="btn btn-sm press" data-clear>Clear filters</button>
        </div>`;
    }
    return `
      <div class="grid-2 stagger">
        ${list.map(p => `
          <div class="press" data-open="${p.id}" role="button" tabindex="0" style="cursor:pointer">
            ${V.pane(p, { h: 235 })}
          </div>`).join('')}
      </div>`;
  }

  function openFilterSheet() {
    const tags = V.data.tags || [];
    V.sheet(`
      <div class="section-title">Refine <em>the room</em></div>
      <div class="field">
        <label>Verified only</label>
        <button class="toggle ${filters.verified ? 'on' : ''}" data-vtoggle role="switch" aria-checked="${filters.verified}"></button>
      </div>
      <div class="field">
        <label>Into</label>
        <div class="chiprow" data-tagrow>
          ${tags.map(t => `<button class="chip press ${filters.tags.includes(t) ? 'chip-on' : ''}" data-tag="${V.esc(t)}">${V.esc(t)}</button>`).join('')}
        </div>
      </div>
      <button class="btn btn-rouge btn-block press" data-apply>Show who's out</button>
    `, {
      onMount(el, close) {
        el.querySelector('[data-vtoggle]').addEventListener('click', ev => {
          filters.verified = !filters.verified;
          ev.currentTarget.classList.toggle('on', filters.verified);
          ev.currentTarget.setAttribute('aria-checked', String(filters.verified));
        });
        el.querySelector('[data-tagrow]').addEventListener('click', ev => {
          const b = ev.target.closest('[data-tag]');
          if (!b) return;
          const t = b.dataset.tag;
          const i = filters.tags.indexOf(t);
          if (i >= 0) filters.tags.splice(i, 1); else filters.tags.push(t);
          b.classList.toggle('chip-on', i < 0);
        });
        el.querySelector('[data-apply]').addEventListener('click', () => { close(); });
      },
      onClose() { V.refresh(); },
    });
  }

  V.views.discover = {
    title: 'VELVET',
    tab: 'discover',
    render() {
      return `
        <div style="margin-bottom:16px">
          <div class="eyebrow gold" style="margin-bottom:4px">Tonight near you</div>
          <h1 class="display" style="font-size:32px">Who's <em>out.</em></h1>
        </div>
        ${likesYouRow()}
        ${chipBar()}
        ${grid()}
      `;
    },
    mount(root) {
      root.addEventListener('click', ev => {
        const open = ev.target.closest('[data-open]');
        if (open) { V.openProfile(open.dataset.open); return; }
        const kind = ev.target.closest('[data-kind]');
        if (kind) { filters.kind = kind.dataset.kind; V.refresh(); return; }
        if (ev.target.closest('[data-filters]')) { openFilterSheet(); return; }
        if (ev.target.closest('[data-clear]')) {
          filters.kind = 'all'; filters.verified = false; filters.tags = [];
          V.refresh();
        }
      });
    },
  };
})();

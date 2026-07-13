/* VELVET view: messages — conversation list + chat thread. Contract: DESIGN.md §5. */
(function () {
  const V = window.VELVET;

  /* re-focus the composer after a send re-render */
  let wantFocus = false;

  const STYLE = `
    <style>
      .msgs-unread{min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:var(--rouge);color:#FFF6F1;font-size:11px;font-weight:500;letter-spacing:.02em;display:inline-flex;align-items:center;justify-content:center}
      .msgs-composer{position:sticky;bottom:calc(var(--tabbar-h) + env(safe-area-inset-bottom) + 12px);z-index:10;display:flex;align-items:center;gap:8px;padding:8px;margin-top:20px;background:var(--velvet);border:1px solid var(--hairline);border-radius:999px;box-shadow:0 10px 30px -12px rgba(0,0,0,.55)}
      .msgs-composer .input{flex:1;border-radius:999px;border-color:transparent;background:var(--velour)}
      .msgs-send{flex-shrink:0;background:linear-gradient(160deg,var(--rouge),var(--rouge-deep));border-color:rgba(194,68,99,.4);color:#FFF6F1}
    </style>`;

  /* "Tue 9:41 PM" */
  function stamp(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { weekday: 'short' }) + ' ' +
      d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  }

  function sortedMsgs(convo) {
    return V.convoMsgs(convo).slice().sort((a, b) => new Date(a.ts) - new Date(b.ts));
  }

  function latestTs(convo) {
    const msgs = sortedMsgs(convo);
    /* a matched convo with no messages yet is brand new: float it to the top */
    return msgs.length ? new Date(msgs[msgs.length - 1].ts).getTime() : Date.now();
  }

  function verifiedMark(p, size) {
    if (!p.verified) return '';
    return ` <span style="display:inline-flex;vertical-align:-2px;color:var(--champagne)">${V.icon('verified', size || 13)}</span>`;
  }

  /* ---------- list ---------- */
  function renderList() {
    const read = V.store.readConvos || [];
    const convos = V.allConvos().slice().sort((a, b) => latestTs(b) - latestTs(a));
    const rows = convos.map(c => {
      const p = V.profileById(c.profileId);
      if (!p) return '';
      const msgs = sortedMsgs(c);
      const last = msgs[msgs.length - 1];
      const preview = last
        ? (last.from === 'me' ? 'You: ' : '') + last.text
        : "It's mutual. Say hello.";
      const unread = c.unread && !read.includes(c.id);
      return `
        <a class="list-row press" href="#/messages/${V.esc(c.id)}">
          ${V.avatar(p, 50)}
          <div class="grow">
            <div class="name">${V.esc(p.names.join(' & '))}${verifiedMark(p)}</div>
            <div class="sub">${V.esc(preview)}</div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:5px;flex-shrink:0">
            ${last ? `<span class="small" style="color:var(--mauve-dim)">${V.esc(V.timeAgo(last.ts))}</span>` : ''}
            ${unread ? `<span class="msgs-unread">${c.unread}</span>` : ''}
          </div>
        </a>`;
    }).filter(Boolean);

    if (!rows.length) {
      return `${STYLE}
        <div class="empty">
          ${V.icon('chat', 34)}
          <div class="empty-title">No conversations yet.</div>
          <p>Match with someone and break the ice. They can't wait to hear from you.</p>
          <a class="btn btn-rouge press" href="#/discover">See who's out</a>
        </div>`;
    }

    return `${STYLE}
      <div style="margin-bottom:14px">
        <div class="eyebrow gold" style="margin-bottom:4px">It's mutual</div>
        <h1 class="display" style="font-size:32px">Chats.</h1>
      </div>
      <div class="stagger">${rows.join('')}</div>`;
  }

  /* ---------- thread ---------- */
  function threadNotFound() {
    return `
      <div class="empty">
        ${V.icon('chat', 34)}
        <div class="empty-title">This chat slipped away.</div>
        <p>The conversation is no longer available.</p>
        <a class="btn btn-sm press" href="#/messages">Back to chats</a>
      </div>`;
  }

  function renderThread(convo) {
    const p = V.profileById(convo.profileId);
    if (!p) return threadNotFound();
    const msgs = sortedMsgs(convo);
    const GAP = 3 * 60 * 60 * 1000;

    let flow = '';
    if (!msgs.length) {
      flow = `
        <div class="empty" style="padding:44px 24px">
          ${V.icon('wave', 30)}
          <div class="empty-title">It's mutual.</div>
          <p>Break the ice. A hello goes further than you think.</p>
        </div>`;
    } else {
      msgs.forEach((m, i) => {
        const prev = msgs[i - 1];
        if (!prev || new Date(m.ts) - new Date(prev.ts) > GAP) {
          flow += `<div class="bubble-ts" style="text-align:center">${V.esc(stamp(m.ts))}</div>`;
        }
        const next = msgs[i + 1];
        const grouped = next && next.from === m.from && new Date(next.ts) - new Date(m.ts) <= GAP;
        const styles = [];
        if (i !== msgs.length - 1) styles.push('animation:none'); /* animate only the newest bubble */
        if (grouped) styles.push('margin-bottom:3px');
        flow += `<div class="bubble${m.from === 'me' ? ' bubble-me' : ''}"${styles.length ? ` style="${styles.join(';')}"` : ''}>${V.esc(m.text)}</div>`;
      });
    }

    return `${STYLE}
      <div data-thread>
        <div class="list-row press" data-a="profile" role="button" tabindex="0" style="cursor:pointer;border-bottom:none;padding-top:4px">
          ${V.avatar(p, 46)}
          <div class="grow">
            <div class="name">${V.esc(p.names.join(' & '))}${verifiedMark(p)}</div>
            <div class="sub">View profile</div>
          </div>
          <span style="color:var(--mauve-dim)">${V.icon('chevronR', 18)}</span>
        </div>
        <div class="row" style="gap:8px;margin:0 0 18px">
          <button class="chip press" data-a="report">${V.icon('flag', 12)} Report</button>
          <button class="chip press" data-a="block">${V.icon('ban', 12)} Block</button>
        </div>
        ${flow}
        <div class="msgs-composer">
          <input class="input" data-msg type="text" placeholder="Say something charming" maxlength="500" autocomplete="off" enterkeyhint="send" aria-label="Message">
          <button class="iconbtn msgs-send press" data-send aria-label="Send message">${V.icon('send', 18)}</button>
        </div>
      </div>`;
  }

  /* ---------- view ---------- */
  V.views.messages = {
    title(params) {
      const id = params.parts[0];
      if (id) {
        const c = V.convoById(id);
        const p = c && V.profileById(c.profileId);
        if (p) return p.names.join(' & ');
      }
      return 'Chats';
    },
    tab: 'messages',
    render(params) {
      const id = params.parts[0];
      if (!id) return renderList();
      const convo = V.convoById(id);
      return convo ? renderThread(convo) : threadNotFound();
    },
    mount(root, params) {
      const id = params.parts[0];
      if (!id) return; /* list rows are plain anchors, nothing to bind */
      const convo = V.convoById(id);
      if (!convo) return;

      /* mark read so the tab dot clears (core repaints the dot after mount) */
      V.store.readConvos = V.store.readConvos || [];
      if (!V.store.readConvos.includes(convo.id)) {
        V.store.readConvos.push(convo.id);
        V.save();
      }

      const wrap = root.querySelector('[data-thread]');
      if (!wrap) return;
      const input = wrap.querySelector('[data-msg]');

      const send = () => {
        if (!input) return;
        const text = input.value.trim();
        if (!text) return;
        if (!V.gate('Join to send messages. It only takes a minute.')) return;
        V.store.sentMsgs = V.store.sentMsgs || {};
        (V.store.sentMsgs[convo.id] = V.store.sentMsgs[convo.id] || []).push({
          from: 'me', text, ts: new Date().toISOString(),
        });
        V.save();
        V.haptic();
        wantFocus = true;
        V.refresh();
      };

      if (input) {
        input.addEventListener('keydown', ev => {
          if (ev.key === 'Enter') { ev.preventDefault(); send(); }
        });
      }

      /* delegation lives on the fresh [data-thread] node, so refreshes never stack listeners */
      wrap.addEventListener('click', async ev => {
        if (ev.target.closest('[data-send]')) { send(); return; }
        const btn = ev.target.closest('[data-a]');
        if (!btn) return;
        const a = btn.dataset.a;
        if (a === 'profile') {
          V.openProfile(convo.profileId);
        } else if (a === 'report') {
          V.report('conversation');
        } else if (a === 'block') {
          const ok = await V.block(convo.profileId);
          if (ok && !V.convoById(convo.id)) V.go('/messages');
        }
      });

      requestAnimationFrame(() => {
        if (wantFocus && input) {
          wantFocus = false;
          try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); }
        }
        window.scrollTo(0, document.body.scrollHeight);
      });
    },
  };
})();

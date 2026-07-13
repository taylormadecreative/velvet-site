/* VELVET view: groups — Circles. List, detail with feed, join/request flows.
   Patterns follow js/views/discover.js (the exemplar). Contract: DESIGN.md.

   Reply storage note: my replies live in V.store.groupPosts[groupId] right
   alongside my posts, as post-shaped objects carrying replyTo:<postId>.
   They are excluded from the top-level feed and rendered appended to their
   parent post's replies. One honest store key per circle, no shadow copies
   of the seeded data. */
(function () {
  const V = window.VELVET;

  /* ---------- helpers ---------- */
  const fmtCount = n => (n || 0).toLocaleString('en-US');
  const privacyLabel = g => (g.privacy === 'request' ? 'Request only' : 'Open door');
  const isJoined = id => V.store.joinedGroups.includes(id);
  const isRequested = id => V.store.requestedGroups.includes(id);

  function minePosts(groupId) {
    return V.store.groupPosts[groupId] || [];
  }

  /* top-level feed: my posts (newest first), then seeded posts. replyTo posts
     are replies, not feed items. Blocked authors filtered everywhere. */
  function feedPosts(group) {
    const mine = minePosts(group.id).filter(p => !p.replyTo).slice().reverse();
    const seeded = (group.posts || []).filter(p => !V.store.blocked.includes(p.authorId));
    return mine.concat(seeded);
  }

  function repliesFor(group, post) {
    const seeded = (post.replies || []).filter(r => !V.store.blocked.includes(r.authorId));
    const mine = minePosts(group.id)
      .filter(p => p.replyTo === post.id)
      .map(p => ({ authorId: 'me', text: p.text, ts: p.ts }));
    return seeded.concat(mine);
  }

  function findPost(group, postId) {
    return minePosts(group.id).find(p => p.id === postId)
      || (group.posts || []).find(p => p.id === postId)
      || null;
  }

  function addPost(groupId, text, replyTo) {
    const posts = (V.store.groupPosts[groupId] = V.store.groupPosts[groupId] || []);
    const post = { id: V.uid('gp'), authorId: 'me', text, ts: new Date().toISOString(), likes: 0, replies: [] };
    if (replyTo) post.replyTo = replyTo;
    posts.push(post);
    V.save();
  }

  /* ---------- list ---------- */
  function groupRow(g, lock) {
    const letter = (g.name || '?').charAt(0).toUpperCase();
    return `
      <a class="list-row press" href="#/groups/${V.esc(g.id)}">
        <div class="avatar g${(g.gradientIdx || 0) % 12}" style="width:46px;height:46px;font-size:17px">
          <span style="position:relative;z-index:1">${V.esc(letter)}</span>
        </div>
        <div class="grow">
          <div class="name">${V.esc(g.name)}</div>
          <div class="sub">${V.esc(g.tag)} · ${fmtCount(g.membersCount)} members</div>
        </div>
        ${lock ? `<span style="color:var(--champagne-dim)">${V.icon('lock', 15)}</span>` : ''}
        <span style="color:var(--mauve-dim)">${V.icon('chevronR', 18)}</span>
      </a>`;
  }

  function section(label, list, lock) {
    if (!list.length) return '';
    return `
      <div class="eyebrow gold" style="margin:24px 0 2px">${V.esc(label)}</div>
      <div class="stagger">${list.map(g => groupRow(g, lock)).join('')}</div>`;
  }

  function renderList() {
    const groups = V.allGroups();
    const mine = groups.filter(g => isJoined(g.id));
    const open = groups.filter(g => g.privacy === 'open' && !isJoined(g.id));
    const request = groups.filter(g => g.privacy === 'request' && !isJoined(g.id));
    return `
      <div style="margin-bottom:4px">
        <div class="eyebrow gold" style="margin-bottom:4px">Find your people</div>
        <h1 class="display" style="font-size:32px">Circles.</h1>
      </div>
      ${section('Yours', mine, false)}
      ${section('Open doors', open, false)}
      ${section('Request only', request, true)}
    `;
  }

  /* ---------- detail ---------- */
  function renderReply(r) {
    const a = V.profileById(r.authorId);
    if (!a) return '';
    return `
      <div class="row" style="align-items:flex-start;gap:10px">
        <button class="press" data-author="${V.esc(r.authorId)}" aria-label="View profile" style="flex-shrink:0">${V.avatar(a, 28)}</button>
        <div style="flex:1;min-width:0">
          <div class="row" style="gap:7px">
            <span class="small" style="font-weight:400">${V.esc((a.names || []).join(' & '))}</span>
            <span class="muted small">${V.esc(V.timeAgo(r.ts))}</span>
          </div>
          <div class="small" style="margin-top:2px;overflow-wrap:break-word">${V.esc(r.text)}</div>
        </div>
      </div>`;
  }

  function renderPost(group, post) {
    const author = V.profileById(post.authorId);
    if (!author) return '';
    const liked = V.store.postLikes.includes(post.id);
    const likeCount = (post.likes || 0) + (liked ? 1 : 0);
    const replies = repliesFor(group, post);
    return `
      <div class="card" style="padding:15px 16px;margin-bottom:12px">
        <div class="row" style="align-items:flex-start;gap:12px">
          <button class="press" data-author="${V.esc(post.authorId)}" aria-label="View profile" style="flex-shrink:0">${V.avatar(author, 40)}</button>
          <div style="flex:1;min-width:0">
            <div class="row" style="gap:6px">
              <button class="press" data-author="${V.esc(post.authorId)}" style="font-weight:400;font-size:14.5px;text-align:left">${V.esc((author.names || []).join(' & '))}</button>
              ${author.verified ? `<span style="color:var(--champagne)">${V.icon('verified', 13)}</span>` : ''}
              <span class="muted small" style="margin-left:auto;flex-shrink:0">${V.esc(V.timeAgo(post.ts))}</span>
            </div>
            <p style="margin-top:5px;font-size:14.5px;overflow-wrap:break-word">${V.esc(post.text)}</p>
          </div>
        </div>
        <div class="row" style="gap:22px;margin-top:10px;padding-left:52px">
          <button class="press" data-like="${V.esc(post.id)}" aria-pressed="${liked}" aria-label="Like post"
            style="display:inline-flex;align-items:center;gap:6px;font-size:13px;color:${liked ? 'var(--rouge)' : 'var(--mauve)'}">
            ${V.icon(liked ? 'heartFill' : 'heart', 16)} ${likeCount}
          </button>
          <button class="press" data-reply="${V.esc(post.id)}" aria-label="Reply to post"
            style="display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--mauve)">
            ${V.icon('chat', 16)} ${replies.length}
          </button>
          <button class="press" data-flag aria-label="Report post" style="margin-left:auto;color:var(--mauve-dim)">${V.icon('flag', 14)}</button>
        </div>
        ${replies.length ? `
          <div style="margin-top:12px;padding-left:52px;display:flex;flex-direction:column;gap:12px">
            ${replies.map(renderReply).join('')}
          </div>` : ''}
      </div>`;
  }

  function renderFeed(group) {
    const joined = isJoined(group.id);
    const posts = feedPosts(group);
    const composer = (V.store.onboarded && joined) ? `
      <div class="row" style="margin:12px 0 16px">
        ${V.avatar(V.me(), 38)}
        <input class="input" data-composer placeholder="Say something to the room" maxlength="400" style="flex:1">
        <button class="iconbtn press" data-send aria-label="Post to the circle" style="color:var(--rouge);border-color:rgba(194,68,99,.3)">${V.icon('send', 18)}</button>
      </div>` : '';
    const body = posts.length
      ? `<div class="stagger">${posts.map(p => renderPost(group, p)).join('')}</div>`
      : `
        <div class="empty">
          ${V.icon('chat', 34)}
          <div class="empty-title">First word is yours.</div>
          <p>Say hello, the room is listening.</p>
        </div>`;
    return `
      <div class="eyebrow gold" style="margin:24px 0 8px">The conversation</div>
      ${composer}
      ${body}`;
  }

  function renderDetail(group) {
    const joined = isJoined(group.id);
    const requested = isRequested(group.id);
    let control;
    if (joined) {
      control = `<span class="chip chip-on">${V.icon('check', 13)} Member</span>`;
    } else if (requested) {
      control = `<span class="chip" style="opacity:.55">${V.icon('clock', 13)} Requested</span>`;
    } else if (group.privacy === 'open') {
      control = `<button class="btn btn-rouge btn-sm press" data-join>Join circle</button>`;
    } else {
      control = `<button class="btn btn-rouge btn-sm press" data-request>Request to join</button>`;
    }
    // Request-only circles are private: a non-member sees a locked room, never
    // the feed, member rail, or post likes. Open circles stay fully visible.
    const gated = group.privacy === 'request' && !joined;
    const members = (group.memberIds || [])
      .map(id => V.profileById(id))
      .filter(p => p && !V.store.blocked.includes(p.id));
    const room = gated ? `
      <div class="eyebrow gold" style="margin:22px 0 10px">The room</div>
      <div class="card" style="text-align:center;padding:30px 22px">
        <span style="color:var(--champagne-dim);display:inline-flex">${V.icon('lock', 32)}</span>
        <div class="display" style="font-size:20px;margin-top:12px">This circle is request only.</div>
        <p class="muted" style="margin:6px auto 18px;font-size:14px;max-width:34ch">Request to join to see the room.</p>
        ${control}
      </div>` : `
      ${members.length ? `
        <div class="eyebrow gold" style="margin:22px 0 10px">In the room</div>
        <div class="chiprow-scroll">
          ${members.map(p => `<button class="press" data-member="${V.esc(p.id)}" aria-label="${V.esc((p.names || []).join(' & '))}" style="flex-shrink:0">${V.avatar(p, 46)}</button>`).join('')}
        </div>` : ''}
      ${renderFeed(group)}`;
    return `
      <div class="pane" style="height:150px">
        <div class="pane-bg g${(group.gradientIdx || 0) % 12}"></div>
        <div class="pane-shade"></div>
        <div class="pane-body">
          <div class="display" style="font-size:30px;font-weight:600">${V.esc(group.name)}</div>
        </div>
      </div>
      <div class="spread" style="margin-top:14px;align-items:flex-start">
        <div style="min-width:0">
          <div style="font-size:14.5px">${V.esc(group.tag)}</div>
          <div class="muted small" style="margin-top:2px">${fmtCount(group.membersCount)} members · ${privacyLabel(group)}</div>
        </div>
        <div class="row" style="gap:8px;flex-shrink:0">
          ${control}
          <button class="iconbtn press" data-dots aria-label="Circle options">${V.icon('dots', 18)}</button>
        </div>
      </div>
      <p class="muted" style="margin-top:12px;font-size:14px">${V.esc(group.desc || '')}</p>
      ${room}
    `;
  }

  function renderNotFound() {
    return `
      <div class="empty">
        ${V.icon('moon', 34)}
        <div class="empty-title">This circle slipped away.</div>
        <p>It may have closed its doors. Plenty of other rooms are open.</p>
        <a class="btn btn-sm press" href="#/groups">Back to circles</a>
      </div>`;
  }

  /* ---------- actions ---------- */
  function join(groupId) {
    if (!V.gate('Join to take part. It only takes a minute.')) return;
    if (!isJoined(groupId)) V.store.joinedGroups.push(groupId);
    V.store.requestedGroups = V.store.requestedGroups.filter(id => id !== groupId);
    V.save();
    V.haptic();
    V.toast('Welcome in.', 'wave');
    V.refresh();
  }

  function request(groupId) {
    if (!V.gate('Join to take part. It only takes a minute.')) return;
    if (!isRequested(groupId)) V.store.requestedGroups.push(groupId);
    V.save();
    V.toast('Request sent. A host will say hi soon.', 'check');
    V.refresh();
  }

  function toggleLike(postId) {
    if (!V.gate('Join to take part. It only takes a minute.')) return;
    const i = V.store.postLikes.indexOf(postId);
    if (i >= 0) V.store.postLikes.splice(i, 1);
    else { V.store.postLikes.push(postId); V.haptic(); }
    V.save();
    V.refresh();
  }

  function sendPost(root, groupId) {
    if (!V.gate('Join to take part. It only takes a minute.')) return;
    const input = root.querySelector('[data-composer]');
    if (!input) return;
    const text = input.value.trim();
    if (!text) { input.focus(); return; }
    addPost(groupId, text, null);
    V.refresh();
  }

  function openReplySheet(groupId, postId) {
    if (!V.gate('Join to take part. It only takes a minute.')) return;
    const group = V.groupById(groupId);
    if (!group) return;
    if (!isJoined(groupId)) { V.toast('Join the circle to reply.', 'lock'); return; }
    const post = findPost(group, postId);
    if (!post) return;
    const author = V.profileById(post.authorId);
    V.sheet(`
      <div class="section-title">Reply</div>
      <div class="card" style="padding:14px 16px;margin-bottom:16px">
        <div class="row" style="gap:10px">
          ${author ? V.avatar(author, 30) : ''}
          <span class="small">${V.esc(author ? (author.names || []).join(' & ') : 'A member')}</span>
          <span class="muted small" style="margin-left:auto">${V.esc(V.timeAgo(post.ts))}</span>
        </div>
        <p class="muted" style="margin-top:8px;font-size:14px">${V.esc(post.text)}</p>
      </div>
      <div class="field">
        <label>Your reply</label>
        <input class="input" data-reply-input placeholder="Keep it warm" maxlength="400">
      </div>
      <button class="btn btn-rouge btn-block press" data-reply-send>Send reply</button>
    `, {
      onMount(el, close) {
        const input = el.querySelector('[data-reply-input]');
        const send = () => {
          const text = input.value.trim();
          if (!text) { input.focus(); return; }
          addPost(groupId, text, postId);
          close();
          V.refresh();
        };
        el.querySelector('[data-reply-send]').addEventListener('click', send);
        input.addEventListener('keydown', ev => { if (ev.key === 'Enter') send(); });
        setTimeout(() => input.focus(), 350);
      },
    });
  }

  function openMenuSheet(groupId) {
    const group = V.groupById(groupId);
    if (!group) return;
    const joined = isJoined(groupId);
    const requested = isRequested(groupId);
    V.sheet(`
      <div class="section-title">${V.esc(group.name)}</div>
      <div style="display:flex;flex-direction:column;gap:10px">
        ${joined ? `<button class="btn btn-block press" data-leave>Leave circle</button>` : ''}
        ${requested ? `<button class="btn btn-block press" data-withdraw>Withdraw request</button>` : ''}
        <button class="btn btn-danger btn-block press" data-report>Report circle</button>
      </div>
    `, {
      onMount(el, close) {
        const leave = el.querySelector('[data-leave]');
        if (leave) leave.addEventListener('click', async () => {
          close();
          const ok = await V.ask(`Leave ${group.name}? The door stays open if you change your mind.`, { confirm: 'Leave', title: 'Leave circle' });
          if (ok) {
            V.store.joinedGroups = V.store.joinedGroups.filter(id => id !== groupId);
            V.save();
            V.toast('You slipped out quietly.', 'moon');
            V.refresh();
          }
        });
        const withdraw = el.querySelector('[data-withdraw]');
        if (withdraw) withdraw.addEventListener('click', () => {
          V.store.requestedGroups = V.store.requestedGroups.filter(id => id !== groupId);
          V.save();
          close();
          V.toast('Request withdrawn.', 'check');
          V.refresh();
        });
        el.querySelector('[data-report]').addEventListener('click', () => { close(); V.report('circle'); });
      },
    });
  }

  /* ---------- view ---------- */
  V.views.groups = {
    title: 'Circles',
    tab: 'groups',
    render(params) {
      const id = params.parts[0];
      if (!id) return renderList();
      const group = V.groupById(id);
      if (!group) return renderNotFound();
      return renderDetail(group);
    },
    mount(root, params) {
      const groupId = params.parts[0] || null;
      root.addEventListener('click', ev => {
        const hit = sel => ev.target.closest(sel);
        const member = hit('[data-member]');
        if (member) { V.openProfile(member.dataset.member); return; }
        const author = hit('[data-author]');
        if (author) {
          if (author.dataset.author !== 'me') V.openProfile(author.dataset.author);
          return;
        }
        const like = hit('[data-like]');
        if (like) { toggleLike(like.dataset.like); return; }
        const reply = hit('[data-reply]');
        if (reply) { openReplySheet(groupId, reply.dataset.reply); return; }
        if (hit('[data-flag]')) { V.report('post'); return; }
        if (hit('[data-join]')) { join(groupId); return; }
        if (hit('[data-request]')) { request(groupId); return; }
        if (hit('[data-dots]')) { openMenuSheet(groupId); return; }
        if (hit('[data-send]')) { sendPost(root, groupId); return; }
      });
      root.addEventListener('keydown', ev => {
        if (ev.key === 'Enter' && ev.target && ev.target.matches && ev.target.matches('[data-composer]')) {
          sendPost(root, groupId);
        }
      });
    },
  };
})();

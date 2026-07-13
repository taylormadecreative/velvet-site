/* VELVET demo dataset — Dallas/Fort Worth. Shapes: DESIGN.md §6.
   All content is fictional and SFW. Addresses never appear in data. */
(function () {
  const V = (window.VELVET = window.VELVET || {});

  V.data = {
    tags: [
      'Newbies welcome', 'Soft swap', 'Full swap', 'Same room', 'Voyeur friendly',
      'Club nights', 'House parties', 'Hotel takeovers', 'Drinks first', 'Friends first',
      'Dinner dates', 'Travel & resorts', 'Poolside', 'LGBTQ+ friendly',
      'Bi-curious friendly', 'Slow burn',
    ],

    profiles: [
      {
        id: 'p1', type: 'couple', names: ['Jae', 'Simone'], ages: [38, 35],
        city: 'Dallas', area: 'Uptown', distanceMi: 2.8,
        vibe: 'The couple your favorite couple warned you about.',
        bio: 'Eight years in the lifestyle, five hosting. We throw the parties we always wanted to be invited to. Come say hi at the door, we remember faces.',
        tags: ['Club nights', 'Full swap', 'Hotel takeovers', 'LGBTQ+ friendly'],
        boundaries: 'We talk first, always. If the vibe is off, a drink and good music is plenty.',
        verified: true, host: true, gradientIdx: 0, photoCount: 8, privateCount: 12,
        lastActive: '2026-07-01T01:20:00', discreet: true,
      },
      {
        id: 'p2', type: 'couple', names: ['Marcus', 'Whitley'], ages: [42, 39],
        city: 'Frisco', area: 'Frisco', distanceMi: 21.4,
        vibe: 'Grown, settled, and still sneaking out on school nights.',
        bio: 'Married 15 years, playing for 4. Wine collectors, live music people. We move slow and laugh a lot. Friendship first is not a cliche for us.',
        tags: ['Drinks first', 'Soft swap', 'Friends first', 'Dinner dates'],
        boundaries: 'Soft swap only, same room. And we always drive ourselves home.',
        verified: true, host: false, gradientIdx: 1, photoCount: 6, privateCount: 9,
        lastActive: '2026-06-30T22:05:00', discreet: true,
      },
      {
        id: 'p3', type: 'single', names: ['Nadia'], ages: [31],
        city: 'Dallas', area: 'Lower Greenville', distanceMi: 4.1,
        vibe: 'Here for the women, the wardrobe, and the war stories.',
        bio: 'Nurse by day. I came to my first takeover alone and left with a whole friend group. Ask me about my patio garden or my playlist, both slap.',
        tags: ['LGBTQ+ friendly', 'Club nights', 'Friends first', 'Bi-curious friendly'],
        boundaries: 'I choose, I never chase. Respect a no and we stay friends.',
        verified: true, host: false, gradientIdx: 2, photoCount: 5, privateCount: 7,
        lastActive: '2026-06-30T23:47:00', discreet: true,
      },
      {
        id: 'p4', type: 'couple', names: ['Devon', 'Iris'], ages: [34, 33],
        city: 'Dallas', area: 'Bishop Arts', distanceMi: 6.3,
        vibe: 'Art kids who found the after-party.',
        bio: 'He paints, she plans. Two years in, still figuring out our lane and loving the drive. Looking for couples who talk as good as they look.',
        tags: ['Newbies welcome', 'Same room', 'House parties', 'Slow burn'],
        boundaries: 'Same room, soft swap while we learn ourselves. No pressure works both ways.',
        verified: false, host: false, gradientIdx: 3, photoCount: 4, privateCount: 5,
        lastActive: '2026-06-29T20:30:00', discreet: true,
      },
      {
        id: 'p5', type: 'single', names: ['Soraya'], ages: [29],
        city: 'Dallas', area: 'Design District', distanceMi: 3.5,
        vibe: 'Gallery openings by day, guest lists by night.',
        bio: 'Interior designer with a thing for good lighting and better company. Solo by choice. If your profile says party people, I probably already know your DJ.',
        tags: ['Club nights', 'Voyeur friendly', 'LGBTQ+ friendly', 'Drinks first'],
        boundaries: 'Flirt freely, touch never without asking. I set the pace.',
        verified: true, host: false, gradientIdx: 4, photoCount: 7, privateCount: 10,
        lastActive: '2026-07-01T00:15:00', discreet: true,
      },
      {
        id: 'p6', type: 'couple', names: ['Andre', 'Camille'], ages: [45, 43],
        city: 'Plano', area: 'Plano', distanceMi: 18.9,
        vibe: 'Your lifestyle godparents. Yes, there will be a charcuterie board.',
        bio: 'Twelve years in. We host the newbie socials because somebody hosted ours and it changed everything. Zero pressure, endless questions welcome.',
        tags: ['Newbies welcome', 'Friends first', 'Dinner dates', 'Hotel takeovers'],
        boundaries: 'We mentor first, play rarely, and only with old friends.',
        verified: true, host: true, gradientIdx: 5, photoCount: 6, privateCount: 4,
        lastActive: '2026-06-30T21:10:00', discreet: false,
      },
      {
        id: 'p7', type: 'single', names: ['Tobias'], ages: [37],
        city: 'Addison', area: 'Addison', distanceMi: 11.2,
        vibe: 'The rare unicorn stallion with references.',
        bio: 'Firefighter, marathon runner, third wheel with excellent manners. Vouched by three couples on here. I know my role and I play it well.',
        tags: ['Same room', 'Drinks first', 'House parties', 'Slow burn'],
        boundaries: 'Couples lead, I follow. Verification call before anything, always.',
        verified: true, host: false, gradientIdx: 6, photoCount: 5, privateCount: 6,
        lastActive: '2026-06-30T18:44:00', discreet: true,
      },
      {
        id: 'p8', type: 'couple', names: ['Quincy', 'Amara'], ages: [36, 36],
        city: 'Dallas', area: 'Oak Lawn', distanceMi: 3.0,
        vibe: 'Twin flames, same birthday, double trouble.',
        bio: 'Chef and a sommelier, so yes, dinner at ours is the move. We keep a small circle and grow it slow. Music heads, vinyl only.',
        tags: ['Dinner dates', 'Full swap', 'House parties', 'LGBTQ+ friendly'],
        boundaries: 'Dinner first, chemistry decides the rest. We never split up.',
        verified: true, host: false, gradientIdx: 7, photoCount: 9, privateCount: 11,
        lastActive: '2026-06-30T23:58:00', discreet: true,
      },
      {
        id: 'p9', type: 'couple', names: ['Silas', 'Wren'], ages: [40, 38],
        city: 'Fort Worth', area: 'Fort Worth', distanceMi: 28.6,
        vibe: 'Cowtown classy. We clean up dangerous.',
        bio: 'Rancher money, city taste. Seven years in the lifestyle, mostly resort trips and takeovers. We fly out for the good ones and host when home.',
        tags: ['Travel & resorts', 'Hotel takeovers', 'Full swap', 'Poolside'],
        boundaries: 'Full swap with the right energy. We debrief over breakfast, together.',
        verified: false, host: false, gradientIdx: 8, photoCount: 7, privateCount: 8,
        lastActive: '2026-06-29T22:20:00', discreet: true,
      },
      {
        id: 'p10', type: 'single', names: ['Marisol'], ages: [33],
        city: 'Dallas', area: 'Knox-Henderson', distanceMi: 4.7,
        vibe: 'Salsa instructor. Yes, I will fix your two-step.',
        bio: 'Dance floor first, everything else later. I come to events for the energy and stay for the people. Bilingual, big laugh, bigger boundaries.',
        tags: ['Club nights', 'LGBTQ+ friendly', 'Friends first', 'Poolside'],
        boundaries: 'Dance with everyone, leave with who I came with: me.',
        verified: true, host: false, gradientIdx: 9, photoCount: 6, privateCount: 5,
        lastActive: '2026-07-01T00:40:00', discreet: true,
      },
      {
        id: 'p11', type: 'couple', names: ['Dorian', 'Elle'], ages: [30, 29],
        city: 'Irving', area: 'Las Colinas', distanceMi: 12.8,
        vibe: 'Brand new and doing the homework.',
        bio: 'Six months in, zero parties so far, a hundred questions. Looking for patient friends and a first event that will not eat us alive. Be gentle.',
        tags: ['Newbies welcome', 'Friends first', 'Voyeur friendly', 'Slow burn'],
        boundaries: 'Watching and talking only for now. We will tell you when that changes.',
        verified: false, host: false, gradientIdx: 10, photoCount: 3, privateCount: 2,
        lastActive: '2026-06-30T19:55:00', discreet: true,
      },
      {
        id: 'p12', type: 'couple', names: ['Rocco', 'Priya'], ages: [48, 44],
        city: 'Cedar Hill', area: 'Cedar Hill', distanceMi: 16.5,
        vibe: 'Empty nesters. The nest is now a very nice pool.',
        bio: 'Second act people. Kids launched, pool heated, calendar open. We host daytime socials because not everything has to happen at midnight.',
        tags: ['Poolside', 'House parties', 'Drinks first', 'Travel & resorts'],
        boundaries: 'Daylight friendly, low pressure. Our house rules are posted on the fridge.',
        verified: true, host: true, gradientIdx: 11, photoCount: 8, privateCount: 6,
        lastActive: '2026-06-30T16:30:00', discreet: false,
      },
    ],

    /* profiles that already liked "you" — liking them back is an instant match */
    likesYou: ['p2', 'p5', 'p9', 'p4', 'p8', 'p10'],

    events: [
      {
        id: 'ev-onyx', title: 'Onyx After Dark', tag: 'The grand opening of the season',
        hostId: 'p1',
        venue: { kind: 'club', name: 'The Onyx Room', area: 'Design District' },
        date: '2026-07-11', start: '21:00', end: '02:00', gradientIdx: 1, featured: true,
        desc: 'Our flagship club night returns. Two floors, live DJ till close, private lounges upstairs, and the door policy that keeps it grown. First hour is mingle-only, house rule, so nobody has to be smooth on arrival.',
        dress: 'Cocktail sharp. All black encouraged, sneakers turned away.',
        perks: ['Welcome champagne on arrival', 'Coat and phone check', 'Private lounge access for VIP', 'Ride pickup zone at the door'],
        rules: ['18+ with ID, no exceptions', 'Ask before you touch, every time', 'No phones past the lobby', 'The host team wears gold pins, find us anytime'],
        tiers: [
          { id: 't1', name: 'Couples', price: 95, note: 'Admits two', left: 38 },
          { id: 't2', name: 'Single ladies', price: 30, note: 'Admits one', left: 22 },
          { id: 't3', name: 'Velvet Rope VIP', price: 165, note: 'Admits two, lounge + host intro', left: 6 },
        ],
        goingIds: ['p2', 'p3', 'p5', 'p8', 'p10'], interested: 87,
      },
      {
        id: 'ev-glow', title: 'Afterglow Rooftop Social', tag: 'Golden hour, zero pressure',
        hostId: 'p12',
        venue: { kind: 'rooftop', name: 'Ember Rooftop', area: 'Uptown' },
        date: '2026-07-10', start: '19:00', end: '23:00', gradientIdx: 9, featured: false,
        desc: 'A mixer, not a play party. Sunset views, a signature cocktail, and icebreakers that are actually not terrible. This is where the group chats start. Perfect first event.',
        dress: 'Summer smart. Bring a layer for the breeze.',
        perks: ['First cocktail included', 'Icebreaker bingo with prizes', 'Photographer-free zone, always'],
        rules: ['18+ with ID', 'Social event, keep it PG up here', 'What you hear on the roof stays on the roof'],
        tiers: [
          { id: 't1', name: 'Couples', price: 40, note: 'Admits two', left: 26 },
          { id: 't2', name: 'Singles', price: 25, note: 'Admits one', left: 14 },
        ],
        goingIds: ['p4', 'p6', 'p11', 'p10'], interested: 52,
      },
      {
        id: 'ev-suite', title: 'The Suite Life: Hotel Takeover', tag: 'Two floors. One key card. No curfew.',
        hostId: 'p6',
        venue: { kind: 'hotel', name: 'The Marlowe Hotel', area: 'Addison' },
        date: '2026-07-18', start: '20:00', end: '03:00', gradientIdx: 3, featured: true,
        desc: 'Floors nine and ten are ours. Hospitality suite with an open bar till midnight, themed suites hosted by veteran couples, and a quiet floor lounge for talkers. Room blocks available when you buy your pass.',
        dress: 'Lobby legal, then whatever the suite calls for.',
        perks: ['Hospitality suite open bar till 12', 'Discounted room block link with pass', 'Late checkout arranged for pass holders', 'Sunday recovery brunch invite'],
        rules: ['Pass holders only past the elevator', 'Suite hosts set suite rules, read the door card', 'A closed door means closed', 'Wristbands must stay visible'],
        tiers: [
          { id: 't1', name: 'Couples pass', price: 145, note: 'Admits two', left: 19 },
          { id: 't2', name: 'Suite host', price: 240, note: 'Admits two, your own themed suite', left: 3 },
        ],
        goingIds: ['p1', 'p2', 'p8', 'p9', 'p3'], interested: 64,
      },
      {
        id: 'ev-newbie', title: 'First Timers Social: Cocktails & Questions', tag: 'Every veteran was new once',
        hostId: 'p6',
        venue: { kind: 'private', name: 'The Velvet Annex', area: 'Deep Ellum' },
        date: '2026-07-17', start: '19:30', end: '22:30', gradientIdx: 5, featured: false,
        desc: 'A guided evening for the lifestyle-curious. Real talk from host couples, anonymous question cards, and absolutely nothing to opt into. You will leave with answers and probably three new friends.',
        dress: 'Come as you are.',
        perks: ['Anonymous question box, answered live', 'Newbie guidebook to take home', 'Buddy matching for your first big event'],
        rules: ['18+ with ID', 'Conversation only, this is a classroom with cocktails', 'No recruiting, no pitching, no pressure'],
        tiers: [
          { id: 't1', name: 'Seat reservation', price: 15, note: 'Per person, credited at the bar', left: 31 },
        ],
        goingIds: ['p11', 'p4'], interested: 43,
      },
      {
        id: 'ev-masq', title: 'Masquerade Noir', tag: 'Black tie. Gold masks. New names.',
        hostId: 'p1',
        venue: { kind: 'private', name: 'A private estate', area: 'Preston Hollow' },
        date: '2026-07-25', start: '21:00', end: '03:00', gradientIdx: 0, featured: true,
        desc: 'One night a season we go formal. Estate grounds, string quartet till eleven, DJ after. Masks stay on till midnight, house tradition. Address releases to pass holders 24 hours before doors.',
        dress: 'Black tie, mask required. Masks available at the door for the unprepared.',
        perks: ['Valet included', 'Champagne tower at midnight', 'Estate pool open, towels provided', 'Discretion staff at every door'],
        rules: ['Passes are name-matched to ID at the gate', 'Masks on till midnight', 'No photography, phones stay in the car or the check', 'The house word ends any conversation, no questions'],
        tiers: [
          { id: 't1', name: 'Couples', price: 180, note: 'Admits two', left: 24 },
          { id: 't2', name: 'Single ladies', price: 60, note: 'Admits one', left: 9 },
          { id: 't3', name: 'Patron table', price: 290, note: 'Admits two, reserved table + bottle', left: 4 },
        ],
        goingIds: ['p5', 'p8', 'p9', 'p3', 'p10', 'p2'], interested: 118,
      },
      {
        id: 'ev-splash', title: 'Daylight: A Pool Social', tag: 'Sunscreen, spritzes, and good company',
        hostId: 'p12',
        venue: { kind: 'pool', name: 'Casa Azul', area: 'Southlake' },
        date: '2026-08-01', start: '13:00', end: '19:00', gradientIdx: 7, featured: false,
        desc: 'Our famous daytime social. Heated pool, frozen drinks, a grill that does not quit, and cabana conversations. Family-style dinner at six for whoever is still floating.',
        dress: 'Swimwear plus cover for the dinner table.',
        perks: ['Frozen drink bar all day', 'Grill plates included', 'Cabana reservations for VIP', 'Sunscreen station, we are not kidding'],
        rules: ['18+ guest list, ID at the gate', 'Pool is social, suites are private, know the difference', 'Glass stays out of the pool area'],
        tiers: [
          { id: 't1', name: 'Couples', price: 65, note: 'Admits two', left: 17 },
          { id: 't2', name: 'Singles', price: 35, note: 'Admits one', left: 8 },
        ],
        goingIds: ['p6', 'p10', 'p1'], interested: 39,
      },
    ],

    groups: [
      {
        id: 'g-afterdark', name: 'DFW After Dark', tag: 'The city-wide circle', privacy: 'open',
        membersCount: 1874, memberIds: ['p1', 'p2', 'p3', 'p5', 'p8', 'p9', 'p10'], gradientIdx: 1,
        desc: 'The main room. Event chatter, recaps without receipts, and the running list of which valet lines move fastest. Be cool, be kind, be discreet.',
        tags: ['Club nights', 'Hotel takeovers'],
        posts: [
          { id: 'gp1', authorId: 'p1', ts: '2026-06-30T21:12:00', likes: 46, text: 'Onyx After Dark is officially our biggest door list ever. First hour is mingle-only as always. New faces: find a gold pin, we will walk you in ourselves.', replies: [
            { authorId: 'p3', ts: '2026-06-30T21:40:00', text: 'The gold pin walk-in saved my first night. Do it, newbies.' },
            { authorId: 'p8', ts: '2026-06-30T22:03:00', text: 'Coat check taking phones again? Asking for my screen time report.' },
          ]},
          { id: 'gp2', authorId: 'p9', ts: '2026-06-29T19:25:00', likes: 31, text: 'Fort Worth crew rolling deep to the Marlowe takeover. We rented the quiet floor lounge from 10 to 11 for a Cowtown meetup, come through.', replies: [
            { authorId: 'p2', ts: '2026-06-29T20:11:00', text: 'Frisco says hi. We will bring the good bourbon.' },
          ]},
          { id: 'gp3', authorId: 'p10', ts: '2026-06-28T15:50:00', likes: 27, text: 'PSA from your dance teacher: the two-step clinic before Afterglow is free. If you step on your partner at Onyx after skipping it, that is on you.', replies: [] },
        ],
      },
      {
        id: 'g-firsttimers', name: 'First Timers Lounge', tag: 'No dumb questions, ever', privacy: 'open',
        membersCount: 642, memberIds: ['p6', 'p11', 'p4'], gradientIdx: 5,
        desc: 'The soft landing. Run by veteran host couples who answer everything, anonymously if you want. Read the pinned guide, then ask away.',
        tags: ['Newbies welcome', 'Friends first'],
        posts: [
          { id: 'gp4', authorId: 'p6', ts: '2026-06-30T17:05:00', likes: 58, text: 'Pinned for July: the anonymous question box for Cocktails & Questions is open. Nothing is too basic. Last month someone asked what to do with their hands and honestly, great question.', replies: [
            { authorId: 'p11', ts: '2026-06-30T18:22:00', text: 'We submitted four questions and feel seen already.' },
          ]},
          { id: 'gp5', authorId: 'p4', ts: '2026-06-28T20:30:00', likes: 22, text: 'Six months ago we joined this group terrified. Tonight we bought passes to our second event and picked the outfits in under an hour. Growth.', replies: [
            { authorId: 'p6', ts: '2026-06-28T21:01:00', text: 'This is the content we host for. Proud of you two.' },
          ]},
        ],
      },
      {
        id: 'g-brunch', name: 'Sunday Brunch Club', tag: 'Daylight people', privacy: 'open',
        membersCount: 318, memberIds: ['p12', 'p6', 'p10', 'p2'], gradientIdx: 9,
        desc: 'Proof the lifestyle has a daytime setting. Monthly brunches, pool days, patio crawls. Bottomless conversation, optional mimosas.',
        tags: ['Poolside', 'Dinner dates'],
        posts: [
          { id: 'gp6', authorId: 'p12', ts: '2026-06-29T11:15:00', likes: 34, text: 'Casa Azul pool social hits August 1. Grill requests in the comments. Last summer someone said just surprise us and we are still hearing about the cauliflower.', replies: [
            { authorId: 'p10', ts: '2026-06-29T12:02:00', text: 'Brisket or we riot, respectfully.' },
          ]},
        ],
      },
      {
        id: 'g-takeover', name: 'Takeover Travel Crew', tag: 'Passports and room blocks', privacy: 'request',
        membersCount: 507, memberIds: ['p9', 'p1', 'p8'], gradientIdx: 3,
        desc: 'Group trips, resort weeks, and out-of-state takeovers. Request to join, a host will say hi first. We vet because we travel together.',
        tags: ['Travel & resorts', 'Hotel takeovers'],
        posts: [
          { id: 'gp7', authorId: 'p9', ts: '2026-06-27T14:40:00', likes: 41, text: 'Cancun resort week is confirmed for October. 22 rooms held. Deposit thread goes up Friday, returning travelers get 48 hours first.', replies: [] },
        ],
      },
      {
        id: 'g-winedown', name: 'Wine Down Wednesdays', tag: 'Midweek, mid-volume', privacy: 'open',
        membersCount: 233, memberIds: ['p2', 'p8', 'p5'], gradientIdx: 7,
        desc: 'A quiet weekly patio takeover. One long table, decent bottles, zero agenda. The opposite of a club night and proudly so.',
        tags: ['Drinks first', 'Friends first'],
        posts: [
          { id: 'gp8', authorId: 'p2', ts: '2026-06-30T16:20:00', likes: 18, text: 'This week we are back at the covered patio. Whitley found a Grenache under $30 that drinks like a secret. Table from 7.', replies: [
            { authorId: 'p5', ts: '2026-06-30T16:58:00', text: 'Saving my seat next to the Grenache, thanks.' },
          ]},
        ],
      },
      {
        id: 'g-hosts', name: 'The Vetted: Hosts Circle', tag: 'For the people who throw it', privacy: 'request',
        membersCount: 121, memberIds: ['p1', 'p6', 'p12'], gradientIdx: 0,
        desc: 'Hosts only. Venue intel, security contacts, door list tools, and the group brain for keeping every event safe and smooth. Request with your event history.',
        tags: ['House parties', 'Club nights'],
        posts: [
          { id: 'gp9', authorId: 'p1', ts: '2026-06-26T10:30:00', likes: 25, text: 'Reminder: the shared incident report template is in the pinned doc. One report per event, even quiet nights. The data keeps us all safer.', replies: [] },
        ],
      },
    ],

    conversations: [
      {
        id: 'c1', profileId: 'p2', unread: 1,
        msgs: [
          { from: 'them', ts: '2026-06-29T21:04:00', text: 'You two coming to the Marlowe takeover? We owe you that bourbon tasting.' },
          { from: 'me', ts: '2026-06-29T21:32:00', text: 'Passes bought this morning. Whitley picking the pours?' },
          { from: 'them', ts: '2026-06-30T22:05:00', text: 'She already built a flight. Quiet floor lounge, 10pm. Dress code is grown.' },
        ],
      },
      {
        id: 'c2', profileId: 'p9', unread: 2,
        msgs: [
          { from: 'them', ts: '2026-06-28T19:14:00', text: 'Wren says your profile song choice redeemed all of Dallas. High praise from a Fort Worth snob.' },
          { from: 'me', ts: '2026-06-28T19:41:00', text: 'Tell Wren the vinyl comes with us to the next house party.' },
          { from: 'them', ts: '2026-06-30T20:22:00', text: 'Deal. Also, real talk: Masquerade Noir. In or out? We want a table crew.' },
          { from: 'them', ts: '2026-06-30T20:23:00', text: 'Patron table has 4 left. No pressure. Some pressure.' },
        ],
      },
      {
        id: 'c3', profileId: 'p5', unread: 1,
        msgs: [
          { from: 'them', ts: '2026-06-30T23:50:00', text: 'Matched! I never send first but your boundaries line was actually thoughtful, so. Hi.' },
        ],
      },
    ],
  };

  /* first-run seed: pre-existing matches so the demo opens warm */
  const S = V.store;
  if (S && !S.seeded) {
    ['p2', 'p5', 'p9'].forEach(id => {
      if (!S.matches.includes(id)) S.matches.push(id);
      if (!S.likes.includes(id)) S.likes.push(id);
    });
    if (!S.joinedGroups.includes('g-afterdark')) S.joinedGroups.push('g-afterdark');
    S.seeded = true;
    V.save();
  }
})();

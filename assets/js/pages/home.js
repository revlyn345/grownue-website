const CO = [
  {
    a: 'J',
    c: '#A35F00',
    n: 'Juno Solar',
    s: 'Qualified',
    v: 24,
    l: '12 days ago',
    p: 1,
    x: 'Send the offline clip',
    to: 'Mara',
    q: 1,
    m: 1,
    why: 'Mara usually replies within a day and it has been twelve. She asked about offline mode and never got an answer.',
    d: 'Hi Mara, you asked if installers can work offline. They can, and here is a two-minute clip. Is Tuesday still good?',
  },
  {
    a: 'T',
    c: '#7526E3',
    n: 'Tamarind Hotels',
    s: 'Proposal',
    v: 31,
    l: 'Today',
    p: 5,
    x: 'Send security overview',
    to: 'Dev',
    m: 1,
    why: 'Dev likes it, but Priya signs off. She will ask about guest data, so give him something to forward.',
    d: 'Dev, here is the security overview. Page two covers guest data, the part Priya will want.',
  },
  {
    a: 'K',
    c: '#17765B',
    n: 'Kestrel Freight',
    s: 'Qualified',
    v: 18,
    l: 'Yesterday',
    p: 4,
    x: 'Demo, Thursday 11:00',
    to: 'Lena',
    why: 'The demo is on Thursday. Lena still wants to know if drivers need their own login.',
    d: 'Hi Lena, yes, each driver gets their own login. I will show you on Thursday.',
  },
  {
    a: 'P',
    c: '#0176D3',
    n: 'Palisade Labs',
    s: 'Proposal',
    v: 22,
    l: '2 days ago',
    p: 4,
    x: 'Approve payment terms',
    to: 'Omar',
    m: 1,
    why: 'One thing is open: their lawyer asked for 45 days to pay instead of 30.',
    d: 'Omar, 45 days works for us. The updated contract is attached and ready to sign.',
  },
  {
    a: 'F',
    c: '#A33C62',
    n: 'Fennwick Legal',
    s: 'Qualified',
    v: 12,
    l: '3 days ago',
    p: 3,
    x: 'Share referral report',
    to: 'Grace',
    why: 'Two partners joined the thread. They asked to see how referrals are tracked.',
    d: 'Grace, here is a sample referral report. The partner view on page one is the one you asked about.',
  },
  {
    a: 'H',
    c: '#032D60',
    n: 'Halden Cycles',
    s: 'New',
    v: 11,
    l: '2 days ago',
    p: 3,
    x: 'Intro call, Friday 10:00',
    to: 'Ida',
    why: 'Ruth introduced you on Monday, and Ida is open to a call.',
    d: 'Hi Ida, Friday at 10:00 works well. I have sent an invitation. Looking forward to it.',
  },
  {
    a: 'N',
    c: '#27708F',
    n: 'Northbeam Dental',
    s: 'New',
    v: 7,
    l: '7 days ago',
    p: 2,
    x: 'Send event notes',
    to: 'Sam',
    q: 1,
    why: 'You promised notes after the event. Two of their six clinics still work on paper.',
    d: 'Hi Sam, good to meet you last week. Here are the notes, with an idea for the two clinics still on paper.',
  },
  {
    a: 'O',
    c: '#83542C',
    n: 'Oru Coffee',
    s: 'New',
    v: 4,
    l: 'Today',
    p: 3,
    x: 'Reply with two times',
    to: 'Kemi',
    why: 'They wrote in this morning to ask if you work with roasters.',
    d: 'Hi Kemi, yes, we work with roasters. Would Wednesday at 14:00 or Friday at 11:00 suit you?',
  },
  {
    a: 'M',
    c: '#4F6B28',
    n: 'Marlow and Finch',
    s: 'Won',
    v: 27,
    l: '3 days ago',
    p: 5,
    x: 'Thank Ruth',
    to: 'Ruth',
    b: 1,
    why: 'Ruth sent you a new customer on Monday. She has also mentioned a second office.',
    d: 'Ruth, thank you for introducing Halden Cycles. We are speaking on Friday, and I will let you know how it goes.',
  },
  {
    a: 'B',
    c: '#B23A30',
    n: 'Brightwater Clinics',
    s: 'Won',
    v: 36,
    l: '6 days ago',
    p: 4,
    x: 'January review',
    to: 'Noor',
    b: 1,
    why: 'Noor asked about adding their call centre. Offer a call before the review.',
    d: 'Hi Noor, happy to talk about the call centre. Would the first week of January work, before our review?',
  },
];
const SC = {
  New: ['#E9EEF3', '#3B4E66'],
  Qualified: ['#CFE9FE', '#0B5CAB'],
  Proposal: ['#ECE1F9', '#5A1BA9'],
  Won: ['#D9F5E0', '#1E6B3A'],
};
const STAGE = ['New', 'Qualified', 'Proposal', 'Won'];
const LISTS = {
  all: ['Companies', () => true],
  quiet: ['Gone quiet', (x) => x.q],
  soon: ['Closing soon', (x) => x.m],
  more: ['Could buy more', (x) => x.b],
};
const CALL = [
  {
    label: 'Close date',
    before: '31 March',
    after: '26 February',
    why: '“Need it live before March.” The forecast and reminders follow the new date.',
    c: '#FDDCA8',
    k: '#DD7A01',
    at: 0.3,
  },
  {
    label: 'Decision maker',
    before: 'Dev Anand',
    after: 'Priya Raman',
    why: '“Priya signs off, not me.” Dev stays your main contact.',
    c: '#E5D7FA',
    k: '#7526E3',
    at: 0.58,
  },
  {
    label: 'Next step',
    before: 'Wait to hear',
    after: 'Send the security overview',
    why: '“Send me the security overview.” The reply is drafted and waiting for you.',
    c: '#CFE9FE',
    k: '#0176D3',
    at: 0.88,
  },
];
const QA = [
  {
    q: 'Which deals need me this week?',
    a: 'Four. Start with Juno Solar: they usually reply within a day.',
    rows: [
      ['Juno Solar', '12 days quiet', 100, 1],
      ['Tamarind Hotels', 'Overview due', 60],
      ['Fennwick Legal', 'Report requested', 40],
      ['Palisade Labs', 'One term to approve', 24],
    ],
    src: 'Ordered by how long each has waited on you.',
  },
  {
    q: 'What will we close next quarter?',
    a: 'About $107,000 is likely, from five deals.',
    rows: [
      ['Tamarind Hotels', '$31,000', 100],
      ['Juno Solar', '$24,000', 77, 1],
      ['Palisade Labs', '$22,000', 71],
      ['Kestrel Freight', '$18,000', 58],
      ['Fennwick Legal', '$12,000', 39],
    ],
    src: 'Based on dates mentioned in calls and emails.',
  },
  {
    q: 'Which customers could buy more?',
    a: 'Two are asking already. Brightwater brought it up on Friday.',
    rows: [
      ['Brightwater Clinics', 'Call centre', 100],
      ['Marlow and Finch', 'Second office', 55],
    ],
    src: 'From what customers said in the last 30 days.',
  },
];
class Page extends Grownue.Component {
  constructor() {
    super();
    this.state = { sel: 0, sent: {}, list: 'all', t: 1, f: 0, playing: false, q: 0 };
  }
  componentWillUnmount() {
    clearInterval(this.timer);
  }
  play() {
    clearInterval(this.timer);
    if (this.state.playing) {
      this.setState({ playing: false });
      return;
    }
    this.setState((s) => ({ playing: true, t: s.t >= 1 ? 0 : s.t, f: s.t >= 1 ? -1 : s.f }));
    this.timer = setInterval(
      () =>
        this.setState((s) => {
          const t = Math.min(1, s.t + 0.02);
          let f = s.f;
          CALL.forEach((c, i) => {
            if (s.t < c.at && t >= c.at) f = i;
          });
          if (t >= 1) clearInterval(this.timer);
          return { t, f, playing: t < 1 };
        }),
      130,
    );
  }
  renderVals() {
    const { sel, sent, list, t, f, playing, q } = this.state,
      z = CO[sel],
      done = !!sent[sel];
    const nav = (k) => ({
      on: list === k,
      bg: list === k ? '#D8EBFC' : 'transparent',
      w: list === k ? 500 : 400,
      n: k === 'all' ? '' : String(CO.filter(LISTS[k][1]).length),
      pick: () => this.setState({ list: k, sel: CO.findIndex(LISTS[k][1]) }),
    });
    const rows = CO.map((r, i) => ({ r, i })).filter((o) => LISTS[list][1](o.r));
    const pickF = (n) => () => {
      clearInterval(this.timer);
      this.setState({ f: n, t: 1, playing: false });
    };
    const ph = (n) => ({
      on: f === n,
      pick: pickF(n),
      bg: t >= CALL[n].at ? CALL[n].c : '#EDF3F8',
      ring: f === n ? '0 0 0 2px #032D60' : 'none',
    });
    return {
      all: nav('all'),
      quiet: nav('quiet'),
      soon: nav('soon'),
      more: nav('more'),
      listName: LISTS[list][0],
      count: String(rows.length),
      rows: rows.map(({ r, i }) => {
        const ok = !!sent[i],
          hot = r.p === 1 && !ok,
          on = i === sel,
          pulse = ok ? 5 : r.p;
        return {
          a: r.a,
          c: r.c,
          n: r.n,
          s: r.s,
          sb: SC[r.s][0],
          sc: SC[r.s][1],
          v: `$${r.v},000`,
          l: ok ? 'Just now' : r.l,
          lc: ok ? '#1E6B3A' : hot ? '#8C4B02' : '#3B4E66',
          lw: ok || hot ? 500 : 400,
          x: ok ? 'Waiting for a reply' : r.x,
          xc: '#3B4E66',
          on,
          bg: on ? '#EAF5FE' : '#FFFFFF',
          bars: [0, 1, 2, 3, 4].map((k) => ({
            h: `${6 + k * 2}px`,
            c: k < pulse ? (hot ? '#DD7A01' : '#032D60') : '#D3DFEA',
          })),
          pick: () => this.setState({ sel: i }),
        };
      }),
      p: {
        ask: sel === 0 && list === 'all' ? 'Who should I follow up with today?' : `What about ${z.n}?`,
        why: z.why,
        head: `Draft to ${z.to}`,
        d: z.d,
        open: !done,
        sent: done,
      },
      approve: () => this.setState((s) => ({ sent: { ...s.sent, [s.sel]: true } })),
      undo: () => this.setState((s) => ({ sent: { ...s.sent, [s.sel]: false } })),
      play: () => this.play(),
      playLabel: playing ? 'Pause the call' : 'Play the call',
      playIcon: playing ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M7 3.500v17l14-8.500z',
      wave: Array.from({ length: 44 }, (_, k) => {
        const p = (k + 0.5) / 44,
          hit = CALL.find((c) => Math.abs(c.at - p) < 0.045);
        return {
          h: `${Math.round(8 + 30 * Math.abs(Math.sin(k * 1.7) * Math.cos(k * 0.43)))}px`,
          c: p <= t ? (hit ? hit.k : '#032D60') : '#CBDAE8',
        };
      }),
      p1: ph(0),
      p2: ph(1),
      p3: ph(2),
      fields: CALL.map((c, n) => {
        const up = t >= c.at;
        return {
          label: c.label,
          was: up ? `was ${c.before}` : '',
          value: up ? c.after : c.before,
          why: c.why,
          on: up && f === n,
          c: up ? c.k : '#D3DFEA',
          pick: pickF(n),
        };
      }),
      questions: QA.map((x, k) => ({
        text: x.q,
        on: k === q,
        ink: k === q ? '#032D60' : '#44566C',
        dot: k === q ? '#DD7A01' : '#FFFFFF',
        line: k === q ? '#DD7A01' : '#8FA5BA',
        pick: () => this.setState({ q: k }),
      })),
      ans: {
        q: QA[q].q,
        a: QA[q].a,
        src: QA[q].src,
        rows: QA[q].rows.map(([n, v, w, h]) => ({ n, v, w: w + '%', c: h ? '#DD7A01' : '#0176D3' })),
      },
    };
  }
}

Grownue.start(Page);

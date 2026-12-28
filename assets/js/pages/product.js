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
const Q = [0, 1, 6, 8],
  MONTHS = [
    ['January', [3]],
    ['February', [0, 1]],
    ['March', [4, 2]],
  ];
const WHY = { 0: 'Quiet for 12 days', 1: 'Asked on today’s call', 6: 'You promised notes', 8: 'Sent you a customer' };
const RULES = [
  ['Log emails, calls and meetings', 'Happens by itself', 'Asks you first'],
  ['Update dates, values and contacts', 'Happens by itself', 'Asks you first'],
  ['Move a deal to the next stage', 'Happens by itself', 'Asks you first'],
  ['Send follow-up emails', 'Sends without asking', 'Waits for you to approve'],
];
class Page extends Grownue.Component {
  constructor() {
    super();
    this.state = {
      sel: 1,
      st: CO.map((d) => STAGE.indexOf(d.s)),
      m: 0,
      res: {},
      out: {},
      r: [true, true, false, false],
    };
  }
  renderVals() {
    const { sel, st, m, res, out, r } = this.state,
      s = st[sel],
      z = CO[Q[m]];
    const move = (k) => () =>
      this.setState((q) => ({ st: q.st.map((v, i) => (i === q.sel ? Math.max(0, Math.min(3, v + k)) : v)) }));
    const settle = (v) => () =>
      this.setState((q) => {
        const n = { ...q.res, [q.m]: v },
          nx = Q.findIndex((_, i) => !n[i]);
        return { res: n, m: nx < 0 ? q.m : nx };
      });
    const left = Q.filter((_, i) => !res[i]).length,
      sum = (ds) => ds.reduce((a, i) => a + (out[i] ? 0 : CO[i].v), 0),
      nOut = Object.values(out).filter(Boolean).length;
    return {
      cols: STAGE.map((n, k) => {
        const ds = CO.map((d, i) => ({ d, i })).filter((o) => st[o.i] === k);
        return {
          n,
          sb: SC[n][0],
          sc: SC[n][1],
          count: String(ds.length),
          total: `$${ds.reduce((a, o) => a + o.d.v, 0)}k`,
          deals: ds.map(({ d, i }) => ({
            a: d.a,
            c: d.c,
            n: d.n,
            v: `$${d.v}k`,
            x: d.p === 1 ? '12 days quiet' : d.x,
            ink: d.p === 1 ? '#8C4B02' : '#44566C',
            on: i === sel,
            ring: i === sel ? '0 0 0 2px #0176D3, 0 8px 18px -8px rgba(3,45,96,.35)' : '0 0 0 1px #D9E5F0',
            pick: () => this.setState({ sel: i }),
          })),
        };
      }),
      sel: {
        n: CO[sel].n,
        t:
          s === 3
            ? 'is won. Pick another deal to move it.'
            : `is in ${STAGE[s].toLowerCase()}. Move it, or pick another deal.`,
        first: s === 0,
        last: s === 3,
        bo: s === 0 ? 0.4 : 1,
        fo: s === 3 ? 0.4 : 1,
        verb: s === 2 ? 'Mark as won' : s === 3 ? 'Won' : `Move to ${STAGE[s + 1].toLowerCase()}`,
      },
      back: move(-1),
      fwd: move(1),
      qt: left ? `${left} ready for you` : 'All done for today',
      queue: Q.map((id, i) => ({
        a: CO[id].to[0],
        c: CO[id].c,
        to: CO[id].to,
        n: CO[id].n,
        sub: res[i] || WHY[id],
        ink: res[i] === 'Sent' ? '#1E6B3A' : '#44566C',
        on: i === m,
        bg: i === m ? '#FFFFFF' : 'transparent',
        sh: i === m ? '0 0 0 1px #D5E2EE' : 'none',
        pick: () => this.setState({ m: i }),
      })),
      mail: { to: z.to, n: z.n, d: z.d, why: z.why, open: !res[m], shut: !!res[m], res: res[m] || '' },
      send: settle('Sent'),
      skip: settle('Skipped'),
      undo: () => this.setState((q) => ({ res: { ...q.res, [q.m]: '' } })),
      total: `$${MONTHS.reduce((a, x) => a + sum(x[1]), 0)},000`,
      note: nOut ? `Likely next quarter, ${nOut} left out` : 'Likely next quarter',
      months: MONTHS.map(([n, ds]) => ({
        n,
        sum: `$${sum(ds)}k`,
        deals: ds.map((i) => {
          const o = !!out[i],
            d = CO[i];
          return {
            n: d.n,
            v: `$${d.v}k`,
            isin: !o,
            label: `${d.n}, $${d.v},000, ${o ? 'left out' : 'counted'}`,
            h: `${Math.max(76, d.v * 5.4)}px`,
            bg: o ? '#FFFFFF' : i === 0 ? '#FDDCA8' : ['#CFE9FE', '#E5D7FA'][i % 2],
            ink: o ? '#44566C' : '#032D60',
            line: o ? '1.5px dashed #7F97AE' : '1.5px solid transparent',
            deco: o ? 'line-through' : 'none',
            flip: () => this.setState((q) => ({ out: { ...q.out, [i]: !q.out[i] } })),
          };
        }),
      })),
      rules: RULES.map(([n, a, b], i) => ({
        n,
        t: r[i] ? a : b,
        on: r[i],
        bt: i ? '1px solid #DCE6F0' : '0',
        bg: r[i] ? '#0176D3' : '#7589A0',
        side: r[i] ? 'flex-end' : 'flex-start',
        flip: () => this.setState((q) => ({ r: q.r.map((x, j) => (j === i ? !x : x)) })),
      })),
    };
  }
}

Grownue.start(Page);

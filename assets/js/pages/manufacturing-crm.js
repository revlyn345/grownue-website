const L = [
  [
    'One delivery',
    [['6,000', 10]],
    'Everything arrives in week 10.',
    'Hi Prakash, we can deliver all 6,000 coils together in week 10. Shall I send the final quote?',
  ],
  [
    'Two deliveries',
    [
      ['3,000', 6],
      ['3,000', 10],
    ],
    'The first coils arrive four weeks sooner.',
    'Hi Prakash, yes, we can deliver in two lots. The first 3,000 coils reach you in week 6, and the rest in week 10. Shall I update the quote?',
  ],
  [
    'Three deliveries',
    [
      ['2,000', 4],
      ['2,000', 7],
      ['2,000', 10],
    ],
    'The first coils arrive six weeks sooner.',
    'Hi Prakash, we can split this into three lots of 2,000, in weeks 4, 7 and 10. Would that suit your production plan?',
  ],
];
class Page extends Grownue.Component {
  constructor() {
    super();
    this.state = { k: 1, sent: false };
  }
  renderVals() {
    const s = this.state,
      set = (o) => () => this.setState(o),
      P = (on) => ({
        on,
        bg: on ? '#0176D3' : '#FFFFFF',
        ink: on ? '#FFFFFF' : '#032D60',
        ln: on ? '#0176D3' : '#B9CBDD',
      });
    const z = L[s.k];
    return {
      lots: L.map((x, i) => ({ n: x[0], ...P(i === s.k), pick: set({ k: i, sent: false }) })),
      rows: z[1].map(([q, w]) => ({ q, w: String(w), p: w * 10 + '%' })),
      note: z[2],
      msg: z[3],
      open: !s.sent,
      sent: s.sent,
      send: set({ sent: true }),
    };
  }
}

Grownue.start(Page);

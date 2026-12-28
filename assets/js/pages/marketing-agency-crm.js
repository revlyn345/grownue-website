const K = ['What they need', 'Who it is for', 'Budget', 'Deadline'];
const V = [
  ['First brief', ['A new logo', 'Everyone', 'To be decided', 'End of March'], []],
  [
    'After the call',
    ['A new logo and shop signs', 'Runners aged 18 to 30', '₹12 lakh', 'End of March'],
    [
      [0, 'Devika, on the call'],
      [1, 'Devika, on the call'],
      [2, 'Rahul in finance, by email'],
    ],
  ],
  [
    'After the pitch',
    ['Logo, shop signs and a shelf design', 'Runners aged 18 to 30', '₹15 lakh', '10 March, before the Pune opening'],
    [
      [0, 'Devika, after seeing the concept'],
      [2, 'Rahul in finance, by email'],
      [3, 'Store team, on WhatsApp'],
    ],
  ],
];
class Page extends Grownue.Component {
  constructor() {
    super();
    this.state = { v: 2 };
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
    const z = V[s.v],
      by = Object.fromEntries(z[2]);
    return {
      vers: V.map((x, i) => ({ n: x[0], ...P(i === s.v), pick: set({ v: i }) })),
      rows: K.map((k, i) => ({
        k,
        v: z[1][i],
        new: !!by[i],
        by: 'Changed by ' + (by[i] || ''),
        bg: by[i] ? '#FEF0DC' : '#F7FBFF',
      })),
    };
  }
}

Grownue.start(Page);

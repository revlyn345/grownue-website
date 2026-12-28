const Z = {
  a: ['Supports you', '#D9F5E0', '#1E6B3A'],
  b: ['Has questions', '#FEF0DC', '#8C4B02'],
  c: ['Not met yet', '#E9EEF3', '#3B4E66'],
};
const H = [
  [
    'Varun Khanna',
    'Head of IT',
    'a',
    'A quick, calm handover from the current supplier.',
    'Ask him to introduce you to finance.',
  ],
  [
    'Shalini Dutta',
    'Security',
    'b',
    'Where data is stored, and who can reach it.',
    'Send the security answers, then walk her through them on Monday.',
  ],
  ['Mahesh Rao', 'Finance', 'c', 'A yearly cost he can plan for.', 'Meet him before the budget is fixed.'],
  [
    'Priti Nair',
    'Branch systems',
    'a',
    'Someone who picks up the phone at 08:00.',
    'Share the support hours in writing.',
  ],
  [
    'Imtiaz Ali',
    'Purchasing',
    'b',
    'Terms that match the bank’s own contract.',
    'Ask for the standard contract now, not at the end.',
  ],
  [
    'Rhea Sequeira',
    'Operations director',
    'c',
    'Fewer interruptions for branch staff.',
    'Prepare a one-page summary for Varun to share.',
  ],
];
class Page extends Grownue.Component {
  constructor() {
    super();
    this.state = { p: 1 };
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
    const z = H[s.p];
    return {
      who: z[0],
      cares: z[3],
      next: z[4],
      people: H.map((x, i) => ({
        n: x[0],
        r: x[1],
        s: Z[x[2]][0],
        sb: Z[x[2]][1],
        sc: Z[x[2]][2],
        on: i === s.p,
        ln: i === s.p ? '2px #0176D3' : '1px #CBDAE8',
        pick: set({ p: i }),
      })),
    };
  }
}

Grownue.start(Page);

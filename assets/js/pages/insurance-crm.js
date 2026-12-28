const M = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ],
  N = [9, 14, 31, 12, 8, 11, 17, 10, 13, 22, 9, 15];
const X = [
  ['Bright Foods', 'Group health. Review team size and claims.'],
  ['Meghna Roy', 'Term cover. Ask if her income has changed.'],
  ['Anil Kapadia', 'Motor. He bought a second car last year.'],
  ['The Qureshis', 'Family health. Her parents may join the plan.'],
  ['Leela Thomas', 'Child plan. Confirm the nominee’s details.'],
  ['Gopal Reddy', 'Shop cover. He moved to a larger unit.'],
];
class Page extends Grownue.Component {
  constructor() {
    super();
    this.state = { m: 2 };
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
    const from = M[(s.m + 9) % 12];
    return {
      months: N.map((v, i) => ({
        n: M[i].slice(0, 3),
        v: String(v),
        h: v * 4.4 + 'px',
        on: i === s.m,
        c: i === s.m ? '#0176D3' : '#CFE9FE',
        w: i === s.m ? 600 : 400,
        pick: set({ m: i }),
      })),
      title: N[s.m] + ' renewals in ' + M[s.m],
      start: 'Start these conversations in ' + from + '.',
      list: [X[s.m % 6], X[(s.m + 1) % 6]].map(([n, t]) => ({ n, t })),
    };
  }
}

Grownue.start(Page);

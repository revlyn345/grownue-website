const S = [
  ['Arjun Singh', 'M.Sc Data Science', '0111'],
  ['Riya Patel', 'B.Des', '1110'],
  ['Pooja Verma', 'B.Tech', '1101'],
  ['Kabir Das', 'BBA', '1111'],
  ['Nandini Pai', 'B.Sc Nursing', '1011'],
];
class Page extends Grownue.Component {
  constructor() {
    super();
    this.state = { a: {} };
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
    const left = S.reduce((n, r, i) => n + [...r[2]].filter((v, j) => v === '0' && !s.a[i + '-' + j]).length, 0);
    return {
      note: left
        ? left +
          (left === 1 ? ' document' : ' documents') +
          ' still to ask for. Choose one to send a friendly reminder.'
        : 'Every applicant has been asked. Grownue will tell you when something arrives.',
      rows: S.map(([n, c, d], i) => ({
        n,
        c,
        cells: [...d].map((v, j) => {
          const id = i + '-' + j,
            asked = !!s.a[id];
          return {
            has: v === '1',
            need: v === '0' && !asked,
            asked: v === '0' && asked,
            ask: () => this.setState((q) => ({ a: { ...q.a, [id]: true } })),
          };
        }),
      })),
    };
  }
}

Grownue.start(Page);

const DOC = [
    ['Dr Rao', 'Dental'],
    ['Dr Iyer', 'Eye care'],
    ['Ms D’Souza', 'Physiotherapy'],
  ],
  TM = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30'];
const G = [
  ['Nikhil B', 'Tara M', 'Zoya A'],
  ['', 'Omar S', 'Zoya A'],
  ['Hema R', 'Joel F', 'Vinod K'],
  ['Isha P', '', 'Vinod K'],
  ['Isha P', 'Sunil T', ''],
  ['Arun G', 'Mary J', 'Rekha L'],
];
const Q = [
  ['Lakshmi Menon', 'Dental check-up, before 10:00'],
  ['Deepak Chawla', 'Eye test, any time today'],
  ['Greta Lobo', 'Knee pain, prefers late morning'],
];
class Page extends Grownue.Component {
  constructor() {
    super();
    this.state = { f: [false, false, false] };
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
    const n = s.f.filter(Boolean).length;
    return {
      docs: DOC.map(([a, b]) => ({ n: a, s: b })),
      note:
        n === 3
          ? 'Everyone who was waiting has been offered a time.'
          : n
            ? 3 - n + (n === 2 ? ' open slot left.' : ' open slots left.')
            : 'Three open slots, and three people who would like them.',
      wait: Q.map(([a, t], i) => ({ n: a, t: s.f[i] ? 'Offered a time just now' : t })),
      rows: TM.map((t, r) => ({
        t,
        cells: G[r].map((p, c) => {
          const got = !p && s.f[c];
          return {
            full: !!p || got,
            open: !p && !got,
            n: p || Q[c][0].split(' ')[0] + ', offered',
            bg: got ? '#D9F5E0' : '#EAF5FE',
            fill: () => this.setState((q) => ({ f: q.f.map((v, i) => (i === c ? true : v)) })),
          };
        }),
      })),
    };
  }
}

Grownue.start(Page);

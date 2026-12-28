const ROWS = [
  { n: 'juno solar', N: 'Juno Solar', c: 'Mara', v: '24000', V: '$24,000', s: 'warm', S: 1 },
  { n: 'Juno Solar Ltd', c: 'mara l.', v: '$24k', V: '$24,000', s: 'blank', S: 1, dup: 1 },
  { n: 'JUNO SOLAR (old)', c: 'blank', v: '18,000', V: '$18,000', s: 'lost??', S: 1, dup: 1 },
  { n: 'tamarind hotels', N: 'Tamarind Hotels', c: 'Dev', v: '31k', V: '$31,000', s: 'proposal sent', S: 2 },
  {
    n: 'Kestrel Freight',
    N: 'Kestrel Freight',
    c: 'Tomas',
    C: 'Tomas and Lena',
    v: '18000',
    V: '$18,000',
    s: 'talking',
    S: 1,
  },
  { n: 'kestrel frieght', c: 'Lena', v: 'blank', V: 'blank', s: 'talking', S: 1, dup: 1 },
  {
    n: 'Palisade labs',
    N: 'Palisade Labs',
    c: 'blank',
    F: 'Omar, from your inbox',
    v: '22,000',
    V: '$22,000',
    s: 'contract',
    S: 2,
  },
  { n: 'Oru coffee', N: 'Oru Coffee', c: 'Kemi', v: '4000', V: '$4,000', s: 'new!', S: 0 },
];
const STAGE = [
  ['New', '#E9EEF3', '#3B4E66'],
  ['Qualified', '#CFE9FE', '#0B5CAB'],
  ['Proposal', '#ECE1F9', '#5A1BA9'],
];
const FIX = [
  ['Merge 3 duplicates', 'Juno Solar and Kestrel Freight appear more than once.'],
  ['Fill 1 missing contact', 'Palisade Labs has no name. We found Omar in your inbox.'],
  ['Tidy values and stages', '“24000” and “$24k” become $24,000. “warm” becomes Qualified.'],
];
class Page extends Grownue.Component {
  constructor() {
    super();
    this.state = { f: [false, false, false], moved: false };
  }
  renderVals() {
    const { f, moved } = this.state,
      done = f.every(Boolean),
      n = f.filter(Boolean).length,
      sg = STAGE[moved ? 2 : 1];
    const rows = ROWS.filter((r) => !(f[0] && r.dup));
    return {
      rowNote: done ? 'Clean and ready' : `${rows.length} rows`,
      rows: rows.map((r) => {
        const miss = f[1] && r.F,
          c = miss ? r.F : f[0] && r.C ? r.C : r.c,
          st = STAGE[r.S];
        return {
          n: f[0] && r.N ? r.N : r.n,
          bg: r.dup ? '#FEF4E4' : '#FFFFFF',
          c,
          ci: miss ? '#1E6B3A' : c === 'blank' ? '#A35F00' : '#3B4E66',
          v: f[2] ? r.V : r.v,
          s: f[2] ? st[0] : r.s,
          sb: f[2] ? st[1] : 'transparent',
          sc: f[2] ? st[2] : '#3B4E66',
          sp: f[2] ? '3px 9px' : '3px 0',
          sw: f[2] ? 500 : 400,
        };
      }),
      panelTitle: done ? 'Your data is ready to go' : n ? `${3 - n} left to check` : 'Grownue found 3 things',
      fixes: FIX.map(([t, d], i) => ({
        t,
        d,
        on: f[i],
        box: f[i] ? '#0176D3' : '#FFFFFF',
        line: f[i] ? '#0176D3' : '#7589A0',
        ring: f[i] ? '0 0 0 1.5px #0176D3' : '0 0 0 1px #CBDAE8',
        flip: () => this.setState((s) => ({ f: s.f.map((x, k) => (k === i ? !x : x)) })),
      })),
      all: () => this.setState({ f: done ? [false, false, false] : [true, true, true] }),
      allText: done ? 'Start again' : 'Approve all three',
      allBg: done ? '#FFFFFF' : '#0176D3',
      allInk: done ? '#032D60' : '#FFFFFF',
      allLine: done ? '#B9CBDD' : '#0176D3',
      sync: {
        s: sg[0],
        b: sg[1],
        c: sg[2],
        note: moved ? 'Moved in Grownue. Your current CRM changed too.' : 'Both show the same stage.',
        btn: moved ? 'Move back' : 'Move to proposal',
        go: () => this.setState({ moved: !moved }),
      },
    };
  }
}

Grownue.start(Page);

const C = [
  [
    'Pune',
    [
      [
        'NEET, two years',
        34,
        [
          ['The Yadavs', 'Asked to sit in on a biology class'],
          ['The Kulkarnis', 'Want to know about weekly tests'],
        ],
      ],
      [
        'JEE foundation',
        22,
        [
          ['The Saxenas', 'Asked about batch size'],
          ['The Bhosales', 'Comparing two institutes'],
        ],
      ],
      ['CA Foundation', 40, [['Waiting list', 'Four families would like the next batch']]],
    ],
  ],
  [
    'Nashik',
    [
      [
        'NEET, two years',
        19,
        [
          ['The Pawars', 'Need a hostel nearby'],
          ['The Shindes', 'Asked about the scholarship test'],
        ],
      ],
      [
        'JEE foundation',
        28,
        [
          ['The Jadhavs', 'Demo class on Saturday'],
          ['The Mores', 'Asked to pay in instalments'],
        ],
      ],
      [
        'Class 12 boards',
        31,
        [
          ['The Patils', 'Want evening timings'],
          ['The Gaikwads', 'Asked who teaches physics'],
        ],
      ],
    ],
  ],
];
class Page extends Grownue.Component {
  constructor() {
    super();
    this.state = { c: 0, b: 1 };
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
    const z = C[s.c][1],
      q = z[s.b];
    return {
      centres: C.map((x, i) => ({ n: x[0] + ' centre', ...P(i === s.c), pick: set({ c: i, b: 1 }) })),
      head: q[1] === 40 ? 'Full, with families waiting' : 'Families still deciding',
      fam: q[2].map(([n, t]) => ({ n, q: t })),
      batches: z.map(([n, f], i) => ({
        n,
        left: f === 40 ? 'Full' : 40 - f + ' seats left',
        on: i === s.b,
        ln: i === s.b ? '2px #0176D3' : '1px #CBDAE8',
        pick: set({ b: i }),
        seats: Array.from({ length: 40 }, (_, k) => ({ c: k < f ? '#0176D3' : '#DCE6F0' })),
      })),
    };
  }
}

Grownue.start(Page);

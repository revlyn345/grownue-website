const U = [
    ['2 BHK, west', 2, 'w'],
    ['3 BHK, east', 3, 'e'],
    ['3 BHK, west', 3, 'w'],
    ['2 BHK, east', 2, 'e'],
  ],
  TAKEN = ['101', '103', '202', '204', '301', '402', '403', '501', '604'];
const B = [
  [
    'Rohan Mehta',
    ['3 BHK', 'Faces east', 'Any floor'],
    (u) => u[1] === 3 && u[2] === 'e',
    'He asked for a floor plan yesterday. Send these homes with it.',
  ],
  [
    'Ananya Iyer',
    ['2 BHK', 'Third floor or higher', 'Two parking spaces'],
    (u, f) => u[1] === 2 && f >= 3,
    'Her parents will visit too. Offer Saturday morning.',
  ],
  [
    'The Desais',
    ['3 BHK', 'Low floor', 'Easy access for a grandparent'],
    (u, f) => u[1] === 3 && f <= 3,
    'Suggest the lower floors first, near the lift.',
  ],
];
class Page extends Grownue.Component {
  constructor() {
    super();
    this.state = { b: 0 };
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
    const z = B[s.b];
    let n = 0;
    const floors = [6, 5, 4, 3, 2, 1].map((f) => ({
      n: String(f),
      units: U.map((u, i) => {
        const id = f + '0' + (i + 1),
          gone = TAKEN.includes(id),
          fit = !gone && z[2](u, f);
        if (fit) n++;
        return {
          n: id,
          t: gone ? 'Booked' : u[0],
          bg: gone ? '#EDF3F8' : fit ? '#0176D3' : '#FFFFFF',
          ink: gone ? '#44566C' : fit ? '#FFFFFF' : '#032D60',
          ln: gone || fit ? '0 transparent' : '1px #B9CBDD',
        };
      }),
    }));
    return {
      floors,
      found: n + ' homes fit',
      wants: z[1].map((t) => ({ t })),
      tip: z[3],
      buyers: B.map((x, i) => ({ n: x[0], ...P(i === s.b), pick: set({ b: i }) })),
    };
  }
}

Grownue.start(Page);

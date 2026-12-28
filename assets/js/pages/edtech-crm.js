const D = [
  [
    'Day 0',
    62,
    'Signed up for the UX design course at 22:40.',
    'Say hello',
    'Hi Tanvi, welcome! Are you new to design, or changing careers? I’ll suggest a demo class that fits.',
  ],
  [
    'Day 1',
    44,
    'Opened the syllabus, but hasn’t booked a demo.',
    'Offer one time',
    'Hi Tanvi, there’s a live UX demo on Thursday at 19:00. Shall I save you a seat?',
  ],
  [
    'Day 3',
    100,
    'Joined the demo and asked how much time it takes each week.',
    'Answer her question',
    'Hi Tanvi, plan for two evenings and a Sunday each week. Here is a sample week from the current batch.',
  ],
  [
    'Day 7',
    58,
    'Looked at the fees twice.',
    'Explain the options',
    'Hi Tanvi, you can pay in full or in instalments. Would it help to see both side by side?',
  ],
  [
    'Day 14',
    18,
    'No reply since last week.',
    'Leave the door open',
    'Hi Tanvi, no rush at all. The next batch starts in June. Shall I remind you a month before?',
  ],
];
class Page extends Grownue.Component {
  constructor() {
    super();
    this.state = { d: 2 };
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
    const z = D[s.d];
    return {
      did: z[2],
      act: z[3],
      msg: z[4],
      days: D.map((x, i) => ({
        n: x[0],
        h: x[1] + '%',
        on: i === s.d,
        c: i === s.d ? '#0176D3' : '#CFE9FE',
        b: i === s.d ? '#032D60' : '#DCE6F0',
        w: i === s.d ? 600 : 400,
        pick: set({ d: i }),
      })),
    };
  }
}

Grownue.start(Page);

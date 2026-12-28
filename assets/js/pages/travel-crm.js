const A = [
    [
      'Arrive in Leh',
      'A quiet first day, so everyone can get used to the altitude.',
      'Collect arrival times from two riders.',
    ],
    ['Leh and nearby', 'Bike check, a short ride and dinner together.', 'Confirm helmet sizes for all eight riders.'],
    ['Leh to Nubra', 'Over Khardung La, with a stop for tea at the top.', 'Permits: seven ready, one photo missing.'],
    ['Nubra to Pangong', 'A long day along the Shyok river. Start early.', 'Confirm the lakeside camp for five tents.'],
    ['Back to Leh', 'Over Chang La, and a farewell dinner in town.', 'Book a table for ten.'],
    ['Fly home', 'Airport transfers in two groups.', 'Send the photo album link.'],
  ],
  T7 = ['Turtuk village', 'A slower day near the northern edge of Nubra.', 'Ask a local family about lunch.'];
class Page extends Grownue.Component {
  constructor() {
    super();
    this.state = { l: 0, d: 2 };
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
    const days = s.l ? [...A.slice(0, 3), T7, ...A.slice(3)] : A,
      z = days[Math.min(s.d, days.length - 1)];
    return {
      len: ['Six days', 'Seven days'].map((n, i) => ({ n, ...P(i === s.l), pick: set({ l: i, d: i ? 3 : 2 }) })),
      days: days.map((x, i) => ({
        d: String(i + 1),
        n: x[0],
        on: x === z,
        bg: x === z ? '#0176D3' : '#EAF5FE',
        ink: x === z ? '#FFFFFF' : '#032D60',
        pick: set({ d: i }),
      })),
      title: z[0],
      text: z[1],
      todo: z[2],
    };
  }
}

Grownue.start(Page);

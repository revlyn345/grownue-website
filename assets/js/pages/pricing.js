const SIZES = [
  ['Just me', 1],
  ['2 or 3', 1],
  ['4 to 20', 2],
  ['More than 20', 3],
];
const G = 'linear-gradient(120deg, #032D60 0%, #0B5CAB 62%, #0176D3 100%)';
class Page extends Grownue.Component {
  constructor() {
    super();
    this.state = { y: true, n: 2 };
  }
  renderVals() {
    const { y, n } = this.state,
      fit = SIZES[n][1];
    const c = (i) => {
      const on = i === fit;
      return {
        on,
        g: on ? G : '#EAF5FE',
        ink: on ? '#FFFFFF' : '#032D60',
        bb: on ? '#0176D3' : '#FFFFFF',
        bi: on ? '#FFFFFF' : '#032D60',
        bl: on ? '#0176D3' : '#B9CBDD',
      };
    };
    return {
      c1: c(1),
      c2: c(2),
      c3: c(3),
      sizes: SIZES.map(([t], i) => ({
        n: t,
        on: i === n,
        bg: i === n ? '#FFFFFF' : 'rgba(3,45,96,.45)',
        ink: i === n ? '#032D60' : '#FFFFFF',
        pick: () => this.setState({ n: i }),
      })),
      isM: !y,
      isY: y,
      mo: () => this.setState({ y: false }),
      yr: () => this.setState({ y: true }),
      mb: y ? 'transparent' : '#FFFFFF',
      yb: y ? '#FFFFFF' : 'transparent',
      price: y ? '[YEARLY PRICE]' : '[MONTHLY PRICE]',
      per: y ? 'per seller each month, billed yearly' : 'per seller each month',
    };
  }
}

Grownue.start(Page);

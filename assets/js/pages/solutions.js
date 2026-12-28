const B = '#0176D3',
  W = '#DD7A01';
const D = [
  {
    n: 'Founder',
    title: 'A founder’s Tuesday',
    items: [
      ['08:40', 'Start with what matters', 'Your top three customers are waiting, with replies already drafted.'],
      ['11:00', 'Focus on the conversation', 'Grownue captures the date, the budget and the decision maker.'],
      ['14:20', 'Keep the momentum going', 'Ida is ready to talk. Send the invitation in one click.'],
      ['18:00', 'Finish your day on time', 'Every conversation is logged, so there’s no admin left to do.'],
    ],
    p: 'Who needs you today',
    ps: 'Ordered by how long they have waited',
    rows: [
      ['Juno Solar', '12 days quiet', 100, 1],
      ['Northbeam Dental', 'You promised notes', 62],
      ['Halden Cycles', 'Confirm Friday', 30],
    ],
    foot: 'Three replies ready for your approval.',
  },
  {
    n: 'Sales team',
    title: 'A sales lead’s Monday',
    items: [
      ['09:00', 'See where you stand', 'Your forecast is up to date before the week begins.'],
      ['09:30', 'Run better team meetings', 'Skip the status updates. Focus on the three deals at risk.'],
      ['13:00', 'Hand over with confidence', 'Ben takes on a new account with the full story in front of him.'],
      ['16:45', 'Celebrate the win', 'The handover brief is ready for your customer team.'],
    ],
    p: 'Likely next quarter',
    ps: '$107,000 from five deals',
    rows: [
      ['Tamarind Hotels, Asha', '$31,000', 100],
      ['Juno Solar, Ben', '$24,000, quiet', 77, 1],
      ['Palisade Labs, Chloe', '$22,000', 71],
      ['Kestrel Freight, Asha', '$18,000', 58],
      ['Fennwick Legal, Ben', '$12,000', 39],
    ],
    foot: 'Backed by real customer conversations.',
  },
  {
    n: 'Account manager',
    title: 'An account manager’s Thursday',
    items: [
      ['09:15', 'Catch the early signs', 'Brightwater usually writes every week. It’s been three.'],
      ['10:30', 'Prepare in minutes', 'See what they bought, what they asked for and what’s still open.'],
      ['13:40', 'Find room to grow', 'Ruth mentions a second office. Grownue adds it as an opportunity.'],
      ['16:00', 'Strengthen the relationship', 'Thank Ruth for her introduction with a note that’s ready to send.'],
    ],
    p: 'Customers to look after',
    ps: 'Compared with how often each one usually talks to you',
    rows: [
      ['Brightwater Clinics', 'Quieter than usual', 100, 1],
      ['Marlow and Finch', 'Could buy more', 66],
      ['Tamarind Hotels', 'As usual', 34],
    ],
    foot: 'Act early, instead of waiting for renewal.',
  },
];
class Page extends Grownue.Component {
  constructor() {
    super();
    this.state = { r: 0 };
  }
  renderVals() {
    const k = this.state.r,
      d = D[k];
    return {
      roles: D.map((x, i) => ({
        n: x.n,
        on: i === k,
        bg: i === k ? '#FFFFFF' : 'rgba(3,45,96,.45)',
        ink: i === k ? '#032D60' : '#FFFFFF',
        pick: () => this.setState({ r: i }),
      })),
      day: {
        title: d.title,
        items: d.items.map(([w, t, x]) => ({ w, t, d: x })),
        p: d.p,
        ps: d.ps,
        foot: d.foot,
        rows: d.rows.map(([n, v, w, h]) => ({
          n,
          v,
          w: w + '%',
          c: h ? W : B,
          vi: h ? '#8C4B02' : '#44566C',
          vw: h ? 500 : 400,
        })),
      },
    };
  }
}

Grownue.start(Page);

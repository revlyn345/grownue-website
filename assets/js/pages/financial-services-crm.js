const V = [
  [
    'What your team sees',
    [
      ['Enquiry received', 'Referred by Suresh Pillai. Assigned to Meenal.'],
      ['Eligibility checked', 'Her husband’s income can be added to the application.'],
      ['Documents', 'Two missing: his salary slips and the sale agreement.'],
      ['Approval', 'The lender usually asks about the co-applicant here.'],
      ['Loan active', 'Plan a review one year after the first payment.'],
    ],
  ],
  [
    'What Shreya hears',
    [
      ['Thank you for your enquiry', 'Meenal will look after your application.'],
      ['Good news on eligibility', 'You can apply together with your husband.'],
      ['Two documents to go', 'Please send his salary slips and your sale agreement.'],
      ['With the lender', 'We’ll write to you as soon as there is news.'],
      ['Your loan is ready', 'We’ll check in with you once a year.'],
    ],
  ],
];
class Page extends Grownue.Component {
  constructor() {
    super();
    this.state = { v: 0 };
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
    return {
      views: V.map((x, i) => ({ n: x[0], ...P(i === s.v), pick: set({ v: i }) })),
      steps: V[s.v][1].map(([t, d], i) => ({
        t,
        d,
        c: i < 2 ? '#1E6B3A' : i === 2 ? '#0176D3' : '#FFFFFF',
        b: i < 2 ? '#1E6B3A' : i === 2 ? '#0176D3' : '#7589A0',
      })),
    };
  }
}

Grownue.start(Page);

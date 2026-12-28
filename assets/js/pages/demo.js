const S = {
  Spreadsheet: [
    'Walk through your spreadsheet together.',
    'Load it into Grownue and merge the duplicates.',
    'Have the file handy for the call.',
  ],
  'Another CRM': [
    'Look at how your current CRM is set up.',
    'Connect it and copy your deals across.',
    'Bring someone who can sign in to your current CRM.',
  ],
  'My inbox': [
    'Talk through how your team works today.',
    'Connect your inbox and watch the records appear.',
    'You only need your email account.',
  ],
  'Nowhere yet': [
    'Tell us about your team and your goals.',
    'Connect your inbox and fill in the rest from email.',
    'No preparation needed.',
  ],
};
class Page extends Grownue.Component {
  constructor() {
    super();
    this.state = { N: '', E: '', s: '', tried: false, sent: false, sending: false, failed: false };
  }
  renderVals() {
    const q = this.state,
      okN = q.N.trim().length > 0,
      okE = /^\S+@\S+\.\S+$/.test(q.E.trim()),
      first = q.N.trim().split(' ')[0],
      x = S[q.s];
    return {
      N: q.N,
      E: q.E,
      setN: (e) => this.setState({ N: e.target.value }),
      setE: (e) => this.setState({ E: e.target.value }),
      eN: q.tried && !okN,
      eE: q.tried && !okE,
      open: !q.sent,
      sent: q.sent,
      title: first ? `${first}’s 30-minute demo` : 'Your 30-minute demo',
      a: x ? x[0] : 'Tell us about your team and your goals.',
      b: x ? x[1] : 'See your own deals in Grownue.',
      tip: x ? x[2] : '',
      button: q.sending ? 'Sending…' : 'Get a demo',
      failed: q.failed,
      submit: (e) => {
        e.preventDefault();
        if (q.sending) return;
        this.setState({ tried: true, failed: false });
        if (!okN || !okE) return;
        this.setState({ sending: true });
        Grownue.sendDemoRequest({
          name: q.N.trim(),
          email: q.E.trim(),
          managesDealsIn: q.s,
          cameFrom: document.referrer,
        })
          .then(() => this.setState({ sending: false, sent: true }))
          .catch(() => this.setState({ sending: false, failed: true }));
      },
      again: () => this.setState({ sent: false }),
      src: Object.keys(S).map((n) => ({
        n,
        on: q.s === n,
        bg: q.s === n ? '#EAF5FE' : '#FFFFFF',
        w: q.s === n ? '2px' : '1px',
        l: q.s === n ? '#0176D3' : '#B9CBDD',
        pick: () => this.setState({ s: q.s === n ? '' : n }),
      })),
    };
  }
}

Grownue.start(Page);

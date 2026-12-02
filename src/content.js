// Published numbers and document links are maintained here, separately from the demo chart.
export const fund = {
  name: 'CERS Multi Asset Fund',
  asOf: '30 June 2026',
  asOfISO: '2026-06-30',
  factsheet: { title: 'CERS Multi Asset Fund factsheet', period: 'June 2026', href: '/assets/documents/cers-multi-asset-fund.pdf', bytes: 255259 },
  aim: 'The CERS Multi Asset Fund (“the Fund”) is a highly diversified balanced fund which invests in four of the five available CERS Funds – The CERS Equity Fund, Property Fund, Alternative Assets Fund and the Cash Fund as well as two Bond funds which are specific to the CERS Multi Asset Fund.',
  description: [
    'The CERS Multi Asset Fund (“the Fund”) is designed to deliver competitive long-term returns whilst limiting its exposure to the extreme downside which accompanies bear markets, particularly in Equities and Bonds.',
    'The fund is actively managed at the asset allocation level within controlled investment ranges which prescribe maximum and minimum exposure to each asset class. The allocation to each fund will vary from the central allocation within the investment range from time to time to take account of market conditions.',
  ],
  allocation: 'The central allocation to each of the five sub funds will be subject to regular review by the Trustee who also reviews the managers and strategies used for each of the underlying funds on a regular basis. See current fund factsheet for further information.',
  returns: [
    { label: '3 Month', value: 8.7, annualised: false },
    { label: '1 year', value: 15.5, annualised: false },
    { label: '2 years', value: 10.2, annualised: true },
    { label: '3 years', value: 9.7, annualised: true },
    { label: '5 years', value: 6.1, annualised: true },
  ],
};
export const otherFunds = [
  { name: 'Equity Fund', risk: 6, description: 'Investment in global equities.', file: 'cers-equity-fund.pdf' },
  { name: 'Property Fund', risk: 6, description: 'Investment in property assets.', file: 'cers-property-fund.pdf' },
  { name: 'Alternative Assets Fund', risk: 5, description: 'A mix of alternative investment strategies.', file: 'cers-alternative-assets-fund.pdf' },
  { name: 'Bond Fund', risk: 4, description: 'Investment in fixed income assets.', file: 'cers-bond-fund.pdf' },
  { name: 'Cash Fund', risk: 1, description: 'Investment in cash and cash instruments.', file: 'cers-cash-fund.pdf' },
];

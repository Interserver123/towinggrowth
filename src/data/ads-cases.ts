// Google Ads portfolio: 5 anonymized client accounts (not towing). Screenshots cropped to remove
// emails, phone numbers, account names and IDs, then watermarked. Numbers are exactly as shown.
import aBefore from '../assets/img/ads/ads-a-before.png';
import aAfter from '../assets/img/ads/ads-a-after.png';
import aBest from '../assets/img/ads/ads-a-best-day.png';
import bOct from '../assets/img/ads/ads-b-oct.png';
import bNov from '../assets/img/ads/ads-b-nov.png';
import cDg from '../assets/img/ads/ads-c-demand-gen.png';
import dCpc from '../assets/img/ads/ads-d-low-cpc.png';
import eTest from '../assets/img/ads/ads-e-ad-group-test.png';
import fEur from '../assets/img/ads/ads-f-eur-traffic.png';

export type Metric = { label: string; before?: string; after: string; change?: string };
export type Shot = { img: ImageMetadata; cap: string; alt: string };

export const adsCases = [
  {
    id: 'ads-roas',
    n: 'A',
    tag: 'Ecommerce · USD',
    title: 'Higher return on ad spend, with less spend',
    headline: '1,712% → 2,517%',
    headlineLabel: 'actual ROAS, period over period',
    summary: 'In the second period, return on ad spend and conversion rate both rose while total spend came down.',
    period: 'Sep 1–13, 2025 vs Sep 14–23, 2025 (13 days vs 10 days)',
    metrics: [
      { label: 'Actual ROAS', before: '1,711.90%', after: '2,517.47%', change: '+47%' },
      { label: 'Conversion rate', before: '4.50%', after: '5.33%', change: '+0.83 pts' },
      { label: 'Cost', before: '$1.25K', after: '$537', change: 'lower spend' },
      { label: 'Clicks', before: '2.02K', after: '1.18K' },
    ] as Metric[],
    extra: 'Best single day in the same account (Sep 22, 2025): 8,392.80% ROAS from 6 conversions on $15.03 spend.',
    shots: [
      { img: aBefore, cap: 'Before · Sep 1–13, 2025', alt: 'Google Ads overview, Sep 1 to 13, 2025: actual ROAS 1,711.90%, conversion rate 4.50%, 2.02K clicks, $1.25K cost. Watermarked, client name private.' },
      { img: aAfter, cap: 'After · Sep 14–23, 2025', alt: 'Google Ads overview, Sep 14 to 23, 2025: actual ROAS 2,517.47%, conversion rate 5.33%, 1.18K clicks, $537 cost. Watermarked, client name private.' },
      { img: aBest, cap: 'Best day · Sep 22, 2025', alt: 'Google Ads overview for Sep 22, 2025: actual ROAS 8,392.80%, 6 conversions, 1.67% CTR, $15.03 cost. Watermarked, client name private.' },
    ] as Shot[],
  },
  {
    id: 'ads-sales',
    n: 'B',
    tag: 'Ecommerce · EUR',
    title: 'Sales up 65% and conversion value doubled in a month',
    headline: '+103%',
    headlineLabel: 'conversion value, October → November',
    summary: 'Month over month, purchases and conversion value grew much faster than spend, so each euro spent brought back more.',
    period: 'Oct 1–31, 2025 vs Nov 1–30, 2025',
    metrics: [
      { label: 'Purchases / sales', before: '80.51', after: '133.09', change: '+65%' },
      { label: 'Conversion value', before: '14.6K', after: '29.6K', change: '+103%' },
      { label: 'Conv. value / cost', before: '4.61', after: '7.28', change: '+58%' },
      { label: 'Cost', before: '€3.16K', after: '€4.07K', change: '+29%' },
    ] as Metric[],
    shots: [
      { img: bOct, cap: 'October 2025', alt: 'Google Ads overview, Oct 1 to 31, 2025: 80.51 purchases, 14.6K conversion value, 4.61 conversion value per cost, €3.16K cost. Watermarked, client name private.' },
      { img: bNov, cap: 'November 2025', alt: 'Google Ads overview, Nov 1 to 30, 2025: 133.09 purchases, 29.6K conversion value, 7.28 conversion value per cost, €4.07K cost. Watermarked, client name private.' },
    ] as Shot[],
  },
  {
    id: 'ads-launch',
    n: 'C',
    tag: 'New Demand Gen campaign',
    title: 'A sale on launch day, still in the learning period',
    headline: '$6.59',
    headlineLabel: 'cost per conversion, day one',
    summary: 'A new Demand Gen campaign brought a purchase on its first full day, while Google still showed it as learning.',
    period: 'Nov 26, 2025 (one-day snapshot)',
    metrics: [
      { label: 'Clicks', after: '105' },
      { label: 'Purchases / sales', after: '1' },
      { label: 'Cost / conversion', after: '$6.59' },
      { label: 'Total cost', after: '$6.59' },
    ] as Metric[],
    shots: [{ img: cDg, cap: 'Launch day · Nov 26, 2025', alt: 'Google Ads Demand Gen campaign overview for Nov 26, 2025, marked as still learning: 105 clicks, 1 purchase, $6.59 cost per conversion, $6.59 cost. Watermarked.' }] as Shot[],
  },
  {
    id: 'ads-cpc',
    n: 'D',
    tag: 'Traffic campaign',
    title: '454 clicks for under $10',
    headline: '$0.02',
    headlineLabel: 'average cost per click',
    summary: 'A traffic campaign built for cheap reach: hundreds of clicks and thousands of impressions on a very small daily spend.',
    period: 'Oct 3, 2025 (one-day snapshot)',
    metrics: [
      { label: 'Clicks', after: '454' },
      { label: 'Impressions', after: '7.35K' },
      { label: 'Avg. CPC', after: '$0.02' },
      { label: 'Cost', after: '$9.70' },
    ] as Metric[],
    shots: [{ img: dCpc, cap: 'Oct 3, 2025', alt: 'Google Ads overview for Oct 3, 2025: 454 clicks, 7.35K impressions, $0.02 average CPC, $9.70 cost. Watermarked, client name private.' }] as Shot[],
  },
  {
    id: 'ads-test',
    n: 'E',
    tag: 'Ad group test',
    title: '19.1K impressions from a $10 test',
    headline: '6.57%',
    headlineLabel: 'interaction rate',
    summary: 'A small ad group test to check demand before spending more: wide reach and a strong interaction rate for about ten dollars.',
    period: 'Sep 28, 2025 (one-day snapshot)',
    metrics: [
      { label: 'Impressions', after: '19.1K' },
      { label: 'Interaction rate', after: '6.57%' },
      { label: 'Cost', after: '$10.01' },
    ] as Metric[],
    shots: [{ img: eTest, cap: 'Sep 28, 2025', alt: 'Google Ads ad group overview for Sep 28, 2025: 19.1K impressions, $10.01 cost, 6.57% interaction rate. Watermarked.' }] as Shot[],
  },
];

// Extra portfolio screenshot not tied to a case above.
export const adsExtra: Shot = { img: fEur, cap: 'EUR account · Oct 1–13, 2025 · 625 clicks, 49.8K impressions, €0.32 avg. CPC, €200 cost', alt: 'Google Ads overview, Oct 1 to 13, 2025: 625 clicks, 49.8K impressions, €0.32 average CPC, €200 cost. Watermarked, client name private.' };

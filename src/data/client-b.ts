// One anonymized client (name private at their request). All four screenshots come from this client's accounts.
// Images are watermarked. Do not add the client's name anywhere.
import localImg from '../assets/img/proof/organic-growth-local-service.png';
import ecomImg from '../assets/img/proof/organic-revenue-ecommerce.png';
import contentImg from '../assets/img/proof/content-score-towing-page.png';
import speedImg from '../assets/img/proof/pagespeed-client-site.png';

export const clientB = {
  label: 'Client name private · Canada',
  summary: [
    ['+61.7%', 'organic users, year over year'],
    ['+69.6%', 'phone-call conversions'],
    ['$22.49M', 'organic revenue in 12 months'],
    ['99', 'PageSpeed performance'],
  ],
  items: [
    {
      key: 'content',
      phase: 'The work',
      img: contentImg,
      tag: 'Content',
      title: 'A towing page that out-scores the pages already ranking',
      body: 'Before a page goes live, we check it against the pages Google already ranks for that search. This towing page scored higher than both the average and the top competitor.',
      source: 'Surfer SEO content editor',
      stats: [['72/100', 'content score', 'competitor average 62'], ['66', 'top-ranking page', 'ours scored 6 points higher']],
      alt: 'Surfer SEO content editor for a towing page in Canada: content score 72 out of 100, against a competitor average of 62 and a top score of 66. Page text blurred, watermarked, client name private.',
    },
    {
      key: 'speed',
      phase: 'The work',
      img: speedImg,
      tag: 'Technical SEO',
      title: 'A site built fast and clean',
      body: 'A slow site loses the driver on the shoulder. The site scores near-perfect on Google\'s own test for speed, SEO, accessibility and best practices.',
      source: 'Google PageSpeed Insights, desktop',
      stats: [['99', 'performance', 'desktop test'], ['100', 'SEO, accessibility, best practices', 'all three at 100']],
      alt: 'Google PageSpeed Insights desktop report: 99 performance, 100 accessibility, 100 best practices, 100 SEO. Watermarked, client name private.',
    },
    {
      key: 'calls',
      phase: 'The results',
      img: localImg,
      tag: 'Traffic + calls',
      title: 'More organic traffic, more phone calls',
      body: 'Year over year, organic visitors rose by more than 60%, and phone-call conversions from organic search rose even faster.',
      source: 'Google Analytics · Aug 2022 – Jul 2023 vs the year before',
      stats: [['+61.7%', 'organic users', '25,941 vs 16,042'], ['+69.6%', 'phone-call conversions', '2,929 vs 1,727']],
      alt: 'Google Analytics organic traffic report: users up 61.71% and phone-call goal completions up 69.60% year over year. Watermarked, client name private.',
    },
    {
      key: 'revenue',
      phase: 'The results',
      img: ecomImg,
      tag: 'Revenue',
      title: 'Organic search at national scale',
      body: 'On the ecommerce side of the account, organic search brought millions of visitors and eight figures in revenue over the report period.',
      source: 'Google Analytics · 12-month organic report shown',
      stats: [['14.47M', 'organic users', '14.08M of them new'], ['$22.49M', 'organic revenue', '357,874 transactions']],
      alt: 'Google Analytics organic traffic report: 14,465,335 organic users and $22,492,870.78 organic revenue. Watermarked, client name private.',
    },
  ],
};

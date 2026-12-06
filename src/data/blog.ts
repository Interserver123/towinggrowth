// Shared helpers for blog listing and post pages.
export const CATEGORY: Record<string, string> = {
  'towing-seo': 'Towing SEO',
  gbp: 'Google Business Profile',
  ads: 'Google Ads',
  lsa: 'Local Services Ads',
  web: 'Website',
  reviews: 'Reviews',
};

export const readMins = (body = '') => Math.max(3, Math.round(body.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length / 230));

export const fmtDate = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

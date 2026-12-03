export const SITE_ORIGIN = 'https://makemyaim.com';

export const HOME_META = {
  path: '/',
  sectionId: null,
  title: 'MakeMyAim: Turning Ambition Into Action',
  description:
    'MakeMyAim Venture Capital backs bold startup ideas and emerging founders across India with ₹1 Lakh to ₹1.5 Crores in seed capital, Virtual CFO guidance, and hands-on financial execution.',
};

// Structured Sitelink routes matching key sections for Google Sitelinks & clean URLs
export const SEO_ROUTES = [
  {
    num: '01',
    path: '/sectors',
    sectionId: 'thesis',
    navLabel: 'Sectors & Scope',
    sitelinkTitle: 'Sectors & Investment Scope',
    shortDesc: 'Tech, D2C, AgriTech, MSME & Health',
    title: 'Sectors & Investment Scope | MakeMyAim',
    description:
      'Explore MakeMyAim investment sectors: AI, Software Tech, D2C Consumer Brands, AgriTech, MSME Manufacturing, Healthcare, and Education startups across India.',
  },
  {
    num: '02',
    path: '/funding-support',
    sectionId: 'financial-support',
    navLabel: 'Funding & Finances',
    sitelinkTitle: 'Funding & Virtual CFO Support',
    shortDesc: 'Direct Capital + Virtual CFO Support',
    title: 'Funding & Virtual CFO Support | MakeMyAim',
    description:
      'Direct early-stage capital from ₹1 Lakh to ₹1.5 Crores paired with 24-month runway modeling, GST compliance, unit economics, and banking support.',
  },
  {
    num: '03',
    path: '/guided-ventures',
    sectionId: 'portfolio',
    navLabel: 'Guided Ventures',
    sitelinkTitle: 'Guided Ventures Portfolio',
    shortDesc: 'Flagship Portfolio & Showcase',
    title: 'Guided Ventures Portfolio | MakeMyAim',
    description:
      'Discover the early-stage startups and emerging businesses actively guided, structured, and funded by MakeMyAim Venture Capital.',
  },
  {
    num: '04',
    path: '/valuation-model',
    sectionId: 'simulator',
    navLabel: 'Valuation Model',
    sitelinkTitle: 'Founder Round & Valuation Model',
    shortDesc: 'Model Your Raise & Runway',
    title: 'Founder Round & Valuation Model | MakeMyAim',
    description:
      'Interactive Indian startup funding simulator: model ₹1,00,000 to ₹1.5 Crores raises, equity dilution, implied valuation, and monthly cash runway.',
  },
  {
    num: '05',
    path: '/brand-story',
    sectionId: 'team',
    navLabel: 'Our Mindset & Vision',
    sitelinkTitle: 'The Brand Story: MakeMyAim',
    shortDesc: 'Hands-on Guidance & Founder Principles',
    title: 'The Brand Story: MakeMyAim | Turning Ambition Into Action',
    description:
      'MakeMyAim was built to bridge the gap between wanting success and achieving it. We take personal ownership of your target and help you hit the mark.',
  },
  {
    num: '06',
    path: '/faq',
    sectionId: 'faq',
    navLabel: 'FAQ',
    sitelinkTitle: 'Founder FAQ & Criteria',
    shortDesc: 'Criteria, Speed & Diligence Process',
    title: 'Founder FAQ & Investment Criteria | MakeMyAim',
    description:
      'Answers on pitching at the idea stage without revenue, check sizes from ₹1 Lakh to ₹1.5 Crores, Virtual CFO backing, and 7–14 day decisions.',
  },
];

export function getRouteByPath(pathname) {
  const normalized = (pathname || '/').replace(/\/+$/, '') || '/';
  return SEO_ROUTES.find((r) => r.path === normalized) || HOME_META;
}

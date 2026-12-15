// The pages the suite visits on the Sandbox Labs site.
// Draft pages (for example "Accelerator Program 2027 (DRAFT)") and the
// Webflow password page are left out on purpose. When a page is added to or
// removed from the published site, update this list and record a new baseline.
//
// CMS template pages (speakers, sessions, case studies, research) are not
// listed yet. Add one item from each collection once their paths are settled.
const PAGES = [
  { slug: 'home', path: '/' },
  { slug: 'our-approach', path: '/our-approach' },
  { slug: 'accelerator-program', path: '/accelerator-program' },
  { slug: 'intro-to-ai', path: '/intro-to-ai' },
  { slug: 'dive-casestudy', path: '/dive-casestudy' },
  { slug: 'liuna-506-casestudy', path: '/liuna-506-casestudy' },
  { slug: 'college-toolkit-casestudy', path: '/college-toolkit-casestudy' },
  { slug: 'not-found', path: '/this-page-does-not-exist', status: 404 },
];

module.exports = { PAGES };

// Runs INSIDE the page (via page.evaluate) and returns a plain-data summary of
// what a visitor gets: structure, headings, navigation, media and what the
// site's scripts produced. The summary is compared with the stored baseline,
// so a change in content structure or behaviour shows up as a diff.
//
// This is a general fingerprint for the Sandbox Labs site. It does not depend
// on any one class name, so it keeps working as pages change. Add a
// page-specific entry below when a feature needs closer watching.
//
// Keep this function self-contained: it is serialised and sent to the browser.
module.exports = function fingerprint() {
  const q = (s) => Array.from(document.querySelectorAll(s));
  const css = (el) => getComputedStyle(el);
  const text = (el) => (el.textContent || '').replace(/\s+/g, ' ').trim();
  const shown = (el) => {
    const s = css(el);
    return s.display !== 'none' && s.visibility !== 'hidden' && parseFloat(s.opacity) > 0.99;
  };
  const tally = (list) => {
    const m = {};
    list.forEach((k) => { m[k] = (m[k] || 0) + 1; });
    return Object.keys(m).sort().map((k) => (m[k] > 1 ? `${k}  x${m[k]}` : k));
  };
  const revealed = (sel) => {
    const els = q(sel);
    return { total: els.length, revealed: els.filter(shown).length };
  };
  const cleanUrl = (u) => {
    try {
      const url = new URL(u, location.href);
      return url.origin === location.origin ? url.pathname + url.hash : url.href;
    } catch (e) {
      return u;
    }
  };

  // Third-party and custom scripts on the page (reported separately).
  // Listed once each: some third-party scripts add a second copy of their own
  // tag at run time, so how many copies there are is not stable.
  const scripts = Array.from(new Set(
    q('script[src]')
      .map((s) => s.src)
      .filter((u) => !/website-files\.com|cloudfront\.net|googleapis\.com|gstatic\.com|googletagmanager\.com|google-analytics\.com/.test(u))
      .filter((u) => new URL(u).origin !== location.origin)
  )).sort();

  const behaviour = {
    title: document.title,
    lang: document.documentElement.lang || null,
    htmlClasses: Array.from(document.documentElement.classList).filter((c) => !/^w-mod-/.test(c)).sort(),

    // Libraries the custom code depends on.
    globals: ['jQuery', 'Webflow', 'gsap', 'ScrollTrigger', 'SplitType', 'Swiper', 'Vimeo', 'SB']
      .filter((g) => typeof window[g] !== 'undefined'),

    // Page outline: headings down to level 3, in order.
    headings: q('h1, h2, h3').map((h) => `${h.tagName.toLowerCase()}: ${text(h)}`),

    // Landmarks and the skip link.
    landmarks: {
      header: q('header, [role="banner"]').length,
      nav: q('nav, [role="navigation"]').map((n) => n.getAttribute('aria-label') || '(no label)'),
      main: q('main, [role="main"]').length,
      footer: q('footer, [role="contentinfo"]').length,
    },
    skipLink: q('a[href^="#"]').filter((a) => /skip/i.test(text(a))).map((a) => a.getAttribute('href')),

    // Navigation links and which one is marked as the current page.
    navLinks: q('nav a[href], .w-nav a[href]').map((a) => `${text(a)} -> ${cleanUrl(a.getAttribute('href'))}`),
    currentPage: q('[aria-current="page"], .w--current').map((a) => text(a)).filter(Boolean),

    // Scroll animations: everything should be revealed once the page has
    // been scrolled through.
    scrollAnimations: revealed('[data-animate], [data-reveal], .reveal'),

    // Images: how many, and how many have no alt attribute at all.
    images: {
      total: q('img').length,
      missingAlt: q('img:not([alt])').length,
      decorative: q('img[alt=""]').length,
    },

    // Video and embedded players.
    media: q('iframe[src], video').map((m) => `${m.tagName.toLowerCase()} | ${cleanUrl(m.getAttribute('src') || (m.querySelector('source') || {}).src || '')}`).sort(),

    // Pop-ups and expanding sections (speaker bios, risk pop-ups, glossary).
    dialogs: { total: q('dialog, [role="dialog"]').length, openOnLoad: q('dialog[open]').length },
    expanders: { total: q('details, [aria-expanded]').length, open: q('details[open], [aria-expanded="true"]').length },
    tabs: q('[role="tab"]').map((t) => `${text(t)}${t.getAttribute('aria-selected') === 'true' ? ' (selected)' : ''}`),

    // Forms on the page and their fields.
    forms: q('form').map((f) => Array.from(f.querySelectorAll('input, select, textarea')).filter((i) => i.type !== 'hidden').length),
  };

  return { behaviour, scripts };
};

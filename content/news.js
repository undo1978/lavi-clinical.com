// @ts-check
/**
 * The single source for News & Events on this site.
 *
 * To add an item:
 *   1. Add one entry to SITE_NEWS below (newest first is easiest to read; the
 *      pages sort by date anyway).
 *   2. Create the article file at the entry's `url`, by copying an existing
 *      article in /news/ and replacing its text, title and meta tags.
 *   3. For visitors without JavaScript, also add one line to the fallback list
 *      in /news.html (it is marked there). Everyone with JavaScript sees the
 *      list built from this file, so a missing fallback line hides nothing from
 *      them.
 *
 * Fields:
 *   date        ISO date the item was published (YYYY-MM-DD). Shown on the
 *               listing and used for sorting.
 *   title       Headline, as on the article page.
 *   category    'Event' or 'News'.
 *   summary     One or two sentences for the listing and the home page.
 *   url         Stable address of the article page. Never change it once
 *               published.
 *   promo       Optional. A slim strip at the top of the home page:
 *     text      The strip's sentence.
 *     linkText  The link to the article.
 *     until     When the strip disappears, as an ISO time WITH its offset.
 *               After this moment the strip is not shown; the article and its
 *               listing entry stay.
 *
 * @typedef {{ text: string, linkText: string, until: string }} NewsPromo
 * @typedef {{ date: string, title: string, category: 'Event' | 'News',
 *             summary: string, url: string, promo?: NewsPromo }} NewsItem
 */

/** @type {NewsItem[]} */
const SITE_NEWS = [
  // The next three first appeared on the company LinkedIn page; each article
  // links back to its original post.
  {
    date: '2026-12-11',
    title: 'Two days at GIANT Health London',
    category: 'Event',
    summary:
      'We spent Monday and Tuesday at GIANT Health Event in London. It was also our first international conference as the Lävi team.',
    url: '/news/giant-health-london-2026-two-days.html',
  },
  {
    date: '2026-12-09',
    title: 'Estonian HealthTech Reception at the Embassy of Estonia in London',
    category: 'Event',
    summary:
      'As part of our visit to London, we had the pleasure of joining the Estonian HealthTech Reception, bringing together entrepreneurs and healthcare ecosystem representatives from Estonia and the UK.',
    url: '/news/estonian-healthtech-reception-london-2026.html',
  },
  {
    date: '2026-12-08',
    title: 'Lävi selected for the DeepTech Accelerator',
    category: 'News',
    summary:
      'We’re proud to be one of 11 teams selected from 63 applicants to join the second cohort of the DeepTech Accelerator!',
    url: '/news/deeptech-accelerator-2026.html',
  },
  {
    date: '2026-11-30',
    title: 'Meet Lävi at GIANT Health London',
    category: 'Event',
    summary:
      "Lävi will be attending GIANT Health in London on 7–8 December 2026, at the Business Design Centre. Attending GIANT? Let's meet.",
    url: '/news/giant-health-london-2026.html',
  },
];

(function render() {
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];

  /** @param {string} iso */
  function formatDate(iso) {
    var p = iso.split('-');
    return Number(p[2]) + ' ' + MONTHS[Number(p[1]) - 1] + ' ' + p[0];
  }

  function newestFirst() {
    return SITE_NEWS.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
  }

  /**
   * @param {string} tag
   * @param {string} [cls]
   * @param {string} [text]
   */
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  // Home page strip. Its container sits just before this script's tag, so it
  // is filled before the page below it is drawn and nothing jumps.
  function renderStrip() {
    var box = document.getElementById('news-strip');
    if (!box) return;
    var now = Date.now();
    var item = newestFirst().filter(function (n) {
      return n.promo && now <= Date.parse(n.promo.until);
    })[0];
    if (!item || !item.promo) return;
    // A no-break space before each " · " keeps the dot on the end of a line
    // rather than starting the next one when the strip wraps on a phone.
    var p = el('p', 'news-strip-text', (item.promo.text + ' · ').replace(/ · /g, ' · '));
    var a = el('a', '', item.promo.linkText);
    a.setAttribute('href', item.url);
    p.appendChild(a);
    box.appendChild(p);
    box.hidden = false;
  }

  // Lists: <ol data-news-list data-news-limit="3">. Whatever the list holds
  // already (the no-JavaScript fallback) is replaced by the items above.
  function renderLists() {
    var lists = document.querySelectorAll('[data-news-list]');
    Array.prototype.forEach.call(lists, function (list) {
      var limit = Number(list.getAttribute('data-news-limit')) || Infinity;
      var items = newestFirst().slice(0, limit);
      list.textContent = '';
      items.forEach(function (n) {
        var li = el('li', 'news-item');
        var meta = el('p', 'news-meta');
        var time = el('time', '', formatDate(n.date));
        time.setAttribute('datetime', n.date);
        meta.appendChild(time);
        meta.appendChild(el('span', 'chip', n.category));
        var h = el(list.getAttribute('data-news-heading') || 'h3', 'news-title');
        var a = el('a', '', n.title);
        a.setAttribute('href', n.url);
        h.appendChild(a);
        li.appendChild(meta);
        li.appendChild(h);
        li.appendChild(el('p', 'news-summary', n.summary));
        list.appendChild(li);
      });
      var section = list.closest('[data-news-section]');
      if (section && !items.length) section.hidden = true;
    });
  }

  renderStrip();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderLists);
  else renderLists();
})();

// @ts-check
/**
 * The single source for every time-sensitive public statement on this site.
 *
 * Rules:
 * - Update values here only; never inline a status, stage or date in page markup.
 * - Changes are reviewed and approved before they ship.
 * - The fixed regulatory statement is NOT time-sensitive and lives statically
 *   in every page footer — do not move it here.
 *
 * @typedef {'current' | 'in-preparation' | 'future'} StageState
 */

const SITE_STATUS = {
  /** ISO date shown as "Status as of …" in validation and regulatory sections. */
  asOf: '2026-11-30',

  /** Hero status line (rendered uppercase by CSS). Truth source §5, §12. */
  heroStatusLine:
    'Clinical validation and regulatory development in progress · not CE-marked',

  /** The only permitted validation status wording. Truth source §5. */
  validationStatus: 'Clinical validation programme in preparation',

  /** Lävi MS roadmap status. Risk-owner decision D5 (2026-08-21). */
  msStatus: 'Planned next product programme',
  msStatusLine:
    'Planned next product programme · its own development, validation and regulatory pathway follow the current Lävi Delta programme',

  /**
   * Regulatory pathway position. Stage names are fixed in markup
   * (truth source §5); only the position changes over time.
   * @type {Record<string, StageState>}
   */
  stageStates: {
    development: 'current',
    verification: 'current',
    validation: 'in-preparation',
    documentation: 'future',
    conformity: 'future',
    deployment: 'future',
  },

  /** Visible label for each stage state. */
  stageLabels: {
    'current': 'current stage',
    'in-preparation': 'in preparation',
    'future': 'ahead',
  },
};

(function apply() {
  for (const el of document.querySelectorAll('[data-status]')) {
    const key = el.getAttribute('data-status');
    if (key === 'asOf') {
      el.textContent = 'Status as of ' + SITE_STATUS.asOf;
    } else if (key === 'heroStatusLine' || key === 'validationStatus' || key === 'msStatus' || key === 'msStatusLine') {
      el.textContent = SITE_STATUS[key];
    }
  }
  for (const el of document.querySelectorAll('[data-stage]')) {
    const stage = el.getAttribute('data-stage');
    const state = stage ? SITE_STATUS.stageStates[stage] : undefined;
    if (!state) continue;
    el.setAttribute('data-stage-state', state);
    const label = el.querySelector('.stage-state');
    if (label) label.textContent = SITE_STATUS.stageLabels[state];
  }
})();

// Minimal, privacy-safe analytics for deliberate visitor actions.
// Page views are handled by the Umami tracker; no personal data or email
// addresses are sent as custom event properties.
(function trackWebsiteActions() {
  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!(target instanceof Element)) return;
    var link = target.closest('a[href]');
    if (!link || !window.umami || typeof window.umami.track !== 'function') return;

    // The top announcement links to the event article, not directly to email.
    if (link.closest('#news-strip')) {
      window.umami.track('giant_meet_click');
      return;
    }

    // One event for all contact mailto links, across every page. Never send
    // the recipient, email subject, URL query or other identifying details.
    if (link.getAttribute('href').toLowerCase().startsWith('mailto:')) {
      window.umami.track('contact_click');
    }
  });
})();

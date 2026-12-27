/* ==========================================================================
   HELIO: one place to edit. Everything marked SAMPLE is placeholder content.
   Replace names, numbers, reviews, prices and links with your real ones.
   ========================================================================== */
window.SITE = {
  name: 'Helio',                               // SAMPLE product name
  email: 'hello@helio.example',                // SAMPLE
  mailHref: 'mailto:hello@helio.example',
  appUrl: '#',                                 // BACKEND: link to your real sign-in / sign-up page
  plans: [
    { id: 'starter', name: 'Starter', tag: '', monthly: 29, blurb: 'For small teams starting to listen properly.', cta: 'Start free trial', feats: ['3 seats', '2 connected sources', '1,000 feedback items a month', 'Auto-themes and sentiment', 'Weekly email digest'] },
    { id: 'growth', name: 'Growth', tag: 'Most popular', monthly: 89, blurb: 'For product teams that ship every week.', cta: 'Start free trial', feats: ['10 seats', 'Unlimited sources', '25,000 feedback items a month', 'Revenue-weighted ranking', 'Ask Helio assistant', 'Slack and email alerts'], pop: true },
    { id: 'scale', name: 'Scale', tag: '', monthly: null, blurb: 'For companies with many teams and strict rules.', cta: 'Talk to sales', feats: ['Unlimited seats', 'SSO and audit logs', 'Custom data retention', 'Dedicated success manager', 'Private cloud option'] }
  ]
};

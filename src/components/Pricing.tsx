import { useState } from 'react';
import styles from './Pricing.module.css';

const PLANS = [
  {
    name: 'Starter',
    monthly: 0,
    yearly: 0,
    desc: 'Perfect for solo founders and small experiments.',
    cta: 'Get started free',
    ctaHref: '#contact',
    featured: false,
    features: [
      'Up to 3 teammates',
      '5 active projects',
      'Basic analytics',
      '2 integrations',
      'Community support',
    ],
  },
  {
    name: 'Pro',
    monthly: 29,
    yearly: 23,
    desc: 'For growing teams that need to move fast and stay aligned.',
    cta: 'Start free trial',
    ctaHref: '#contact',
    featured: true,
    features: [
      'Unlimited teammates',
      'Unlimited projects',
      'Advanced analytics + AI',
      '50+ integrations',
      'Priority support',
      'Custom domains',
    ],
  },
  {
    name: 'Enterprise',
    monthly: null,
    yearly: null,
    desc: 'Custom setup for large organizations with complex needs.',
    cta: 'Contact sales',
    ctaHref: '#contact',
    featured: false,
    features: [
      'Everything in Pro',
      'SSO & SAML',
      'Dedicated success manager',
      'SLA & audit logs',
      'Custom contracts',
    ],
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.tag}>Pricing</span>
          <h2 className={styles.title}>Simple, transparent pricing</h2>
          <p className={styles.desc}>No hidden fees. No surprise overages. Cancel anytime.</p>

          <div className={styles.toggle} role="group" aria-label="Billing period">
            <button
              className={`${styles.toggleBtn} ${!annual ? styles.toggleActive : ''}`}
              onClick={() => setAnnual(false)}
              aria-pressed={!annual}
            >
              Monthly
            </button>
            <button
              className={`${styles.toggleBtn} ${annual ? styles.toggleActive : ''}`}
              onClick={() => setAnnual(true)}
              aria-pressed={annual}
            >
              Yearly
              <span className={styles.saveBadge}>Save 20%</span>
            </button>
          </div>
        </div>

        <ul className={styles.grid} aria-label="Pricing plans">
          {PLANS.map(plan => (
            <li
              key={plan.name}
              className={`${styles.card} ${plan.featured ? styles.featured : ''}`}
            >
              {plan.featured && (
                <div className={styles.popularBadge} aria-label="Most popular plan">
                  Most popular
                </div>
              )}

              <div className={styles.planName}>{plan.name}</div>

              <div className={styles.price}>
                {plan.monthly === null ? (
                  <span className={styles.priceValue}>Custom</span>
                ) : plan.monthly === 0 ? (
                  <span className={styles.priceValue}>Free</span>
                ) : (
                  <>
                    <span className={styles.priceCurrency}>$</span>
                    <span className={styles.priceValue}>
                      {annual ? plan.yearly : plan.monthly}
                    </span>
                    <span className={styles.pricePeriod}>/mo</span>
                  </>
                )}
              </div>

              <p className={styles.planDesc}>{plan.desc}</p>

              <a
                href={plan.ctaHref}
                className={plan.featured ? styles.ctaPrimary : styles.ctaSecondary}
              >
                {plan.cta}
              </a>

              <ul className={styles.featureList} aria-label={`${plan.name} features`}>
                {plan.features.map(f => (
                  <li key={f} className={styles.feature}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3 8l3 3 7-6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

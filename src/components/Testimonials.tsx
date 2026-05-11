import styles from './Testimonials.module.css';

const TESTIMONIALS = [
  {
    quote: "Daksha cut our onboarding time from two weeks to two days. The AI insights alone are worth 10× the subscription cost.",
    name: 'Sarah Chen',
    role: 'Head of Engineering, Acme Corp',
    initials: 'SC',
    color: 'blue',
  },
  {
    quote: "We tried five platforms. Daksha is the only one that actually made our remote team feel like they're in the same room.",
    name: 'Marcus Williams',
    role: 'CTO, Globex Industries',
    initials: 'MW',
    color: 'green',
  },
  {
    quote: "Our NPS jumped 40 points after switching to Daksha. Teams love it, leadership loves the data.",
    name: 'Priya Mehta',
    role: 'VP of Product, Initech',
    initials: 'PM',
    color: 'amber',
  },
];

function StarRating() {
  return (
    <div className={styles.stars} aria-label="5 out of 5 stars">
      {[...Array(5)].map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M8 1l1.8 3.6L14 5.3l-3 2.9.7 4.1L8 10.2l-3.7 2.1.7-4.1-3-2.9 4.2-.7L8 1z"/>
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.tag}>Testimonials</span>
          <h2 className={styles.title}>Loved by teams worldwide</h2>
          <p className={styles.desc}>Don't just take our word for it.</p>
        </div>

        <ul className={styles.grid} aria-label="Customer testimonials">
          {TESTIMONIALS.map(t => (
            <li key={t.name} className={styles.card}>
              <StarRating />
              <blockquote className={styles.quote}>"{t.quote}"</blockquote>
              <footer className={styles.author}>
                <div className={`${styles.avatar} ${styles[`avatar--${t.color}`]}`} aria-hidden="true">
                  {t.initials}
                </div>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.role}>{t.role}</div>
                </div>
              </footer>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

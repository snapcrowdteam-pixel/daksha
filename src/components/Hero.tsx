import styles from './Hero.module.css';

const LOGOS = ['Acme Corp', 'Globex', 'Initech', 'Umbrella', 'Soylent', 'Weyland'];

export default function Hero() {
  return (
    <section className={styles.hero} aria-label="Hero">
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.blob1} />
        <div className={styles.blob2} />
        <div className={styles.grid} />
      </div>

      <div className={`container ${styles.content}`}>
        <div className={`${styles.badge} animate-fade-up`}>
          <span className={styles.badgeDot} aria-hidden="true" />
          New — AI-powered insights now live
        </div>

        <h1 className={`${styles.heading} animate-fade-up delay-1`}>
          The intelligent platform<br />
          <span className={styles.gradient}>teams trust</span> to grow
        </h1>

        <p className={`${styles.sub} animate-fade-up delay-2`}>
          Daksha unifies collaboration, learning, and analytics in one seamless workspace.
          Ship faster, align better, and unlock your team's full potential.
        </p>

        <div className={`${styles.actions} animate-fade-up delay-3`}>
          <a href="#contact" className={styles.btnPrimary}>
            Start for free
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="#how-it-works" className={styles.btnGhost}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M6 8l1.5 1.5L10 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Watch demo
          </a>
        </div>

        <p className={`${styles.trustNote} animate-fade-up delay-4`}>
          No credit card required · Free 14-day trial · Cancel anytime
        </p>
      </div>

      <div className={`${styles.logos} animate-fade-up delay-4`}>
        <p className={styles.logosLabel}>Trusted by leading teams at</p>
        <ul className={styles.logoList} aria-label="Partner companies">
          {LOGOS.map(name => (
            <li key={name} className={styles.logoItem}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import styles from './CTA.module.css';

export default function CTA() {
  return (
    <section className={styles.section} aria-label="Call to action">
      <div className="container">
        <div className={styles.card}>
          <div className={styles.bg} aria-hidden="true">
            <div className={styles.blob} />
          </div>
          <div className={styles.content}>
            <h2 className={styles.title}>Start building with Daksha today</h2>
            <p className={styles.desc}>
              Join 10,000+ teams already transforming how they work.
              Free forever plan included.
            </p>
            <div className={styles.actions}>
              <a href="#contact" className={styles.btnPrimary}>Get started free</a>
              <a href="#features" className={styles.btnGhost}>Explore features</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

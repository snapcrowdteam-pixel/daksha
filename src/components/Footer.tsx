import styles from './Footer.module.css';

const LINKS = {
  Product: ['Features', 'Pricing', 'Changelog', 'Roadmap', 'Integrations'],
  Company: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  Resources: ['Documentation', 'API Reference', 'Community', 'Support'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
};

const SOCIALS = [
  { label: 'Twitter / X', href: '#', icon: 'X' },
  { label: 'LinkedIn',    href: '#', icon: 'in' },
  { label: 'GitHub',      href: '#', icon: 'GH' },
];

export default function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <a href="#" className={styles.logo} aria-label="Daksha home">
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect width="32" height="32" rx="8" fill="#2563EB"/>
                <path d="M8 24L16 8L24 24" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M10.5 19h11" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
              </svg>
              <span>Daksha</span>
            </a>
            <p className={styles.tagline}>
              The intelligent platform teams trust to collaborate, learn, and grow.
            </p>
            <div className={styles.socials}>
              {SOCIALS.map(s => (
                <a key={s.label} href={s.href} className={styles.socialLink} aria-label={s.label}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <nav className={styles.links} aria-label="Footer navigation">
            {Object.entries(LINKS).map(([group, items]) => (
              <div key={group} className={styles.linkGroup}>
                <h3 className={styles.groupTitle}>{group}</h3>
                <ul>
                  {items.map(item => (
                    <li key={item}>
                      <a href="#" className={styles.link}>{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            &copy; {new Date().getFullYear()} Daksha, Inc. All rights reserved.
          </p>
          <div className={styles.bottomLinks}>
            <a href="#" className={styles.link}>Privacy</a>
            <a href="#" className={styles.link}>Terms</a>
            <a href="#" className={styles.link}>Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

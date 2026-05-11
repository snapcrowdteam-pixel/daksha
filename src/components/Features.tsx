import styles from './Features.module.css';

const FEATURES = [
  {
    icon: '🧠',
    title: 'AI-Powered Insights',
    desc: 'Surface patterns, blockers, and opportunities across your entire workspace before they become problems.',
    color: 'blue',
  },
  {
    icon: '⚡',
    title: 'Real-time Collaboration',
    desc: 'Co-edit docs, boards, and plans with your team simultaneously. No more version conflicts.',
    color: 'amber',
  },
  {
    icon: '📈',
    title: 'Smart Analytics',
    desc: 'Track team velocity, skill growth, and engagement with beautiful, actionable dashboards.',
    color: 'green',
  },
  {
    icon: '🔗',
    title: 'Deep Integrations',
    desc: 'Connect Slack, GitHub, Jira, Notion and 200+ tools seamlessly with one-click setup.',
    color: 'teal',
  },
  {
    icon: '🎓',
    title: 'Adaptive Learning',
    desc: 'Personalized learning paths built around each team member\'s role, pace, and goals.',
    color: 'rose',
  },
  {
    icon: '🔒',
    title: 'Enterprise Security',
    desc: 'SOC 2 Type II, SSO, RBAC, and audit logs. Security built in from the ground up.',
    color: 'slate',
  },
];

export default function Features() {
  return (
    <section id="features" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.tag}>Features</span>
          <h2 className={styles.title}>Everything your team needs</h2>
          <p className={styles.desc}>
            One platform that replaces the fragmented stack of tools slowing you down.
          </p>
        </div>

        <ul className={styles.grid} aria-label="Feature list">
          {FEATURES.map(f => (
            <li key={f.title} className={`${styles.card} ${styles[`card--${f.color}`]}`}>
              <div className={styles.iconWrap} aria-hidden="true">
                <span className={styles.icon}>{f.icon}</span>
              </div>
              <h3 className={styles.cardTitle}>{f.title}</h3>
              <p className={styles.cardDesc}>{f.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import styles from './HowItWorks.module.css';

const STEPS = [
  {
    step: '01',
    title: 'Connect your tools',
    desc: 'Link your existing apps — GitHub, Slack, Notion and more — in under five minutes. No painful migrations.',
  },
  {
    step: '02',
    title: 'Invite your team',
    desc: 'Onboard teammates with a single link. Roles, permissions, and spaces are auto-configured based on your org.',
  },
  {
    step: '03',
    title: 'Collaborate in one place',
    desc: 'Docs, tasks, goals, and communication all live together. No more context-switching or dropped threads.',
  },
  {
    step: '04',
    title: 'Grow with AI insights',
    desc: 'Daksha learns your patterns and surfaces recommendations, blockers, and wins automatically.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.tag}>How it works</span>
          <h2 className={styles.title}>Set up in minutes, not months</h2>
          <p className={styles.desc}>
            Daksha is designed to get out of your way — up and running before your morning standup.
          </p>
        </div>

        <ol className={styles.steps} aria-label="Setup steps">
          {STEPS.map((s, i) => (
            <li key={s.step} className={styles.step}>
              <div className={styles.stepNumber} aria-label={`Step ${i + 1}`}>{s.step}</div>
              {i < STEPS.length - 1 && <div className={styles.connector} aria-hidden="true" />}
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>{s.title}</h3>
                <p className={styles.stepDesc}>{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

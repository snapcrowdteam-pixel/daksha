import styles from './Stats.module.css';

const STATS = [
  { value: '10,000+', label: 'Teams onboarded' },
  { value: '98%',     label: 'Customer satisfaction' },
  { value: '4.2×',   label: 'Productivity boost' },
  { value: '< 5 min', label: 'Average setup time' },
];

export default function Stats() {
  return (
    <section className={styles.section} aria-label="Key statistics">
      <div className="container">
        <ul className={styles.grid}>
          {STATS.map(s => (
            <li key={s.label} className={styles.item}>
              <span className={styles.value}>{s.value}</span>
              <span className={styles.label}>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

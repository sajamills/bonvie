import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      {/* Background texture overlay */}
      <div className={styles.overlay} />

      <div className={styles.content}>
        <div className={styles.badges}>
          <span>BBB Accredited</span>
          <span className={styles.dot}>·</span>
          <span>VA Approved</span>
          <span className={styles.dot}>·</span>
          <span>FHA Approved</span>
        </div>

        <h1 className={styles.heading}>
          Build Your Home<br />
          <em>On Your Land.</em>
        </h1>

        <div className={styles.rule} />

        <p className={styles.sub}>
          Custom homes built to your specifications across the Pine Belt.<br />
          Ready in as little as <strong>six weeks</strong> — licensed, bonded, and built to last.
        </p>

        <div className={styles.actions}>
          <a href="#contact" className="btn-primary">
            Request a Quote
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"/></svg>
          </a>
          <a href="#floor-plans" className="btn-outline" style={{borderColor:'rgba(245,240,232,0.5)', color:'var(--cream)'}}>
            View Floor Plans
          </a>
        </div>
      </div>

      <div className={styles.stat}>
        <div className={styles.statItem}>
          <strong>6 Weeks</strong>
          <span>Build Timeline</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.statItem}>
          <strong>State Bonded</strong>
          <span>& Licensed</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.statItem}>
          <strong>VA & FHA</strong>
          <span>Approved Lenders</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.statItem}>
          <strong>BBB Accredited</strong>
          <span>Business</span>
        </div>
      </div>

      <a href="#custom-homes" className={styles.scrollCue} aria-label="Scroll down">
        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5"/></svg>
      </a>
    </section>
  );
}

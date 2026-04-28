import styles from './WhyBonVie.module.css';

const pillars = [
  {
    icon: '⏱',
    title: 'Built in About Six Weeks',
    body: 'From groundbreak to keys — our proven process moves fast without cutting corners. Most builders can\'t come close to that timeline.',
  },
  {
    icon: '🏡',
    title: 'Build on Your Land',
    body: 'Already own land in the Pine Belt? We build where you want to live — rural acreage, subdivision lots, family property.',
  },
  {
    icon: '🎖',
    title: 'VA & FHA Approved',
    body: 'We work directly with veterans and first-time buyers. VA and FHA financing accepted — we\'ll help you understand your options.',
  },
  {
    icon: '✦',
    title: 'Fully Customizable Plans',
    body: 'Choose from our floor plan library or modify any plan to fit your family. Every detail is yours to decide.',
  },
  {
    icon: '🛡',
    title: 'BBB Accredited & State Bonded',
    body: 'Licensed and bonded by the state of Mississippi. Accredited by the Better Business Bureau. You\'re protected from day one.',
  },
  {
    icon: '🤝',
    title: 'Centricity Warranty Group',
    body: 'Member of the Centricity Warranty Group — your home is backed by a structural warranty long after move-in.',
  },
];

export default function WhyBonVie() {
  return (
    <section className={styles.section} id="why-bon-vie">
      <div className="container">
        <div className={styles.intro}>
          <span className="section-label">Why Bon Vie</span>
          <h2 className="section-heading">
            What sets us apart<br />from every other builder
          </h2>
          <div className="gold-rule" />
          <p className={styles.lead}>
            Bon Vie means "the good life" — and that's exactly what we're here to help you build. 
            From financing flexibility to a build timeline that won't drag on for a year, 
            every part of our process is designed around you.
          </p>
        </div>

        <div className={styles.grid}>
          {pillars.map((p, i) => (
            <div className={styles.card} key={i} style={{ animationDelay: `${i * 0.08}s` }}>
              <span className={styles.icon}>{p.icon}</span>
              <h3 className={styles.cardTitle}>{p.title}</h3>
              <p className={styles.cardBody}>{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

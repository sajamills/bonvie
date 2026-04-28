import { useState } from 'react';
import styles from './FloorPlans.module.css';

const plans = [
  { name: 'The Magnolia', beds: 3, baths: 2, sqft: '1,450', tag: 'Most Popular' },
  { name: 'The Natchez', beds: 4, baths: 2, sqft: '1,850', tag: 'Family Favorite' },
  { name: 'The Biloxi', beds: 3, baths: 2, sqft: '1,600', tag: null },
  { name: 'The Gulf Pines', beds: 4, baths: 3, sqft: '2,100', tag: 'Spacious' },
  { name: 'The Cottage', beds: 2, baths: 2, sqft: '1,100', tag: 'Starter' },
  { name: 'The Heritage', beds: 5, baths: 3, sqft: '2,600', tag: 'Premium' },
];

export default function FloorPlans() {
  const [filter, setFilter] = useState('all');

  const filtered = plans.filter(p => {
    if (filter === '2bed') return p.beds <= 2;
    if (filter === '3bed') return p.beds === 3;
    if (filter === '4bed+') return p.beds >= 4;
    return true;
  });

  return (
    <section className={styles.section} id="floor-plans">
      <div className="container">
        <div className={styles.header}>
          <div>
            <span className="section-label">Floor Plans</span>
            <h2 className="section-heading">Find your perfect layout</h2>
            <div className="gold-rule" />
          </div>
          <p className={styles.note}>
            Every plan is fully customizable.<br />
            Don't see exactly what you want? We'll design it.
          </p>
        </div>

        <div className={styles.filters}>
          {['all', '2bed', '3bed', '4bed+'].map(f => (
            <button
              key={f}
              className={`${styles.filter} ${filter === f ? styles.active : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'All Plans' : f === '2bed' ? '2 Beds' : f === '3bed' ? '3 Beds' : '4+ Beds'}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map((plan, i) => (
            <div className={styles.card} key={plan.name} style={{ animationDelay: `${i * 0.07}s` }}>
              <div className={styles.planImg}>
                <div className={styles.planImgPlaceholder}>
                  <svg width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24" opacity="0.25"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"/></svg>
                </div>
                {plan.tag && <span className={styles.tag}>{plan.tag}</span>}
              </div>
              <div className={styles.planInfo}>
                <h3 className={styles.planName}>{plan.name}</h3>
                <div className={styles.planSpecs}>
                  <span>{plan.beds} Beds</span>
                  <span className={styles.sep}>·</span>
                  <span>{plan.baths} Baths</span>
                  <span className={styles.sep}>·</span>
                  <span>{plan.sqft} sq ft</span>
                </div>
                <a href="#contact" className={styles.planCta}>
                  Request This Plan
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"/></svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <span className={styles.logoMark}>BV</span>
            <div>
              <strong>Bon Vie Home Builders</strong>
              <p>5317 Old Hwy 11, Suite 12<br />Hattiesburg, MS 39402</p>
            </div>
          </div>
          <div className={styles.links}>
            <span>Navigation</span>
            <a href="#custom-homes">Custom Homes</a>
            <a href="#floor-plans">Floor Plans</a>
            <a href="#why-bon-vie">Why Bon Vie</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#contact">Get a Quote</a>
          </div>
          <div className={styles.links}>
            <span>Contact</span>
            <a href="tel:6015446007">601-544-6007</a>
            <p style={{fontSize:'13px', color:'rgba(245,240,232,0.4)', lineHeight:'1.5'}}>Mon – Fri<br />8:00 AM – 3:00 PM</p>
          </div>
          <div className={styles.certCol}>
            <span>Accreditations</span>
            {['BBB Accredited Business', 'VA Approved Builder', 'FHA Approved', 'State Bonded & Licensed MS', 'Centricity Warranty Member'].map(b => (
              <span className={styles.cert} key={b}>{b}</span>
            ))}
          </div>
        </div>
        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} Bon Vie Home Builders, LLC. All rights reserved.</p>
          <p>Hattiesburg, MS · Licensed General Contractor · State of Mississippi</p>
        </div>
      </div>
    </footer>
  );
}

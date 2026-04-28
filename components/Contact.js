import { useState } from 'react';
import styles from './Contact.module.css';

export default function Contact() {
  const [form, setForm] = useState({
    name: '', phone: '', email: '', county: '',
    lotOwned: '', bedrooms: '', timeline: '', message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    // TODO: wire to Formspree, Resend, or any email service
    // e.g. fetch('https://formspree.io/f/YOUR_ID', { method:'POST', body: JSON.stringify(form) })
    setSubmitted(true);
  };

  return (
    <section className={styles.section} id="contact">
      <div className="container">
        <div className={styles.layout}>

          <div className={styles.left}>
            <span className="section-label">Get a Quote</span>
            <h2 className="section-heading">
              Ready to build<br />your home?
            </h2>
            <div className="gold-rule" />
            <p className={styles.body}>
              Fill out the form and we'll reach out within one business day to 
              discuss your lot, your plan, and your timeline. No pressure — just 
              an honest conversation about what's possible.
            </p>

            <div className={styles.contactDetails}>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Phone</span>
                <a href="tel:6015446007" className={styles.detailValue}>601-544-6007</a>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Hours</span>
                <span className={styles.detailValue}>Mon–Fri, 8:00 AM – 3:00 PM</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Office</span>
                <span className={styles.detailValue}>5317 Old Hwy 11, Suite 12<br/>Hattiesburg, MS 39402</span>
              </div>
            </div>

            <div className={styles.trustBadges}>
              {['BBB Accredited', 'VA Approved', 'FHA Approved', 'State Bonded', 'Centricity Warranty'].map(b => (
                <span className={styles.badge} key={b}>{b}</span>
              ))}
            </div>
          </div>

          <div className={styles.right}>
            {submitted ? (
              <div className={styles.success}>
                <div className={styles.successIcon}>✓</div>
                <h3>We got your request!</h3>
                <p>Someone from our team will reach out within one business day.</p>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label>Full Name *</label>
                    <input name="name" type="text" required placeholder="John & Jane Smith" value={form.name} onChange={handleChange} />
                  </div>
                  <div className={styles.field}>
                    <label>Phone Number *</label>
                    <input name="phone" type="tel" required placeholder="(601) 000-0000" value={form.phone} onChange={handleChange} />
                  </div>
                </div>

                <div className={styles.row}>
                  <div className={styles.field}>
                    <label>Email Address</label>
                    <input name="email" type="email" placeholder="you@email.com" value={form.email} onChange={handleChange} />
                  </div>
                  <div className={styles.field}>
                    <label>County / Area</label>
                    <input name="county" type="text" placeholder="e.g. Forrest County" value={form.county} onChange={handleChange} />
                  </div>
                </div>

                <div className={styles.row}>
                  <div className={styles.field}>
                    <label>Do you own land?</label>
                    <select name="lotOwned" value={form.lotOwned} onChange={handleChange}>
                      <option value="">Select...</option>
                      <option>Yes, I own land</option>
                      <option>No, I need to find land</option>
                      <option>Not sure yet</option>
                    </select>
                  </div>
                  <div className={styles.field}>
                    <label>Bedrooms Needed</label>
                    <select name="bedrooms" value={form.bedrooms} onChange={handleChange}>
                      <option value="">Select...</option>
                      <option>2 Bedrooms</option>
                      <option>3 Bedrooms</option>
                      <option>4 Bedrooms</option>
                      <option>5+ Bedrooms</option>
                    </select>
                  </div>
                </div>

                <div className={styles.field}>
                  <label>Ideal Build Timeline</label>
                  <select name="timeline" value={form.timeline} onChange={handleChange}>
                    <option value="">Select...</option>
                    <option>As soon as possible</option>
                    <option>Within 3 months</option>
                    <option>Within 6 months</option>
                    <option>Just exploring for now</option>
                  </select>
                </div>

                <div className={styles.field}>
                  <label>Anything else you'd like us to know?</label>
                  <textarea name="message" rows={4} placeholder="Tell us about your vision, questions, or specific needs..." value={form.message} onChange={handleChange} />
                </div>

                <button type="submit" className={`btn-primary ${styles.submit}`}>
                  Submit Request
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"/></svg>
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}

import styles from './Testimonials.module.css';

const testimonials = [
  {
    quote: "We had our land and didn't know where to start. Bon Vie walked us through every step and we were in our home faster than we thought possible.",
    author: "James & Carol M.",
    location: "Forrest County, MS",
  },
  {
    quote: "As a veteran, I was nervous about the VA loan process. The team here knew exactly how it worked and made it completely painless.",
    author: "David R.",
    location: "Lamar County, MS",
  },
  {
    quote: "We've built two homes now with Bon Vie. The quality, the communication, the timeline — there's nobody else we'd call.",
    author: "The Patterson Family",
    location: "Perry County, MS",
  },
];

export default function Testimonials() {
  return (
    <section className={styles.section} id="testimonials">
      <div className="container">
        <div className={styles.header}>
          <span className="section-label">Testimonials</span>
          <h2 className="section-heading">
            Hear from families<br />who built with us
          </h2>
          <div className="gold-rule" />
        </div>

        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <div className={styles.card} key={i} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className={styles.quoteIcon}>"</div>
              <p className={styles.quote}>{t.quote}</p>
              <div className={styles.author}>
                <strong>{t.author}</strong>
                <span>{t.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

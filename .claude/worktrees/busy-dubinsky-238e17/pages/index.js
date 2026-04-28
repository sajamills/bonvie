import Head from 'next/head';
import Nav from '../components/Nav';
import Hero from '../components/Hero';
import WhyBonVie from '../components/WhyBonVie';
import FloorPlans from '../components/FloorPlans';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Head>
        <title>Bon Vie Home Builders | Custom Homes on Your Land | Hattiesburg, MS</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Bon Vie Home Builders — Custom homes built on your land in Hattiesburg, MS and across the Pine Belt. VA and FHA approved. Build in as little as six weeks." />
        {/* Open Graph */}
        <meta property="og:title" content="Bon Vie Home Builders | Hattiesburg, MS" />
        <meta property="og:description" content="Custom homes on your land. VA & FHA approved. Build in about six weeks. Serving the Pine Belt." />
        <meta property="og:type" content="website" />
        {/* Favicon — swap with actual logo */}
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Nav />
      <main>
        <Hero />

        {/* Custom Homes intro section */}
        <section id="custom-homes" style={{
          padding: '7rem 2rem',
          background: 'var(--white)',
        }}>
          <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
            <div>
              <span className="section-label">Custom Homes</span>
              <h2 className="section-heading">
                Every home we build<br />
                is built for <em style={{fontFamily:'var(--font-display)', fontStyle:'italic', color:'var(--gold)'}}>one family.</em>
              </h2>
              <div className="gold-rule" />
              <p style={{ fontSize: '15px', lineHeight: '1.75', color: 'var(--text-muted)', marginTop: '1rem', marginBottom: '1.75rem' }}>
                We don't do cookie-cutter subdivisions. Every Bon Vie home is built 
                specifically for the family moving into it — on land they own, to 
                specifications they chose, at a price that makes sense.
              </p>
              <p style={{ fontSize: '15px', lineHeight: '1.75', color: 'var(--text-muted)', marginBottom: '2rem' }}>
                Whether you're a first-time buyer using FHA financing, a veteran 
                ready to use your VA benefits, or a growing family upgrading to 
                more space — we've built homes for families exactly like yours.
              </p>
              <a href="#floor-plans" className="btn-primary">Browse Floor Plans</a>
            </div>
            <div style={{
              aspectRatio: '4/5',
              background: 'linear-gradient(145deg, #EBE4D5 0%, #D4C9B2 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--green)',
              fontSize: '12px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              opacity: 0.5,
            }}>
              {/* Replace with actual home photography */}
              Add Home Photo Here
            </div>
          </div>
        </section>

        <WhyBonVie />
        <FloorPlans />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

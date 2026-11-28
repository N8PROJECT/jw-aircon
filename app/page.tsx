import Image from "next/image";
import { Clock, Droplets, Fan, Search, Wrench } from "lucide-react";
import { MobileNav, NavLinks, Reveal, StickyHeader } from "../components/interaction";
import { company, reviews, services } from "../data/site";

const features = [
  { title: "Aircon diagnostics", description: "Find the cause of weak cooling or unusual noises.", icon: Search },
  { title: "Major brands", description: "Servicing for Daikin, Mitsubishi, Panasonic and other major brands.", icon: Wrench },
  { title: "Urgent leak help", description: "Get prompt troubleshooting for a dripping indoor unit.", icon: Droplets },
  { title: "Open daily", description: company.hours, icon: Clock },
];

function Logo({ showName = false }: { showName?: boolean }) {
  return <a className="logo" href="/" aria-label={company.name + " home"}>
    <Image src="/images/logo.png" width={64} height={62} alt="" />
    {showName && "JW Aircon"}
  </a>;
}

function Photo({ name, alt, sizes }: { name: string; alt: string; sizes: string }) {
  return <Image src={`/images/${name}.png`} alt={alt} fill sizes={sizes} />;
}

export default function HomePage() {
  return <>
    <a className="skip" href="#main-content">Skip to content</a>
    <StickyHeader>
      <div className="shell header flex items-center justify-between">
        <Logo />
        <nav className="desktop-nav items-center" aria-label="Main navigation">
          <div className="desktop-nav-links"><NavLinks /></div>
          <a className="pill dark" href="#contact">Contact JW Aircon</a>
        </nav>
        <MobileNav />
      </div>
    </StickyHeader>

    <main id="main-content">
      <section className="shell hero" aria-labelledby="hero-heading">
        <Reveal className="intro-grid">
          <div>
            <div className="hero-eyebrow">{company.rating}★ GOOGLE RATING • {company.experience} YEARS EXPERIENCE</div>
            <h1 id="hero-heading">{company.headline}</h1>
          </div>
          <div>
            <p>{company.description}</p>
            <a className="pill primary" href={company.whatsappUrl}>WhatsApp Jensen for Instant Quote</a>
          </div>
        </Reveal>
        <Reveal className="hero-frame">
          <div className="hero-photo">
            <Image src="/images/singapore-skyline.webp" alt="Singapore skyline at dusk with Marina Bay Sands and the Singapore Flyer" fill sizes="calc(100vw - 2 * clamp(20px, 4vw, 64px))" preload />
          </div>
          <div className="hero-tags"><span>Choa Chu Kang</span><span>Open daily</span><span>Urgent leak help</span></div>
          <div className="experience">
            <strong>{company.experience}</strong> years in business
          </div>
        </Reveal>
      </section>

      <section className="shell section" id="about" aria-labelledby="about-heading">
        <Reveal className="intro-grid">
          <h2 id="about-heading">Aircon care led by Jensen</h2>
          <p>JW Aircon Service &amp; Repair is based in Choa Chu Kang and has been operating for {company.experience} years. Lead technician Jensen handles aircon servicing and troubleshooting.</p>
        </Reveal>
        <div className="proof">
          <Reveal className="proof-team photo"><Photo name="about-left" alt="Technician working on an open indoor aircon unit" sizes="(min-width: 1024px) 31vw, 90vw" /></Reveal>
          <Reveal className="metric metric-license" delay={0.07}><strong>{company.experience}</strong><p>Years in business</p></Reveal>
          <Reveal className="metric metric-rating" delay={0.12}><strong>{company.rating}★</strong><p>Across {company.reviewCount} Google reviews</p></Reveal>
          <Reveal className="proof-tech photo" delay={0.15}><Photo name="about-right" alt="Technician servicing an outdoor aircon unit" sizes="(min-width: 1024px) 26vw, 90vw" /></Reveal>
        </div>
      </section>

      <section className="shell section" id="services" aria-labelledby="services-heading">
        <Reveal className="section-top">
          <h2 id="services-heading">Aircon servicing and repair</h2>
        </Reveal>
        <div className="services-grid">
          {services.map((service, index) => <Reveal key={service.slug} delay={index * 0.07}>
            <article className="service-card" id={service.slug}>
              <span className="round"><Fan size={22} aria-hidden="true" /></span>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
            </article>
          </Reveal>)}
        </div>
      </section>

      <section className="shell section values-grid" aria-labelledby="values-heading">
        <Reveal className="value-intro"><h2 id="values-heading">What to expect from JW Aircon</h2></Reveal>
        <Reveal className="value-photo photo"><Photo name="expect" alt="Aircon technician speaking with a customer" sizes="(min-width: 1024px) 35vw, 90vw" /></Reveal>
        <ul className="features">
          {features.map(({ title, description, icon: Icon }, index) => <li className={`feature-slot feature-${index + 1}`} key={title}>
            <Reveal className="feature" delay={index * 0.04}>
              <span className="round"><Icon size={20} aria-hidden="true" /></span>
              <h3>{title}</h3><p>{description}</p>
            </Reveal>
          </li>)}
        </ul>
      </section>

      <section className="shell section" id="testimonials" aria-labelledby="review-heading">
        <Reveal className="section-top"><h2 id="review-heading">What customers say</h2></Reveal>
        <div className="reviews-grid">
          {reviews.map((review, index) => <Reveal key={review} className="review-panel" delay={index * 0.07}>
            <blockquote><p>“{review}”</p></blockquote>
            <p className="review-rating">Verified Google Review ({company.rating}★)</p>
          </Reveal>)}
        </div>
        <a className="reviews-link" href={company.mapsUrl}>Find reviews on Google Maps</a>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-heading">
        <Reveal className="shell cta">
          <div className="cta-image"><Photo name="about-right" alt="" sizes="(min-width: 768px) 65vw, 90vw" /></div>
          <div className="cta-copy">
            <h2 id="contact-heading">Contact JW Aircon</h2>
            <p>{company.location}</p>
            <p>{company.hours}</p>
            <a className="pill dark" href={company.mapsUrl}>Find us on Google Maps</a>
          </div>
        </Reveal>
      </section>
    </main>

    <footer>
      <div className="shell">
        <Reveal className="footer-grid">
          <div className="footer-brand"><Logo showName /><p>{company.location}</p><p>{company.hours}</p></div>
          <nav aria-label="Footer navigation"><NavLinks /></nav>
          <nav aria-label="Footer services">{services.map(service => <a key={service.slug} href={`#${service.slug}`}>{service.title}</a>)}</nav>
        </Reveal>
        <div className="footer-bottom"><span>{company.name} • {company.location} • {company.hours}</span></div>
      </div>
    </footer>
  </>;
}

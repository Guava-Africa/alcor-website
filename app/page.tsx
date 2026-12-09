import Image from "next/image";
import Link from "next/link";
import HeroVideo from "./components/hero-video";
import { fleetStandards, services, steps } from "./company";
import IndustryList from "./industry-list";

export default function Home() {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <HeroVideo />
        <div className="wrap hero-content">
          <p className="eyebrow">Road freight & distribution</p>
          <h1 id="hero-title">Moving Africa’s<br />capacity <em>forward.</em></h1>
          <p className="hero-copy">Road freight, scheduled distribution and dedicated fleet services from collection to delivery.</p>
          <div className="actions">
            <Link className="button" href="/contact">Request a quote</Link>
            <Link className="button outline" href="/services">Explore services</Link>
          </div>
        </div>
      </section>
      <div className="brand-band" aria-hidden="true" />

      <section className="section wrap" id="services">
        <div className="section-intro">
          <div><p className="eyebrow">Our services</p><h2>Road logistics for<br />every kind of load.</h2></div>
          <p>From a single consignment across town to regular loads between cities, we plan collection and delivery around your schedule.</p>
        </div>
        <div className="service-grid">
          {services.map(([name, description]) => (
            <article className="service" key={name}><h3>{name}</h3><p>{description}</p></article>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <div className="wrap section about-grid">
          <div className="fleet-photo">
            <Image src="/alcor-branded-truck.webp" alt="White ALCOR truck with navy and orange fleet livery" fill sizes="(max-width: 800px) 100vw, 50vw" />
          </div>
          <div>
            <p className="eyebrow">About ALCOR</p>
            <h2>One team from<br />booking to delivery.</h2>
            <p>Africapaciti Logistics Corporation is part of the Africapaciti group. Our team coordinates bookings, dispatch updates and proof of delivery, so you have one point of contact throughout the trip.</p>
            <ul className="standards">
              {fleetStandards.map((standard) => <li key={standard}>{standard}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="industries" id="industries">
        <div className="section wrap industries-grid">
          <div>
            <h2>Industries we serve.</h2>
            <p>From retail replenishment to agricultural and project cargo, we match each load to the right truck and delivery plan.</p>
          </div>
          <IndustryList />
        </div>
      </section>

      <section className="process">
        <div className="wrap section">
          <p className="eyebrow">From booking to delivery</p>
          <h2>How it works.</h2>
          <ol className="steps">
            {steps.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}
          </ol>
        </div>
      </section>
    </main>
  );
}

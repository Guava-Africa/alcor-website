import DetailIntro from "../detail-intro";
import { fleetStandards } from "../company";
import Image from "next/image";

export const metadata = { title: "About | ALCOR" };

const values = [
  ["Reliability", "We do what we promise, when we promise it."],
  ["Safety", "People, cargo and the road come first on every trip."],
  ["Integrity", "We agree on prices upfront and keep customers informed."],
  ["Efficiency", "We plan routes and loads to make good use of time and cost."],
  ["Partnership", "We grow by helping our customers grow."],
  ["African pride", "We help build Africa’s capacity to trade."],
];

export default function About() {
  return (
    <main>
      <DetailIntro label="About ALCOR" title="One team from booking to delivery." image="/alcor-branded-truck.webp" alt="Branded ALCOR fleet truck shown from the front and side">
        <p>Africapaciti Logistics Corporation is part of the Africapaciti group. Our mission is to deliver safe, reliable and cost-effective transport that helps our clients grow.</p>
      </DetailIntro>
      <section className="section wrap chairman" aria-labelledby="chairman-title">
        <figure className="fleet-photo chairman-photo">
          <Image src="/alcor-chairman.webp" alt="Eng. Tafadzwa Muguti, Africapaciti Group Chairman" fill sizes="(max-width: 600px) 144px, 22vw" />
        </figure>
        <div>
          <p className="eyebrow">Africapaciti Investment Group</p>
          <h2 id="chairman-title">Message from our chairman</h2>
          <p className="message-status">Draft for approval</p>
          <div className="chairman-message">
            <p>Every shipment is a commitment to the people waiting for it. At ALCOR, we take that commitment seriously. We plan each load carefully, keep our customers informed along the way, and make sure they have confirmation when their goods arrive.</p>
            <p>Reliable transport gives businesses room to grow. As part of Africapaciti, we’re building a logistics company that earns trust by doing the everyday work well, from a single delivery to a long-term fleet partnership.</p>
          </div>
          <p className="chairman-name"><strong>Eng. Tafadzwa Muguti</strong><br />Group Chairman</p>
        </div>
      </section>
      <section className="industries" aria-labelledby="team-title">
        <div className="section wrap team-section">
          <h2 id="team-title">Our team</h2>
          <ul className="team-chart">
            <li>
              <div className="team-role team-lead"><h3>General Manager</h3></div>
              <ul className="team-reports" aria-label="Direct reports">
                <li><div className="team-role"><h3>Manager</h3></div></li>
                <li><div className="team-role"><h3>Manager</h3></div></li>
              </ul>
            </li>
          </ul>
        </div>
      </section>
      <section className="section wrap">
        <h2>What we stand for</h2>
        <div className="service-grid detail-grid">
          {values.map(([title, description]) => (
            <article className="service" key={title}><h3>{title}</h3><p>{description}</p></article>
          ))}
        </div>
      </section>
      <section className="process">
        <div className="section wrap">
          <h2>Our fleet standards</h2>
          <ul className="standards">{fleetStandards.map((standard) => <li key={standard}>{standard}</li>)}</ul>
        </div>
      </section>
    </main>
  );
}

import Link from "next/link";
import DetailIntro from "../detail-intro";
import { services, steps } from "../company";

export const metadata = { title: "Services | ALCOR" };

export default function Services() {
  return (
    <main>
      <DetailIntro label="Our services" title="Road logistics for every kind of load." image="/alcor-trailer.webp" alt="White ALCOR freight trailer with navy and orange livery">
        <p>Book a single consignment, schedule regular deliveries or arrange a dedicated fleet for your business.</p>
        <Link href="/contact" className="button">Discuss your shipment</Link>
      </DetailIntro>
      <section className="section wrap">
        <h2>Freight and distribution services</h2>
        <div className="service-grid detail-grid">
          {services.map(([name, description]) => (
            <article className="service" key={name}><h3>{name}</h3><p>{description}</p></article>
          ))}
        </div>
      </section>
      <section className="process">
        <div className="section wrap">
          <h2>From quote to delivery</h2>
          <ol className="steps">
            {steps.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}
          </ol>
        </div>
      </section>
    </main>
  );
}

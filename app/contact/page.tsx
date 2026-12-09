import DetailIntro from "../detail-intro";
import { ContactDetails, quote } from "../company";

export const metadata = { title: "Contact & Quotes | ALCOR" };

export default function Contact() {
  return (
    <main>
      <DetailIntro label="Contact ALCOR" title="Get a freight quote." image="/alcor-branded-truck.webp" alt="White ALCOR truck and trailer with navy and orange livery">
        <p>Tell us what you’re moving, the pickup and delivery points, and when the load needs to arrive. Our team can also help you plan regular runs or a dedicated fleet.</p>
        <a className="button" href={quote}>Email us for a quote</a>
      </DetailIntro>
      <section className="section wrap">
        <h2>Talk to our team</h2>
        <div className="detail-grid"><ContactDetails /></div>
      </section>
    </main>
  );
}

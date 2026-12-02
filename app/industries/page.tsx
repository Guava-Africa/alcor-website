import Link from "next/link";
import DetailIntro from "../detail-intro";
import IndustryList from "../industry-list";

export const metadata = { title: "Industries | ALCOR" };

export default function Industries() {
  return (
    <main>
      <DetailIntro label="Industries" title="Transport planned around your cargo." image="/highway.webp" alt="Illustrative image of a freight truck on the highway">
        <p>From retail replenishment to agricultural and project cargo, we plan the right truck, collection schedule and delivery route for each load.</p>
        <Link href="/services" className="button">Explore freight services</Link>
      </DetailIntro>
      <section className="industries">
        <div className="section wrap industries-grid">
          <div>
            <h2>Industries we serve.</h2>
            <p>We schedule deliveries to stores, warehouses, farms, mines, construction sites and depots.</p>
          </div>
          <IndustryList />
        </div>
      </section>
    </main>
  );
}

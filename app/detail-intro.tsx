import Image from "next/image";
import type { ReactNode } from "react";

type DetailIntroProps = {
  label: string;
  title: string;
  image: string;
  alt: string;
  children: ReactNode;
};

export default function DetailIntro({ label, title, image, alt, children }: DetailIntroProps) {
  return (
    <section className="detail-intro">
      <div className="wrap section about-grid">
        <div>
          <p className="eyebrow">{label}</p>
          <h1>{title}</h1>
          {children}
        </div>
        <div className="fleet-photo">
          <Image src={image} alt={alt} fill sizes="(max-width: 800px) 100vw, 50vw" preload />
        </div>
      </div>
    </section>
  );
}

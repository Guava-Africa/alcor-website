"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const home = usePathname() === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [home]);

  return (
    <header className={home ? `header header-home${scrolled ? " is-scrolled" : ""}` : "header"}>
      <div className="wrap header-inner">
        <Link className="brand" href="/" aria-label="ALCOR home">
          <Image src="/alcor-logo.webp" alt="ALCOR — Africapaciti Logistics Corporation" width={168} height={157} priority />
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/services">Services</Link>
          <Link href="/industries">Industries</Link>
          <Link href="/about">About</Link>
        </nav>
        <Link className="button header-cta" href="/contact">Get a quote</Link>
      </div>
    </header>
  );
}

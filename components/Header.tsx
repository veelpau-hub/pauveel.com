"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const NAV = [
  ["Estudio", "/#about"],
  ["Servicios", "/servicios"],
  ["Proyectos", "/proyectos"],
  ["Contacto", "/#contact"],
] as const;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 24);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <Link className="site-mark" href="/" aria-label="Anvie, inicio">
        <Image
          src="/images/anvie-logo-black.png"
          alt=""
          width={70}
          height={54}
          priority
        />
      </Link>
      <nav className="site-nav" aria-label="Menú principal">
        {NAV.map(([label, href]) => (
          <Link href={href} key={label}>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

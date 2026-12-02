const SOCIALS = [
  { label: "LinkedIn",  href: "https://linkedin.com/in/pauveel" },
  { label: "GitHub",    href: "https://github.com/veelpau-hub" },
  { label: "Instagram", href: "#" },
  { label: "Are.na",    href: "#" },
  { label: "Read.cv",   href: "#" },
];

export default function Contact() {
  return (
    <>
      <section className="contact" id="contact">
        <h2>
          <span className="it">hablemos</span>
          <span className="acc">.</span>
        </h2>

        <a
          className="email"
          href="mailto:veelpau@gmail.com"
          aria-label="Escribe a veelpau@gmail.com"
        >
          veelpau@gmail.com · Cuéntanos tu proyecto
          <span className="arr">↗</span>
        </a>

        <div className="socials">
          {SOCIALS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              aria-label={`Perfil de ${label}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {label}
            </a>
          ))}
        </div>
      </section>

      <footer className="colophon" id="colophon">
        <div>
          Anvie Studio © MMXXVI
          <br />
          Todos los derechos reservados
        </div>
        <div className="col-center">
          Tipografías: Bricolage Grotesque,
          <br />
          Instrument Serif, Breathe e Inter
        </div>
        <div className="col-right">
          Diseñado y desarrollado
          <br />
          en Lleida
        </div>
      </footer>
    </>
  );
}

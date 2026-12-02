import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Servicios de marca — Anvie Studio",
  description:
    "Estrategia, creación de nombres, identidad visual y diseño web para construir una marca coherente y preparada para crecer.",
};

const SERVICES = [
  {
    number: "01",
    title: "Estrategia de marca",
    intro: "Para saber qué contar y por qué debería importarle a alguien.",
    description:
      "Analizamos contigo el contexto y encontramos un lugar propio: qué hace distinta a la marca, con quién necesita conectar y cómo quieres que la recuerden. Una buena base ayuda a tomar decisiones con criterio, también cuando el proyecto crece.",
    includes: [
      "Sesión de descubrimiento",
      "Análisis de contexto y referentes",
      "Posicionamiento y propuesta de valor",
      "Personalidad, tono y mensajes clave",
    ],
  },
  {
    number: "02",
    title: "Identidad visual",
    intro: "Una imagen reconocible, hecha a la medida de tu proyecto.",
    description:
      "Convertimos la estrategia en un sistema visual con carácter. No se trata solo de un logotipo: diseñamos las piezas y las reglas para que la marca se reconozca y funcione en todos sus puntos de contacto.",
    includes: [
      "Dirección creativa",
      "Logotipo y versiones secundarias",
      "Paleta de color y sistema tipográfico",
      "Recursos gráficos y aplicaciones",
      "Guía de identidad para usar la marca",
    ],
  },
  {
    number: "03",
    title: "Nombre de marca",
    intro: "Un nombre propio que abre camino a todo lo demás.",
    description:
      "Buscamos un nombre fácil de recordar y con sentido para el negocio. Exploramos territorios, lenguaje y sonoridad, y te presentamos opciones razonadas para que puedas elegir con seguridad.",
    includes: [
      "Territorios creativos y criterios de búsqueda",
      "Propuestas de nombre con su argumento",
      "Criterios para comparar y valorar cada opción",
    ],
  },
  {
    number: "04",
    title: "Diseño web",
    intro: "Una web clara, cuidada y coherente con tu marca.",
    description:
      "Organizamos el contenido y diseñamos una experiencia digital que explica bien lo que haces y guía a quien llega. La web se piensa desde el principio como parte de la marca, no como una pieza aparte.",
    includes: [
      "Estructura y jerarquía de contenidos",
      "Diseño visual adaptado a móvil y escritorio",
      "Desarrollo e implementación",
      "Puesta en marcha y recomendaciones de gestión",
    ],
  },
];

const STEPS = [
  ["01", "Nos conocemos", "Empezamos hablando de tu proyecto, de lo que quieres conseguir y de lo que hoy te está frenando. Así comprobamos si encajamos y qué alcance tiene sentido."],
  ["02", "Definimos el rumbo", "Ordenamos la información y te proponemos una dirección estratégica y creativa. Antes de diseñar, acordamos qué debe expresar la marca."],
  ["03", "Diseñamos tu marca", "Desarrollamos la identidad y sus aplicaciones. Te enseñamos los avances en momentos clave para incorporar tus comentarios y avanzar con intención."],
  ["04", "Lista para salir", "Te entregamos los archivos y una guía clara para que puedas aplicar la marca en tu día a día. Si el proyecto incluye web, la dejamos lista para salir al mundo."],
] as const;

export default function ServicesPage() {
  return (
    <>
      <section className="sec services-page" id="servicios">
        <div className="services-back">
          <Link href="/">← Volver a Anvie</Link>
        </div>
        <div className="sec-head services-head">
          <span className="num">Anvie / Servicios</span>
          <h1 className="name">Una marca<br />que va contigo<span style={{ color: "var(--accent)" }}>.</span></h1>
          <span className="meta">Estrategia, identidad y diseño<br />para negocios con algo que contar.</span>
        </div>

        <div className="services-intro">
          <p className="services-lead">Tu marca tiene que sentirse como tuya y hacerle fácil a la gente entender por qué elegirte.</p>
          <div>
            <p>En Anvie trabajamos contigo para convertir una buena idea en una marca clara, coherente y preparada para crecer. Combinamos estrategia y diseño para que cada decisión tenga sentido y cada pieza hable el mismo idioma.</p>
            <p>Podemos empezar por una necesidad concreta o abordar el proyecto de principio a fin. Acordamos un alcance que encaje con el momento y los objetivos de tu negocio.</p>
          </div>
        </div>

        <div className="service-list">
          {SERVICES.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span>
              <div className="service-main">
                <h2>{service.title}</h2>
                <p className="service-intro">{service.intro}</p>
                <p className="service-description">{service.description}</p>
              </div>
              <div className="service-includes">
                <span className="service-label">Puede incluir</span>
                <ul>
                  {service.includes.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sec process-section" id="proceso">
        <div className="sec-head">
          <span className="num">El proceso</span>
          <h2 className="name">Paso a paso<span style={{ color: "var(--accent)" }}>.</span></h2>
          <span className="meta">Cerca, claro y compartido<br />desde el primer día.</span>
        </div>
        <div className="process-list">
          {STEPS.map(([number, title, description]) => (
            <article className="process-step" key={number}>
              <span className="service-number">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="services-cta">
        <p className="num">¿Tienes algo entre manos?</p>
        <h2>Cuéntanos <span className="it">tu idea.</span></h2>
        <p>Escríbenos y hablamos de lo que necesitas, sin compromiso.</p>
        <a className="email" href="mailto:veelpau@gmail.com?subject=Hablemos%20de%20mi%20marca">Hablemos de tu proyecto <span className="arr">↗</span></a>
      </section>

      <footer className="services-footer">
        <span>Anvie Studio © MMXXVI</span>
        <Link href="/">Volver al inicio ↑</Link>
      </footer>
    </>
  );
}

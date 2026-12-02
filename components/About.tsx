const SKILLS = [
  ["01", "Estrategia", "Investigación · Posicionamiento · Dirección"],
  ["02", "Identidad", "Logotipo · Tipografía · Sistema visual"],
  ["03", "Nombre de marca", "Búsqueda · Criterios · Relato"],
  ["04", "Dirección de arte", "Fotografía · Editorial · Movimiento"],
  ["05", "Diseño web", "Estructura · Diseño · Desarrollo"],
  ["06", "Aplicaciones", "Impresión · Packaging · Piezas de marca"],
] as const;

export default function About() {
  return (
    <section className="sec" id="about">
      <div className="about-grid">
        <p className="about-quote">
          Creamos <span className="it acc">marcas con personalidad</span> y
          una estrategia que les da recorrido.
        </p>

        <div className="about-col">
          <p>
            <strong>Anvie</strong> es un estudio independiente de diseño de marca en
            Lleida. Trabajamos con personas emprendedoras y negocios que están
            empezando o necesitan dar un nuevo impulso a su marca.
          </p>
          <p>
            Antes de diseñar, escucho y pongo orden: qué hace especial al
            proyecto, a quién quiere llegar y qué necesita comunicar. De ahí
            nace una identidad coherente, pensada para usarse de verdad.
          </p>
          <p>
            Desde la estrategia y la creación del nombre hasta la identidad visual y la web,
            acompañamos cada proyecto de principio a fin, con atención al detalle
            y decisiones que tienen un porqué.
          </p>
        </div>

        <div className="about-col">
          <div className="skills">
            {SKILLS.map(([n, name, tools]) => (
              <div className="skill-row" key={n}>
                <span className="sk-n">{n}</span>
                <span className="sk-name">{name}</span>
                <span className="sk-tools">{tools}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";

export default function CaseStudy() {
  return (
    <section className="sec" id="case">
      <div className="sec-head">
        <span className="num">04 / Caso destacado</span>
        <h2 className="name">
          Svatma Yoga<span style={{ color: "var(--accent)" }}>.</span>
        </h2>
        <span className="meta">
          Identidad para un espacio
          <br />
          de yoga en Lleida.
        </span>
      </div>

      <div className="work-wrap">
        <div className="case-hero">
          <Image
            src="/images/work/svatma-yoga/cover.jpg"
            alt="Identidad visual de Svatma Yoga"
            fill
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
        </div>
      </div>

      <div className="case-meta">
        {[
          ["Tipo", "Proyecto de cliente"],
          ["Año", "2023"],
          ["Trabajo", "Nombre de marca · Identidad · Dirección fotográfica"],
          ["Entregables", "Sistema visual · Piezas impresas y digitales"],
        ].map(([k, v]) => (
          <div key={k}>
            <span className="k">{k}</span>
            <span className="v">{v}</span>
          </div>
        ))}
      </div>

      <div className="case-body">
        <h3>
          Un espacio para
          <br />
          volver a lo
          <br />
          <span
            style={{
              fontFamily: "var(--ff-serif)",
              fontStyle: "italic",
              fontVariationSettings: '"wdth" 100',
              color: "var(--accent)",
            }}
          >
            esencial.
          </span>
        </h3>

        <div>
          <p>
            Svatma Yoga es un estudio de yoga en Lleida. El proyecto necesitaba
            una identidad propia, serena y cercana, capaz de expresar la
            práctica sin recurrir a los códigos más previsibles de la categoría.
          </p>
          <p>
            Empecé por el nombre y construí alrededor de él un sistema
            visual basado en el espacio, una paleta contenida y una dirección
            fotográfica de luz natural. La identidad se extiende a las piezas
            impresas y digitales del estudio.
          </p>
          <p>
            El resultado es una marca coherente y flexible, preparada para
            acompañar la experiencia de Svatma dentro y fuera de la sala.
          </p>
        </div>
      </div>

      <div className="case-gallery">
        {["Nombre y estrategia", "Sistema visual", "Aplicaciones de marca"].map((label) => (
          <div className="case-tile" key={label}>{label}</div>
        ))}
      </div>
    </section>
  );
}

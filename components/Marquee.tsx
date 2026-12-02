const WORDS = [
  "Estrategia",
  "Identidad",
  "Nombre de marca",
  "Diseño web",
  "Dirección de arte",
  "Editorial",
  "Packaging",
  "Tipografía",
  "Sistema visual",
  "Marca",
];

function Track() {
  return (
    <div className="track" aria-hidden="true">
      {WORDS.map((w, i) => (
        <span key={i}>
          {w}
          <span className="mdot">✦</span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="marquee">
      <Track />
      <Track />
    </div>
  );
}

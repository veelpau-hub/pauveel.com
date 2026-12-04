"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";

const PACKAGES = [
  {
    number: "01",
    title: "Identidad de marca",
    items: [
      "Dirección creativa",
      "Logotipo y sistema visual",
      "Tipografía y color",
      "Aplicaciones esenciales",
      "Manual de identidad",
    ],
    price: "2.000 €",
    priceSuffix: "",
    delivery: "Entrega en 3 semanas",
  },
  {
    number: "02",
    title: "Marca completa",
    items: [
      "Investigación y estrategia",
      "Posicionamiento",
      "Concepto creativo",
      "Sistema de identidad visual",
      "Aplicaciones específicas",
      "Manual de marca ampliado",
    ],
    price: "4.000 €",
    priceSuffix: "",
    delivery: "Entrega en 5 semanas",
  },
  {
    number: "03",
    title: "Plan mensual de marca",
    accent: "Cuidado continuo",
    items: [
      "Diseño gráfico recurrente",
      "Campañas y comunicación",
      "Aplicaciones de marca",
      "Material comercial",
      "Dirección de arte",
    ],
    price: "450 €",
    priceSuffix: "/mes",
    delivery: "Alcance y entregas acordados previamente. Plazas limitadas.",
  },
] as const;

type Mode = "desktop" | "mobile";
type TextPosition = { key: string; label: string; x: number; y: number };
type PositionSet = Record<Mode, TextPosition[]>;
type DragState = { index: number; startX: number; startY: number; originX: number; originY: number };

const DEFAULT_POSITIONS: PositionSet = {
  desktop: [
    { key: "line-one", label: "CONSTRUYAMOS", x: 8, y: 0 },
    { key: "branding", label: "branding", x: 0.9, y: 24.5 },
    { key: "un", label: "un", x: 74, y: 2.4 },
    { key: "line-two", label: "QUE TENGA", x: 43, y: 25.9 },
    { key: "line-three", label: "CARÁCTER,", x: 8, y: 51.8 },
    { key: "line-three-end", label: "COHERENCIA", x: 45.5, y: 52.8 },
    { key: "line-four", label: "Y SENTIDO", x: 8, y: 77.7 },
  ],
  mobile: [
    { key: "line-one", label: "CONSTRUYAMOS", x: 0, y: 0 },
    { key: "branding", label: "branding", x: -0.2, y: 21.2 },
    { key: "un", label: "un", x: 68.6, y: 3.3 },
    { key: "line-two", label: "QUE TENGA", x: 39.5, y: 17.8 },
    { key: "line-three", label: "CARÁCTER,", x: 0, y: 40.4 },
    { key: "line-three-end", label: "COHERENCIA", x: 44.2, y: 41.1 },
    { key: "line-four", label: "Y SENTIDO", x: 0.5, y: 59.6 },
  ],
};

const STORAGE_KEY = "anvie-pricing-text-positions-v4";
const IS_DEVELOPMENT = process.env.NODE_ENV === "development";
const format = (value: number) => `${Number(value.toFixed(1))}%`;

export default function Pricing() {
  const [positions, setPositions] = useState<PositionSet>(DEFAULT_POSITIONS);
  const [mode, setMode] = useState<Mode>("desktop");
  const [ready, setReady] = useState(false);
  const [editing, setEditing] = useState(false);
  const [copied, setCopied] = useState(false);
  const drag = useRef<DragState | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 560px)");
    const syncMode = () => setMode(media.matches ? "mobile" : "desktop");
    syncMode();
    media.addEventListener("change", syncMode);
    if (IS_DEVELOPMENT) {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as PositionSet;
          if (parsed.desktop?.length === 7 && parsed.mobile?.length === 7) {
            setPositions({
              desktop: parsed.desktop.map((item, index) => ({ ...DEFAULT_POSITIONS.desktop[index], x: Number(item.x), y: Number(item.y) })),
              mobile: parsed.mobile.map((item, index) => ({ ...DEFAULT_POSITIONS.mobile[index], x: Number(item.x), y: Number(item.y) })),
            });
          }
        }
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setReady(true);
    return () => media.removeEventListener("change", syncMode);
  }, []);

  useEffect(() => {
    if (IS_DEVELOPMENT && ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(positions));
  }, [positions, ready]);

  function startDrag(event: PointerEvent<HTMLSpanElement>, index: number) {
    if (!editing) return;
    const position = positions[mode][index];
    drag.current = { index, startX: event.clientX, startY: event.clientY, originX: position.x, originY: position.y };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.preventDefault();
  }

  function moveText(event: PointerEvent<HTMLSpanElement>, index: number) {
    const activeDrag = drag.current;
    const canvas = event.currentTarget.parentElement;
    if (!editing || !activeDrag || activeDrag.index !== index || !canvas) return;
    const bounds = canvas.getBoundingClientRect();
    const x = activeDrag.originX + ((event.clientX - activeDrag.startX) / bounds.width) * 100;
    const y = activeDrag.originY + ((event.clientY - activeDrag.startY) / bounds.height) * 100;
    setPositions((current) => ({
      ...current,
      [mode]: current[mode].map((position, i) => i === index
        ? { ...position, x: Math.max(-15, Math.min(95, x)), y: Math.max(-20, Math.min(120, y)) }
        : position),
    }));
  }

  function copyPositions() {
    const text = (Object.keys(positions) as Mode[])
      .map((device) => `${device === "desktop" ? "ESCRITORIO" : "MÓVIL"}\n${positions[device]
        .map(({ label, x, y }) => `${label}: x ${format(x)}, y ${format(y)}`).join("\n")}`)
      .join("\n\n");
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }).catch(() => setCopied(false));
  }

  function resetPositions() {
    setPositions(DEFAULT_POSITIONS);
    localStorage.removeItem(STORAGE_KEY);
  }

  const positionStyle = (index: number) => ({
    "--pricing-x": `${positions[mode][index].x}%`,
    "--pricing-y": `${positions[mode][index].y}%`,
  }) as CSSProperties;

  const dragProps = (index: number) => ({
    style: ready ? positionStyle(index) : undefined,
    onPointerDown: (event: PointerEvent<HTMLSpanElement>) => startDrag(event, index),
    onPointerMove: (event: PointerEvent<HTMLSpanElement>) => moveText(event, index),
    onPointerUp: () => { drag.current = null; },
    onPointerCancel: () => { drag.current = null; },
  });

  return (
    <section className={`pricing sec${editing ? " is-editing" : ""}`} id="precios" aria-labelledby="pricing-title">
      <div className="pricing-heading">
        <h2
          id="pricing-title"
          className="pricing-statement"
          aria-label="Construyamos un branding que tenga carácter, coherencia y sentido."
        >
          <span className="visually-hidden">Construyamos un branding que tenga carácter, coherencia y sentido.</span>
          <span className="pricing-statement-line pricing-line-one" aria-hidden="true" {...dragProps(0)}>CONSTRUYAMOS</span>
          <span className="pricing-statement-script pricing-branding" aria-hidden="true" {...dragProps(1)}>branding</span>
          <span className="pricing-statement-script pricing-un" aria-hidden="true" {...dragProps(2)}>un</span>
          <span className="pricing-statement-line pricing-line-two" aria-hidden="true" {...dragProps(3)}>QUE TENGA</span>
          <span className="pricing-statement-line pricing-line-three" aria-hidden="true" {...dragProps(4)}>CARÁCTER,</span>
          <span className="pricing-statement-line pricing-line-three-end" aria-hidden="true" {...dragProps(5)}>COHERENCIA</span>
          <span className="pricing-statement-line pricing-line-four" aria-hidden="true" {...dragProps(6)}>Y SENTIDO</span>
        </h2>
        {IS_DEVELOPMENT && (
          <div className="pricing-editor">
            <button className="pricing-editor-toggle" type="button" aria-pressed={editing} onClick={() => setEditing((active) => !active)}>
              {editing ? "Terminar ajuste" : "Ajustar textos"}
            </button>
            {editing && (
              <div className="pricing-editor-panel">
                <p>Arrastra cada línea. Estás ajustando: <strong>{mode === "desktop" ? "escritorio" : "móvil"}</strong>.</p>
                <ul>
                  {positions[mode].map(({ key, label, x, y }) => (
                    <li key={key}><strong>{label}</strong><span>x {format(x)} · y {format(y)}</span></li>
                  ))}
                </ul>
                <div className="pricing-editor-actions">
                  <button type="button" onClick={copyPositions}>{copied ? "Copiado" : "Copiar posiciones"}</button>
                  <button type="button" onClick={resetPositions}>Restablecer</button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="pricing-grid">
        {PACKAGES.map((item) => (
          <article className="pricing-card" key={item.number}>
            <div className="pricing-card-top">
              <span className="pricing-number">{item.number}</span>
              <span className="pricing-label">
                {item.number === "03" ? "ACOMPAÑAMIENTO" : "PROYECTO"}
              </span>
            </div>

            <div className="pricing-title-wrap">
              {"accent" in item && (
                <span className="pricing-card-accent">{item.accent}</span>
              )}
              <h3>{item.title}</h3>
            </div>

            <ul className="pricing-includes">
              {item.items.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>

            <div className="pricing-bottom">
              <p className="pricing-amount">
                <span>A partir de</span>
                <strong>{item.price}</strong>
                {item.priceSuffix && <span>{item.priceSuffix}</span>}
              </p>
              <p className="pricing-delivery">{item.delivery}</p>
              <a className="pricing-cta" href="#contact">
                Cuéntanos tu proyecto <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

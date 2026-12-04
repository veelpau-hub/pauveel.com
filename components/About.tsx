"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";

const SKILLS = [
  ["01", "Estrategia", "Investigación · Posicionamiento · Dirección"],
  ["02", "Identidad", "Logotipo · Tipografía · Sistema visual"],
  ["03", "Nombre de marca", "Búsqueda · Criterios · Relato"],
  ["04", "Dirección de arte", "Fotografía · Editorial · Movimiento"],
  ["05", "Diseño web", "Estructura · Diseño · Desarrollo"],
  ["06", "Aplicaciones", "Impresión · Packaging · Piezas de marca"],
] as const;

type Mode = "desktop" | "mobile";
type TextPosition = { key: string; label: string; x: number; y: number };
type PositionSet = Record<Mode, TextPosition[]>;
type DragState = { index: number; startX: number; startY: number; originX: number; originY: number };

const DEFAULT_POSITIONS: PositionSet = {
  desktop: [
    { key: "line-one", label: "CREAMOS MARCAS CON", x: 8, y: 0 },
    { key: "personality", label: "personalidad", x: 2.8, y: 23.2 },
    { key: "line-two", label: "Y UNA", x: 62.2, y: 26.4 },
    { key: "line-three", label: "ESTRATEGIA QUE LES DA", x: 8, y: 51.4 },
    { key: "line-four", label: "RECORRIDO.", x: 8, y: 77.1 },
  ],
  mobile: [
    { key: "line-one", label: "CREAMOS MARCAS CON", x: 0, y: 0 },
    { key: "personality", label: "personalidad", x: -3.5, y: 26.6 },
    { key: "line-two", label: "Y UNA", x: 54.8, y: 23.7 },
    { key: "line-three", label: "ESTRATEGIA QUE LES DA", x: 0, y: 49.9 },
    { key: "line-four", label: "RECORRIDO.", x: 0.3, y: 67.4 },
  ],
};

const STORAGE_KEY = "anvie-about-text-positions-v2";
const IS_DEVELOPMENT = process.env.NODE_ENV === "development";
const format = (value: number) => `${Number(value.toFixed(1))}%`;

export default function About() {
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
          if (parsed.desktop?.length === 5 && parsed.mobile?.length === 5) {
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
    "--about-x": `${positions[mode][index].x}%`,
    "--about-y": `${positions[mode][index].y}%`,
  }) as CSSProperties;

  const dragProps = (index: number) => ({
    style: ready ? positionStyle(index) : undefined,
    onPointerDown: (event: PointerEvent<HTMLSpanElement>) => startDrag(event, index),
    onPointerMove: (event: PointerEvent<HTMLSpanElement>) => moveText(event, index),
    onPointerUp: () => { drag.current = null; },
    onPointerCancel: () => { drag.current = null; },
  });

  return (
    <section className="sec" id="about">
      <div className="about-grid">
        <p
          className={`about-quote${editing ? " is-editing" : ""}`}
          aria-label="Creamos marcas con personalidad y una estrategia que les da recorrido."
        >
          <span className="visually-hidden">Creamos marcas con personalidad y una estrategia que les da recorrido.</span>
          <span className="about-quote-line about-quote-line-one" aria-hidden="true" {...dragProps(0)}>CREAMOS MARCAS CON</span>
          <span className="about-quote-script" aria-hidden="true" {...dragProps(1)}>personalidad</span>
          <span className="about-quote-line about-quote-line-two" aria-hidden="true" {...dragProps(2)}>Y UNA</span>
          <span className="about-quote-line about-quote-line-three" aria-hidden="true" {...dragProps(3)}>ESTRATEGIA QUE LES DA</span>
          <span className="about-quote-line about-quote-line-four" aria-hidden="true" {...dragProps(4)}>RECORRIDO.</span>
        </p>
        {IS_DEVELOPMENT && (
          <div className="about-editor">
            <button className="about-editor-toggle" type="button" aria-pressed={editing} onClick={() => setEditing((active) => !active)}>
              {editing ? "Terminar ajuste" : "Ajustar textos"}
            </button>
            {editing && (
              <div className="about-editor-panel">
                <p>Arrastra cada línea. Estás ajustando: <strong>{mode === "desktop" ? "escritorio" : "móvil"}</strong>.</p>
                <ul>
                  {positions[mode].map(({ key, label, x, y }) => (
                    <li key={key}><strong>{label}</strong><span>x {format(x)} · y {format(y)}</span></li>
                  ))}
                </ul>
                <div className="about-editor-actions">
                  <button type="button" onClick={copyPositions}>{copied ? "Copiado" : "Copiar posiciones"}</button>
                  <button type="button" onClick={resetPositions}>Restablecer</button>
                </div>
              </div>
            )}
          </div>
        )}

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

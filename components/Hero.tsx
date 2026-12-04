"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";

const DEFAULT_POSITIONS = {
  desktop: [
    { label: "MARCAS CON", x: 1.9, y: -20 },
    { label: "CARÁCTER", x: 4.5, y: -0.7 },
    { label: "Y SENTIDO", x: 37.2, y: 26.3 },
  ],
  mobile: [
    { label: "MARCAS CON", x: 5.5, y: 0 },
    { label: "CARÁCTER", x: 5.2, y: 14.6 },
    { label: "Y SENTIDO", x: 12.9, y: 31.5 },
  ],
};
const STORAGE_KEY = "anvie-hero-text-positions-v3";
const IS_DEVELOPMENT = process.env.NODE_ENV === "development";

type Mode = "desktop" | "mobile";
type Position = { label: string; x: number; y: number };
type PositionSet = Record<Mode, Position[]>;
type DragState = { index: number; startX: number; startY: number; originX: number; originY: number };

const format = (value: number) => `${Number(value.toFixed(1))}%`;

export default function Hero() {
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
          if (parsed.desktop?.length === 3 && parsed.mobile?.length === 3) {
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
    if (IS_DEVELOPMENT && ready) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(positions));
    }
  }, [positions, ready]);

  function startDrag(event: PointerEvent<HTMLSpanElement>, index: number) {
    if (!editing) return;
    const position = positions[mode][index];
    drag.current = {
      index,
      startX: event.clientX,
      startY: event.clientY,
      originX: position.x,
      originY: position.y,
    };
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
        ? { ...position, x: Math.max(-10, Math.min(90, x)), y: Math.max(-20, Math.min(120, y)) }
        : position),
    }));
  }

  async function copyPositions() {
    const summary = (Object.keys(positions) as Mode[])
      .map((device) => `${device === "desktop" ? "ESCRITORIO" : "MÓVIL"}\n${positions[device]
        .map(({ label, x, y }) => `${label}: x ${format(x)}, y ${format(y)}`)
        .join("\n")}`)
      .join("\n\n");
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  function resetPositions() {
    setPositions(DEFAULT_POSITIONS);
    localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <section className={`hero hero-banner${editing ? " is-editing" : ""}`} id="intro">
      <Image className="hero-photo" src="/images/hero-banner.jpg" alt="" fill priority sizes="100vw" />
      <div className="hero-copy">
        <h1 className="hero-stack" aria-label="Marcas con carácter y sentido.">
          {DEFAULT_POSITIONS.desktop.map((line, index) => (
            <span
              key={line.label}
              className="hero-line"
              data-indent={index}
              aria-hidden={index > 0 ? "true" : undefined}
              style={ready ? { "--hero-x": `${positions[mode][index].x}%`, "--hero-y": `${positions[mode][index].y}%` } as CSSProperties : undefined}
              onPointerDown={(event) => startDrag(event, index)}
              onPointerMove={(event) => moveText(event, index)}
              onPointerUp={() => { drag.current = null; }}
              onPointerCancel={() => { drag.current = null; }}
            >
              {index === 1 ? <span className="italic-acc">Carácter</span> : line.label}
            </span>
          ))}
        </h1>
      </div>

      <div className="hero-foot">
        <p className="tagline">Invertir en tu negocio es el primer paso hacia el éxito.</p>
        <div className="scroll">
          <Link href="/proyectos">Ver proyectos</Link>
          <span className="arrow" aria-hidden="true" />
        </div>
      </div>

      {IS_DEVELOPMENT && (
        <div className="hero-editor">
          <button className="hero-editor-toggle" type="button" aria-pressed={editing} onClick={() => setEditing((active) => !active)}>
            {editing ? "Terminar ajuste" : "Ajustar textos"}
          </button>
          {editing && (
            <div className="hero-editor-panel">
              <p>Arrastra cada línea. Estás ajustando: <strong>{mode === "desktop" ? "escritorio" : "móvil"}</strong>.</p>
              <ul>
                {positions[mode].map(({ label, x, y }) => (
                  <li key={label}><strong>{label}</strong><span>x {format(x)} · y {format(y)}</span></li>
                ))}
              </ul>
              <div className="hero-editor-actions">
                <button type="button" onClick={copyPositions}>{copied ? "Copiado" : "Copiar posiciones"}</button>
                <button type="button" onClick={resetPositions}>Restablecer</button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

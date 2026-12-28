import React, { useRef, useState } from 'react';
import { useLanguage } from './language-state';

const INK = '#0b1b3b';
const line = { stroke: INK, strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round' };

export function Cloud({ className }) {
  return (
    <svg className={className} viewBox="0 0 232 112" aria-hidden="true">
      <path d="M38 106a30 30 0 0 1-2-60 46 46 0 0 1 82-22 38 38 0 0 1 62 24 30 30 0 0 1 14 58Z" {...line} className="cloud-fill" />
      <path d="M72 52a26 26 0 0 1 22-16" {...line} fill="none" />
    </svg>
  );
}

// Clouds along the bottom of the sky. They run into the white section below.
export function CloudBank() {
  return (
    <svg className="cloud-bank" viewBox="0 0 1600 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d="M-20 200V112a62 62 0 0 1 104-34 84 84 0 0 1 150-14 58 58 0 0 1 92 30 70 70 0 0 1 118-6 50 50 0 0 1 82 18 88 88 0 0 1 160-20 54 54 0 0 1 88 12 66 66 0 0 1 116 2 92 92 0 0 1 164-28 60 60 0 0 1 98 24 72 72 0 0 1 126-4 56 56 0 0 1 94 10 80 80 0 0 1 148-24 60 60 0 0 1 100 30v92Z" fill="#fff" {...line} />
    </svg>
  );
}

function Bulb({ lit }) {
  return (
    <>
      <g className="lamp-rays" opacity={lit ? 1 : 0}>
        <path d="M100 414v26M44 392l-18 19M156 392l18 19M24 340H-2M176 340h26" stroke="#ffc629" strokeWidth="8" strokeLinecap="round" />
      </g>
      <path d="M80 250c0 28-34 44-34 88a54 54 0 0 0 108 0c0-44-34-60-34-88Z" fill={lit ? '#ffc629' : '#fff'} className="lamp-glass" {...line} strokeWidth="6" />
      <path d="M90 253l-9 60q5 9 9.500 0 4.500-9 9.500 0 5 9 9.500 0 4.500-9 9.500 0l-9-60" fill="none" {...line} strokeWidth="4.500" />
      <path d="M64 330a36 36 0 0 0 10 30" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity={lit ? 0.9 : 0} />
      <path d="M78 212h44v38H78Z" fill="#c9d3e2" {...line} strokeWidth="6" />
      <path d="M78 231h44" {...line} strokeWidth="5" />
      <path d="M86 196h28l6 16H80Z" fill={INK} {...line} />
    </>
  );
}

// The one playful element: pull (or click) the lamp to switch the sky between day and night.
export function PullLamp({ on, onToggle }) {
  const { translate: tr } = useLanguage();
  const [pull, setPull] = useState(0);
  const start = useRef(null);
  const dragged = useRef(false);

  const release = () => {
    if (start.current === null) return;
    start.current = null;
    if (pull > 28) { dragged.current = true; onToggle(); }
    setPull(0);
  };

  return (
    <button
      type="button"
      className={`lamp ${pull ? 'is-pulled' : ''}`}
      aria-pressed={on}
      aria-label={tr('Allumer ou éteindre la lampe', 'Switch the lamp on or off', 'Encender o apagar la lámpara')}
      style={{ '--pull': `${pull}px` }}
      onPointerDown={(event) => { dragged.current = false; start.current = event.clientY; event.currentTarget.setPointerCapture(event.pointerId); }}
      onPointerMove={(event) => { if (start.current !== null) setPull(Math.max(0, Math.min(70, event.clientY - start.current))); }}
      onPointerUp={release}
      onPointerCancel={() => { start.current = null; setPull(0); }}
      onClick={() => { if (dragged.current) { dragged.current = false; return; } onToggle(); }}
    >
      <svg key={on ? 'on' : 'off'} viewBox="-10 0 220 450" className="lamp-svg" aria-hidden="true">
        <path d="M100-90V200" {...line} fill="none" />
        <Bulb lit={on} />
      </svg>
    </button>
  );
}

// A bulb that fills with light: used to show progress through the four steps.
export function StepBulb({ level }) {
  const id = `fill-${level}`;
  const top = 212 - level * 34;
  return (
    <svg className="step-bulb" viewBox="30 62 140 206" aria-hidden="true">
      <defs><clipPath id={id}><path d="M80 212c0-28-34-44-34-88a54 54 0 0 1 108 0c0 44-34 60-34 88Z" /></clipPath></defs>
      <path d="M80 212c0-28-34-44-34-88a54 54 0 0 1 108 0c0 44-34 60-34 88Z" fill="#fff" />
      <rect x="40" y={level === 4 ? 60 : top} width="120" height="170" fill="#ffc629" clipPath={`url(#${id})`} />
      <path d="M80 212c0-28-34-44-34-88a54 54 0 0 1 108 0c0 44-34 60-34 88Z" fill="none" {...line} strokeWidth="6" />
      <path d="M78 212h44v34H78ZM78 229h44M90 246h20v10H90Z" fill="#c9d3e2" {...line} />
    </svg>
  );
}

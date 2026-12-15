import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT } from "./brand";
import { D, DarkBackground, DSignature } from "../presentacion/kit";

/** Portada del Reel «restaurante · inventario»: gancho grande, nada en la franja inferior. */
export const PortadaRestaurante: React.FC = () => {
  const bin = { x: 540, y: 1050 };
  const coins = [
    [430, 900, -20], [610, 860, 25], [520, 800, 10], [690, 930, -35], [380, 960, 40],
  ];
  return (
    <AbsoluteFill style={{ background: D.bg }}>
      <DarkBackground glow={bin} glowA={0.22} glowR={700} />
      <DSignature />
      <div style={{ position: "absolute", top: 250, left: 70, right: 70, textAlign: "center", fontFamily: FONT.head, fontWeight: 700, fontSize: 104, lineHeight: 1.08, color: "#fff" }}>
        ¿Cuánto dinero tira tu restaurante a la <span style={{ color: D.orange }}>basura</span>?
      </div>
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        {coins.map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <circle r={46} fill={D.orange2} stroke="#B85C00" strokeWidth={5} />
            <text y={16} textAnchor="middle" fontFamily={FONT.head} fontWeight={700} fontSize={46} fill="#5A2C00">€</text>
          </g>
        ))}
        <circle cx={640} cy={1010} r={40} fill="#E8352B" />
        <path d={`M ${bin.x - 200} ${bin.y} L ${bin.x + 200} ${bin.y} L ${bin.x + 160} ${bin.y + 340} L ${bin.x - 160} ${bin.y + 340} Z`} fill="#161616" stroke="#3a3a3a" strokeWidth={5} />
        {[-90, 0, 90].map((dx) => (
          <line key={dx} x1={bin.x + dx} y1={bin.y + 50} x2={bin.x + dx * 0.85} y2={bin.y + 290} stroke="#2c2c2c" strokeWidth={12} strokeLinecap="round" />
        ))}
        <g transform={`rotate(-30 ${bin.x - 210} ${bin.y - 10})`}>
          <rect x={bin.x - 220} y={bin.y - 36} width={440} height={40} rx={14} fill="#222" stroke={D.orange} strokeWidth={4} />
        </g>
        <g transform={`translate(560 1470) rotate(-6)`}>
          <rect x={-250} y={-58} width={500} height={116} rx={18} fill="none" stroke="#FF4D4D" strokeWidth={9} />
          <text y={22} textAnchor="middle" fontFamily={FONT.head} fontWeight={700} fontSize={62} fill="#FF4D4D" letterSpacing={4}>CADA SEMANA</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

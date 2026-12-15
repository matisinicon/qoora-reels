/**
 * Escenas para casos de SECTOR (primera: restaurantes · inventario y compras).
 * Línea oscura de marca. Todo se mide con el reloj de palabras (`T.at("palabra")`).
 */
import React from "react";
import { Audio } from "@remotion/media";
import { Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { EASE, FONT } from "../qoora/brand";
import { BrandScene, Sfx, Subtitles } from "../qoora/components";
import { D, DarkBackground, Defs, DSignature, DTitle, p, Pulse, useT } from "../presentacion/kit";
import type { Scene, Timed } from "./spec";

type S<K extends Scene["type"]> = { T: Timed; s: Extract<Scene, { type: K }> };
const SUB_Y = 1300;
const RED = "#FF4D4D";
const GREEN = D.ok;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}>
    <Defs />
    {children}
  </svg>
);
const Late: React.FC<{ at: number; children: React.ReactNode }> = ({ at: a, children }) => (
  <Sequence from={Math.max(0, Math.round(a * 30))} layout="none">
    {children}
  </Sequence>
);
const pop = (t: number, a: number, d = 0.35) => p(t, a, d, EASE.back);

/** Cabecera fija de progreso: etiqueta + chip PASO n/N + puntos */
const StepHeader: React.FC<{ n: number; of: number; label: string }> = ({ n, of, label }) => {
  const t = useT();
  return (
    <div style={{ position: "absolute", top: 250, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 22, opacity: p(t, 0, 0.25) }}>
      <span style={{ fontFamily: FONT.body, fontWeight: 700, fontSize: 24, letterSpacing: 5, color: D.mute }}>{label}</span>
      <span style={{ background: D.orange, color: "#050505", fontFamily: FONT.head, fontWeight: 700, fontSize: 28, padding: "6px 20px", borderRadius: 30, scale: String(pop(t, 0.05)) }}>
        PASO {n}/{of}
      </span>
      <span style={{ display: "flex", gap: 10 }}>
        {Array.from({ length: of }, (_, i) => (
          <span key={i} style={{ width: 16, height: 16, borderRadius: 8, background: i < n ? D.orange : "#333" }} />
        ))}
      </span>
    </div>
  );
};

/* ---------------------------------------------------------------- iconos */
const Coin: React.FC<{ x: number; y: number; r?: number; rot?: number }> = ({ x, y, r = 34, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <circle r={r} fill={D.orange2} stroke="#B85C00" strokeWidth={4} />
    <circle r={r * 0.72} fill="none" stroke="#B85C00" strokeWidth={2} opacity={0.6} />
    <text y={r * 0.36} textAnchor="middle" fontFamily={FONT.head} fontWeight={700} fontSize={r} fill="#5A2C00">€</text>
  </g>
);
const Tomato: React.FC<{ x: number; y: number; rot?: number }> = ({ x, y, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <circle r={36} fill="#E8352B" />
    <ellipse cx={-10} cy={-10} rx={10} ry={6} fill="#fff" opacity={0.35} />
    <path d="M -14 -34 L 0 -26 L 14 -34 L 6 -24 L 0 -40 L -6 -24 Z" fill="#3DBA4E" />
  </g>
);
const Bread: React.FC<{ x: number; y: number; rot?: number }> = ({ x, y, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-48} y={-26} width={96} height={52} rx={26} fill="#D99A4E" />
    {[-22, 0, 22].map((dx) => (
      <line key={dx} x1={dx - 8} y1={-12} x2={dx + 8} y2={8} stroke="#9C6227" strokeWidth={5} strokeLinecap="round" />
    ))}
  </g>
);
const Leaf: React.FC<{ x: number; y: number; rot?: number }> = ({ x, y, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <ellipse rx={40} ry={26} fill="#6CC24A" />
    <line x1={-36} y1={0} x2={36} y2={0} stroke="#3E8E2A" strokeWidth={4} />
  </g>
);

/* ---------------------------------------------------------------- 1 · gancho: comida y dinero a la basura */
export const RestHook: React.FC<S<"rest_hook">> = ({ T, s }) => {
  const t = useT();
  const tBin = T.at(s.binWord, 1.8);
  const tStamp = T.at(s.stampWord, 2.4);
  const tQ = T.at(s.questionWord, 3.5);
  const bin = { x: 540, y: 980 };
  const lid = interpolate(t, [0.15, 0.45], [0, -38], { ...clamp, easing: EASE.back });
  const items = Array.from({ length: 11 }, (_, i) => ({ k: i % 4, start: 0.35 + i * 0.27, dx: ((i * 53) % 140) - 70, rot: (i * 67) % 360 }));
  const bump = Math.sin(Math.max(0, t - tBin) * 30) * 10 * (1 - p(t, tBin, 0.4));
  const scramble = (k: number) => String((Math.floor(t * 30) * (7 + k * 13) + k * 31) % 10);
  return (
    <BrandScene camera={{ preset: "QOORA_PUSH_IN_01", focus: [540, 900] }} bg={D.bg} background={<DarkBackground glow={bin} glowA={0.12 + 0.12 * p(t, tBin, 0.4)} />} shakeAt={[tBin, tStamp]}>
      <DSignature />
      <DTitle text={s.title} accent={s.accent} y={270} size={70} />
      <Svg>
        {items.map((it, i) => {
          const u = Math.max(0, t - it.start);
          const y = Math.min(bin.y - 40, 480 + 1400 * u * u);
          const landed = y >= bin.y - 40;
          const x = bin.x + it.dx * (landed ? 0.6 : 1);
          const o = t < it.start ? 0 : landed ? 1 - p(t, it.start + 0.6, 0.15) : 1;
          const r = it.rot + u * 400;
          return (
            <g key={i} opacity={o}>
              {it.k === 0 && <Coin x={x} y={y} rot={r} />}
              {it.k === 1 && <Tomato x={x} y={y} rot={r} />}
              {it.k === 2 && <Bread x={x} y={y} rot={r} />}
              {it.k === 3 && <Leaf x={x} y={y} rot={r} />}
            </g>
          );
        })}
        <g transform={`translate(${bump} 0)`}>
          <path d={`M ${bin.x - 170} ${bin.y - 40} L ${bin.x + 170} ${bin.y - 40} L ${bin.x + 135} ${bin.y + 260} L ${bin.x - 135} ${bin.y + 260} Z`} fill="#161616" stroke="#3a3a3a" strokeWidth={4} />
          {[-80, 0, 80].map((dx) => (
            <line key={dx} x1={bin.x + dx} y1={bin.y + 10} x2={bin.x + dx * 0.85} y2={bin.y + 220} stroke="#2c2c2c" strokeWidth={10} strokeLinecap="round" />
          ))}
          <g transform={`rotate(${lid} ${bin.x - 180} ${bin.y - 50})`}>
            <rect x={bin.x - 190} y={bin.y - 72} width={380} height={34} rx={12} fill="#222" stroke={D.orange} strokeWidth={3} />
            <rect x={bin.x - 40} y={bin.y - 96} width={80} height={26} rx={10} fill="#222" stroke={D.orange} strokeWidth={3} />
          </g>
        </g>
        <Pulse c={bin} start={tBin} r0={120} r1={420} dur={0.8} color={RED} />
        <g transform={`translate(${bin.x + 40} ${bin.y - 190}) rotate(-10) scale(${interpolate(t, [tStamp, tStamp + 0.2], [2.2, 1], { ...clamp, easing: EASE.out })})`} opacity={p(t, tStamp, 0.12)}>
          <rect x={-170} y={-50} width={340} height={100} rx={14} fill="none" stroke={RED} strokeWidth={8} />
          <text y={20} textAnchor="middle" fontFamily={FONT.head} fontWeight={700} fontSize={52} fill={RED} letterSpacing={3}>
            {s.stamp}
          </text>
        </g>
      </Svg>
      <div style={{ position: "absolute", top: 560, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: p(t, tQ - 0.1, 0.2) }}>
        <div style={{ scale: String(pop(t, tQ - 0.1)), background: "#140b02", border: `3px solid ${D.orange}`, borderRadius: 26, padding: "10px 34px", fontFamily: FONT.head, fontWeight: 700, fontSize: 84, color: D.orange2, letterSpacing: 4 }}>
          € {t < tQ + 1.0 ? `${scramble(1)}${scramble(2)}${scramble(3)}` : "¿ ?"}
        </div>
      </div>
      <Subtitles phrases={T.phrases} y={SUB_Y} dark />
      <Sfx name="OPEN" at={0} />
      <Sfx name="CLICK" at={0.2} />
      {items.map((it, i) => (
        <Sfx key={i} name={it.k === 0 ? "TICK" : "POP"} at={it.start + Math.sqrt((540 - 40) / 1400)} />
      ))}
      <Sfx name="BOOM" at={tBin} />
      <Sfx name="IMPACT" at={tStamp} />
      <Sfx name="TYPE" at={tQ - 0.1} />
      <Sfx name="BUZZ" at={tQ + 1.0} />
    </BrandScene>
  );
};

/* ---------------------------------------------------------------- 2 · no es la cocina: son las compras */
export const RestCulprit: React.FC<S<"rest_culprit">> = ({ T, s }) => {
  const t = useT();
  const tNo = T.at(s.noWord, 0.6);
  const tYes = T.at(s.yesWord, 1.8);
  const slide = p(t, tYes - 0.15, 0.3, EASE.inOut);
  return (
    <BrandScene camera={{ preset: "QOORA_TILT_IN_R" }} bg={D.bg} background={<DarkBackground glow={{ x: 540, y: 860 }} glowA={0.08 + 0.18 * p(t, tYes, 0.3)} />} shakeAt={[tYes]}>
      <DSignature />
      <DTitle text={s.title} y={270} size={64} color="#BDBDBD" />
      <Svg>
        {/* cocina: gorro de chef con check (no es el problema) */}
        <g transform={`translate(${540 - 330 * slide} ${820}) scale(${1 - 0.35 * slide})`} opacity={p(t, 0.1, 0.3) * (1 - 0.55 * slide)}>
          <circle r={190} fill="#0f0f0f" stroke="#333" strokeWidth={4} />
          <circle cx={-60} cy={-40} r={60} fill="#f2f2f2" />
          <circle cx={0} cy={-70} r={70} fill="#f2f2f2" />
          <circle cx={60} cy={-40} r={60} fill="#f2f2f2" />
          <rect x={-80} y={-20} width={160} height={100} rx={10} fill="#f2f2f2" />
          <rect x={-80} y={50} width={160} height={30} fill="#d8d8d8" />
          <text y={150} textAnchor="middle" fontFamily={FONT.body} fontWeight={700} fontSize={30} letterSpacing={6} fill={D.mute}>COCINA</text>
          <g opacity={p(t, tNo, 0.2)} transform={`translate(130 -130) scale(${pop(t, tNo)})`}>
            <circle r={44} fill={GREEN} />
            <path d="M -20 0 L -5 16 L 22 -14" stroke="#050505" strokeWidth={9} fill="none" strokeLinecap="round" />
          </g>
        </g>
        {/* compras: carrito en rojo */}
        <g transform={`translate(${620 - 100 * (1 - slide)} 820) scale(${0.4 + 0.75 * pop(t, tYes - 0.1, 0.4)})`} opacity={p(t, tYes - 0.15, 0.15)}>
          <circle r={190} fill="#1a0606" stroke={RED} strokeWidth={5} />
          <path d="M -110 -80 L -70 -80 L -40 50 L 90 50 L 115 -40 L -55 -40" stroke="#fff" strokeWidth={14} fill="none" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx={-25} cy={90} r={17} fill="#fff" />
          <circle cx={75} cy={90} r={17} fill="#fff" />
          <text x={0} y={-110} textAnchor="middle" fontFamily={FONT.head} fontWeight={700} fontSize={64} fill={RED}>!</text>
        </g>
        <Pulse c={{ x: 620, y: 820 }} start={tYes} r0={190} r1={440} dur={0.8} color={RED} />
      </Svg>
      <Late at={tYes}>
        <div style={{ position: "absolute", top: 1090, left: 0, right: 0, textAlign: "center", fontFamily: FONT.head, fontWeight: 700, fontSize: 150, letterSpacing: 6, color: D.orange }}>
          <span style={{ display: "inline-block", scale: String(interpolate(t, [tYes, tYes + 0.25], [1.8, 1], { ...clamp, easing: EASE.out })) }}>{s.slam}</span>
        </div>
      </Late>
      <Subtitles phrases={T.phrases} y={SUB_Y + 60} dark />
      <Sfx name="WHOOSH" at={0} />
      <Sfx name="DING" at={tNo} />
      <Sfx name="RISER" at={Math.max(0, tYes - 1.0)} />
      <Sfx name="BOOM" at={tYes} />
    </BrandScene>
  );
};

/* ---------------------------------------------------------------- 3 · los problemas de las compras */
const ProblemIcon: React.FC<{ k: string; t: number }> = ({ k, t }) => {
  if (k === "eye")
    return (
      <g>
        <path d="M -60 0 Q 0 -50 60 0 Q 0 50 -60 0 Z" fill="none" stroke="#fff" strokeWidth={7} />
        <circle r={18} fill={D.orange} cx={8 * Math.sin(t * 6)} />
      </g>
    );
  if (k === "calendar")
    return (
      <g>
        <rect x={-50} y={-44} width={100} height={92} rx={12} fill="none" stroke="#fff" strokeWidth={7} />
        <line x1={-50} y1={-16} x2={50} y2={-16} stroke="#fff" strokeWidth={7} />
        <path d="M -20 4 L 20 36 M 20 4 L -20 36" stroke={RED} strokeWidth={9} strokeLinecap="round" />
      </g>
    );
  if (k === "empty")
    return (
      <g>
        <path d="M -56 -20 L 0 -46 L 56 -20 L 56 40 L 0 62 L -56 40 Z" fill="none" stroke="#fff" strokeWidth={7} strokeLinejoin="round" />
        <text y={22} textAnchor="middle" fontFamily={FONT.head} fontWeight={700} fontSize={56} fill={RED} opacity={0.5 + 0.5 * Math.sin(t * 14)}>0</text>
      </g>
    );
  return (
    <g>
      <rect x={-46} y={-56} width={92} height={112} rx={8} fill="none" stroke="#fff" strokeWidth={7} />
      {[-24, -2, 20].map((y) => (
        <line key={y} x1={-26} y1={y} x2={26} y2={y} stroke="#fff" strokeWidth={5} opacity={0.6} />
      ))}
      <text x={40} y={-30} fontFamily={FONT.head} fontWeight={700} fontSize={50} fill={D.orange}>?</text>
    </g>
  );
};

export const RestProblems: React.FC<S<"rest_problems">> = ({ T, s }) => {
  const t = useT();
  const cards = s.cards.map((c, i) => ({ ...c, at: T.at(c.word, 0.4 + i * 1.6), x: i % 2 ? 640 : 280, y: i < 2 ? 640 : 1000 }));
  return (
    <BrandScene camera={{ preset: "QOORA_PUSH_IN_01", focus: [540, 820] }} bg={D.bg} background={<DarkBackground glow={{ x: 540, y: 820 }} glowA={0.1} />} shakeAt={cards.map((c) => c.at)}>
      <DSignature />
      <DTitle text={s.title} accent={s.accent} y={270} size={66} />
      <Svg>
        {cards.map((c, i) => {
          const k = pop(t, c.at - 0.05, 0.4);
          const hot = t >= c.at && t < c.at + 0.5;
          return (
            <g key={i} transform={`translate(${c.x} ${c.y}) rotate(${(i % 2 ? 3 : -3) * (1 - p(t, c.at, 0.4))}) scale(${k})`} opacity={p(t, c.at - 0.05, 0.15)}>
              <rect x={-170} y={-160} width={340} height={320} rx={36} fill={hot ? "#260a0a" : "#120808"} stroke={RED} strokeWidth={hot ? 6 : 3} />
              <g transform="translate(0 -40)">
                <ProblemIcon k={c.icon} t={t} />
              </g>
              <text y={100} textAnchor="middle" fontFamily={FONT.head} fontWeight={700} fontSize={34} fill="#fff">
                {c.text}
              </text>
            </g>
          );
        })}
      </Svg>
      <Subtitles phrases={T.phrases} y={SUB_Y + 60} dark />
      <Sfx name="WHOOSH" at={0} />
      {cards.map((c, i) => (
        <React.Fragment key={i}>
          <Sfx name="POP" at={c.at - 0.05} />
          <Sfx name="BUZZ" at={c.at + 0.05} />
        </React.Fragment>
      ))}
    </BrandScene>
  );
};

/* ---------------------------------------------------------------- ventana de app */
const Window: React.FC<{ x: number; y: number; w: number; h: number; title: string; dot?: string; children: React.ReactNode; k?: number }> = ({ x, y, w, h, title, dot = GREEN, children, k = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: "#0e0e0e", border: "2px solid #2e2e2e", borderRadius: 28, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,.6)", opacity: Math.min(1, k * 1.5), translate: `0 ${(1 - k) * 120}px` }}>
    <div style={{ height: 70, display: "flex", alignItems: "center", gap: 12, padding: "0 28px", background: "#151515", borderBottom: "2px solid #242424" }}>
      {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
        <span key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />
      ))}
      <span style={{ marginLeft: 18, fontFamily: FONT.body, fontWeight: 600, fontSize: 26, color: "#cfcfcf" }}>{title}</span>
      <span style={{ marginLeft: "auto", width: 14, height: 14, borderRadius: 7, background: dot }} />
    </div>
    {children}
  </div>
);

/* ---------------------------------------------------------------- 4 · paso 1: el inventario en una hoja conectada */
export const RestSheet: React.FC<S<"rest_sheet">> = ({ T, s }) => {
  const t = useT();
  const tLink = T.at(s.linkWord, T.dur - 1.2);
  const rows = s.rows.map((r, i) => ({ ...r, at: 0.5 + i * 0.22 }));
  const cols = ["Producto", "Stock", "Mínimo"];
  return (
    <BrandScene camera={{ preset: "QOORA_PUSH_IN_01", focus: [540, 820] }} bg={D.bg} background={s.photo ? <PhotoBg src={s.photo} move="in" dim={0.62} dur={T.dur} /> : <DarkBackground glow={{ x: 540, y: 820 }} glowA={0.12} />} shakeAt={[tLink]}>
      <DSignature />
      <StepHeader n={1} of={3} label={s.header} />
      <DTitle text={s.title} accent={s.accent} y={330} size={66} />
      <Window x={90} y={520} w={760} h={560} title="inventario · hoja" dot={t >= tLink ? GREEN : "#555"} k={p(t, 0.1, 0.4, EASE.out)}>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr", fontFamily: FONT.body, fontSize: 34 }}>
          {cols.map((c) => (
            <div key={c} style={{ padding: "18px 26px", background: "#1b1b1b", color: D.mute, fontWeight: 700, fontSize: 26, letterSpacing: 2, borderBottom: "2px solid #2a2a2a" }}>
              {c.toUpperCase()}
            </div>
          ))}
          {rows.map((r, i) =>
            [r.name, r.stock, r.min].map((v, j) => (
              <div key={`${i}-${j}`} style={{ padding: "16px 26px", color: j === 0 ? "#fff" : "#cfcfcf", fontWeight: j === 0 ? 600 : 500, borderBottom: "1px solid #222", opacity: p(t, r.at + j * 0.05, 0.15), translate: `${(1 - p(t, r.at + j * 0.05, 0.2)) * 30}px 0` }}>
                {v}
              </div>
            ))
          )}
        </div>
      </Window>
      <div style={{ position: "absolute", top: 1215, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: p(t, tLink - 0.05, 0.15) }}>
        <div style={{ scale: String(pop(t, tLink - 0.05)), display: "flex", alignItems: "center", gap: 14, background: "#07160d", border: `3px solid ${GREEN}`, borderRadius: 40, padding: "10px 30px", fontFamily: FONT.head, fontWeight: 700, fontSize: 40, color: GREEN }}>
          <span style={{ display: "inline-block", rotate: `${t * 240}deg` }}>⟳</span> CONECTADA
        </div>
      </div>
      <Subtitles phrases={T.phrases} y={SUB_Y + 30} dark />
      <Sfx name="WHOOSH" at={0} />
      <Sfx name="OPEN" at={0.1} />
      {rows.map((r, i) => (
        <Sfx key={i} name="TYPE" at={r.at} />
      ))}
      <Sfx name="DING" at={tLink} />
    </BrandScene>
  );
};

/* ---------------------------------------------------------------- 5 · paso 2: qué se acaba y cuánto pedir */
export const RestStock: React.FC<S<"rest_stock">> = ({ T, s }) => {
  const t = useT();
  const tLow = T.at(s.lowWord, 1.5);
  const tOrder = T.at(s.orderWord, T.dur - 1.2);
  const X0 = 270;
  const W = 380;
  const minX = X0 + W * 0.4;
  const bars = s.items.map((it, i) => ({ ...it, y: 640 + i * 125, grow: p(t, 0.3 + i * 0.12, 0.6, EASE.out), low: it.level < 0.4 }));
  return (
    <BrandScene camera={{ preset: "QOORA_TILT_IN_R" }} bg={D.bg} background={s.photo ? <PhotoBg src={s.photo} move="in" dim={0.62} dur={T.dur} /> : <DarkBackground glow={{ x: 600, y: 820 }} glowA={0.1} />} shakeAt={[tLow, tOrder]}>
      <DSignature />
      <StepHeader n={2} of={3} label={s.header} />
      <DTitle text={s.title} accent={s.accent} y={330} size={66} />
      <Svg>
        <line x1={minX} y1={580} x2={minX} y2={640 + bars.length * 125 - 40} stroke={D.orange} strokeWidth={3} strokeDasharray="12 10" opacity={p(t, 0.6, 0.3)} />
        <text x={minX} y={566} textAnchor="middle" fontFamily={FONT.body} fontWeight={700} fontSize={22} letterSpacing={3} fill={D.orange} opacity={p(t, 0.6, 0.3)}>
          MÍNIMO
        </text>
        {bars.map((b, i) => {
          const red = b.low && t >= tLow;
          const blink = red ? 0.65 + 0.35 * Math.sin((t - tLow) * 16) : 1;
          const chip = b.low ? pop(t, tOrder + i * 0.08, 0.35) : 0;
          return (
            <g key={i}>
              <text x={X0 - 24} y={b.y + 12} textAnchor="end" fontFamily={FONT.head} fontWeight={700} fontSize={38} fill="#fff">
                {b.name}
              </text>
              <rect x={X0} y={b.y - 26} width={W} height={52} rx={26} fill="#161616" />
              <rect x={X0} y={b.y - 26} width={Math.max(52, W * b.level * b.grow)} height={52} rx={26} fill={red ? RED : D.orange} opacity={blink} />
              {b.low && (
                <g transform={`translate(${X0 + W + 20} ${b.y}) scale(${chip})`} opacity={chip > 0 ? 1 : 0}>
                  <rect x={0} y={-30} width={150} height={60} rx={30} fill={GREEN} />
                  <text x={75} y={12} textAnchor="middle" fontFamily={FONT.head} fontWeight={700} fontSize={30} fill="#050505">
                    {b.order}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </Svg>
      <Late at={tOrder + 0.4}>
        <div style={{ position: "absolute", top: 1200, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <div style={{ scale: String(pop(t, tOrder + 0.4)), background: D.orange, color: "#050505", borderRadius: 40, padding: "12px 40px", fontFamily: FONT.head, fontWeight: 700, fontSize: 44 }}>{s.badge}</div>
        </div>
      </Late>
      <Subtitles phrases={T.phrases} y={SUB_Y + 30} dark />
      <Sfx name="WHOOSH" at={0} />
      {bars.map((b, i) => (
        <Sfx key={i} name="TICK" at={0.3 + i * 0.12} />
      ))}
      <Sfx name="BUZZ" at={tLow} />
      {bars.filter((b) => b.low).map((b, i) => (
        <Sfx key={b.name} name="POP" at={tOrder + i * 0.08} />
      ))}
      <Sfx name="DING" at={tOrder + 0.4} />
    </BrandScene>
  );
};

/* ---------------------------------------------------------------- 6 · paso 3: informe automático + tú apruebas */
export const RestReport: React.FC<S<"rest_report">> = ({ T, s }) => {
  const t = useT();
  const frame = useCurrentFrame();
  const tWord = T.at(s.wordWord, 2.0);
  const tPdf = T.at(s.pdfWord, 2.6);
  const tOpen = T.at(s.openWord, T.dur - 3);
  const tCheck = T.at(s.checkWord, tOpen + 0.8);
  const tDone = T.at(s.doneWord, tOpen + 1.8);
  const docK = p(t, 0.2, 0.5, EASE.out);
  const zoom = interpolate(t, [tOpen, tOpen + 0.5], [1, 1.06], { ...clamp, easing: EASE.inOut });
  const bars = [0.55, 0.8, 0.4, 0.95, 0.65, 0.75];
  const chartK = p(t, 0.9, 0.9, EASE.out);
  const checks = ["Stock revisado", "Pedido sugerido"];
  return (
    <BrandScene camera={{ preset: "QOORA_PUSH_IN_01", focus: [540, 820] }} bg={D.bg} background={s.photo ? <PhotoBg src={s.photo} move="in" dim={0.62} dur={T.dur} /> : <DarkBackground glow={{ x: 540, y: 820 }} glowA={0.12 + 0.1 * p(t, tDone, 0.4)} />} shakeAt={[tPdf, tDone]}>
      <DSignature />
      <StepHeader n={3} of={3} label={s.header} />
      <DTitle text={s.title} accent={s.accent} y={330} size={66} />
      <div style={{ position: "absolute", left: 230, top: 470, width: 600, height: 760, background: "#F6F4EF", borderRadius: 18, boxShadow: "0 40px 90px rgba(0,0,0,.7)", opacity: docK, translate: `0 ${(1 - docK) * 260}px`, rotate: `${(1 - docK) * -6}deg`, scale: String(zoom), padding: 44, boxSizing: "border-box", fontFamily: FONT.body }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 38, color: "#111" }}>{s.docTitle}</div>
        <div style={{ height: 6, width: 120, background: D.orange, borderRadius: 3, margin: "14px 0 30px" }} />
        <div style={{ display: "flex", alignItems: "flex-end", gap: 18, height: 230, borderBottom: "3px solid #ccc", paddingBottom: 4 }}>
          {bars.map((b, i) => (
            <div key={i} style={{ flex: 1, height: `${b * 100 * p(t, 0.9 + i * 0.08, 0.5, EASE.out)}%`, background: i === 3 ? D.orange : "#3a3a3a", borderRadius: "10px 10px 0 0" }} />
          ))}
        </div>
        <div style={{ display: "flex", gap: 30, marginTop: 34, alignItems: "center" }}>
          <svg width={150} height={150} viewBox="0 0 100 100">
            <circle cx={50} cy={50} r={36} fill="none" stroke="#ddd" strokeWidth={18} />
            <circle cx={50} cy={50} r={36} fill="none" stroke={D.orange} strokeWidth={18} strokeDasharray={`${226 * 0.62 * chartK} 226`} transform="rotate(-90 50 50)" />
          </svg>
          <div style={{ flex: 1 }}>
            {[0.9, 0.7, 0.8, 0.5].map((w, i) => (
              <div key={i} style={{ height: 16, width: `${w * 100 * p(t, 1.2 + i * 0.1, 0.4)}%`, background: "#cfcac0", borderRadius: 8, marginBottom: 18 }} />
            ))}
          </div>
        </div>
        {checks.map((c, i) => {
          const k = pop(t, tCheck + i * 0.25, 0.3);
          return (
            <div key={c} style={{ display: "flex", alignItems: "center", gap: 16, marginTop: i ? 10 : 26, fontSize: 32, fontWeight: 600, color: "#222", opacity: p(t, tCheck + i * 0.25, 0.15) }}>
              <span style={{ width: 40, height: 40, borderRadius: 20, background: GREEN, display: "inline-flex", alignItems: "center", justifyContent: "center", scale: String(k), color: "#050505", fontWeight: 700 }}>✓</span>
              {c}
            </div>
          );
        })}
      </div>
      {[
        { label: "WORD", bg: "#2B5BD7", at: tWord, x: 70, y: 600, r: -8 },
        { label: "PDF", bg: "#E0393E", at: tPdf, x: 110, y: 760, r: 6 },
      ].map((b) => (
        <div key={b.label} style={{ position: "absolute", left: b.x, top: b.y, background: b.bg, color: "#fff", borderRadius: 18, padding: "16px 30px", fontFamily: FONT.head, fontWeight: 700, fontSize: 46, rotate: `${b.r}deg`, scale: String(pop(t, b.at - 0.05, 0.4)), opacity: t >= b.at - 0.05 ? 1 : 0, boxShadow: "0 20px 40px rgba(0,0,0,.5)" }}>
          {b.label}
        </div>
      ))}
      <Late at={tDone}>
        <div style={{ position: "absolute", top: 1040, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <div style={{ rotate: "-8deg", scale: String(interpolate(frame / 30, [tDone, tDone + 0.2], [2.2, 1], { ...clamp, easing: EASE.out })), border: `8px solid ${GREEN}`, color: GREEN, background: "rgba(5,20,10,.85)", borderRadius: 20, padding: "10px 40px", fontFamily: FONT.head, fontWeight: 700, fontSize: 80, letterSpacing: 4 }}>
            {s.stamp}
          </div>
        </div>
      </Late>
      <Subtitles phrases={T.phrases} y={SUB_Y + 30} dark />
      <Sfx name="WHOOSH" at={0.15} />
      {bars.map((_, i) => (
        <Sfx key={i} name="TICK" at={0.9 + i * 0.08} />
      ))}
      <Sfx name="POP" at={tWord - 0.05} />
      <Sfx name="POP" at={tPdf - 0.05} />
      <Sfx name="CLICK" at={tOpen} />
      <Sfx name="DING" at={tCheck} />
      <Sfx name="DING" at={tCheck + 0.25} />
      <Sfx name="REWARD" at={tDone} />
    </BrandScene>
  );
};

/* ================================================================ FOTOS REALES (restaurante visible) */

/** Partículas de luz cálidas flotando (deterministas) */
const Dust: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: 1080, height: 1920, mixBlendMode: "screen" }}>
      {Array.from({ length: 26 }, (_, i) => {
        const sx = (i * 397) % 1080, sy = (i * 733) % 1920, sp = 18 + (i % 5) * 9;
        const y = (sy - t * sp + 1920 * 4) % 1920, x = sx + Math.sin(t * 0.8 + i) * 22;
        const r = 2 + (i % 3) * 1.6;
        return <circle key={i} cx={x} cy={y} r={r} fill={i % 4 ? "#FFB45A" : "#FFFFFF"} opacity={0.18 + 0.22 * (0.5 + 0.5 * Math.sin(t * 2 + i))} />;
      })}
    </svg>
  );
};

/** Fondo a pantalla completa: foto (con movimiento de cámara) o clip animado, con viñeta, degradados y partículas */
export const PhotoBg: React.FC<{ src: string; move?: "in" | "out" | "left" | "right" | "up"; dim?: number; dur: number; zoom?: number; shiftX?: number }> = ({ src, move = "in", dim = 0, dur, zoom = 1, shiftX = 0 }) => {
  const t = useT();
  const k = Math.min(1, t / Math.max(1, dur));
  const isVideo = src.endsWith(".mp4");
  const sc = isVideo ? 1.02 + 0.05 * k : move === "out" ? 1.22 - 0.12 * k : 1.06 + 0.14 * k;
  const tx = isVideo ? 0 : move === "left" ? 40 - 80 * k : move === "right" ? -40 + 80 * k : 0;
  const ty = isVideo ? 0 : move === "up" ? 40 - 80 * k : 0;
  const style: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", scale: String(sc * zoom), translate: `${tx + shiftX}px ${ty}px` };
  const rate = Math.max(0.55, Math.min(1, 4.9 / Math.max(0.1, dur)));
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#050505" }}>
      {isVideo ? <OffthreadVideo src={staticFile(src)} muted playbackRate={rate} style={style} /> : <Img src={staticFile(src)} style={style} />}
      <div style={{ position: "absolute", inset: 0, background: `rgba(5,5,5,${dim})` }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(5,5,5,.85) 0%, rgba(5,5,5,.2) 24%, rgba(5,5,5,0) 42%, rgba(5,5,5,.1) 62%, rgba(5,5,5,.75) 82%, rgba(5,5,5,.9) 100%)" }} />
      <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 220px rgba(0,0,0,.7)" }} />
      <Dust />
      <div style={{ position: "absolute", inset: 0, background: "#fff", opacity: 0.35 * (1 - p(t, 0, 0.12)) }} />
    </div>
  );
};

const TONE = { bad: { bg: "#2a0707", bd: RED, fg: "#fff" }, ok: { bg: "#06200f", bd: GREEN, fg: "#fff" }, brand: { bg: "#1f1103", bd: D.orange, fg: "#fff" } } as const;

export const PhotoScene: React.FC<S<"photo">> = ({ T, s }) => {
  const t = useT();
  const chips = (s.chips ?? []).map((c, i) => ({ ...c, at: T.at(c.word, 0.4 + i * 0.6) }));
  const tStamp = s.stamp ? T.at(s.stamp.word, T.dur * 0.6) : -1;
  const tSlam = s.slam ? T.at(s.slam.word, T.dur * 0.5) : -1;
  const tCount = s.counter ? T.at(s.counter.word, 2) : -1;
  const tCta = s.cta ? T.at(s.cta.word, T.dur - 1.2) : -1;
  const shakes = [tStamp, tSlam, tCta, ...chips.filter((c) => c.tone === "bad").map((c) => c.at)].filter((x) => x >= 0);
  const scramble = (k: number) => String((Math.floor(t * 30) * (7 + k * 13) + k * 31) % 10);
  const slamTone = s.slam?.tone === "bad" ? RED : D.orange;
  return (
    <BrandScene camera={{ preset: "QOORA_PUSH_IN_01", focus: [540, 900] }} bg={D.bg} background={<PhotoBg src={s.image} move={s.move} dim={s.dim ?? 0} dur={T.dur} zoom={s.zoom} shiftX={s.shiftX} />} shakeAt={shakes}>
      <DSignature />
      {s.title && <DTitle text={s.title} accent={s.accent} y={270} size={s.titleSize ?? 68} />}
      {chips.map((c, i) => {
        const tn = TONE[c.tone];
        return (
          <div key={i} style={{ position: "absolute", left: c.x, top: c.y, opacity: t >= c.at - 0.05 ? 1 : 0, scale: String(pop(t, c.at - 0.05, 0.35)), transformOrigin: "0% 50%" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, background: tn.bg, border: `4px solid ${tn.bd}`, borderRadius: 22, padding: "12px 26px", fontFamily: FONT.head, fontWeight: 700, fontSize: 44, color: tn.fg, boxShadow: "0 18px 40px rgba(0,0,0,.55)" }}>
              <span style={{ width: 18, height: 18, borderRadius: 9, background: tn.bd }} />
              {c.text}
            </div>
          </div>
        );
      })}
      {s.counter && (
        <div style={{ position: "absolute", top: s.counter.y ?? 620, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: p(t, tCount - 0.1, 0.2) }}>
          <div style={{ scale: String(pop(t, tCount - 0.1)), background: "rgba(20,11,2,.9)", border: `3px solid ${D.orange}`, borderRadius: 26, padding: "10px 34px", fontFamily: FONT.head, fontWeight: 700, fontSize: 88, color: D.orange2, letterSpacing: 4 }}>
            € {t < tCount + 0.9 ? `${scramble(1)}${scramble(2)}${scramble(3)}` : "¿ ?"}
          </div>
        </div>
      )}
      {s.stamp && (
        <div style={{ position: "absolute", top: s.stamp.y ?? 860, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: t >= tStamp ? 1 : 0 }}>
          <div style={{ rotate: "-9deg", scale: String(interpolate(t, [tStamp, tStamp + 0.18], [2.4, 1], { ...clamp, easing: EASE.out })), border: `9px solid ${s.stamp.tone === "ok" ? GREEN : RED}`, color: s.stamp.tone === "ok" ? GREEN : RED, background: "rgba(5,5,5,.55)", borderRadius: 18, padding: "8px 36px", fontFamily: FONT.head, fontWeight: 700, fontSize: 86, letterSpacing: 5 }}>
            {s.stamp.text}
          </div>
        </div>
      )}
      {s.slam && (
        <Late at={tSlam}>
          <div style={{ position: "absolute", top: s.slam.y ?? 980, left: 0, right: 0, textAlign: "center" }}>
            <div style={{ display: "inline-block", fontFamily: FONT.head, fontWeight: 700, fontSize: s.slam.size ?? 150, letterSpacing: 6, color: slamTone, textShadow: "0 10px 40px rgba(0,0,0,.8)", scale: String(interpolate(t, [tSlam, tSlam + 0.25], [1.9, 1], { ...clamp, easing: EASE.out })) }}>{s.slam.text}</div>
            {s.slam.sub && <div style={{ marginTop: 6, fontFamily: FONT.body, fontWeight: 700, fontSize: 34, letterSpacing: 8, color: "#fff", opacity: p(t, tSlam + 0.5, 0.3) }}>{s.slam.sub}</div>}
          </div>
        </Late>
      )}
      {s.cta && (
        <>
          <div style={{ position: "absolute", top: 760, left: 0, right: 0, textAlign: "center", fontFamily: FONT.head, fontWeight: 700, fontSize: 96, letterSpacing: 8, color: "#fff", opacity: p(t, 0.2, 0.4), textShadow: "0 10px 40px rgba(0,0,0,.8)" }}>
            QOORA <span style={{ color: D.orange }}>AI</span>
          </div>
          <DTitle text={s.cta.question} accent={s.cta.accent} y={900} size={60} delay={0.5} />
          <div style={{ position: "absolute", top: 1110, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
            <div style={{ background: D.orange, color: "#050505", borderRadius: 60, padding: "24px 56px", fontFamily: FONT.head, fontWeight: 700, fontSize: 54, opacity: t < tCta ? 0 : 1, scale: String(interpolate(t, [tCta, tCta + 0.35], [0, 1], { ...clamp, easing: EASE.back })) }}>{s.cta.text}</div>
          </div>
        </>
      )}
      <Subtitles phrases={T.phrases} y={SUB_Y + 60} dark />
      <Sfx name="WHOOSH" at={0} />
      {chips.map((c, i) => (
        <React.Fragment key={i}>
          <Sfx name="POP" at={c.at - 0.05} />
          <Sfx name={c.tone === "bad" ? "BUZZ" : "DING"} at={c.at + 0.05} />
        </React.Fragment>
      ))}
      {s.counter && <Sfx name="TYPE" at={tCount - 0.1} />}
      {s.counter && <Sfx name="BUZZ" at={tCount + 0.9} />}
      {s.stamp && <Sfx name="IMPACT" at={tStamp} />}
      {s.slam && <Sfx name="RISER" at={Math.max(0, tSlam - 0.9)} />}
      {s.slam && <Sfx name={s.slam.tone === "brand" ? "REVEAL" : "BOOM"} at={tSlam} />}
      {(s.sfx ?? []).map((x, i) => {
        const at = x.word ? T.at(x.word, x.at ?? 0) + (x.at ?? 0) * (x.word ? 0 : 1) : x.at ?? 0;
        return (
          <Sequence key={`c${i}`} from={Math.max(0, Math.round(at * 30))} layout="none">
            <Audio src={staticFile(x.src)} volume={x.vol ?? 0.5} />
          </Sequence>
        );
      })}
      {s.cta && <Sfx name="BOOM" at={0.1} />}
      {s.cta && <Sfx name="IMPACT" at={tCta} />}
    </BrandScene>
  );
};

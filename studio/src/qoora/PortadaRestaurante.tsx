import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FONT } from "./brand";
import { D, DSignature } from "../presentacion/kit";

/** Portada del Reel «restaurante · inventario»: foto real + gancho grande; nada en la franja inferior. */
export const PortadaRestaurante: React.FC = () => (
  <AbsoluteFill style={{ background: D.bg }}>
    <Img src={staticFile("restaurante/img/basura.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", scale: "1.08" }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(5,5,5,.92) 0%, rgba(5,5,5,.55) 30%, rgba(5,5,5,.05) 50%, rgba(5,5,5,.35) 75%, rgba(5,5,5,.9) 100%)" }} />
    <DSignature />
    <div style={{ position: "absolute", top: 240, left: 70, right: 70, textAlign: "center", fontFamily: FONT.head, fontWeight: 700, fontSize: 100, lineHeight: 1.08, color: "#fff", textShadow: "0 8px 30px rgba(0,0,0,.8)" }}>
      ¿Cuánto dinero tira tu restaurante a la <span style={{ color: D.orange }}>basura</span>?
    </div>
    <div style={{ position: "absolute", top: 1120, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ rotate: "-8deg", border: "10px solid #FF4D4D", color: "#FF4D4D", background: "rgba(5,5,5,.6)", borderRadius: 20, padding: "8px 40px", fontFamily: FONT.head, fontWeight: 700, fontSize: 92, letterSpacing: 5 }}>CADA SEMANA</div>
    </div>
  </AbsoluteFill>
);

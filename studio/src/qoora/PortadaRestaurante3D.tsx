import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FONT } from "./brand";
import { D, DSignature } from "../presentacion/kit";

/** Portada del Reel «restaurante · inventario»: foto real + gancho grande; nada en la franja inferior. */
export const PortadaRestaurante3D: React.FC = () => (
  <AbsoluteFill style={{ background: D.bg }}>
    <Img src={staticFile("restaurante3d/img/01_basura.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", scale: "1.12", translate: "0 330px" }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(5,5,5,1) 0%, rgba(5,5,5,.95) 22%, rgba(5,5,5,.4) 32%, rgba(5,5,5,.05) 50%, rgba(5,5,5,.35) 75%, rgba(5,5,5,.9) 100%)" }} />
    <DSignature />
    <div style={{ position: "absolute", top: 200, left: 60, right: 60, textAlign: "center", fontFamily: FONT.head, fontWeight: 700, fontSize: 88, lineHeight: 1.08, color: "#fff", textShadow: "0 8px 30px rgba(0,0,0,.8)" }}>
      ¿Cuánto dinero tira tu restaurante a la <span style={{ color: D.orange }}>basura</span>?
    </div>
    <div style={{ position: "absolute", top: 1180, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ rotate: "-8deg", border: "10px solid #FF4D4D", color: "#FF4D4D", background: "rgba(5,5,5,.6)", borderRadius: 20, padding: "8px 40px", fontFamily: FONT.head, fontWeight: 700, fontSize: 92, letterSpacing: 5 }}>CADA SEMANA</div>
    </div>
  </AbsoluteFill>
);

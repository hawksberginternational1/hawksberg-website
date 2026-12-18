"use client";
// import { motion } from "framer-motion";

import { useRef } from "react";
import { useAnimationFrame } from "framer-motion";
// import apptivo from "@/assets/clients/apptivo.webp";
import avon from "@/assets/clients/aperta.webp";
// import marriott from "@/assets/clients/jwmarriott.webp";
import isid from "@/assets/clients/search.webp";
import eprominent from "@/assets/clients/deccan.webp";
import northstar from "@/assets/clients/royal.webp";
import innovex from "@/assets/clients/INDO.webp";
import cygnus from "@/assets/clients/space.webp";
import minuscule from "@/assets/clients/minuscule.webp";
import epc from "@/assets/clients/epc.webp";
import greenmile from "@/assets/clients/kalyani.webp";
import profit from "@/assets/clients/profit.webp";
import shakara from "@/assets/clients/deccan.webp";
import jmi from "@/assets/clients/jmi.webp";
import gighz from "@/assets/clients/gighz.webp";
import logicvalley from "@/assets/clients/logicvalley.webp";
import asiaeo from "@/assets/clients/asia-e-o.webp";
import janatics from "@/assets/clients/janatics.webp";
import accumed from "@/assets/clients/accumed.webp";
import salzer from "@/assets/clients/salzer.webp";
import courtyard from "@/assets/clients/courtyard.webp";
// import wentin from "@/assets/clients/royal.webp";
import aloft from "@/assets/clients/jwmarriott.webp";
import steam from "@/assets/clients/steam.webp";
import resolute from "@/assets/clients/resolute.webp";
import electraev from "@/assets/clients/electraev.webp";
import rikun from "@/assets/clients/rikun.webp";
import messer from "@/assets/clients/messer.webp";
import barani from "@/assets/clients/barani.webp";
import ppts from "@/assets/clients/ppts.webp";
import mobility from "@/assets/clients/mobility.webp";
import mercedes from "@/assets/clients/mercedes.webp";
import iit from "@/assets/clients/iit.webp";
import vit from "@/assets/clients/vit.webp";
import amritha from "@/assets/clients/amritha.webp";
import qikink from "@/assets/clients/qikink.webp";
import rabwin from "@/assets/clients/rabwin.webp";
import westin from "@/assets/clients/westin.webp";
import alofts from "@/assets/clients/aloft.webp";
import kurinji from "@/assets/clients/kurinji.webp";
import state from "@/assets/clients/state.webp";
import revx from "@/assets/clients/revx.webp";
import nit from "@/assets/clients/NIT.webp";
import eaglesDare from "@/assets/clients/Eagles Dare.webp";

const firstRow = [
  iit,
  vit,
  amritha,
  qikink,
  avon,
  rabwin,
  westin,
  alofts,
  isid,
  eprominent,
  northstar,
  innovex,
  cygnus,
  minuscule,
  epc,
  greenmile,
  profit,
  electraev,
  rikun,
  mercedes
];

const secondRow = [
  nit,
  eaglesDare,
  state,
  jmi,
  gighz,
  logicvalley,
  asiaeo,
  janatics,
  accumed,
  mobility,
  salzer,
  courtyard,
  kurinji,
  aloft,
  steam,
  resolute,
  messer,
  barani,
  ppts,
  revx,
];

const LogoRow = ({ logos, reverse = false }) => {
  const duplicated = [...logos, ...logos];
  const containerRef = useRef(null);
  const x = useRef(reverse ? -3400 : 0);


  const CARD_WIDTH = 100;
  const GAP = 24;
  const totalWidth = logos.length * (CARD_WIDTH + GAP);

  useAnimationFrame((_, delta) => {
    if (!containerRef.current) return;

    const speed = 60; // px/sec

    x.current += (reverse ? 1 : -1) * (speed * delta) / 1000;

    if (!reverse && Math.abs(x.current) >= totalWidth) {
      x.current = 0;
    }

    if (reverse && x.current >= 0) {
      x.current = -totalWidth;
    }

    containerRef.current.style.transform = `translateX(${x.current}px)`;
  });

  return (
    <div className="overflow-hidden w-full">
      {/* <div ref={containerRef} className="flex gap-6 w-max"> */}
      <div
  ref={containerRef}
  className="flex gap-6"
  style={{ width: `${totalWidth * 2}px` }}
>
        {duplicated.map((logo, index) => (
          <div
            key={index}
            
            // className="flex h-24 min-w-[190px] items-center justify-center rounded-xl border border-border bg-white px-4 shadow-sm"
            className="flex h-20 min-w-[160px] items-center justify-center rounded-xl border border-border bg-white px-3 shadow-sm"
          >
           <img 
  src={logo.src} 
  alt={logo === asiaeo ? "Asia E & O" : `Client ${index}`}
//               className={`object-contain transition-transform duration-300 hover:scale-110 ${ 
//                 [aloft, epc, asiaeo, mobility, janatics].includes(logo) 
//                   // ? "max-h-24 w-auto" 
//                   // : "max-h-16 w-auto" 
//                   ? "max-h-20 w-auto" 
// : "max-h-14 w-auto" 
//               }`} 
className={`object-contain transition-transform duration-300 hover:scale-110 ${ 
  [accumed, steam, cygnus, salzer, isid, innovex].includes(logo) 
  ? "max-h-10 w-auto"
  : logo === amritha
    ? "max-h-16 w-auto" 
    : [aloft, epc, asiaeo, mobility, janatics, iit, vit,courtyard, barani].includes(logo) 
    ? "max-h-18 w-auto"
    : "max-h-18 w-auto" 
}`} 
  loading="lazy" 
  decoding="async" 
/>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function Clients() {
  return (
    <section className="border-y border-border bg-secondary/40 py-14 overflow-hidden">
      <div className="container-x">
        <p className="mb-10 text-center text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Trusted by leading organisations across the globe
        </p>

        <div className="space-y-6">
          <LogoRow logos={firstRow} />
          <LogoRow logos={secondRow} reverse />
        </div>
      </div>
    </section>
  );
}
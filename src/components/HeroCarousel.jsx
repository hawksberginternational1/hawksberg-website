"use client";
import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
import Link from "next/link";

import hero1 from "@/assets/hero1.webp";   // change to your image
import hero2 from "@/assets/hero2.webp";   // change to your image
import hero3 from "@/assets/hero3.webp";
// import { motion } from "framer-motion";
import { motion, AnimatePresence } from "framer-motion";
import { useMediaQuery } from "react-responsive";
import heros from "@/assets/heros.webp";

import hero1Mobile from "@/assets/hero1Mobile.webp";
import hero2Mobile from "@/assets/hero2Mobile.webp";
import hero3Mobile from "@/assets/hero3Mobile.webp";
import herosMobile from "@/assets/herosMobile.webp";
const slides = [

// {
//   type: "image",
//   src: heros,
//    mobileSrc: herosMobile,

//   eyebrow: "ISO Consultancy & Training",
//   title: "Delivering Excellence in Compliance & Cyber Security",
//   sub: "From ISO certification to cyber security training — Hawksberg International delivers measurable, audit-ready outcomes for enterprises across the globe.",
//   button: "Explore Services",
//   link: "/services/iso-27001",
// },
{
  type: "image",
  src: heros,
  mobileSrc: herosMobile,

  eyebrow: "ISO CONSULTANCY & COMPLIANCE",
  title: "ISO Certification & Compliance Consultants for Businesses in India and UAE",
  sub: "Helping organisations achieve ISO certification readiness through expert consultancy, management system implementation, internal audits and compliance support.",

 badges: [
  { name: "ISO 9001", link: "/services/iso-9001" },
  { name: "ISO 14001", link: "/services/iso-14001" },
  { name: "ISO 45001", link: "/services/iso-45001" },
  { name: "ISO 27001", link: "/services/iso-27001" },
  { name: "IATF 16949", link: "/services/iatf-16949" },
  { name: "TISAX", link: "/services/tisax" },
],

  button: "Get a Free ISO Consultation",
  link: "/contact",
  secondaryButton: "Explore Our Services",
  secondaryLink: "/services/iso-27001",

  location: "Chennai, India  |  Dubai, UAE  |  Supporting businesses across international markets",
},

  {
    type: "image",
    src: hero1,
    mobileSrc: hero1Mobile,

    eyebrow: "Cyber Security",
    title: "Trusted Cyber Security & Compliance Expertise",
    sub: "VAPT, ISO 27001 ISMS Implementation, SOC 2 Readiness, TISAX and Enterprise Cyber Security Solutions.",
    button: "Cyber Security Courses",
link: "/services/iso-27001",
  },

  {
    type: "image",
    src: hero2,
    mobileSrc: hero2Mobile,

    eyebrow: "Industry-Ready Training",
    title: "Our Trainings",
    sub: "Hands-on programs in Ethical Hacking, Bug Bounty, CCNA, Python, Java and Penetration Testing — by industry professionals.",
    button: "View Trainings",
link: "/courses/ethical-hacking",
  },

  {
    type: "image",
    src: hero3,
    mobileSrc: hero3Mobile,

    eyebrow: "ISO Certification",
    title: "Global ISO Consulting & Audit Services",
    sub: "Expert ISO implementation, certification guidance, internal audits and compliance solutions for every business.",
    button: " More About Us",
link: "/about",
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [mounted, setMounted] = useState(false);

  const isMobile = useMediaQuery({ maxWidth: 767 });
  const shouldAnimate = mounted && !isMobile;

  // const orderedSlides = isMobile
  //   ? [slides[1], slides[0], slides[2], slides[3]]
  //   : slides;
  const orderedSlides = isMobile
  ? [slides[0], slides[1], slides[2], slides[3]]
  : slides;

 useEffect(() => {
  setMounted(true);
  setCurrent(0);

  const timer = setInterval(() => {
    setCurrent((prev) => (prev + 1) % orderedSlides.length);
  }, 5000);

  return () => clearInterval(timer);
}, [isMobile]);

  return (
    // <section className="relative h-screen w-full overflow-hidden">
    <section className="relative min-h-[100svh] h-[100svh] w-full overflow-hidden md:h-screen">
      {/* {slides.map((slide, index) => ( */}
      {orderedSlides.map((slide, index) => (
       
<div
  key={index}
  className={`absolute inset-0 transition-opacity duration-700 ${
    current === index
      ? "opacity-100 z-20"
      : "opacity-0 z-10 pointer-events-none"
  }`}
>
      
         {/* <img
  src={slide.src}
  alt=""
  className={`block h-full w-full object-cover ${
    current === index ? "animate-zoom" : ""
  }`}
/> */}
<picture>
  <source
    media="(max-width: 767px)"
    srcSet={slide.mobileSrc.src}
  />
  <img
    src={slide.src.src}
    alt=""
    className={`block h-full w-full object-cover ${
      current === index ? "animate-zoom" : ""
    }`}
  />
</picture>

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/45"></div>

          {/* Text */}
          {/* <div className="absolute left-[8%] top-1/2 -translate-y-1/2 z-30 max-w-4xl text-white"> */}
         {/* <div className="absolute left-[7%] top-[60%] -translate-y-1/2 z-30 max-w-2xl text-white"> */}
         {/* <div 
         className="absolute left-[7%] top-[58%] -translate-y-1/2 z-30 max-w-4xl text-white"
         > */}
         <div
  className="
    absolute
    left-[7%]
    lg:left-[7%]
    top-[54%]
    lg:top-[58%]
    -translate-y-1/2
    z-30
    max-w-[88%]
    lg:max-w-4xl
    text-white
  "
>
           {/* <span className="border border-yellow-500 rounded-full px-5 py-2 text-sm tracking-[4px] uppercase">
  {slide.eyebrow}
</span> */}
<motion.span
  initial={shouldAnimate ? { opacity: 0, y: 25 } : false}
  // animate={
  //   isMobile
  //     ? {}
  //     : current === index
  //     ? { opacity: 1, y: 0 }
  //     : { opacity: 0, y: 25 }
  // }
  animate={
  !shouldAnimate
    ? {}
    : current === index
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 25 }
}
  transition={{
    duration: 0.6,
    delay: 0.2,
  }}
  // className="inline-flex items-center gap-2 rounded-full border border-[#D8A23A]/70 px-4 py-1.5 text-xs tracking-[0.28em] uppercase text-[#D8A23A]"
  // className="inline-flex items-center gap-2 rounded-full border border-[#D8A23A]/70 bg-[#D8A23A]/10 px-5 py-2 text-xs tracking-[0.28em] uppercase text-[#D8A23A] backdrop-blur-[2px]"
  className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-gradient-to-r from-white/35 via-white/18 to-gray-400/10 px-5 py-2 text-xs tracking-[0.28em] uppercase text-white backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_8px_24px_rgba(0,0,0,0.2)]"
>
  ★ <span>{slide.eyebrow}</span>
</motion.span>
{/* //   className="inline-block border border-yellow-500 rounded-full px-5 py-2 text-sm tracking-[4px] uppercase"
// className="inline-block border border-yellow-500 rounded-full px-6 py-3 text-base tracking-[5px] uppercase"
className="inline-flex items-center gap-2 rounded-full border border-[#D8A23A]/70 px-4 py-1.5 text-xs tracking-[0.28em] uppercase text-[#D8A23A]" */}


<motion.h1
  initial={shouldAnimate ? { opacity: 0, y: 40 } : false}
  animate={
  !shouldAnimate
    ? {}
    : current === index
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 40 }
}
  transition={{
    duration: 0.8,
    delay: 0.35,
    ease: "easeOut",
  }}
//   className={`mt-5 font-light leading-[1.08]
className={`mt-5 font-semibold leading-[1.08]
    ${
      slide.type === "video"
        ? "max-w-3xl text-[30px] lg:text-[40px]"
        : slide.title === "Our Trainings"
        ? "max-w-2xl text-[30px] lg:text-[40px]"
        // : "max-w-3xl text-[42px] lg:text-[52px]"
      : "max-w-3xl text-[24px] sm:text-[28px] lg:text-[38px]"
    }`}
  style={{
    fontFamily: "Copperplate, 'Copperplate Gothic Light', serif",
  }}
>
  {slide.title}
</motion.h1>
 <motion.p
  initial={shouldAnimate ? { opacity: 0, y: 30 } : false}
 animate={
  !shouldAnimate
    ? {}
    : current === index
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 30 }
}
  transition={{
    duration: 0.8,
    delay: 0.55,
    ease: "easeOut",
  }}
  // className="mt-6 max-w-xl text-[18px] lg:text-[20px] leading-9 text-white/85"
  className="mt-4 max-w-xl text-[13px] sm:text-[14px] lg:text-[16px] leading-6 lg:leading-7 text-white/85"
  style={{
    fontFamily: "'Playfair Display', serif",
  }}
>
  {slide.sub}
</motion.p>
{/* 
{slide.badges && (
  <div className="mt-5 flex flex-wrap gap-3">
    {slide.badges.map((badge) => (
      <span
        key={badge}
        className="rounded-full border border-white/70 px-4 py-2 text-sm font-semibold text-white"
      >
        {badge}
      </span>
    ))}
  </div>
)} */}
{slide.badges && (
  <div className="mt-5 flex flex-wrap gap-3">
    {slide.badges.map((badge) => (
      <Link
        key={badge.name}
        href={badge.link}
        className="rounded-full border border-white/70 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#ffb900] hover:border-[#ffb900] hover:text-black"
      >
        {badge.name}
      </Link>
    ))}
  </div>
)}

{slide.location && (
  <p className="mt-5 text-sm text-white/90">
    <span className="mr-2">📍</span>
    {slide.location}
  </p>
)}

            {/* <button 
           className="mt-10 rounded-full bg-[#d89d2d] px-8 py-3 text-[18px] font-semibold text-black transition hover:scale-105">
  {slide.button} →
</button> */}
<Link
  // to={slide.link}
  href={slide.link}
  // className="mt-10 inline-flex items-center rounded-full bg-[#d89d2d] px-8 py-3 font-semibold text-black transition hover:scale-105"
  className="mt-8 inline-flex items-center rounded-full bg-[#d89d2d] px-6 py-3 lg:px-8 lg:py-3 text-[15px] lg:text-base font-semibold text-black transition hover:scale-105"
>
  {slide.button} →
</Link>
          </div>
        </div>
      ))}
    </section>
  );
}
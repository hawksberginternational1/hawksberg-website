"use client";

import Link from "next/link";
import Layout from "@/components/Layout";
import AboutSection from "@/components/AboutSection";
import ctaImage from "@/assets/cta-office.webp"; // <-- unga image name
import isoConsultantImg from "@/assets/iso-consultant.webp";
// import ValuesStrip from "@/components/ValuesStrip";
// import Testimonials from "@/components/Testimonials";
// import Clients from "@/components/Clients";
import EnquiryForm from "@/components/EnquiryForm";
// import CompanyExperience from "@/components/CompanyExperience";
// import Hero from "@/components/Hero";
import { lazy, Suspense, useEffect, useState } from "react";
import hero1 from "@/assets/hero1.webp";   // change to your image
import hero2 from "@/assets/hero2.webp";   // change to your image
import hero3 from "@/assets/hero3.webp";
import { motion, AnimatePresence } from "framer-motion";
import { useMediaQuery } from "react-responsive";
import heros from "@/assets/heros.webp";

import hero1Mobile from "@/assets/hero1Mobile.webp";
import hero2Mobile from "@/assets/hero2Mobile.webp";
import hero3Mobile from "@/assets/hero3Mobile.webp";
import herosMobile from "@/assets/herosMobile.webp";
import { serviceMeta as ISO9001 } from "@/app/services/iso-9001/page";
import { serviceMeta as ISO14001 } from "@/app/services/iso-14001/page";
import { serviceMeta as ISO45001 } from "@/app/services/iso-45001/page";
import { serviceMeta as ISO50001 } from "@/app/services/iso-50001/page";
import { serviceMeta as IATF16949 } from "@/app/services/iatf-16949/page";
import { serviceMeta as TISAX } from "@/app/services/tisax-certification-Chennai/page";
// import { serviceMeta as ISO27001 } from "@/app/services/iso-27001/page";
import { serviceMeta as DPDP } from "@/app/services/dpdp/page";

import { isoCertificationTrainingImg } from "@/data/site";
import useReveal from "@/hooks/useReveal";

// =====================================================
// TRAINING IMAGES
// =====================================================

// import ethicalHackingImg from "@/assets/trainings/ethical-hacking.webp";
// import ccnaImg from "@/assets/trainings/ccna.webp";
// import pythonImg from "@/assets/trainings/python.webp";
// import bugBountyImg from "@/assets/trainings/bug-bounty.webp";
// import javaImg from "@/assets/trainings/java.webp";
// import ccnpImg from "@/assets/trainings/ccnp.webp";
// import penetrationTestingImg from "@/assets/trainings/penetration-testing.webp";
import iso9001Img from "@/assets/trainings/iso-9001.webp";
import iso14001Img from "@/assets/trainings/iso-14001.webp";
import iso45001Img from "@/assets/trainings/iso-45001.webp";
import iso27001Img from "@/assets/trainings/iso-27001.webp";
import iso22000Img from "@/assets/trainings/iso-22000.webp";
import iso50001Img from "@/assets/trainings/iso-50001.webp";

// =====================================================
// TRAINING GRID DATA
// IMPORTANT:
// This is intentionally kept here.
// No dependency on site.js.
// =====================================================

// const trainingCards = [
//   {
//     slug: "ethical-hacking",
//     title: "Ethical Hacking Training",
//     image: ethicalHackingImg,
//   },
//   {
//     slug: "bug-bounty",
//     title: "Bug Bounty Training",
//     image: bugBountyImg,
//   },
//   {
//     slug: "ccna",
//     title: "CCNA - Cisco Certified Network Associate",
//     image: ccnaImg,
//   },
//   {
//     slug: "python-programming",
//     title: "Python Programming",
//     image: pythonImg,
//   },
//   {
//     slug: "ccnp",
//     title: "CCNP - Cisco Certified Network Professional",
//     image: ccnpImg,
//   },
//   {
//     slug: "penetration-testing",
//     title: "Penetration Testing",
//     image: penetrationTestingImg,
//   },
//   {
//     slug: "java-programming",
//     title: "Java Programming",
//     image: javaImg,
//   },
// ];

const trainingCards = [
  {
    slug: "iso-9001-lead-auditor",
    title: "ISO 9001 Lead Auditor Training",
    image: iso9001Img,
  },
  {
    slug: "iso-14001-lead-auditor",
    title: "ISO 14001 Lead Auditor Training",
    image: iso14001Img,
  },
  {
    slug: "iso-45001-lead-auditor",
    title: "ISO 45001 Lead Auditor Training",
    image: iso45001Img,
  },
  {
    slug: "iso-27001-lead-auditor",
    title: "ISO 27001 Lead Auditor Training",
    image: iso27001Img,
  },
  {
    slug: "iso-22000-lead-auditor",
    title: "ISO 22000 Lead Auditor Training",
    image: iso22000Img,
  },
  {
    slug: "iso-50001-lead-auditor",
    title: "ISO 50001 Lead Auditor Training",
    image: iso50001Img,
  },
];
// =====================================================
// TRAINING CARD
// =====================================================

function TrainingCard({ training, index }) {
  const [ref, shown] = useReveal();

  return (
    <Link
      ref={ref}
    
      // href={`/courses/${training.slug}`}
      href={`/iso-training/${training.slug}`}
      style={{
        transitionDelay: `${(index % 3) * 90}ms`,
      }}
      className={`group relative block aspect-[4/3] overflow-hidden rounded-xl shadow-elegant reveal-on-scroll ${
        shown ? "is-visible" : ""
      }`}
    >
      {/* Image */}
     <img
  src={training.image.src}
  alt={training.title}
  loading="lazy"
  decoding="async"
  width={1024}
  height={768}
  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
/>

      {/* Dark gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

      {/* Course title */}
      <div className="absolute inset-x-0 bottom-0 p-5 transition-transform duration-500 group-hover:-translate-y-1">
        <h3 className="text-sm font-semibold text-white drop-shadow">
          {training.title}
        </h3>
      </div>
    </Link>
  );
}

// =====================================================
// TRAINING GRID
// =====================================================

function ServiceCard({ s, index }) {
  const [ref, shown] = useReveal();

  return (
    <Link
      ref={ref}
      // to={s.to}
      href={s.to}
      style={{
        transitionDelay: `${(index % 3) * 90}ms`,
      }}
      className={`group relative block aspect-[4/3] overflow-hidden rounded-xl shadow-elegant reveal-on-scroll ${
        shown ? "is-visible" : ""
      }`}
    >
      {/* Service Image */}
      {/* <img
        src={s.image}
        alt={`${s.code || s.label}`}
        loading="lazy"
        width={1024}
        height={768}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      /> */}

   <img 
  src={s.image.src} 
  alt={s.code || s.label} 
  loading="lazy" 
  decoding="async" 
  width={1024} 
  height={768} 
  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
/>

      {/* Dark Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

      {/* Service Name */}
      <div className="absolute inset-x-0 bottom-0 p-5 transition-transform duration-500 group-hover:-translate-y-1">
        <h3 className="text-sm leading-relaxed text-white drop-shadow-lg">
          <span
            style={{
              fontFamily: "Calibri",
            }}
          >
            {s.label}
          </span>
        </h3>
      </div>
    </Link>
  );
}

/*
|--------------------------------------------------------------------------
| IMPORTANT:
| This order exactly matches your reference image.
|--------------------------------------------------------------------------
*/

const services = [
  // Row 1
  ISO9001,
  ISO14001,
  ISO45001,

  // Row 2
  ISO50001,
  IATF16949,
  TISAX,

  // Row 3
  // ISO27001,
  DPDP,
];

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

const ValuesStrip = lazy(() => import("@/components/ValuesStrip"));
const Clients = lazy(() => import("@/components/Clients"));
// const HomeClients = lazy(() => import("@/components/HomeClients"));

const items = [
  {
    company: "RABWIN INDUSTRIES PRIVATE LIMITED",
    quote:
      "Hawksberg delivered professional, timely service with exceptional expertise and responsiveness throughout our engagement. Their practical recommendations and attention to detail strengthened our management systems and compliance. We confidently recommend Hawksberg for reliable certification, auditing, and management system consulting services.",
    name: "Mr. A.V. Arulprakasam",
    role: "Management Representative",
  },
  {
    company: "DATAMINFO LTD T/A MAVARICK",
    quote:
      "We are highly satisfied with the professional services delivered by Hawksberg for the Information Security Management System covering Analytical Software for Manufacturing Productivity Management, Energy Management, and Carbon Reporting. Their team demonstrated strong technical expertise, professionalism, and a thorough understanding of our business and compliance requirements. The engagement was managed efficiently, with practical recommendations that strengthened our management system and information security controls. We appreciate their commitment to quality and would confidently recommend their services to organizations seeking reliable certification and compliance support.",
    name: "Ms. Riya Parikh",
    role: "Authorized Client Representative",
  },
  {
  // company: "MINISTRY OF INTERIOR – SECURITY PRINTING PRESS",
  company: "SECURITY PRINTING PRESS",
  quote:
    "Your team showed great dedication, a positive attitude and a strong grasp of the project requirements. Working with your team was a pleasant experience.",
  name: "Mr. Syed Sakubar Malungu",
},
{
  company: "LE MÉRIDIEN GURGAON, DELHI NCR",
  quote:
    "We, Le Méridien Gurgaon, Delhi NCR, are pleased with the professional services provided by Hawksberg International Certification for our ISO 14001:2015 Environmental Management System. Hawksberg supported us in conducting Internal Audits, facilitating Management Review Meetings (MRM), and providing guidance for the effective closure of External Audit Nonconformities (NCs). Their team demonstrated good technical knowledge, professionalism, and timely support throughout the engagement. The services provided helped us strengthen our environmental management system, ensure compliance with ISO 14001:2015 requirements, and support our continual improvement initiatives. We appreciate their valuable support and look forward to continuing our association with Hawksberg International Certification.",
  name: "Mr. Kamlesh Singh",
  role: "DOE",
},
];

export default function HomePage() {
  const [headRef, headShown] = useReveal();
  const [trainingHeadRef, trainingHeadShown] = useReveal();
  const [experienceHeadRef, experienceHeadShown] = useReveal();
  const [imgRef, imgShown] = useReveal();
  const [textRef, textShown] = useReveal();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % items.length);
    }, 7000);

    return () => clearInterval(timer);
  }, []);

  const activeItem = items[activeIndex];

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
    <Layout>
      {/* <Hero /> */}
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
    <section className="py-20">
      {/* Heading */}
      <div
        ref={headRef}
        className={`mx-auto max-w-2xl text-center reveal-on-scroll ${
          headShown ? "is-visible" : ""
        }`}
      >
        <h2 className="text-5xl font-normal tracking-tight text-slate-900 md:text-6xl">
          Our Services
        </h2>

        <div className="mx-auto mt-5 gold-divider" />
      </div>

      {/* Services Grid */}
      <div className="mx-auto mt-16 grid max-w-[1536px] gap-6 px-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <ServiceCard
            key={s.slug}
            s={s}
            index={i}
          />
        ))}
      </div>
    </section>
      {/* <AboutSection /> */}
      <section className="container-x py-20 lg:py-24">
  <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

    {/* Existing About Image - Keep Same */}
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-1 shadow-elegant">
      <div className="relative h-[620px] overflow-hidden rounded-xl lg:h-[770px]">
        <img
          src={isoConsultantImg.src}
          alt="ISO Consultant"
          loading="eager"
          decoding="async"
          width={1024}
          height={1280}
          className="h-full w-full object-cover object-center transition-transform duration-[1200ms] hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-8 text-white">
          <span className="text-xs uppercase tracking-[0.3em] text-gold">
            Established expertise
          </span>

          <p className="mt-3 max-w-sm text-sm text-white/80">
            Global reach, local service — from Chennai to clients worldwide.
          </p>
        </div>
      </div>
    </div>

    {/* Updated About Content */}
    <div className="flex flex-col justify-center">

      <h2 className="mt-3 font-display text-3xl leading-tight md:text-5xl">
        About Hawksberg International
      </h2>

      <h3 className="mt-4 text-xl font-semibold text-gold md:text-2xl">
        Your Partner in ISO & Compliance Excellence
      </h3>

      <p className="mt-5 text-muted-foreground leading-7">
        Hawksberg International is a professional ISO consultancy and business
        compliance service provider, supporting organisations in implementing
        internationally recognised management systems and strengthening their
        operational performance.
      </p>

      <p className="mt-4 text-muted-foreground leading-7">
        We provide expert consultancy in ISO 9001, ISO 14001, ISO 45001,
        ISO 27001, IATF 16949 and other management system standards.
      </p>

      <p className="mt-4 text-muted-foreground leading-7">
        Our services include gap assessments, documentation, implementation
        support, internal audits and certification readiness.
      </p>

      {/* Existing Statistics - Keep Same */}
      <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-4">
        {[
          { value: "10+", label: "Years of combined expertise" },
          { value: "500+", label: "Projects delivered" },
          { value: "20+", label: "Countries served" },
          { value: "98%", label: "Client retention" },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-lg border border-border bg-card p-4 text-center hover-lift"
          >
            <p className="font-display text-3xl text-gold">{s.value}</p>
            <p className="mt-1 text-[11px] uppercase tracking-widest text-muted-foreground">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-4">
        <Link href="/contact" className="btn-primary">
          Talk to an Expert
        </Link>
      </div>

    </div>
  </div>
</section>
    
<Suspense fallback={<div className="h-32" />}>
  <ValuesStrip />
</Suspense>

    <section className="bg-muted/40 py-20">
      <div className="container-x">
        {/* Section heading */}
        <div
          ref={trainingHeadRef}
          className={`mx-auto max-w-2xl text-center reveal-on-scroll ${
            trainingHeadShown ? "is-visible" : ""
          }`}
        >
          <h2 className="font-display text-4xl md:text-5xl">
            Our Training
          </h2>

          <div className="mx-auto mt-4 gold-divider" />
        </div>

        {/* Training cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trainingCards.map((training, index) => (
            <TrainingCard
              key={training.slug}
              training={training}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>

<Suspense fallback={<div className="h-32" />}>
  <Clients />
</Suspense>

<Suspense fallback={<div className="h-32" />}>
    <section className="container-x bg-brand py-10 md:py-12">

      {/* Heading */}
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white">
          Client Testimonials
        </p>

        <h2 className="mt-2 font-display text-3xl text-white md:text-4xl">
          What our clients say
        </h2>

        <div className="mx-auto mt-3 gold-divider" />

        <p className="mt-3 text-sm text-white">
          Trusted feedback from organizations we have worked with.
        </p>
      </div>

      {/* Compact Testimonial Card */}
      <div className="mx-auto mt-7 max-w-3xl">

        <div
          key={activeIndex}
          className="overflow-hidden rounded-xl bg-white shadow-[0_12px_30px_rgba(0,0,0,0.22)] transition-all duration-500 hover:-translate-y-0.5"
        >
          <div className="h-1 w-full bg-white" />

          <div className="px-5 py-6 sm:px-8 sm:py-7 md:px-10">

            {/* Company */}
            <div className="text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                Client Organization
              </p>

              <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-black sm:text-2xl">
                {activeItem.company}
              </h3>
            </div>

            <div className="my-5 h-px bg-slate-200" />

            {/* Feedback */}
            <div>
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-black">
                Client Feedback
              </p>

              <div className="flex items-start gap-2">
                <span className="font-display text-3xl leading-none text-gold">
                  “
                </span>

                <p className="min-w-0 flex-1 text-sm leading-7 text-black sm:text-[15px]">
                  {activeItem.quote}
                </p>
              </div>
            </div>

            {/* Feedback By */}
            <div className="mt-5 flex flex-col gap-2 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-gold">
                  Feedback By
                </p>

                <p className="mt-1 text-base font-semibold text-black">
                  {activeItem.name}
                </p>

                <p className="text-xs text-black">
                  {activeItem.role}
                </p>
              </div>

              {/* <p className="text-[10px] font-medium uppercase tracking-wider text-white">
                Hawksberg International Certification
              </p> */}
            </div>

          </div>
        </div>

        {/* Navigation */}
        <div className="mt-5 flex justify-center gap-2">
          {items.map((item, index) => (
            <button
              key={item.company}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View testimonial ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-8 bg-gold"
                  : "w-2.5 bg-slate-300 hover:bg-gold/60"
              }`}
            />
          ))}
        </div>

        <p className="mt-2 text-center text-[10px] text-muted-foreground">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(items.length).padStart(2, "0")}
        </p>

      </div>
    </section>
</Suspense>

<Suspense fallback={<div className="h-32" />}>
    <section className="container-x py-20">
      <div
        ref={experienceHeadRef}
        className={`mx-auto max-w-3xl text-center reveal-on-scroll ${experienceHeadShown ? "is-visible" : ""}`}
      >
        <h2 className="font-display text-3xl uppercase tracking-wider md:text-4xl">
          Company Experience and Capabilities
        </h2>
        <div className="mx-auto mt-4 gold-divider" />
        <p className="mt-5 text-sm text-muted-foreground">
          The specialising work of our experts in ISO Consulting has already been
          furnished as a benchmark in the field and below are some more details
          to add to them.
        </p>
      </div>

      <div className="mt-14 grid items-start gap-12 lg:grid-cols-2">
        <div
          ref={imgRef}
          className={`overflow-hidden rounded-xl shadow-elegant reveal-on-scroll reveal-left ${imgShown ? "is-visible" : ""}`}
        >
        <img 
  src={isoCertificationTrainingImg.src} 
  alt="ISO Certification Training" 
  loading="lazy" 
  decoding="async"
  width={1280} 
  height={960} 
  className="h-full w-full object-cover transition-transform duration-[1200ms] hover:scale-110" 
/>
        </div>

        <div
          ref={textRef}
          className={`reveal-on-scroll reveal-right ${textShown ? "is-visible" : ""}`}
        >
          <h3 className="font-display text-3xl text-foreground">Our Experience</h3>
          <div className="mt-3 h-[2px] w-16 bg-gold" />
          <div className="mt-6 space-y-5 text-sm leading-relaxed text-muted-foreground">
            <p>
             Hawksberg International's expert team has almost four decades of
             rich experience in helping our clients by providing an absolute 
             suite of ISO consultancy and training services.
            </p>
            <p>
              Our unique way of approaching problems comes from the efforts we
              have taken to reach global goals while meeting local needs.
              Hawksberg achieves this uniqueness by delivering the type of
              services that are superior to its competitors and having the
              opportunity to associate with the world's major established and
              emerging markets.
            </p>
            <p>
              From anywhere in the world, you can easily access our network to
              receive exceptional ISO consultancy and training from local staff
              with local knowledge, making it easier for organisations who are
              trying to manage operations in remote areas.
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className="relative pt-10 pb-0 bg-white">
      {/* <div className="relative overflow-hidden rounded-[28px] md:rounded-[36px] h-[360px] md:h-[520px]"> */}
      <div className="relative overflow-hidden w-full h-[360px] md:h-[450px]">
        {/* Background */}
        <img 
  src={ctaImage.src}
  alt="Hawksberg International"
  className="absolute inset-0 h-full w-full object-cover"
/>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/45" />

        {/* Content */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-6">
          <h2
           className="max-w-4xl text-white font-semibold
           text-[28px] md:text-[42px] lg:text-[48px]
           leading-[1.2]"
            style={{
              fontFamily:
                "Copperplate, 'Copperplate Gothic Light', serif",
            }}
          >
            Accelerate Your Technology Journey
            <br />
            With Hawksberg International
          </h2>

          {/* <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-full
                       bg-[#0F7A83]
                       hover:bg-[#0b6971]
                       px-8 py-4
                       text-white
                       font-semibold
                       transition-all duration-300
                       hover:scale-105"
          >
            CONNECT WITH US
            <span className="text-xl">→</span>
          </Link> */}
        </div>
      </div>
    </section>
</Suspense>
      {/* <section className="container-x py-20">
        <EnquiryForm />
      </section> */}
      <section className="container-x pt-16 pb-0">
  <EnquiryForm />
</section>
    </Layout>
  );
}

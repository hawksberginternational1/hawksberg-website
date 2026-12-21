
"use client";

import { useEffect, useState } from "react";
import dpdpImage from "@/assets/services/dpdp.webp";
import freeDemoBanner from "@/assets/images/free-demo-banner.webp";
import trainingBanner from "@/assets/images/training-sample-banner.webp";
import Image from "next/image";
import GetFreeDemoFloat from "@/components/GetFreeDemoFloat";

const DEADLINE = new Date("2027-05-13T00:00:00+05:30").getTime();

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://hawksberg-backend-production.up.railway.app/api";

// Add the verified company contact details here.
const PHONE_NUMBER = "";
const WHATSAPP_NUMBER = "";

function Countdown() {
  const [days, setDays] = useState(null);

  useEffect(() => {
    const update = () => {
      setDays(
        Math.max(
          0,
          Math.ceil((DEADLINE - Date.now()) / (1000 * 60 * 60 * 24))
        )
      );
    };

    update();
    const timer = setInterval(update, 60000);

    return () => clearInterval(timer);
  }, []);

  if (days === null) return null;

  if (days === 0) {
    return (
      <span>
        DPDP is now in force. Is your business compliant?
      </span>
    );
  }

  return (
    <span>
      Days left to 13 May 2027:{" "}
      <strong className="text-xl">{days}</strong>
    </span>
  );
}

const services = [
  {
    title: "Data mapping and gap assessment",
    description: "Find what data you hold and where the gaps are.",
  },
  {
    title: "Policies and notices",
    description: "Privacy notice, consent forms, retention rules.",
  },
  {
    title: "Vendor review",
    description: "Check contracts with anyone who handles your data.",
  },
  {
    title: "Security controls",
    description: "Access control, encryption and logging advice.",
  },
  {
    title: "Breach readiness",
    description: "Response plan and a practice drill.",
  },
  {
    title: "Staff training",
    description: "Short sessions your team can follow.",
  },
];

const roadmap = [
  ["Weeks 1 to 2", "Map data and find gaps"],
  ["Weeks 3 to 6", "Policies, notices and consent"],
  ["Weeks 7 to 10", "Vendors and security controls"],
  ["Weeks 11 to 13", "Staff training and breach drill"],
];

const faqs = [
  {
    question: "Does DPDP apply to small businesses?",
    answer:
      "It applies to organisations that process digital personal data. Some requirements can differ by type of organisation, so we assess your situation first.",
  },
  {
    question: "How long does implementation take?",
    answer:
      "Many small businesses can cover the main work in about 90 days. The actual timeline depends on your organisation, its size and existing processes.",
  },
  {
    question: "Do you work outside Chennai?",
    answer:
      "Yes. We serve clients across India through online sessions and visits where needed.",
  },
  {
    question: "Can ISO 27001 help?",
    answer:
      "Yes. Many ISO 27001 controls support DPDP security safeguards.",
  },
];

// function EnquiryForm() {
//   const [sending, setSending] = useState(false);
//   const [success, setSuccess] = useState(false);
//   const [error, setError] = useState("");

//   async function handleSubmit(e) {
//     e.preventDefault();

//     const form = e.currentTarget;
//     const data = new FormData(form);

//     const payload = {
//       name: data.get("name"),
//       phone: data.get("phone"),
//       email: null,
//       subject: data.get("businessType"),
//       message: data.get("message"),
//       source_page: "dpdp-consulting-chennai",
//     };

//     setSending(true);
//     setError("");
//     setSuccess(false);

//     try {
//       const response = await fetch(`${API_URL}/enquiries/`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//       });

//       const result = await response.json();

//       if (!response.ok) {
//         throw new Error(
//           result.detail || "Unable to submit your enquiry."
//         );
//       }

//       form.reset();
//       window.location.href = "/dpdp-thank-you";
//     } catch (err) {
//       setError(err.message || "Something went wrong. Please try again.");
//     } finally {
//       setSending(false);
//     }
//   }

//   return (
//     <form onSubmit={handleSubmit} className="space-y-5">
//       <div>
//         <label htmlFor="dpdp-name" className="mb-2 block text-sm font-semibold">
//           Name *
//         </label>
//         <input
//           id="dpdp-name"
//           name="name"
//           type="text"
//           required
//           placeholder="Enter your name"
//           className="input"
//         />
//       </div>

//       <div>
//         <label htmlFor="dpdp-phone" className="mb-2 block text-sm font-semibold">
//           Phone *
//         </label>
//         <input
//           id="dpdp-phone"
//           name="phone"
//           type="tel"
//           required
//           pattern="[0-9+\s()-]{8,20}"
//           placeholder="Enter your phone number"
//           className="input"
//         />
//       </div>

//       <div>
//         <label
//           htmlFor="dpdp-business"
//           className="mb-2 block text-sm font-semibold"
//         >
//           Business type *
//         </label>
//         <select
//           id="dpdp-business"
//           name="businessType"
//           required
//           defaultValue=""
//           className="input"
//         >
//           <option value="" disabled>
//             Select business type
//           </option>
//           <option value="IT and Software">IT and Software</option>
//           <option value="Manufacturing">Manufacturing</option>
//           <option value="Education">Education</option>
//           <option value="Healthcare">Healthcare</option>
//           <option value="Finance">Finance</option>
//           <option value="E-commerce">E-commerce</option>
//           <option value="HR and Services">HR and Services</option>
//           <option value="Other">Other</option>
//         </select>
//       </div>

//       <div>
//         <label
//           htmlFor="dpdp-message"
//           className="mb-2 block text-sm font-semibold"
//         >
//           Message
//         </label>
//         <textarea
//           id="dpdp-message"
//           name="message"
//           rows={4}
//           placeholder="Tell us about your DPDP requirements"
//           className="input"
//         />
//       </div>

//       {error && (
//         <p role="alert" className="text-sm text-red-300">
//           {error}
//         </p>
//       )}

//       <button
//         type="submit"
//         disabled={sending}
//         className="min-h-12 w-full rounded-lg bg-[#f2a900] px-6 py-3 font-bold text-[#071b35] transition hover:bg-[#d99100] disabled:opacity-60"
//       >
//         {sending ? "Submitting..." : "Request my free DPDP call"}
//       </button>
//     </form>
//   );
// }

function EnquiryForm() {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

   const payload = {
  name: data.get("name"),
  phone: data.get("phone"),
  business_type: "DPDP",
};

    setSending(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/dpdp-enquiries/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.detail || "Unable to submit your enquiry."
        );
      }

      form.reset();
      window.location.href = "/dpdp-thank-you";
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  }

  const fieldClass =
    "block w-full min-h-[48px] rounded-lg border border-[#34506f] bg-[#172f4d] px-4 py-3 text-[15px] text-white placeholder:text-[#aab7c7] shadow-sm outline-none transition-all duration-200 focus:border-[#d99b32] focus:ring-2 focus:ring-[#d99b32]/20";

  return (
    <form onSubmit={handleSubmit} className="space-y-1 dpdp-form">

      {/* Name */}
      <div>
        <label
          htmlFor="dpdp-name"
          className="mb-2 block text-sm font-semibold text-white/80"
        >
          Name *
        </label>

        <input
          id="dpdp-name"
          name="name"
          type="text"
          required
          placeholder="Enter your name"
          className={fieldClass}
        />
      </div>

      {/* Phone */}
      <div>
        <label
          htmlFor="dpdp-phone"
          className="mb-2 block text-sm font-semibold text-white/80"
        >
          Phone *
        </label>

        <input
          id="dpdp-phone"
          name="phone"
          type="tel"
          required
          // pattern="[0-9+\s()-]{8,20}"
          pattern="[0-9]{10}"
          placeholder="Enter your phone number"
          className={fieldClass}
        />
      </div>

      {/* Business Type */}
      {/* <div>
        <label
          htmlFor="dpdp-business"
          className="mb-2 block text-sm font-semibold text-white/80"
        >
          Business type *
        </label>

        <select
          id="dpdp-business"
          name="businessType"
          required
          defaultValue=""
          className={`${fieldClass} cursor-pointer`}
        >
          <option value="" disabled>
            Select business type
          </option>
          <option value="IT and Software">IT and Software</option>
          <option value="Manufacturing">Manufacturing</option>
          <option value="Education">Education</option>
          <option value="Healthcare">Healthcare</option>
          <option value="Finance">Finance</option>
          <option value="E-commerce">E-commerce</option>
          <option value="HR and Services">HR and Services</option>
          <option value="Other">Other</option>
        </select>
      </div> */}
      {/* Business Type */}
<div>
  <label
    htmlFor="dpdp-business"
    className="mb-2 block text-sm font-semibold text-white/80"
  >
    Select *
  </label>

  <select
    id="dpdp-business"
    name="businessType"
    required
    defaultValue="DPDP"
    className={`${fieldClass} cursor-pointer`}
  >
    <option value="DPDP">DPDP</option>
  </select>
</div>

      {/* Message */}
      {/* <div>
        <label
          htmlFor="dpdp-message"
          className="mb-2 block text-sm font-semibold text-white/80"
        >
          Message
        </label>

        <textarea
          id="dpdp-message"
          name="message"
          rows={4}
          placeholder="Tell us about your DPDP requirements"
          className={`${fieldClass} min-h-[120px] resize-y`}
        />
      </div> */}

      {/* Error Message */}
      {error && (
        <p role="alert" className="text-sm text-red-300">
          {error}
        </p>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={sending}
        className="min-h-12 w-full rounded-lg bg-[#f2a900] px-6 py-3 font-bold text-[#071b35] transition hover:bg-[#d99100] disabled:opacity-60"
      >
        {sending ? "Submitting..." : "Request my free DPDP call"}
      </button>

    </form>
  );
}


// export default function DPDPConsultingPage() {
//   return (
export default function DPDPConsultingPage() {
  const [showDemoForm, setShowDemoForm] = useState(false);
    const [demoRequestType, setDemoRequestType] = useState("request_demo");

  return (
    <main className="bg-white text-[#172033]">

      {/* ANNOUNCEMENT BAR */}
      <div className="flex min-h-10 items-center justify-center bg-[#071b35] px-3 py-2 text-center text-xs font-semibold text-white sm:text-sm">
        DPDP readiness starts now — Prepare your business before 13 May 2027.
      </div>

      {/* HERO */}
      <section className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-[#071b35]">
        <img
          src={dpdpImage.src}
          alt="DPDP consulting and data protection"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />

        <div className="absolute inset-0 -z-10 bg-[#071b35]/85" />

        <div className="container-x mx-auto w-full px-5 py-16 md:py-20">
          <div className="max-w-3xl text-white">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#f2a900]">
              Data Protection & Compliance Consulting
            </p>

            <h1 className="mt-5 font-display text-3xl font-bold leading-tight md:text-5xl lg:text-6xl">
              DPDP Consulting in Chennai for Businesses Across India
            </h1>

            <p className="mt-6 text-base leading-8 text-white/85 md:text-lg">
              The core duties of the DPDP Act apply from 13 May 2027.
              Start early, fix gaps calmly and protect your customers'
              trust. We help businesses plan, implement and prove DPDP
              compliance.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#dpdp-enquiry"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#f2a900] px-7 py-3 font-bold text-[#071b35] hover:bg-[#d99100]"
              >
                Book a free DPDP call
              </a>

              {WHATSAPP_NUMBER && (
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white px-7 py-3 font-semibold text-white hover:bg-white hover:text-[#071b35]"
                >
                  WhatsApp us
                </a>
              )}
            </div>

            <div className="mt-8 inline-flex rounded-lg border border-white/20 bg-white/10 px-5 py-3 text-sm text-white backdrop-blur">
              <Countdown />
            </div>
          </div>
        </div>
      </section>

      {/* KEY DPDP DATES AND ENQUIRY FORM — SAME MODEL AS ISO TRAINING PAGE */}
      <section className="bg-background pt-16 pb-16 md:pt-20 md:pb-10">
        <div className="container-x">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
            <div className="min-w-0">
      {/* KEY DPDP DATES */}
      <section className="container-x mx-auto px-5 py-16 md:py-20">
        <h2 className="font-display text-3xl font-bold md:text-4xl">
          Key DPDP dates
        </h2>

        <div className="mt-10 space-y-8 border-l-2 border-[#0f7a83] pl-7">
          <div className="relative">
            <span className="absolute -left-[34px] top-1 h-4 w-4 rounded-full bg-[#0f7a83]" />
            <h3 className="text-xl font-bold">November 2025</h3>
            <p className="mt-2 text-[#596779]">
              DPDP Rules 2025 notified
            </p>
          </div>

          <div className="relative">
            <span className="absolute -left-[34px] top-1 h-4 w-4 rounded-full bg-[#0f7a83]" />
            <h3 className="text-xl font-bold">13 November 2026</h3>
            <p className="mt-2 text-[#596779]">
              Consent manager provisions in force
            </p>
          </div>

          <div className="relative">
            <span className="absolute -left-[34px] top-1 h-4 w-4 rounded-full bg-[#f2a900]" />
            <h3 className="text-xl font-bold">13 May 2027</h3>
            <p className="mt-2 text-[#596779]">
              Core duties apply, including privacy notices, security
              safeguards, breach notification and individual rights.
            </p>
          </div>
        </div>
      </section>

            </div>

            {/* NAVY ENQUIRY FORM PANEL */}
            <div className="rounded-2xl bg-[#071b35] p-6 text-white shadow-xl md:p-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#d9a441]">
                Get in touch
              </p>
              <h2 className="mb-6 font-display text-3xl font-semibold leading-tight text-white">
                Request my free DPDP call
              </h2>
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* BUSINESS AFFECTED */}
      {/* <section className="bg-[#f3f7fa] py-16 md:py-20">
        <div className="container-x mx-auto px-5">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Is your business affected?
          </h2>

          <p className="mt-5 max-w-4xl leading-8 text-[#596779]">
            If you collect or use digital personal data of customers,
            students, patients or employees, the Act is likely to apply
            to you. This includes e-commerce, education, healthcare, IT,
            finance and HR businesses.
          </p>
        </div>
      </section> */}

      {/* BUSINESS AFFECTED */}
      <section className="bg-[#f3f7fa] py-16 md:py-20">
        <div className="container-x mx-auto grid items-center gap-10 px-5 lg:grid-cols-2">

          {/* LEFT CONTENT */}
          <div>
            <h2 className="font-display text-3xl font-bold md:text-4xl">
              Is your business affected?
            </h2>

            <p className="mt-5 max-w-4xl leading-8 text-[#596779]">
              If you collect or use digital personal data of customers,
              students, patients or employees, the Act is likely to apply
              to you. This includes e-commerce, education, healthcare, IT,
              finance and HR businesses.
            </p>
          </div>

          {/* RIGHT SIDE IMAGE */}
          {/* <div className="flex justify-center lg:justify-end">
            <Image
              src={freeDemoBanner}
              alt="Interested in a Demo - Hawksberg International"
              className="h-auto w-full max-w-[520px] object-contain"
              priority
            />
          </div> */}
          {/* <div className="flex justify-center lg:justify-end">
  <button
    type="button"
    onClick={() => setShowDemoForm(true)}
    className="w-full max-w-[520px] cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
  >
    <Image
      src={freeDemoBanner}
      alt="Interested in a Demo - Request a Demo"
      className="h-auto w-full object-contain"
      priority
    />
  </button>
</div> */}

{/* RIGHT SIDE DEMO IMAGE */}
<div className="flex justify-center lg:justify-end">
  <div className="relative w-full max-w-[520px]">
    <Image
      src={freeDemoBanner}
      alt="Interested in a Demo - Hawksberg International"
      className="h-auto w-full object-contain"
      priority
    />

    {/* Only yellow Request a Demo button is clickable */}
    <button
      type="button"
      // onClick={() => setShowDemoForm(true)}
      onClick={() => {
  setDemoRequestType("request_demo");
  setShowDemoForm(true);
}}
      aria-label="Request a Demo"
      className="absolute left-[45%] top-[74%] h-[20%] w-[51%] cursor-pointer rounded-full"
    />
  </div>
</div>

        </div>
      </section>


      {/* PENALTIES */}
      {/* <section className="container-x mx-auto px-5 py-16 md:py-20">
        <div className="rounded-2xl border-l-4 border-[#f2a900] bg-[#fff8e8] p-7 md:p-10">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            What happens if you are not ready?
          </h2>

          <p className="mt-5 leading-8 text-[#596779]">
            The Act provides heavy penalties, which can reach ₹250 crore
            for failing to keep reasonable security safeguards [verify
            against the current Act]. A data breach also damages customer
            trust.
          </p>
        </div>
      </section> */}

{/* WHAT HAPPENS IF NOT READY */}
<section className="bg-white py-16 md:py-20">
  <div className="container-x mx-auto grid items-center gap-10 px-5 lg:grid-cols-2">

    {/* LEFT SIDE IMAGE */}
    {/* <div className="flex justify-center lg:justify-start">
      <Image
        src={trainingBanner}
        alt="Experience Our Training - Hawksberg International"
        className="h-auto w-full max-w-[600px] object-contain"
      />
    </div> */}
   


{/* LEFT SIDE TRAINING IMAGE */}
<div className="flex justify-center lg:justify-start">
  <div className="relative w-full max-w-[600px]">
    <Image
      src={trainingBanner}
      alt="Experience Our Training - Download Sample Session"
      className="h-auto w-full object-contain"
    />

    {/* Only Download Sample Session button is clickable */}
    <button
      type="button"
      // onClick={() => setShowDemoForm(true)}
      onClick={() => {
  setDemoRequestType("download_sample_session");
  setShowDemoForm(true);
}}
      aria-label="Download Sample Session"
      className="absolute left-[44%] top-[73%] h-[20%] w-[52%] cursor-pointer rounded-full"
    />
  </div>
</div>


    {/* RIGHT SIDE CONTENT */}
    <div className="rounded-2xl border-l-4 border-[#e9aa00] bg-[#fff9e9] p-8 md:p-10">
      <h2 className="font-display text-3xl font-bold text-[#172033] md:text-4xl">
        What happens if you are not ready?
      </h2>

      <p className="mt-6 leading-8 text-[#596779]">
        The Act provides heavy penalties, which can reach ₹250 crore
        for failing to keep reasonable security safeguards [verify
        against the current Act].
      </p>

      <p className="mt-3 leading-8 text-[#596779]">
        A data breach also damages customer trust.
      </p>
    </div>

  </div>
</section>


      {/* WHAT WE DO */}
      <section className="bg-[#f3f7fa] py-16 md:py-20">
        <div className="container-x mx-auto px-5">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            What we do for you
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <article
                key={service.title}
                className="rounded-xl border border-[#e0e7ed] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <p className="text-2xl font-bold text-[#0f7a83]">
                  0{index + 1}
                </p>

                <h3 className="mt-5 text-xl font-bold">
                  {service.title}
                </h3>

                <p className="mt-3 leading-7 text-[#596779]">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 90-DAY ROADMAP */}
      <section className="container-x mx-auto px-5 py-16 md:py-20">
        <h2 className="font-display text-3xl font-bold md:text-4xl">
          Our 90-day roadmap
        </h2>

        <div className="mt-8 overflow-x-auto rounded-xl border border-[#e0e7ed]">
          <table className="w-full min-w-[480px] border-collapse text-left">
            <thead className="bg-[#071b35] text-white">
              <tr>
                <th className="px-6 py-5">Period</th>
                <th className="px-6 py-5">Work</th>
              </tr>
            </thead>

            <tbody>
              {roadmap.map(([period, work]) => (
                <tr
                  key={period}
                  className="border-t border-[#e0e7ed] even:bg-[#f3f7fa]"
                >
                  <td className="px-6 py-5 font-semibold">{period}</td>
                  <td className="px-6 py-5 text-[#596779]">{work}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* WHY HAWKSBERG */}
      <section className="bg-[#071b35] py-16 text-white md:py-20">
        <div className="container-x mx-auto px-5">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Why Hawksberg International
          </h2>

          <p className="mt-6 max-w-4xl leading-8 text-white/80">
            We are a Chennai based ISO consulting and training company
            serving clients all over India. Because we work on ISO 27001
            and information security, we connect DPDP requirements with
            practical controls. [Add your real experience, client types
            and years.]
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x mx-auto px-5 py-16 md:py-20">
        <h2 className="font-display text-3xl font-bold md:text-4xl">
          Frequently asked questions
        </h2>

        <div className="mt-8 space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-[#e0e7ed] bg-white p-6"
            >
              <summary className="cursor-pointer list-none font-semibold">
                {faq.question}
                <span className="float-right text-xl text-[#0f7a83] group-open:rotate-45">
                  +
                </span>
              </summary>

              <p className="mt-4 leading-7 text-[#596779]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* ENQUIRY INTRODUCTION */}
      <section
        id="dpdp-enquiry"
        className="scroll-mt-28 bg-[#071b35] px-5 py-12 text-white md:py-16"
      >
        <div className="container-x mx-auto">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#f2a900]">
            Free DPDP readiness call
          </p>

          <h2 className="mt-4 font-display text-3xl font-bold md:text-4xl">
            Do not wait for the last month.
          </h2>

          <p className="mt-5 leading-8 text-white/80">
            Book your free DPDP readiness call today.
          </p>

          {PHONE_NUMBER && (
            <p className="mt-5">
              Call{" "}
              <a href={`tel:${PHONE_NUMBER}`} className="font-semibold underline">
                {PHONE_NUMBER}
              </a>
            </p>
          )}

          {WHATSAPP_NUMBER && (
            <p className="mt-3">
              WhatsApp{" "}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline"
              >
                WhatsApp link
              </a>
            </p>
          )}
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="bg-[#f3f7fa] px-5 py-12 text-center">
        <h2 className="font-display text-2xl font-bold md:text-3xl">
          Do not wait for the last month.
        </h2>

        <p className="mt-4 text-[#596779]">
          Book your free DPDP readiness call today.
        </p>

        <a
          href="#dpdp-enquiry"
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#f2a900] px-7 py-3 font-bold text-[#071b35] hover:bg-[#d99100]"
        >
          Book a free DPDP call
        </a>

        {PHONE_NUMBER && (
          <p className="mt-5">
            Call{" "}
            <a href={`tel:${PHONE_NUMBER}`} className="font-semibold underline">
              {PHONE_NUMBER}
            </a>
          </p>
        )}

        {WHATSAPP_NUMBER && (
          <p className="mt-3">
            WhatsApp{" "}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline"
            >
              WhatsApp link
            </a>
          </p>
        )}
      </section>
{/* <GetFreeDemoFloat
  isOpen={showDemoForm}
  onClose={() => setShowDemoForm(false)}
/> */}
<GetFreeDemoFloat
  isOpen={showDemoForm}
  onClose={() => setShowDemoForm(false)}
  requestType={demoRequestType}
/>
    </main>
  );
}

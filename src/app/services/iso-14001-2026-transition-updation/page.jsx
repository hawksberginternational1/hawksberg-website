
import Layout from "@/components/Layout";
import EnquiryForm from "@/components/EnquiryForm";
import Image from "next/image";
import iso14001TransitionImage from "@/assets/isotransition-updation.webp";
import DPDPCallout from "@/components/DPDPCallout";

export const metadata = {
  title: "ISO 14001:2026 Transition & Updation | Chennai",
  description:
    "ISO 14001:2026 transition and updation made easy. Know the changes, April 2029 deadline and steps to upgrade from ISO 14001:2015. Chennai experts.",
  alternates: {
    canonical: "/iso-14001-2026-transition-updation",
  },
  openGraph: {
    title: "ISO 14001:2026 Transition & Updation | Chennai",
    description:
      "ISO 14001:2026 transition and updation made easy. Know the changes, April 2029 deadline and steps to upgrade from ISO 14001:2015. Chennai experts.",
    url: "/iso-14001-2026-transition-updation",
    type: "website",
  },
};

const changes = [
  {
    title: "Climate change:",
    text: "a stronger focus, building on the 2024 amendment",
  },
  {
    title: "Lifecycle thinking:",
    text: "a clearer link between your EMS and the product or service lifecycle",
  },
  {
    title: "Continual improvement:",
    text: "sharper requirements on planning and showing improvement",
  },
  {
    title: "Emergency preparedness:",
    text: "a clearer distinction between abnormal situations and potential emergencies",
  },
  {
    title: "Supply chain and claims:",
    text: "higher expectations on supplier involvement, reporting and verification of environmental claims",
  },
];

const transitionSteps = [
  "Get the standard and read the new requirements",
  "Run a gap analysis against your current EMS",
  "Review context and risks, including climate change",
  "Update the aspects and impacts register with lifecycle considerations",
  "Review legal obligations and compliance evaluation",
  "Update emergency preparedness plans",
  "Revise documents: policy, objectives, procedures and operational controls",
  "Train management, process owners and internal auditors",
  "Conduct an internal audit and management review",
  "Book the transition audit and close any non-conformities",
];

const commonGaps = [
  "Aspects registers that ignore the lifecycle",
  "Climate change missing from the context analysis and risk register",
  "Emergency plans that do not separate abnormal situations from true emergencies",
  "Environmental objectives with no monitoring or improvement evidence",
  "Internal auditors trained only on the 2015 version",
];

const industries = [
  "Manufacturing, chemical, pharma, automotive and engineering units",
  "Companies in Ambattur, Guindy, Sriperumbudur and Oragadam industrial areas",
  "Suppliers to global buyers with ESG and sustainability requirements",
  "Startups that want to certify directly to the 2026 version",
];

const services = [
  "Gap analysis",
  "EMS document and register updation",
  "Transition and internal auditor training",
  "Internal audit and management review support",
  "Mock transition audit and certification body liaison",
];

const faqs = [
  {
    question: "What is ISO 14001:2026 updation?",
    answer:
      "It is the process of upgrading an ISO 14001:2015 EMS to the 2026 edition and getting a new certificate through a transition audit.",
  },
  {
    question: "When was ISO 14001:2026 published?",
    answer: "On 15 April 2026.",
  },
  {
    question: "What is the deadline for ISO 14001:2026 transition?",
    answer:
      "About 14 April 2029. Confirm the exact date with your certification body.",
  },
  {
    question: "Is my ISO 14001:2015 certificate still valid?",
    answer: "Yes, during the 3-year transition period.",
  },
  {
    question: "What are the main changes in ISO 14001:2026?",
    answer:
      "A stronger climate and lifecycle focus, clearer emergency and improvement requirements, and higher expectations on supply chain and verified environmental claims.",
  },
  {
    question: "How long does the transition take?",
    answer: "Usually 4-6 months.",
  },
  {
    question: "Can I transition ISO 14001 together with ISO 9001?",
    answer: "Yes. An integrated approach can save time and cost.",
  },
  {
    question: "Do you offer ISO 14001:2026 training in Chennai?",
    answer:
      "Yes, awareness, transition and internal auditor training, online and on-site.",
  },
];

export default function ISO14001TransitionPage() {
  return (
    <Layout>
      <main className="bg-[#fbfaf7] text-[#10243d]">
        {/* Hero Banner */}
        <section className="relative flex min-h-[420px] items-center overflow-hidden bg-[#07182a] md:min-h-[540px]">
          <Image
            src={iso14001TransitionImage}
            alt="ISO 14001:2026 Transition and Updation"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />

          <div className="absolute inset-0 bg-[#061629]/75" />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 md:px-10">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-[#e6a436]">
              ISO 14001:2026 TRANSITION & UPDATION
            </p>

            <h1 className="max-w-5xl text-4xl font-semibold leading-tight text-white md:text-6xl">
              ISO 14001:2026
              <span className="text-[#e6a436]">
                {" "}Transition & Updation
              </span>
            </h1>

            <p className="mt-7 max-w-3xl text-base leading-8 text-gray-200 md:text-xl">
              Upgrade your Environmental Management System to ISO 14001:2026
              with expert guidance from Hawksberg International.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
            <article className="space-y-14">
            <section>
              {/* <h2 className="mb-5 text-3xl font-semibold leading-tight md:text-4xl"> */}
              <h2 className="mb-5 text-2xl font-semibold leading-snug md:text-3xl">
                ISO 14001:2026 Transition and Updation: How to Upgrade from ISO 14001:2015
              </h2>

              {/* <p className="text-lg leading-8 text-gray-700"> */}
              <p className="text-base leading-7 text-gray-700">
                ISO 14001:2026, the revised environmental management system
                (EMS) standard, was published on <strong>15 April 2026</strong>.
                If your company is certified to ISO 14001:2015, you need to
                complete the <strong>ISO 14001:2026 transition (updation)</strong>
                {" "}before the deadline of about <strong>14 April 2029</strong>.
              </p>

              {/* <p className="mt-4 text-lg leading-8 text-gray-700"> */}
              <p className="mt-4 text-base leading-7 text-gray-700">
                We help companies in Chennai and across Tamil Nadu update
                their EMS and clear the transition audit without disruption.
              </p>
            </section>
            <section>
              <div className="container-x mx-auto">
                <DPDPCallout />
              </div>
            </section>

            <section>
              <h2 className="mb-7 text-2xl font-semibold md:text-3xl">
                What Is ISO 14001:2026 Updation?
              </h2>

              <p className="text-lg leading-8 text-gray-700">
                ISO 14001:2026 updation means upgrading your existing ISO
                14001:2015 environmental management system to meet the
                requirements of the new 2026 edition. This includes updating
                your documents, registers and processes, training your team,
                and passing a transition audit by your certification body.
              </p>
            </section>

            <section className="rounded-2xl border border-[#ead8b8] bg-white p-7 shadow-sm md:p-10">
              <h2 className="mb-7 text-2xl font-semibold md:text-3xl">
                ISO 14001:2026 Transition Deadline
              </h2>

              <ul className="space-y-4 text-lg leading-8 text-gray-700">
                <li><strong>Published:</strong> 15 April 2026</li>
                <li><strong>Transition period:</strong> 3 years</li>
                <li><strong>Final deadline:</strong> about 14 April 2029</li>
                <li>
                  Your ISO 14001:2015 certificate <strong>stays valid</strong>
                  {" "}until the deadline
                </li>
                <li>
                  After the deadline, ISO 14001:2015 certificates expire or
                  are withdrawn
                </li>
              </ul>

              <p className="mt-6 text-sm italic text-gray-500">
                Confirm your exact date with your certification body.
              </p>
            </section>

            <section>
              <h2 className="mb-7 text-2xl font-semibold md:text-3xl">
                What Is New in ISO 14001:2026?
              </h2>

              <ul className="space-y-5">
                {changes.map((item, index) => (
                  <li key={index} className="flex gap-4 text-lg leading-8 text-gray-700">
                    <span className="mt-1 font-bold text-[#d99a2b]">•</span>
                    <p>
                      <strong className="text-[#10243d]">{item.title}</strong>{" "}
                      {item.text}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="mb-7 text-2xl font-semibold md:text-3xl">
                How to Update from ISO 14001:2015 to ISO 14001:2026: Step by Step
              </h2>

              <ol className="space-y-4">
                {transitionSteps.map((step, index) => (
                  <li key={index} className="flex gap-4 text-lg leading-8 text-gray-700">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#10243d] text-sm font-semibold text-white">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <p className="mt-7 rounded-xl bg-[#f1eadf] p-5 text-lg leading-8 text-gray-700">
                Most companies finish in 4-6 months. Start at least 12 months
                before the deadline.
              </p>
            </section>

            <section>
              <h2 className="mb-7 text-2xl font-semibold md:text-3xl">
                Common Gaps We See During Transition
              </h2>

              <ul className="space-y-4">
                {commonGaps.map((gap, index) => (
                  <li key={index} className="flex gap-3 text-lg leading-8 text-gray-700">
                    <span className="font-bold text-[#d99a2b]">•</span>
                    <span>{gap}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="mb-7 text-2xl font-semibold md:text-3xl">
                Who Needs ISO 14001:2026 Transition?
              </h2>

              <ul className="space-y-4">
                {industries.map((industry, index) => (
                  <li key={index} className="flex gap-3 text-lg leading-8 text-gray-700">
                    <span className="font-bold text-[#d99a2b]">•</span>
                    <span>{industry}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl bg-[#10243d] p-7 text-white md:p-10">
              <h2 className="mb-7 text-2xl font-semibold md:text-3xl">
                Our ISO 14001:2026 Transition Services in Chennai
              </h2>

              <ul className="grid gap-5 md:grid-cols-2">
                {services.map((service, index) => (
                  <li key={index} className="flex gap-3 text-lg leading-8 text-gray-200">
                    <span className="font-bold text-[#e6a436]">✓</span>
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* FAQ - Reference Design */}
            <section>
              <h2 className="mb-6 text-2xl font-normal text-[#10243d] md:text-3xl">
                Frequently Asked Questions
              </h2>

              <div className="mb-9 h-[3px] w-24 bg-[#d99a2b]" />

              <div className="space-y-6">
                {faqs.map((faq, index) => (
                  <details
                    key={index}
                    open={index === 0}
                    className="group rounded-2xl border border-[#d8e0e9] bg-white px-7 py-6"
                  >
                    <summary className="cursor-pointer list-none text-base font-semibold text-[#10243d] marker:hidden">
                      <span className="mr-2 inline-block transition-transform group-open:rotate-90">
                        ▶
                      </span>
                      {faq.question}
                    </summary>

                    <p className="mt-5 text-base leading-8 text-[#334b68]">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            <section className="rounded-2xl bg-[#10243d] px-7 py-12 text-center text-white md:px-12">
              <h2 className="text-3xl font-semibold md:text-4xl">
                Start Your ISO 14001:2026 Transition Today
              </h2>

              <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-gray-200">
                Get expert guidance from Hawksberg International to make
                your ISO 14001:2026 transition smooth and effective.
              </p>
            </section>
            </article>

            <aside className="w-full lg:sticky lg:top-8">
              <EnquiryForm
                compact
                singleColumn
                sourcePage="iso-14001-2026-transition-updation"
                submitLabel="ENQUIRE NOW"
              />
            </aside>
          </div>
        </div>

        {/* DPDP Consulting Callout */}
        {/* <section className="container-x mx-auto px-5 pb-16">
          <DPDPCallout />
        </section> */}
      </main>
    </Layout>
  );
}

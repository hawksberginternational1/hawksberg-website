"use client";

import Layout from "@/components/Layout";
import EnquiryForm from "@/components/EnquiryForm";
import { company } from "@/data/site";

// Contact background image
import contactBg from "@/assets/contact.webp";

export default function Contact() {
  return (
    <Layout>
      {/* =========================================================
          HERO SECTION
      ========================================================== */}
      <section className="relative overflow-hidden py-20 text-brand-foreground">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${contactBg.src})`,
          }}
        />

        {/* Blue Overlay */}
        <div className="absolute inset-0 bg-blue-950/35" />

        {/* Grid Pattern */}
        <div className="absolute inset-0 grid-pattern opacity-10" />

        {/* Content */}
        <div className="container-x relative">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">
            Contact
          </p>

          <h1 className="mt-3 font-display text-5xl md:text-6xl">
            Let&apos;s start the{" "}
            <span className="text-gold">conversation</span>
          </h1>

          <div className="mt-4 gold-divider" />

          <p className="mt-6 max-w-2xl text-brand-foreground/80">
            Whether you need ISO consultancy, a security audit or a training
            program for your team, our specialists are ready to help.
          </p>
        </div>
      </section>

      {/* =========================================================
          CONTACT INFORMATION + ENQUIRY FORM
      ========================================================== */}
      <section className="container-x grid gap-10 py-20 lg:grid-cols-5">
        {/* Contact Information */}
        <div className="space-y-6 lg:col-span-2">
          {[
            [
              "Address",
              <>
                {/* Chennai Office */}
                <div className="rounded-lg border border-border bg-white p-4 shadow-sm">
                  <h3 className="text-lg font-bold text-foreground">
                    Chennai
                  </h3>

                  {/* <p className="mt-2 text-sm leading-7 text-foreground">
                    No 58, Gandhi Street, Rajaji Nagar, Tiruvottiyur,
                    <br />
                    Chennai, Tamil Nadu 600019
                  </p> */}
                   {/* <p className="mt-2 text-sm leading-7 text-foreground">
    Hawksberg International certification
    <br />
    Plot No. 143, Door No. 87, 1st Floor, 4th Cross Street,
    <br />
    Thirumalai Nagar, Perungudi,Tamil Nadu,Chennai, 600096
  </p> */}

  <p className="mt-2 text-sm leading-7 text-foreground">
  Door No.87, 1st Floor, Plot No.143,
  <br />
  4th Cross St, Phase-1, Thirumalai Nagar Annexe,
  <br />
  Perungudi, Chennai, Tamil Nadu 600096
</p>
                </div>

                {/* Dubai Office */}
                <div className="mt-4 rounded-lg border border-border bg-white p-4 shadow-sm">
                  <h3 className="text-lg font-bold text-foreground">
                    Dubai
                  </h3>

                  {/* <p className="mt-2 text-sm leading-7 text-foreground">
                    IFZA Business Park — Building A1, DDP,
                    <br />
                    Dubai Silicon Oasis, PO Box 342001,
                    <br />
                    Dubai, United Arab Emirates
                  </p> */}
                  <p className="mt-2 text-sm leading-7 text-foreground">
                    IFZA Business Park — Building A2, Nadd Hessa,
                    <br />
                    Dubai Silicon Oasis,Dubai,United Arab Emirates
                    <br />
                    
                  </p>
                </div>
              </>,
            ],

            ["Phone", company.phone],

            ["Email", company.email],

            ["Hours", "Mon – Sat · 9:30 AM – 7:00 PM IST"],
          ].map(([title, content]) => (
            <div
              key={title}
              className="rounded-xl border border-border bg-card p-6"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-gold">
                {title}
              </p>

              <div className="mt-3 text-sm text-foreground">
                {content}
              </div>
            </div>
          ))}
        </div>

        {/* Enquiry Form */}
        <div className="lg:col-span-3">
          <EnquiryForm />
        </div>
      </section>

      {/* =========================================================
          MAP
      ========================================================== */}
      {/* <section className="container-x pb-24">
        <div className="overflow-hidden rounded-2xl border border-border shadow-soft">
          <iframe
            title="Hawksberg International location"
            // src="https://www.google.com/maps?q=Tiruvottiyur,Chennai&output=embed"
            src="https://www.google.com/maps?q=12.961042,80.2420039&output=embed"
            className="h-[420px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section> */}
      {/* <section className="container-x pb-24">
  <div className="overflow-hidden rounded-2xl border border-border shadow-soft">
    <iframe
      title="Hawksberg International location"
      src="https://www.google.com/maps?q=dot+cowork+-+Perungudi&output=embed"
      className="h-[420px] w-full"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  </div>
</section> */}
<section className="container-x pb-24">
  <div className="overflow-hidden rounded-2xl border border-border shadow-soft">
    <iframe
      title="Hawksberg International Location"
      src="https://www.google.com/maps?q=Hawksberg+International+Perungudi+Chennai&output=embed"
      className="h-[420px] w-full"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  </div>
</section>

    </Layout>
  );
}

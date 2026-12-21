
import Layout from "@/components/Layout";

export const metadata = {
  title: "Thank You | Hawksberg International",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <Layout>
      <main className="flex min-h-[65vh] items-center justify-center bg-[#f3f7fa] px-5 py-16">
        <div className="max-w-xl rounded-2xl bg-white p-8 text-center shadow-lg">
          <h1 className="text-3xl font-bold text-[#071b35]">
            Thank You!
          </h1>

          <p className="mt-4 leading-7 text-[#596779]">
            Your DPDP enquiry has been submitted successfully.
            Our team will contact you shortly.
          </p>

          <a
            href="/"
            className="mt-7 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#f2a900] px-7 py-3 font-bold text-[#071b35]"
          >
            Back to Home
          </a>
        </div>
      </main>
    </Layout>
  );
}

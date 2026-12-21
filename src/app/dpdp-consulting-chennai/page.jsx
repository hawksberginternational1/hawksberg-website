
import Layout from "@/components/Layout";
import DPDPConsultingPage from "./DPDPConsultingPage";

export const metadata = {
  title: {
    absolute:
      "DPDP Consulting in Chennai | DPDP Compliance Across India | Hawksberg International",
  },
  description:
    "DPDP consulting in Chennai and across India. Gap assessment, policies, consent and breach readiness before the 13 May 2027 deadline. Free call.",
  keywords: [
    "DPDP consulting in Chennai",
    "DPDP compliance",
    "DPDP consulting India",
    "DPDP Act compliance",
    "DPDP gap assessment",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/dpdp-consulting-chennai",
  },
};

export default function Page() {
  return (
    <Layout>
      <DPDPConsultingPage />
    </Layout>
  );
}


import Link from "next/link";
import { Lightbulb } from "lucide-react";

export default function DPDPCallout() {
  return (
    <div className="mt-12 rounded-xl border-l-4 border-[#2583c7] bg-[#e8f3ff] p-6 md:p-8">
      <div className="mb-3 flex items-center gap-2 text-[#d99b19]">
  <Lightbulb size={24} strokeWidth={2} />
</div>
      <p className="text-base leading-7 text-[#172033] md:text-lg">
        ISO 27001 helps you meet DPDP security needs. Set up both
        together and save time.
      </p>

      <Link
        href="/dpdp-consulting-chennai"
        className="mt-4 inline-flex font-semibold text-[#1267a5] transition-colors hover:text-[#071b35]"
      >
        Learn about our DPDP consulting →
      </Link>
    </div>
  );
}

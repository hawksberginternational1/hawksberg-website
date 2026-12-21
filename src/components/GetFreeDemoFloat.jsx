
"use client";

import { useState } from "react";
import { X, Mail, Phone } from "lucide-react";

// export default function GetFreeDemoFloat({ isOpen, onClose }) {
export default function GetFreeDemoFloat({
  isOpen,
  onClose,
  requestType,
}) {
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!/^[0-9]{10}$/.test(mobile)) {
      setMessage("Enter a valid 10-digit mobile number.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        // `${process.env.NEXT_PUBLIC_API_URL}/api/float-enquiries`,
        `${process.env.NEXT_PUBLIC_API_URL}/float-enquiries/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
            mobile_number: mobile.trim(),
            request_type: requestType,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Submission failed. Please try again."
        );
      }

    //   setMessage("Thank you! Your demo request has been submitted.");
    setMessage(
  requestType === "download_sample_session"
    ? "Thank you! Your sample session request has been submitted."
    : "Thank you! Your demo request has been submitted."
);
      setEmail("");
      setMobile("");
    } catch (error) {
      setMessage(
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50 px-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-white/25 bg-slate-900/85 p-7 shadow-2xl backdrop-blur-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close form"
          className="absolute right-5 top-5 text-white/80 hover:text-white"
        >
          <X size={23} />
        </button>

        {/* <h2 className="font-display text-2xl font-bold text-white">
          Request a Free Demo
        </h2> */}
        <h2 className="font-display text-2xl font-bold text-white">
  {requestType === "download_sample_session"
    ? "Download Sample Session"
    : "Request a Free Demo"}
</h2>

        <p className="mt-2 text-sm text-white/70">
          {requestType === "download_sample_session"
            ? "Download your sample session by submitting your details."
            : "Get a free demo by submitting your details."}
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              Email ID
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-white/25 bg-white/10 px-4">
              <Mail size={19} className="text-white/70" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full bg-transparent py-4 text-sm text-white outline-none placeholder:text-white/50"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              Mobile Number
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-white/25 bg-white/10 px-4">
              <Phone size={19} className="text-white/70" />
              <input
                type="tel"
                required
                value={mobile}
                onChange={(e) =>
                  setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
                }
                pattern="[0-9]{10}"
                maxLength={10}
                placeholder="Enter 10-digit mobile number"
                className="w-full bg-transparent py-4 text-sm text-white outline-none placeholder:text-white/50"
              />
            </div>
          </div>

          {message && (
            <p className="text-sm text-white" role="status">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg py-4 font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            style={{
              background:
                "linear-gradient(100deg, #ff7a0a, #ff5938, #ff267f, #f903bb)",
            }}
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}

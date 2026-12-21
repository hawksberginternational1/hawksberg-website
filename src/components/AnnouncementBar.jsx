
"use client";

import { useState } from "react";
import Link from "next/link";

export default function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="announcement-bar">
      <p className="announcement-message">
        ⏳ DPDP Act core duties begin 13 May 2027. Is your business ready?
      </p>

      <Link
        href="/dpdp-consulting-chennai"
        className="announcement-link"
      >
        Learn more →
      </Link>

      <button
        type="button"
        className="announcement-close"
        onClick={() => setIsVisible(false)}
        aria-label="Dismiss announcement"
      >
        ×
      </button>
    </div>
  );
}

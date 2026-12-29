"use client";

import Link from "next/link";
import { CHOICE_KEY } from "@/lib/pricing";

/** Goes to the contact form and takes the chosen package along. */
export default function PackageLink({
  subject,
  message,
  className,
  children,
}: {
  subject: string;
  message: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href="/contact"
      className={className}
      onClick={() => {
        try {
          sessionStorage.setItem(CHOICE_KEY, JSON.stringify({ subject, message }));
        } catch {
          // Storage can be switched off. The form then opens empty.
        }
      }}
    >
      {children}
    </Link>
  );
}

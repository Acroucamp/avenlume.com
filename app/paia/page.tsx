import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "PAIA Manual", alternates: { canonical: "/paia" } };

export default function Page() {
  return <LegalPage file="paia.md" />;
}

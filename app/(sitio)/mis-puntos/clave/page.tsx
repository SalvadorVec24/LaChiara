import type { Metadata } from "next";
import NewPassword from "@/components/NewPassword";

export const metadata: Metadata = { title: "Elegí una clave nueva", robots: { index: false } };

export default function Clave() {
  return <div className="wrap member"><NewPassword /></div>;
}

import type { Metadata } from "next";
import Shell from "@/components/panel/Shell";

export const metadata: Metadata = { title: "Administración", robots: { index: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <Shell area="ADMIN">{children}</Shell>;
}

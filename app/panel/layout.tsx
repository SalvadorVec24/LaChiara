import type { Metadata } from "next";
import Shell from "@/components/panel/Shell";

export const metadata: Metadata = { title: "Panel de franquicias", robots: { index: false } };

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return <Shell area="FRANQUICIA">{children}</Shell>;
}

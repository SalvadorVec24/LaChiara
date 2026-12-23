import type { Metadata } from "next";
import MemberArea from "@/components/MemberArea";
import { getPrizes } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Mis puntos",
  description: "Sumá un punto cada $ 1.000 en La Chiara y canjealos por helado.",
};

export default async function MisPuntos() {
  const prizes = await getPrizes();
  return (
    <div>
      <section className="page-head">
        <div className="wrap">
          <h1>Mis puntos</h1>
          <p>Cada $ 1.000 que gastás sumás un punto. Después los canjeás por helado en cualquier La Chiara.</p>
        </div>
      </section>
      <div className="wrap member"><MemberArea prizes={prizes ?? []} /></div>
    </div>
  );
}

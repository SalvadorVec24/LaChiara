import type { Metadata } from "next";
import CatalogError from "@/components/CatalogError";
import OrderBuilder from "@/components/OrderBuilder";
import { getCatalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Realizar un pedido",
  description: "Armá tu pote de ¼, ½ o 1 kilo con los sabores que quieras.",
};

export default async function Pedido() {
  const catalog = await getCatalog();
  return (
    <div>
      <section className="page-head"><div className="wrap"><h1>Armá tu pedido</h1></div></section>
      <div className="wrap">{catalog && catalog.sizes.length > 0 ? <OrderBuilder catalog={catalog} /> : <CatalogError />}</div>
    </div>
  );
}

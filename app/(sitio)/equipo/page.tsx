import type { Metadata } from "next";
import CatalogError from "@/components/CatalogError";
import JobForm from "@/components/JobForm";
import { getStores } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Sumate a nuestro equipo",
  description: "Dejanos tu CV para trabajar en La Chiara.",
};

export default async function Equipo() {
  const stores = await getStores();

  return (
    <div>
      <section className="page-head">
        <div className="wrap">
          <h1>Sumate a nuestro equipo</h1>
          <p>Dejanos tus datos y tu CV. Los tenemos en cuenta cuando se abre un puesto.</p>
        </div>
      </section>
      <div className="wrap narrow">{stores ? <JobForm stores={stores} /> : <CatalogError what="el formulario" />}</div>
    </div>
  );
}

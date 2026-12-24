import type { Metadata } from "next";
import CatalogError from "@/components/CatalogError";
import JobForm from "@/components/JobForm";
import { getStores } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Sumate a nuestro equipo",
  description: "Contanos quién sos y dejanos tu CV para trabajar en La Chiara.",
};

export default async function Equipo() {
  const stores = await getStores();

  return (
    <section className="team">
      {stores ? <JobForm stores={stores} /> : (
        <div className="wrap">
          <h1>Sumate a nuestro equipo</h1>
          <CatalogError what="el formulario" />
        </div>
      )}
    </section>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CatalogError from "@/components/CatalogError";
import { categories } from "@/lib/api";
import { getCatalog } from "@/lib/catalog";
import { categoryLook, showcase } from "@/lib/showcase";

export const metadata: Metadata = {
  title: "Nuestros sabores",
  description: "Dulce de leche, chocolates, cremas, sabores al agua, sin TACC y diet.",
};

export default async function Sabores() {
  const catalog = await getCatalog();
  const groups = categories
    .map((c) => ({ ...c, look: categoryLook[c.key], flavors: catalog?.flavors.filter((f) => f.category === c.key) ?? [] }))
    .filter((g) => g.flavors.length > 0);

  return (
    <div>
      <section className="page-head board-head">
        <div className="wrap">
          <div>
            <h1>Nuestros sabores</h1>
            {groups.length > 0 && <p>Tocá el que más te tiente y armá tu pedido.</p>}
            {groups.length > 0 && (
              <nav aria-label="Tipos de sabor">
                <ul className="jump">{groups.map((g) => <li key={g.key}><a href={`#${g.key}`}>{g.label}</a></li>)}</ul>
              </nav>
            )}
          </div>
          <div className="board-cups" aria-hidden="true">
            {[showcase[3], showcase[0], showcase[4]].map((s) => <Image key={s.name} src={s.photo} alt="" preload sizes="(min-width: 60rem) 18rem, 40vw" />)}
          </div>
        </div>
      </section>
      {!catalog && <div className="wrap"><CatalogError /></div>}
      {groups.map((g) => (
        <section key={g.key} id={g.key} className="board" data-dark={g.look?.dark} style={g.look && { "--flood": g.look.flood } as React.CSSProperties}>
          <div className="wrap board-grid">
            <div className="board-side">
              <h2>{g.label}</h2>
              {g.flavors.every((f) => f.packaged) && <p>Vienen envasados. Consultalos en el local.</p>}
              {g.look && <Image src={g.look.photo} alt="" sizes="(min-width: 60rem) 20rem, 45vw" />}
            </div>
            <ul className="board-list">
              {g.flavors.map((f) => (
                <li key={f.id}>{f.packaged ? f.name : <Link href={`/?sabor=${f.id}#pedido`}>{f.name}</Link>}</li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      {catalog && <p className="wrap board-end"><Link className="button" href="/#pedido">Realizar un pedido</Link></p>}
    </div>
  );
}

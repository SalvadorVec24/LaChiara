import Link from "next/link";
import { Wave } from "@/components/Art";
import Hero from "@/components/Hero";
import HomeOrder from "@/components/HomeOrder";
import Nota from "@/components/Nota";
import { getCatalog, getStores } from "@/lib/catalog";

/** ?sabor=ID llega desde Nuestros sabores y deja ese sabor ya elegido. */
export default async function Home({ searchParams }: PageProps<"/">) {
  const [catalog, stores, { sabor }] = await Promise.all([getCatalog(), getStores(), searchParams]);

  return (
    <div>
      <Hero />
      <HomeOrder key={String(sabor)} catalog={catalog} stores={stores} start={Number(sabor) || undefined}>
        <section id="quienes-somos" className="story">
          <Wave />
          <div className="wrap story-grid">
            <h2>Nacimos en Bahía Blanca, en 1988</h2>
            <div>
              <p>Abrimos en la calle Chiclana y armamos la fábrica al mismo tiempo, para que el helado del mostrador fuera nuestro de punta a punta.</p>
              <p>Hoy hay franquicias en distintos lugares del país. El helado sigue siendo artesanal y el sabor de la casa sigue siendo la Bananita Chiara.</p>
              <Link className="button button-white" href="/quienes-somos">Conocé La Chiara</Link>
              <Nota>el año y la historia salen de su sitio anterior. Falta confirmarlos y sumar quiénes la fundaron.</Nota>
            </div>
          </div>
        </section>
      </HomeOrder>
    </div>
  );
}

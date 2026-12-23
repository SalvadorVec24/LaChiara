import Image from "next/image";
import cone from "@/assets/cucurucho.webp";

/** La "l" de "helada" es una línea que se abre y deja ver el cucurucho. */
export default function Hero() {
  return (
    <section className="hero">
      <h1 aria-label="La diferencia helada">
        <span className="hero-word" aria-hidden="true">
          <span className="hero-he"><small>La<br />diferencia</small>he</span>
          <span className="hero-l"><Image src={cone} alt="" preload quality={90} sizes="(min-width: 60rem) 18rem, 40vw" /></span>
          <span className="hero-ada">ada</span>
        </span>
      </h1>
      <div className="wrap hero-foot">
        <p>Helado artesanal de Bahía Blanca. Elegí tus sabores y pedilo por WhatsApp.</p>
        <hr />
        <a className="button" href="#pedido">Armar mi pedido</a>
      </div>
    </section>
  );
}

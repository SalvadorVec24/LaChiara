import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import local from "@/assets/local.webp";

export const metadata: Metadata = {
  title: "Quiénes somos",
  description: "Conocé a La Chiara, la heladería de la diferencia helada.",
};

// Este texto evita a propósito fechas, premios y cantidad de locales: hay que sumarlos cuando la heladería los confirme.
export default function QuienesSomos() {
  return (
    <section className="about">
      <div className="about-photo"><Image src={local} alt="" preload sizes="(min-width: 60rem) 53vw, 180vw" /></div>
      <div className="wrap">
        <div className="about-text">
          <h1>Somos La Chiara</h1>
          <p className="lead">Somos una heladería, y nos tomamos el helado en serio. Lo de “la diferencia helada” lo decimos por tres cosas.</p>
          <h2>Hay para elegir</h2>
          <p>Del dulce de leche en todas sus versiones a los kinotos al whisky. Si venís con alguien que siempre pide lo mismo y alguien que quiere probar todo, los dos salen contentos.</p>
          <h2>Tenemos uno con nuestro nombre</h2>
          <p>La Bananita Chiara es el sabor de la casa. Si es tu primera vez, empezá por ahí.</p>
          <h2>Pensamos en toda la mesa</h2>
          <p>También trabajamos sabores sin TACC y diet, que vienen envasados.</p>
          <div className="actions">
            <Link className="button button-white" href="/nuestros-sabores">Ver sabores</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

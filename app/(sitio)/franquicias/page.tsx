import type { Metadata } from "next";
import Image from "next/image";
import bananita from "@/assets/sabores/bananita.webp";
import FranchiseForm from "@/components/FranchiseForm";
import Nota from "@/components/Nota";

export const metadata: Metadata = {
  title: "Abrí tu franquicia",
  description: "Presentate con una carta y contanos dónde te gustaría abrir una La Chiara.",
};

export default function Franquicias() {
  return (
    <section className="franchise">
      <div className="wrap franchise-grid">
        <div className="franchise-text">
          <h1>Abrí tu franquicia</h1>
          <p className="lead">Llevá La Chiara a tu ciudad. Para empezar, presentate con una carta.</p>
          <ol>
            <li>Nos mandás tu carta y tus datos.</li>
            <li>La lee el dueño de La Chiara.</li>
            <li>Si le interesa, te escribe para acordar una reunión.</li>
          </ol>
          <Nota>falta sumar qué se necesita para abrir: inversión, medidas del local y qué incluye la franquicia.</Nota>
        </div>
        <div className="letter-wrap">
          <span className="stamp" aria-hidden="true"><Image src={bananita} alt="" sizes="6rem" /></span>
          <FranchiseForm />
        </div>
      </div>
    </section>
  );
}

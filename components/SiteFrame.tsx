import Footer from "./Footer";
import Header from "./Header";

export default function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {/* Cada página devuelve un solo elemento raíz: con un fragmento, Next deja el scroll en el segundo bloque. */}
      <main id="contenido">{children}</main>
      <Footer />
    </>
  );
}

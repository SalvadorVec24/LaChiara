import Link from "next/link";
import SiteFrame from "@/components/SiteFrame";

export default function NotFound() {
  return (
    <SiteFrame><section className="page-head">
      <div className="wrap">
        <h1>Esta página no existe</h1>
        <p>Puede que el enlace esté mal escrito o que la hayamos movido.</p>
        <p className="actions"><Link className="button" href="/">Volver al inicio</Link></p>
      </div>
    </section></SiteFrame>
  );
}

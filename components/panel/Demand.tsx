"use client";

import { franchises, type Stock } from "@/lib/panel";
import { Scoop } from "../Art";
import { Loading, useLoad } from "./Shell";

export default function Demand() {
  const { data, error, reload } = useLoad<Stock>("/api/v1/admin/demand");
  if (!data) return <Loading error={error} retry={reload} />;
  const ranked = data.products.filter((p) => p.demandStores > 0).sort((a, b) => b.demandStores - a.demandStores || a.name.localeCompare(b.name, "es"));
  return (
    <div>
      <div className="panel-title">
        <h1>Demanda</h1>
        <p>Cuántas franquicias pidieron cada sabor en los últimos {data.days} días. No cuenta cuánto pidió cada una, así un solo local no arma una tendencia.</p>
      </div>
      {ranked.length === 0 && <p className="panel-empty">Aparece cuando las franquicias empiecen a pedir stock.</p>}
      <ol className="ranking">
        {ranked.map((p) => (
          <li key={p.flavorId} className="stock-row">
            <Scoop color={p.color} />
            <p className="stock-name"><span>{p.name}</span>{p.inDemand && <span className="demand">Con demanda</span>}</p>
            <strong>{franchises(p.demandStores)}</strong>
          </li>
        ))}
      </ol>
    </div>
  );
}

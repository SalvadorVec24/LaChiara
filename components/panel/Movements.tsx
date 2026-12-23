import { money } from "@/lib/api";
import { when } from "@/lib/panel";
import { points, spokenCode, type Movement } from "@/lib/points";

type Props = { movements: Movement[]; showStore?: boolean; onVoid?: (m: Movement) => void };

export default function Movements({ movements, showStore, onVoid }: Props) {
  if (!movements.length) return <p className="panel-empty">Todavía no hay movimientos.</p>;
  return (
    <ul className="moves">
      {movements.map((m) => (
        <li key={m.id} data-voided={m.voided || undefined}>
          <div>
            <strong>{m.member}, {m.prize ? `canje de ${m.prize}` : "compra"}</strong>
            <p className="hint">{[spokenCode(m.code), showStore && m.store, when(m.createdAt), showStore && m.createdBy].filter(Boolean).join(", ")}{m.voided && ", anulado"}</p>
          </div>
          <span>{m.pesos !== null ? money(m.pesos) : `−${points(m.points!)}`}</span>
          {onVoid && !m.voided && <button type="button" className="link" aria-label={`Anular el movimiento de ${m.member} del ${when(m.createdAt)}`} onClick={() => onVoid(m)}>Anular</button>}
        </li>
      ))}
    </ul>
  );
}

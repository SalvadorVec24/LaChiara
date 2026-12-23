import { localNumber, type PanelStore } from "@/lib/panel";
import Field from "../Field";

export default function ContactFields({ store, errors }: { store?: PanelStore; errors: Record<string, string> }) {
  return (
    <>
      <Field label="WhatsApp para pedidos" name="whatsapp" type="tel" autoComplete="off" optional maxLength={30} defaultValue={localNumber(store?.whatsapp ?? null)}
        hint="Con código de área, sin 0 ni 15. Por ejemplo, 291 456 7890" error={errors.whatsapp} />
      <Field label="Email para Trabajá con nosotros" name="jobsEmail" type="email" autoComplete="off" spellCheck={false} optional maxLength={254} defaultValue={store?.jobsEmail ?? ""}
        hint="Ahí llegan los datos y el CV de quienes se postulan. No se publica en el sitio" error={errors.jobsEmail} data-invalid="Ingresá un email válido, como nombre@ejemplo.com" />
    </>
  );
}

"use client";

import { useState, type ComponentProps } from "react";

type Common = { label: string; name: string; hint?: string; error?: string; optional?: boolean };
type Props = Common & (({ as?: "input" } & ComponentProps<"input">) | ({ as: "textarea" } & ComponentProps<"textarea">) | ({ as: "select" } & ComponentProps<"select">));

type Control = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

function messageFor(el: Control) {
  const v = el.validity;
  if (v.valid) return "";
  if (v.valueMissing) return el.dataset.missing ?? "Completá este dato";
  return el.dataset.invalid ?? "Revisá este dato";
}

/** Campo con etiqueta, ayuda y error. Valida al salir del campo y limpia el error apenas se corrige. */
export default function Field({ label, hint, error, optional, as, ...props }: Props) {
  const [local, setLocal] = useState("");
  const [serverErrorSeen, setServerErrorSeen] = useState<string>();
  const shown = local || (error !== serverErrorSeen ? error : "");
  const [visible, setVisible] = useState(false);
  const id = `f-${props.name}`;
  const secret = "type" in props && props.type === "password";

  const shared = {
    ...props,
    id,
    required: !optional,
    "aria-invalid": shown ? true : undefined,
    "aria-describedby": [hint && `${id}-hint`, shown && `${id}-error`].filter(Boolean).join(" ") || undefined,
    onBlur: (e: React.FocusEvent<Control>) => { if (e.target.value) setLocal(messageFor(e.target)); },
    onInvalid: (e: React.FormEvent<Control>) => { e.preventDefault(); setLocal(messageFor(e.currentTarget)); },
    onInput: (e: React.FormEvent<Control>) => {
      if (shown && e.currentTarget.validity.valid) { setLocal(""); setServerErrorSeen(error); }
    },
  };

  return (
    <div className="field">
      <label htmlFor={id}>{label}{optional && <span className="optional"> (opcional)</span>}</label>
      {hint && <p id={`${id}-hint`} className="hint">{hint}</p>}
      {as === "textarea"
        ? <textarea {...(shared as ComponentProps<"textarea">)} />
        : as === "select"
          ? <select {...(shared as ComponentProps<"select">)} />
          : <input {...(shared as ComponentProps<"input">)} type={secret && visible ? "text" : (props as ComponentProps<"input">).type} />}
      {secret && (
        <label className="show-password">
          <input type="checkbox" checked={visible} onChange={(e) => setVisible(e.target.checked)} /> Mostrar clave
        </label>
      )}
      {shown && <p id={`${id}-error`} className="error">{shown}</p>}
    </div>
  );
}

/** Enfoca el primer campo con error. Devuelve true si el formulario está bien. */
export function checkForm(form: HTMLFormElement) {
  if (form.checkValidity()) return true;
  form.querySelector<HTMLElement>("input:invalid, select:invalid, textarea:invalid")?.focus();
  return false;
}

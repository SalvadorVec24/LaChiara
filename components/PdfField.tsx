"use client";

import { useState } from "react";

const MAX_BYTES = 5 * 1024 * 1024;

type Props = { label: string; name: string; hint: string; subject: string; missing?: string; error?: string };

/** Adjunto en PDF, hasta 5 MB. Sin `missing` es opcional. `subject` arma los errores: "El CV", "El adjunto". */
export default function PdfField({ label, name, hint, subject, missing, error }: Props) {
  const [local, setLocal] = useState("");
  const [serverErrorSeen, setServerErrorSeen] = useState<string>();
  const shown = local || (error !== serverErrorSeen ? error : "");

  function problem(file: File | undefined) {
    if (!file) return "";
    if (file.type !== "application/pdf" && !/\.pdf$/i.test(file.name)) return `${subject} tiene que ser un archivo PDF`;
    if (file.size > MAX_BYTES) return `${subject} supera los 5 MB`;
    return "";
  }

  return (
    <div className="field">
      <label htmlFor={name}>{label}{!missing && <span className="optional"> (opcional)</span>}</label>
      <p id={`${name}-hint`} className="hint">{hint}</p>
      <input id={name} name={name} type="file" accept="application/pdf,.pdf" required={!!missing}
        aria-invalid={shown ? true : undefined} aria-describedby={shown ? `${name}-hint ${name}-error` : `${name}-hint`}
        onInvalid={(e) => { e.preventDefault(); setLocal(problem(e.currentTarget.files?.[0]) || missing || ""); }}
        onChange={(e) => {
          const text = problem(e.target.files?.[0]);
          e.target.setCustomValidity(text);
          setLocal(text);
          setServerErrorSeen(error);
        }} />
      {shown && <p id={`${name}-error`} className="error">{shown}</p>}
    </div>
  );
}

import { useRef, useState } from "react";
import type { ApiResult } from "@/lib/api";

/** Un envío a la vez, con su error general y los de cada campo. */
export function useSubmit() {
  const inFlight = useRef(false); // el estado llega tarde para frenar un doble clic
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function submit<T>(send: () => Promise<ApiResult<T>>, onDone: (data: T) => void) {
    if (inFlight.current) return;
    inFlight.current = true;
    setSending(true);
    setError("");
    const result = await send();
    inFlight.current = false;
    setSending(false);
    setErrors(result.ok ? {} : result.errors);
    if (result.ok) onDone(result.data);
    else setError(result.message);
  }

  return { submit, sending, error, errors };
}

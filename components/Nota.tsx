/** Dato que falta confirmar. Se ve al trabajar en el sitio, nunca en la versión publicada. */
export default function Nota({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV === "production") return null;
  return <p className="nota"><strong>Nota para La Chiara:</strong> {children}</p>;
}

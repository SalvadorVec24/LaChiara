/**
 * Ilustraciones. Todas usan el recurso del logo: una masa de color, un filo blanco y un contorno rosa.
 */
import { useId } from "react";

export function Scoop({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 100 92" className="scoop" aria-hidden="true">
      <path
        d="M14 62 C10 28 28 8 50 8 C72 8 90 28 86 62 C94 64 94 78 84 78 C78 86 68 84 64 79 C58 87 46 87 41 79 C35 86 24 85 19 78 C6 78 6 64 14 62 Z"
        fill={color}
        stroke="#fff"
        strokeWidth="5"
        paintOrder="stroke"
      />
      <path d="M20 62 C32 70 40 62 50 66 C62 71 70 62 80 63" fill="none" stroke="#000" strokeOpacity=".13" strokeWidth="4" strokeLinecap="round" />
      <path d="M28 38 C31 27 38 21 46 19" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

/** Pote que se va llenando con los sabores elegidos, en orden y desde abajo. */
export function Tub({ colors, slots }: { colors: string[]; slots: number }) {
  const id = useId();
  const top = 78;
  const bottom = 236;
  const step = (bottom - top) / slots;
  return (
    <svg viewBox="0 0 260 264" className="tub" aria-hidden="true">
      <defs>
        <clipPath id={id}><path d="M34 62 H226 L208 226 Q206 240 192 240 H68 Q54 240 52 226 Z" /></clipPath>
      </defs>
      <path d="M34 62 H226 L208 226 Q206 240 192 240 H68 Q54 240 52 226 Z" fill="#F02785" stroke="#F02785" strokeWidth="24" strokeLinejoin="round" />
      <path d="M34 62 H226 L208 226 Q206 240 192 240 H68 Q54 240 52 226 Z" fill="#FFF3F8" stroke="#fff" strokeWidth="14" strokeLinejoin="round" />
      <g clipPath={`url(#${id})`}>
        {/* De arriba hacia abajo: cada capa tapa el borde de la anterior con su onda. */}
        {Array.from({ length: slots }, (_, i) => slots - 1 - i).map((slot) => {
          const y = bottom - step * (slot + 1);
          const color = colors[slot];
          const wave = `M20 ${y + 8} C60 ${y - 12} 90 ${y + 24} 130 ${y + 8} S200 ${y - 10} 240 ${y + 8}`;
          return color ? (
            <path key={`${slot}${color}`} className="tub-layer" d={`${wave} V260 H20 Z`} fill={color} />
          ) : (
            <path key={slot} d={wave} fill="none" stroke="#FFB0D2" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
          );
        })}
      </g>
      <rect x="18" y="40" width="224" height="28" rx="14" fill="#F02785" />
      <path d="M36 50 H170" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".75" />
    </svg>
  );
}

/** Pasa de una sección a otra con el doble contorno del logo. Toma el color del fondo de arriba de --from. */
export function Wave() {
  const curve = "M-20 60 C260 200 620 -20 1020 110";
  return (
    <svg viewBox="0 0 1000 160" preserveAspectRatio="none" className="wave" aria-hidden="true">
      <path d={`${curve} V-40 H-20 Z`} fill="var(--from)" />
      <g fill="none">
        <path d={curve} stroke="#F02785" strokeWidth="44" vectorEffect="non-scaling-stroke" />
        <path d={curve} stroke="#FFF3F8" strokeWidth="24" vectorEffect="non-scaling-stroke" />
        <path d={curve} stroke="#FF8FC0" strokeWidth="10" vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  );
}

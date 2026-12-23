/** Cómo se ve cada helado dentro del pote: veta (salsa) y trozos. Sale del nombre, así sirve también para sabores nuevos. */
export type Look = { color: string; ripple?: string; bits?: string; flakes?: boolean };

const CHOCO = "#3a1c10", DULCE = "#a55d1f", NUT = "#a8713a", RED = "#b5183c";

const rules: [RegExp, Omit<Look, "color">][] = [
  [/tramontana|bananita/i, { ripple: DULCE, bits: CHOCO, flakes: true }],
  [/granizad/i, { bits: CHOCO, flakes: true }],
  [/oreo/i, { bits: "#241a18" }],
  [/brownie|chocobon/i, { bits: "#2f170d" }],
  [/merenga|balcarce/i, { ripple: DULCE, bits: "#fff6e6" }],
  [/frutos rojos|frutos del bosque/i, { ripple: "#6d1236", bits: "#8c1440" }],
  [/pasas/i, { bits: "#24100f" }],
  [/almendra/i, { bits: "#d8a666" }],
  [/nuez|rusa|mantecol/i, { bits: NUT }],
  [/pistacho/i, { bits: "#77883a" }],
  [/chocolate.*maracuy|yogurt con maracuy/i, { ripple: "#f0a215" }],
  [/maracuy/i, { bits: "#2a1a10", flakes: true }],
  [/lim[oó]n con frutilla/i, { ripple: "#e2385c" }],
  [/frutilla|cereza|c[oó]ctel/i, { bits: RED }],
  [/frambuesa/i, { ripple: "#a50f45" }],
  [/higos/i, { bits: "#4d2440" }],
  [/kinoto/i, { bits: "#dd6f14" }],
  [/anan[aá]/i, { bits: "#f3bd2c" }],
  [/s[uú]per dulce|havachoc|flan/i, { ripple: "#8f4a16" }],
  [/bariloche/i, { bits: "#26110a", flakes: true }],
  [/canela/i, { ripple: "#9c5a2a" }],
];

export const look = (name: string, color: string): Look => ({ color, ...rules.find(([re]) => re.test(name))?.[1] });

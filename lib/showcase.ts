import type { StaticImageData } from "next/image";
import bananita from "@/assets/sabores/bananita.webp";
import bosque from "@/assets/sabores/bosque.webp";
import chocolate from "@/assets/sabores/chocolate.webp";
import cielo from "@/assets/sabores/cielo.webp";
import dulce from "@/assets/sabores/dulce.webp";
import frutilla from "@/assets/sabores/frutilla.webp";
import maracuya from "@/assets/sabores/maracuya.webp";
import pistacho from "@/assets/sabores/pistacho.webp";
import type { Category, Flavor } from "./api";

export type Shown = { name: string; photo: StaticImageData; flood: string; stage: string; dark?: boolean };

/** Los sabores destacados, en orden. `flood` es el fondo en la sección de sabores; `stage`, el de la portada, más oscuro para que se lea el blanco. Las fotos son ilustrativas: para cambiar una, reemplazar el archivo (720 × 900, sin fondo). */
export const showcase: Shown[] = [
  { name: "Bananita Chiara", photo: bananita, flood: "#ffd95e", stage: "#c01a63" },
  { name: "Frutilla a la crema", photo: frutilla, flood: "#ff9dbb", stage: "#b3263f" },
  { name: "Chocolate Bariloche", photo: chocolate, flood: "#7d442e", stage: "#7d442e", dark: true },
  { name: "Pistacho", photo: pistacho, flood: "#b9cc7c", stage: "#5f7a35" },
  { name: "Frutos del bosque", photo: bosque, flood: "#dd85b8", stage: "#8f3a86" },
  { name: "Dulce de leche granizado", photo: dulce, flood: "#e6ad6e", stage: "#a85d24" },
  { name: "Crema del cielo", photo: cielo, flood: "#a6dcf5", stage: "#23789f" },
  { name: "Maracuyá", photo: maracuya, flood: "#ffb930", stage: "#c05400" },
];

/** Qué sabor destacado representa a cada tipo. Los envasados van sin foto: no se sirven en vaso. */
export const categoryLook: Partial<Record<Category, Shown>> = {
  DULCE_DE_LECHE: showcase[5],
  CHOCOLATES: showcase[2],
  CREMAS: showcase[1],
  AL_AGUA: showcase[7],
};

export const featured = (flavors: Flavor[]) =>
  showcase.flatMap((s) => {
    const flavor = flavors.find((f) => f.name === s.name);
    return flavor ? [{ ...s, id: flavor.id }] : [];
  });

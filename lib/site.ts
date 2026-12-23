/** Datos de contacto. Lo que está en null no se muestra en el sitio. */
export const site = {
  name: "La Chiara",
  slogan: "La Diferencia Helada",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || null,
  address: null as string | null,
  hours: null as string | null,
  instagram: null as string | null, // usuario, sin @
};

export const nav = [
  { href: "/quienes-somos", label: "Quiénes somos" },
  { href: "/nuestros-sabores", label: "Nuestros sabores" },
  { href: "/#pedido", label: "Realizar un pedido" },
  { href: "/mis-puntos", label: "Mis puntos" },
  { href: "/franquicias", label: "Abrí tu franquicia" },
  { href: "/equipo", label: "Sumate a nuestro equipo" },
];

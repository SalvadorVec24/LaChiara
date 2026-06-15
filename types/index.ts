export interface Franquicia {
  id: number
  nombre: string
  ubicacion: string
  ciudad: string
  telefono?: string
  tienePedidosYa?: boolean
  linkPedidosYa?: string
  lat?: number
  lng?: number
}

export interface SaborDeHelado {
  id: number
  nombre: string
  descripcion: string
  color: string
}

export interface Promocion {
  id: number
  titulo: string
  descripcion: string
  badge: string
  tipo: string
}

export interface Producto {
  id: number
  nombre: string
  descripcion: string
  cantidad: number
  precio?: number
  categoria?: string
  saboresDeHelado?: SaborDeHelado[]
}

export interface TamanioHelado {
  nombre: string
  descripcion: string
  sabores: number
  precio?: number
}

export interface Carrito {
  codigoTarjeta?: number
  codSeguridad?: number
  fVencimiento?: string
  productos: Producto[]
}

export interface Usuario {
  id: number
  nombreUsuario: string
  mail: string
  dni: number
  pAcumulados: number
  fNacimiento: string
  carrito?: Carrito
}

export interface Administrador {
  id: number
  nombreUsuario: string
  mail: string
  franquiciaId: number
}

export interface PostulacionTrabajo {
  nombre: string
  apellido: string
  mail: string
  mensaje: string
  archivo?: File
}

export interface ConsultaFranquicia {
  nombre: string
  apellido: string
  localidad: string
  mail: string
  mensaje: string
}

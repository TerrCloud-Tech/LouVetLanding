export type Mascota = {
  foto: string
  /** Describe la foto para quien no puede verla. */
  alt: string
  /** Encuadre de la foto dentro de la tarjeta (object-position). */
  encuadre?: string
  /**
   * Nombre que se muestra sobre la foto. Vacío mientras no se confirme
   * qué nombre corresponde a cada foto.
   */
  nombre?: string
}

/** Nombres de los pacientes que aparecen en la galería (solo el nombre de la mascota). */
export const NOMBRES_PACIENTES = ['Mango', 'Alaya', 'Olivia', 'Félix', 'Kai', 'Heydi', 'Meche'] as const

export const MASCOTAS: readonly Mascota[] = [
  { foto: '/mascotas/mascota-1.webp', alt: 'Perro boyero de Berna en la playa', encuadre: '50% 60%' },
  { foto: '/mascotas/mascota-2.webp', alt: 'Gata siamesa clara echada sobre una toalla', encuadre: '55% 60%' },
  { foto: '/mascotas/mascota-3.webp', alt: 'Cachorro dorado con gorro de cumpleaños', encuadre: '50% 40%' },
  { foto: '/mascotas/mascota-4.webp', alt: 'Gato atigrado sentado en el piso', encuadre: '50% 45%' },
  { foto: '/mascotas/mascota-5.webp', alt: 'Perrito shih tzu blanco con café sacando la lengua' },
  { foto: '/mascotas/mascota-6.webp', alt: 'Perrito negro de pelo rizado sentado en el piso' },
  { foto: '/mascotas/mascota-7.webp', alt: 'Perro negro echado en el piso' },
]

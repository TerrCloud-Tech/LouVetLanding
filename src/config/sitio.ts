/**
 * Datos públicos de LouVet. Todo lo que muestra la página sobre contacto,
 * horarios y redes sale de aquí: si algo cambia, se cambia solo en este archivo.
 */
export const SITIO = {
  nombre: 'LouVet',
  lema: 'Diagnóstico y Ecografía Veterinaria',
  frase: 'Cuidado especializado para tus mascotas, en la comodidad de tu hogar.',
  /** No hay consultorio físico: toda la atención es a domicilio. */
  modalidad: 'Atención a domicilio',
  horarios: [
    { id: 'regulares', titulo: 'Consultas regulares', horas: '9:00 a. m. a 6:00 p. m.' },
    { id: 'nocturnas', titulo: 'Consultas nocturnas', horas: '6:00 p. m. a 10:00 p. m.' },
    { id: 'emergencias', titulo: 'Emergencias', horas: 'Las 24 horas' },
  ],
  contacto: {
    /** Con código de país y sin "+", como lo pide wa.me. */
    whatsapp: '51998257055',
    whatsappVisible: '998 257 055',
    email: 'vet.louise20@gmail.com',
    mensajeWhatsapp: 'Hola LouVet, quisiera agendar una consulta para mi mascota.',
  },
  /** Si url está vacía, la red se muestra solo como texto (sin enlace). */
  redes: [
    { red: 'Facebook', usuario: 'Louvet', url: '' },
    { red: 'Instagram', usuario: '@lou.vet20', url: 'https://www.instagram.com/lou.vet20/' },
    { red: 'TikTok', usuario: '@louvet06', url: 'https://www.tiktok.com/@louvet06' },
  ],
} as const

export function enlaceWhatsapp(mensaje: string = SITIO.contacto.mensajeWhatsapp): string {
  return `https://wa.me/${SITIO.contacto.whatsapp}?text=${encodeURIComponent(mensaje)}`
}

export function enlaceCorreo(): string {
  return `mailto:${SITIO.contacto.email}?subject=${encodeURIComponent('Consulta para mi mascota')}`
}

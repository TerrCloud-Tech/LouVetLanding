import type { ComponentType } from 'react'
import {
  Bandage,
  Bone,
  FlaskConical,
  HeartPulse,
  Pill,
  ScanHeart,
  Stethoscope,
  Syringe,
} from 'lucide-react'
import { IconoCaballo } from '../components/IconoCaballo'

/** Un ícono de lucide o uno propio con la misma forma de uso. */
export type IconoServicio = ComponentType<{ className?: string; 'aria-hidden'?: boolean }>

export type Servicio = {
  /** Se usa como ancla: /servicios#ecografia */
  id: string
  nombre: string
  icono: IconoServicio
  /** Una línea para las tarjetas de Inicio. */
  resumen: string
  /** Párrafo de la página Servicios. */
  descripcion: string
  /** Detalle opcional que se lista en la página Servicios. */
  incluye?: readonly string[]
  /** Solo para los servicios que la veterinaria confirmó que se atienden en casa. */
  aDomicilio?: boolean
}

/** Servicios confirmados por la veterinaria. Precios: «consúltanos». */
export const SERVICIOS: readonly Servicio[] = [
  {
    id: 'consulta-a-domicilio',
    nombre: 'Consulta médica a domicilio',
    icono: Stethoscope,
    resumen: 'Revisamos a tu mascota en casa, sin traslados ni salas de espera.',
    descripcion:
      'Vamos a tu hogar para evaluar a tu mascota en su propio ambiente, donde está más tranquila. Es una gran opción para mascotas que se estresan al salir, que ya son mayores o que no pueden moverse con facilidad.',
    aDomicilio: true,
  },
  {
    id: 'vacunacion-y-desparasitacion',
    nombre: 'Vacunación y desparasitación',
    icono: Syringe,
    resumen: 'Sus vacunas y su desparasitación al día, según su edad.',
    descripcion:
      'Aplicamos las vacunas y la desparasitación que tu mascota necesita según su edad y su historial, y te indicamos cuándo le toca la siguiente dosis.',
    incluye: ['Vacunación', 'Desparasitación'],
  },
  {
    id: 'laboratorio-clinico',
    nombre: 'Laboratorio clínico',
    icono: FlaskConical,
    resumen: 'Hemograma, bioquímica y más análisis para un diagnóstico preciso.',
    descripcion:
      'Los análisis de laboratorio nos ayudan a saber qué le pasa a tu mascota y a seguir de cerca su tratamiento.',
    incluye: ['Hemograma', 'Bioquímica', 'Otros análisis: consúltanos'],
  },
  {
    id: 'ecografia',
    nombre: 'Ecografía',
    icono: ScanHeart,
    resumen: 'Vemos sus órganos por dentro, sin dolor y sin radiación.',
    descripcion:
      'La ecografía permite observar los órganos internos de tu mascota sin causarle dolor y sin radiación. Es una de nuestras especialidades: por algo está en nuestro nombre.',
  },
  {
    id: 'radiografia',
    nombre: 'Radiografía',
    icono: Bone,
    resumen: 'Imágenes de huesos y órganos para completar el diagnóstico.',
    descripcion:
      'La radiografía muestra huesos, articulaciones y órganos, y complementa a la ecografía cuando hace falta mirar más a fondo.',
  },
  {
    id: 'tratamientos-personalizados',
    nombre: 'Tratamientos personalizados',
    icono: Pill,
    resumen: 'Un plan de tratamiento pensado para tu mascota y su caso.',
    descripcion:
      'Cada mascota es distinta. Con el diagnóstico en la mano armamos un tratamiento a la medida de tu mascota y te explicamos cómo seguirlo en casa.',
  },
  {
    id: 'cirugias',
    nombre: 'Cirugías',
    icono: Bandage,
    resumen: 'Intervenciones quirúrgicas con el cuidado que tu mascota merece.',
    descripcion:
      'Cuando tu mascota necesita una cirugía, te explicamos el procedimiento, resolvemos tus dudas y la acompañamos en su recuperación.',
  },
  {
    id: 'especialidades-a-domicilio',
    nombre: 'Especialidades a domicilio',
    icono: HeartPulse,
    resumen: 'Dermatología, traumatología, cardiología y más, en tu hogar.',
    descripcion:
      'Consultas con especialistas sin salir de casa, para los casos que necesitan una mirada más específica.',
    incluye: ['Dermatología', 'Traumatología', 'Cardiología', 'Más especialidades: consúltanos'],
    aDomicilio: true,
  },
  {
    id: 'caballos-y-equinos',
    nombre: 'Revisión de caballos y equinos',
    icono: IconoCaballo,
    resumen: 'También revisamos caballos y otros equinos, donde estén.',
    descripcion:
      'Nuestro cuidado no se queda en perros y gatos: también hacemos revisiones a caballos y otros equinos, y vamos hasta donde se encuentran.',
    aDomicilio: true,
  },
]

export function mensajeParaServicio(servicio: Servicio): string {
  return `Hola LouVet, quisiera información sobre: ${servicio.nombre}.`
}

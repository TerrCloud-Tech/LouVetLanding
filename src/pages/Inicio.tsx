import { Link } from 'react-router'
import {
  ArrowRight,
  CalendarCheck,
  HeartHandshake,
  HouseHeart,
  MessageCircle,
  Moon,
  PawPrint,
  Siren,
  Sun,
} from 'lucide-react'
import { Contacto } from '../components/Contacto'
import { TituloSeccion } from '../components/TituloSeccion'
import { SITIO, enlaceWhatsapp } from '../config/sitio'
import { MASCOTAS, NOMBRES_PACIENTES } from '../data/mascotas'
import { SERVICIOS } from '../data/servicios'

const ICONO_HORARIO = { regulares: Sun, nocturnas: Moon, emergencias: Siren } as const

const PASOS = [
  {
    icono: MessageCircle,
    titulo: 'Escríbenos por WhatsApp',
    texto: `Cuéntanos qué necesita tu mascota al ${SITIO.contacto.whatsappVisible}.`,
  },
  {
    icono: CalendarCheck,
    titulo: 'Coordinamos la atención',
    texto: 'Acordamos contigo el día, la hora y la dirección de tu casa.',
  },
  {
    icono: HeartHandshake,
    titulo: 'Cuidamos a tu mascota',
    texto: 'La atendemos con calma y te dejamos claras las indicaciones para su cuidado.',
  },
]

const nombresPacientes = new Intl.ListFormat('es', { type: 'conjunction' }).format(NOMBRES_PACIENTES)

function Portada() {
  const [principal, segunda, tercera] = [MASCOTAS[0], MASCOTAS[2], MASCOTAS[1]]
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-marca-50 to-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:pb-24 lg:pt-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-medium text-marca-oscuro shadow-sm ring-1 ring-marca/25">
            <HouseHeart className="h-4 w-4 text-marca-700" aria-hidden />
            Consultas a domicilio · Emergencias 24 horas
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-marca-oscuro sm:text-5xl">
            Cuidado especializado para tus mascotas,{' '}
            <span className="text-marca">en la comodidad de tu hogar</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
            Somos LouVet, diagnóstico y ecografía veterinaria. Realizamos servicios para perritos,
            gatitos y caballos, los cuales incluyen: consultas generales y especializadas a
            domicilio, laboratorio clínico, ecografías, radiografías, entre otros.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={enlaceWhatsapp()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-marca-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-marca-oscuro"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Agenda por WhatsApp
            </a>
            <Link
              to="/servicios"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-marca-oscuro hover:border-marca hover:text-marca-700"
            >
              Ver servicios
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <p className="mt-6 text-sm text-slate-500">
            WhatsApp{' '}
            <span className="font-semibold text-marca-oscuro">{SITIO.contacto.whatsappVisible}</span>
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-2 grid-rows-2 gap-3 sm:gap-4">
            {/* La foto grande ocupa las dos filas sin estirarlas: su alto lo marcan las cuadradas. */}
            <div className="relative row-span-2">
              <img
                src={principal.foto}
                alt={principal.alt}
                style={{ objectPosition: principal.encuadre }}
                className="absolute inset-0 h-full w-full rounded-3xl object-cover shadow-md"
              />
            </div>
            {[segunda, tercera].map((m) => (
              <img
                key={m.foto}
                src={m.foto}
                alt={m.alt}
                style={{ objectPosition: m.encuadre }}
                className="aspect-square w-full rounded-3xl object-cover shadow-md"
              />
            ))}
          </div>
          <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lg ring-1 ring-slate-200 sm:left-8">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-marca-oscuro text-white">
              <Siren className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <p className="text-sm font-semibold text-marca-oscuro">Emergencias</p>
              <p className="text-sm text-slate-600">Las 24 horas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ResumenServicios() {
  return (
    <section id="servicios" className="scroll-mt-20 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <TituloSeccion antetitulo="Servicios" titulo="Todo lo que tu mascota necesita">
          Desde la consulta en casa hasta el diagnóstico por imágenes. Precios: consúltanos.
        </TituloSeccion>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICIOS.map((s) => (
            <li key={s.id}>
              <Link
                to={`/servicios#${s.id}`}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-marca/50 hover:shadow-md"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-marca-suave text-marca-700">
                  <s.icono className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-4 font-semibold text-marca-oscuro">{s.nombre}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">{s.resumen}</p>
                {s.aDomicilio && (
                  <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-marca-50 px-2.5 py-1 text-xs font-medium text-marca-700 ring-1 ring-marca/20">
                    <HouseHeart className="h-3.5 w-3.5" aria-hidden />A domicilio
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 text-center">
          <Link
            to="/servicios"
            className="inline-flex items-center gap-2 text-sm font-semibold text-marca-700 hover:underline"
          >
            Ver el detalle de cada servicio
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}

function ComoAgendar() {
  return (
    <section id="como-agendar" className="scroll-mt-20 bg-marca-50 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <TituloSeccion antetitulo="Cómo agendar" titulo="Así de fácil" />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {PASOS.map((p, i) => (
            <li key={p.titulo} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-marca-oscuro text-sm font-bold text-white">
                  {i + 1}
                </span>
                <p.icono className="h-6 w-6 text-marca" aria-hidden />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-marca-oscuro">{p.titulo}</h3>
              <p className="mt-1.5 leading-relaxed text-slate-600">{p.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Horarios() {
  return (
    <section id="horarios" className="scroll-mt-20 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <TituloSeccion antetitulo="Horarios" titulo="Te atendemos cuando lo necesitas" />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {SITIO.horarios.map((h) => {
            const Icono = ICONO_HORARIO[h.id]
            const destacado = h.id === 'emergencias'
            return (
              <li
                key={h.id}
                className={`rounded-2xl p-6 ${
                  destacado ? 'bg-marca-oscuro text-white' : 'border border-slate-200 bg-white'
                }`}
              >
                <Icono
                  className={`h-7 w-7 ${destacado ? 'text-marca-suave' : 'text-marca'}`}
                  aria-hidden
                />
                <h3
                  className={`mt-4 text-lg font-semibold ${destacado ? 'text-white' : 'text-marca-oscuro'}`}
                >
                  {h.titulo}
                </h3>
                <p
                  className={`mt-1 text-2xl font-bold tracking-tight ${
                    destacado ? 'text-white' : 'text-marca-700'
                  }`}
                >
                  {h.horas}
                </p>
              </li>
            )
          })}
        </ul>
        <p className="mt-8 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-slate-600">
          <HouseHeart className="h-4 w-4 text-marca-700" aria-hidden />
          Atendemos a domicilio: llevamos el cuidado de tu mascota hasta tu hogar.
        </p>
      </div>
    </section>
  )
}

function Pacientes() {
  return (
    <section id="pacientes" className="scroll-mt-20 bg-marca-50 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <TituloSeccion antetitulo="Nuestros pacientes" titulo="Parte de la familia LouVet">
          {nombresPacientes} confían su salud en nosotros.
        </TituloSeccion>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {MASCOTAS.map((m) => (
            <li key={m.foto} className="relative overflow-hidden rounded-2xl bg-white shadow-sm">
              <img
                src={m.foto}
                alt={m.alt}
                loading="lazy"
                style={{ objectPosition: m.encuadre }}
                className="aspect-[4/5] w-full object-cover transition duration-300 hover:scale-105"
              />
              {m.nombre && (
                <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-marca-oscuro shadow-sm">
                  {m.nombre}
                </span>
              )}
            </li>
          ))}
          <li className="flex flex-col items-center justify-center rounded-2xl bg-marca-oscuro p-5 text-center">
            <PawPrint className="h-8 w-8 text-marca-suave" aria-hidden />
            <p className="mt-3 font-semibold text-white">¿Tu mascota es la siguiente?</p>
            <a
              href={enlaceWhatsapp()}
              target="_blank"
              rel="noreferrer"
              className="mt-4 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-marca-oscuro hover:bg-marca-suave"
            >
              Agenda su consulta
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}

export function Inicio() {
  return (
    <>
      <Portada />
      <ResumenServicios />
      <ComoAgendar />
      <Horarios />
      <Pacientes />
      <Contacto />
    </>
  )
}

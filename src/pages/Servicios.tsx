import { Check, HouseHeart, MessageCircle } from 'lucide-react'
import { Link } from 'react-router'
import { Contacto } from '../components/Contacto'
import { enlaceWhatsapp } from '../config/sitio'
import { SERVICIOS, mensajeParaServicio } from '../data/servicios'

export function Servicios() {
  return (
    <>
      <section className="bg-gradient-to-b from-marca-50 to-white px-4 pb-12 pt-14 sm:px-6 lg:pt-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-marca-700">Servicios</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-bold tracking-tight text-marca-oscuro sm:text-5xl">
            Atención veterinaria completa para tu mascota
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
            Consultas, diagnóstico y tratamientos para perros, gatos, caballos y equinos. Te
            atendemos a domicilio. Precios: consúltanos por WhatsApp.
          </p>

          <nav aria-label="Servicios" className="mt-8 flex flex-wrap gap-2">
            {SERVICIOS.map((s) => (
              <Link
                key={s.id}
                to={`#${s.id}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-marca hover:text-marca-700"
              >
                <s.icono className="h-4 w-4 text-marca" aria-hidden />
                {s.nombre}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <div className="px-4 pb-4 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
          {SERVICIOS.map((s) => (
            <article
              key={s.id}
              id={s.id}
              className="flex scroll-mt-24 flex-col rounded-3xl md:odd:last:col-span-2 border border-slate-200 bg-white p-6 sm:p-8"
            >
              <div className="flex items-start gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-marca-suave text-marca-700">
                  <s.icono className="h-7 w-7" aria-hidden />
                </span>
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-marca-oscuro">{s.nombre}</h2>
                  {s.aDomicilio && (
                    <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-marca-50 px-2.5 py-1 text-xs font-medium text-marca-700 ring-1 ring-marca/20">
                      <HouseHeart className="h-3.5 w-3.5" aria-hidden />A domicilio
                    </span>
                  )}
                </div>
              </div>

              <p className="mt-5 leading-relaxed text-slate-600">{s.descripcion}</p>

              {s.incluye && (
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {s.incluye.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-marca" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              <div aria-hidden className="min-h-6 flex-1" />
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                <p className="text-sm text-slate-500">
                  Precio: <span className="font-semibold text-marca-oscuro">consúltanos</span>
                </p>
                <a
                  href={enlaceWhatsapp(mensajeParaServicio(s))}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-marca-700 px-4 py-2 text-sm font-semibold text-white hover:bg-marca-oscuro"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  Consultar
                  <span className="sr-only"> sobre {s.nombre} por WhatsApp</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Contacto />
    </>
  )
}

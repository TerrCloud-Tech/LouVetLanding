import { Link } from 'react-router'
import { SITIO, enlaceCorreo, enlaceWhatsapp } from '../config/sitio'
import { SERVICIOS } from '../data/servicios'
import { Logo } from './Logo'

const ANIO = new Date().getFullYear()

const claseTitulo = 'text-sm font-semibold text-marca-oscuro'
const claseEnlace = 'text-slate-600 hover:text-marca-700'

export function PiePagina() {
  return (
    <footer className="border-t border-slate-200 bg-marca-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo variante="completo" className="h-16 w-auto" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600">{SITIO.frase}</p>
        </div>

        <div>
          <h3 className={claseTitulo}>Servicios</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {SERVICIOS.map((s) => (
              <li key={s.id}>
                <Link to={`/servicios#${s.id}`} className={claseEnlace}>
                  {s.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={claseTitulo}>Horarios</h3>
          <ul className="mt-3 space-y-3 text-sm">
            {SITIO.horarios.map((h) => (
              <li key={h.id}>
                <p className="font-medium text-slate-700">{h.titulo}</p>
                <p className="text-slate-600">{h.horas}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={claseTitulo}>Contacto</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={enlaceWhatsapp()} target="_blank" rel="noreferrer" className={claseEnlace}>
                WhatsApp {SITIO.contacto.whatsappVisible}
              </a>
            </li>
            <li>
              <a href={enlaceCorreo()} className={`${claseEnlace} break-all`}>
                {SITIO.contacto.email}
              </a>
            </li>
            <li className="text-slate-600">{SITIO.modalidad}</li>
            {SITIO.redes.map((r) => (
              <li key={r.red}>
                {r.url ? (
                  <a href={r.url} target="_blank" rel="noreferrer" className={claseEnlace}>
                    {r.red} {r.usuario}
                  </a>
                ) : (
                  <span className="text-slate-600">
                    {r.red} {r.usuario}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-slate-500 sm:px-6">
          © {ANIO} {SITIO.nombre} · {SITIO.lema}
        </p>
      </div>
    </footer>
  )
}

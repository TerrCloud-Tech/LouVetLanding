import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { Menu, MessageCircle, X } from 'lucide-react'
import { enlaceWhatsapp } from '../config/sitio'
import { Logo } from './Logo'

const ENLACES = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/servicios', label: 'Servicios', end: false },
  { to: '/#horarios', label: 'Horarios', end: false },
  { to: '/#pacientes', label: 'Pacientes', end: false },
  { to: '/#contacto', label: 'Contacto', end: false },
]

export function Encabezado() {
  const [abierto, setAbierto] = useState(false)
  // El menú del celular se cierra al elegir una opción.
  const cerrar = () => setAbierto(false)

  const claseEnlace = (activo: boolean) =>
    `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
      activo ? 'text-marca-700' : 'text-slate-600 hover:text-marca-oscuro'
    }`
  // Los enlaces con # no deben marcarse como activos solo por estar en "/".
  const esActivo = (to: string, activoRuta: boolean) => (to.includes('#') ? false : activoRuta)

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" aria-label="LouVet, ir al inicio" className="shrink-0">
          <Logo className="h-8 w-auto sm:h-10" />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          {ENLACES.map((e) => (
            <NavLink
              key={e.to}
              to={e.to}
              end={e.end}
              className={({ isActive }) => claseEnlace(esActivo(e.to, isActive))}
            >
              {e.label}
            </NavLink>
          ))}
        </nav>

        <a
          href={enlaceWhatsapp()}
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-2 rounded-lg bg-marca-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-marca-oscuro lg:inline-flex"
        >
          <MessageCircle className="h-4 w-4" aria-hidden />
          Agenda tu consulta
        </a>

        <button
          type="button"
          onClick={() => setAbierto((v) => !v)}
          className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={abierto}
          aria-controls="menu-movil"
        >
          {abierto ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {abierto && (
        <nav
          id="menu-movil"
          aria-label="Principal"
          className="border-t border-slate-200 bg-white px-4 pb-4 pt-2 lg:hidden"
        >
          <div className="flex flex-col">
            {ENLACES.map((e) => (
              <NavLink
                key={e.to}
                to={e.to}
                end={e.end}
                onClick={cerrar}
                className={({ isActive }) => `${claseEnlace(esActivo(e.to, isActive))} py-3`}
              >
                {e.label}
              </NavLink>
            ))}
          </div>
          <a
            href={enlaceWhatsapp()}
            target="_blank"
            rel="noreferrer"
            onClick={cerrar}
            className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-marca-700 px-4 py-2.5 text-sm font-semibold text-white"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            Agenda tu consulta por WhatsApp
          </a>
        </nav>
      )}
    </header>
  )
}

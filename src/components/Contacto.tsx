import { AtSign, HouseHeart, Mail, MessageCircle } from 'lucide-react'
import type { ReactNode } from 'react'
import { SITIO, enlaceCorreo, enlaceWhatsapp } from '../config/sitio'
import { Ilustracion } from './Ilustracion'

function Dato({ icono, titulo, children }: { icono: ReactNode; titulo: string; children: ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-marca-suave text-marca-700">
        {icono}
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-marca-oscuro">{titulo}</p>
        <div className="mt-0.5 text-slate-600">{children}</div>
      </div>
    </li>
  )
}

const claseEnlace = 'font-medium text-marca-700 underline-offset-4 hover:underline'

/** Datos de contacto y llamado a agendar. Se usa en Inicio y en Servicios. */
export function Contacto() {
  const { contacto, redes } = SITIO

  return (
    <section id="contacto" className="scroll-mt-20 px-4 py-20 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-marca-700">Contacto</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-marca-oscuro">
            Estamos para ayudarte
          </h2>

          <ul className="mt-8 space-y-6">
            <Dato icono={<MessageCircle className="h-5 w-5" aria-hidden />} titulo="WhatsApp">
              <a href={enlaceWhatsapp()} target="_blank" rel="noreferrer" className={claseEnlace}>
                {contacto.whatsappVisible}
              </a>
            </Dato>
            <Dato icono={<Mail className="h-5 w-5" aria-hidden />} titulo="Correo">
              <a href={enlaceCorreo()} className={`${claseEnlace} break-all`}>
                {contacto.email}
              </a>
            </Dato>
            <Dato icono={<HouseHeart className="h-5 w-5" aria-hidden />} titulo={SITIO.modalidad}>
              <p>Llevamos el cuidado de tu mascota hasta tu hogar.</p>
            </Dato>
            <Dato icono={<AtSign className="h-5 w-5" aria-hidden />} titulo="Redes sociales">
              <ul className="space-y-1">
                {redes.map((r) => (
                  <li key={r.red}>
                    <span className="text-slate-500">{r.red}: </span>
                    {r.url ? (
                      <a href={r.url} target="_blank" rel="noreferrer" className={claseEnlace}>
                        {r.usuario}
                      </a>
                    ) : (
                      <span className="font-medium text-slate-700">{r.usuario}</span>
                    )}
                  </li>
                ))}
              </ul>
            </Dato>
          </ul>
        </div>

        <div className="relative flex flex-col justify-center overflow-hidden rounded-3xl bg-marca-oscuro px-6 py-12 sm:px-10">
          <Ilustracion className="pointer-events-none absolute -bottom-8 -right-8 w-64 bg-white/10 sm:w-80" />
          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              ¡Agenda tu consulta ahora!
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-marca-suave">
              Escríbenos por WhatsApp y coordinamos la atención de tu mascota. Para emergencias te
              atendemos las 24 horas.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={enlaceWhatsapp()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-marca-oscuro shadow-sm hover:bg-marca-suave"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                Escríbenos al {contacto.whatsappVisible}
              </a>
              <a
                href={enlaceCorreo()}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                <Mail className="h-4 w-4" aria-hidden />
                Escríbenos un correo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

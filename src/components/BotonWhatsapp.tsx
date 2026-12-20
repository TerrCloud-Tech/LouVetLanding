import { MessageCircle } from 'lucide-react'
import { enlaceWhatsapp } from '../config/sitio'

/** Botón fijo en la esquina para escribir por WhatsApp desde cualquier parte de la página. */
export function BotonWhatsapp() {
  return (
    <a
      href={enlaceWhatsapp()}
      target="_blank"
      rel="noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-marca-700 p-3.5 text-white shadow-lg shadow-marca-oscuro/20 transition-colors hover:bg-marca-oscuro sm:bottom-6 sm:right-6 sm:px-5"
    >
      <MessageCircle className="h-6 w-6 sm:h-5 sm:w-5" aria-hidden />
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
    </a>
  )
}

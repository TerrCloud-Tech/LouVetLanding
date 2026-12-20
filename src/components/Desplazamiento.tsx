import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'

/**
 * Al cambiar de página vuelve arriba; si la dirección trae un ancla (#contacto),
 * baja hasta esa sección, también cuando se llega desde otra página.
 * Dentro de la misma página el desplazamiento es suave; al cambiar de página es inmediato.
 */
export function Desplazamiento() {
  // key cambia en cada navegación, aunque se repita la misma dirección (clic de nuevo en «Contacto»).
  const { pathname, hash, key } = useLocation()
  const paginaAnterior = useRef(pathname)

  useEffect(() => {
    const cambioDePagina = paginaAnterior.current !== pathname
    paginaAnterior.current = pathname
    const behavior: ScrollBehavior = cambioDePagina ? 'instant' : 'smooth'

    if (!hash) {
      window.scrollTo({ top: 0, behavior })
      return
    }
    // Espera un cuadro para que la página nueva ya esté pintada.
    const id = requestAnimationFrame(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior })
    })
    return () => cancelAnimationFrame(id)
  }, [pathname, hash, key])

  return null
}

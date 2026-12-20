/**
 * Logo de LouVet (imagen con fondo transparente, pensada para fondos claros).
 * - compacto: solo la palabra, para el encabezado.
 * - completo: con el lema «Diagnóstico y Ecografía Veterinaria».
 * El tamaño se controla con la altura en className (p. ej. "h-9 w-auto").
 */
export function Logo({
  variante = 'compacto',
  className = '',
}: {
  variante?: 'compacto' | 'completo'
  className?: string
}) {
  return variante === 'completo' ? (
    <img
      src="/marca/logo.webp"
      width={960}
      height={185}
      alt="LouVet, Diagnóstico y Ecografía Veterinaria"
      className={className}
    />
  ) : (
    <img src="/marca/logo-compacto.webp" width={640} height={102} alt="LouVet" className={className} />
  )
}

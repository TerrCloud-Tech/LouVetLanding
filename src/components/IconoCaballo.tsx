/**
 * Caballo del logo de LouVet, para usarlo como ícono (lucide no trae uno).
 * Toma el color del texto (currentColor) y el tamaño de className, igual que los íconos de lucide.
 */
export function IconoCaballo({ className = '' }: { className?: string; 'aria-hidden'?: boolean }) {
  return (
    <span
      aria-hidden
      className={`inline-block bg-current ${className}`}
      style={{
        maskImage: 'url(/marca/caballo.svg)',
        WebkitMaskImage: 'url(/marca/caballo.svg)',
        maskSize: 'contain',
        WebkitMaskSize: 'contain',
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskPosition: 'center',
        WebkitMaskPosition: 'center',
      }}
    />
  )
}

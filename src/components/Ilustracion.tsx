/**
 * Ilustración de la marca (corazón con perro, gato y caballo).
 * El SVG solo da la forma; el color sale de la clase de fondo (bg-marca por defecto).
 */
export function Ilustracion({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`aspect-[916/711] bg-marca ${className}`}
      style={{
        maskImage: 'url(/marca/ilustracion.svg)',
        WebkitMaskImage: 'url(/marca/ilustracion.svg)',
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

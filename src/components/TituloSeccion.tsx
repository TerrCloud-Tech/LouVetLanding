import type { ReactNode } from 'react'

export function TituloSeccion({
  antetitulo,
  titulo,
  children,
  centrado = true,
}: {
  antetitulo: string
  titulo: string
  children?: ReactNode
  centrado?: boolean
}) {
  return (
    <div className={centrado ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className="text-sm font-semibold uppercase tracking-wider text-marca-700">{antetitulo}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-marca-oscuro sm:text-4xl">{titulo}</h2>
      {children && <p className="mt-4 text-lg leading-relaxed text-slate-600">{children}</p>}
    </div>
  )
}

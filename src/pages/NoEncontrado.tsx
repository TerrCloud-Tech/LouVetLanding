import { Link } from 'react-router'
import { Ilustracion } from '../components/Ilustracion'

export function NoEncontrado() {
  return (
    <section className="px-4 py-24 text-center sm:px-6">
      <Ilustracion className="mx-auto w-40 opacity-80" />
      <h1 className="mt-8 text-3xl font-bold tracking-tight text-slate-900">Página no encontrada</h1>
      <p className="mt-3 text-slate-600">La dirección que buscas no existe o cambió de lugar.</p>
      <Link
        to="/"
        className="mt-8 inline-flex rounded-lg bg-marca px-5 py-3 text-sm font-semibold text-white hover:bg-marca-oscuro"
      >
        Volver al inicio
      </Link>
    </section>
  )
}

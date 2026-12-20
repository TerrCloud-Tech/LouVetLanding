import { BrowserRouter, Outlet, Route, Routes } from 'react-router'
import { BotonWhatsapp } from './components/BotonWhatsapp'
import { Desplazamiento } from './components/Desplazamiento'
import { Encabezado } from './components/Encabezado'
import { PiePagina } from './components/PiePagina'
import { Inicio } from './pages/Inicio'
import { NoEncontrado } from './pages/NoEncontrado'
import { Servicios } from './pages/Servicios'

function Plantilla() {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow"
      >
        Saltar al contenido
      </a>
      <Encabezado />
      <main id="contenido" className="flex-1">
        <Outlet />
      </main>
      <PiePagina />
      <BotonWhatsapp />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Desplazamiento />
      <Routes>
        <Route element={<Plantilla />}>
          <Route index element={<Inicio />} />
          <Route path="servicios" element={<Servicios />} />
          <Route path="*" element={<NoEncontrado />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './styles.css'

import App from './App.jsx'
import { AuthProvider } from './context/AuthProvider.jsx'
import { CarrinhoProvider } from './context/CarrinhoProvider.jsx'
import Carrinho from './pages/Carrinho.jsx'
import ModalAuth from './components/ModalAuth.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'

import PaginaBicicleta from './components/PaginaBicicleta.jsx'
import PaginaProduto from './components/PaginaProduto.jsx'

import Bicicletas from './pages/Bicicletas.jsx'
import PaginaCategoriaBicicletas from './components/PaginaCategoriaBicicletas.jsx'
import Oficina from './pages/Oficina.jsx'
import Acessorios from './pages/Acessorios.jsx'
import Equipamento from './pages/Equipamento.jsx'
import GpsContaKms from './pages/GpsContaKms.jsx'
import Pedais from './pages/Pedais.jsx'
import Luzes from './pages/Luzes.jsx'
import Bolsas from './pages/Bolsas.jsx'
import Capacetes from './pages/Capacetes.jsx'
import Sapatos from './pages/Sapatos.jsx'
import Roupa from './pages/Roupa.jsx'
import Oculos from './pages/Oculos.jsx'
import Servicos from './pages/Servicos.jsx'
import Marcacoes from './pages/Marcacoes.jsx'
import Contactos from './pages/Contactos.jsx'
import NaoEncontrada from './pages/NaoEncontrada.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
       <CarrinhoProvider>
        <ScrollToTop />

        <Routes>
          {/* Página inicial */}
          <Route path="/" element={<App />} />

          {/* Bicicletas: todas, e uma só */}
          <Route path="/bicicletas" element={<Bicicletas />} />
          <Route path="/estrada" element={<PaginaCategoriaBicicletas categoria="estrada" />} />
          <Route path="/btt" element={<PaginaCategoriaBicicletas categoria="btt" />} />
          <Route path="/gravel" element={<PaginaCategoriaBicicletas categoria="gravel" />} />
          <Route path="/bicicletas/:id" element={<PaginaBicicleta />} />

          {/* Acessórios e equipamento: todos, por tipo, e um só */}
          <Route path="/acessorios" element={<Acessorios />} />
          <Route path="/acessorios/gps-e-conta-kms" element={<GpsContaKms />} />
          <Route path="/acessorios/pedais" element={<Pedais />} />
          <Route path="/acessorios/luzes" element={<Luzes />} />
          <Route path="/acessorios/bolsas" element={<Bolsas />} />

          <Route path="/equipamento" element={<Equipamento />} />
          <Route path="/equipamento/capacetes" element={<Capacetes />} />
          <Route path="/equipamento/sapatos" element={<Sapatos />} />
          <Route path="/equipamento/roupa" element={<Roupa />} />
          <Route path="/equipamento/oculos" element={<Oculos />} />

          <Route path="/produto/:id" element={<PaginaProduto />} />

          {/* Oficina e contactos */}
          <Route path="/oficina" element={<Oficina />} />
          <Route path="/oficina/servicos" element={<Servicos />} />
          <Route path="/oficina/marcacoes" element={<Marcacoes />} />
          <Route path="/contactos" element={<Contactos />} />
          <Route path="/carrinho" element={<Carrinho />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>

        {/* Pop-up de entrar / registar (abre a partir da navbar) */}
        <ModalAuth />
       </CarrinhoProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)

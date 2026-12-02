import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles.css";

import App from "./App.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";

import EstradaOpcao1 from "./paginas/EstradaOpcao1.jsx";
import EstradaOpcao2 from "./paginas/EstradaOpcao2.jsx";
import EstradaOpcao3 from "./paginas/EstradaOpcao3.jsx";
import BttOpcao1 from "./paginas/BttOpcao1.jsx";
import BttOpcao2 from "./paginas/BttOpcao2.jsx";
import BttOpcao3 from "./paginas/BttOpcao3.jsx";
import GravelOpcao1 from "./paginas/GravelOpcao1.jsx";
import GravelOpcao2 from "./paginas/GravelOpcao2.jsx";
import GravelOpcao3 from "./paginas/GravelOpcao3.jsx";
import GpsContaKms from "./paginas/GpsContaKms.jsx";
import Pedais from "./paginas/Pedais.jsx";
import Luzes from "./paginas/Luzes.jsx";
import Bolsas from "./paginas/Bolsas.jsx";
import Capacetes from "./paginas/Capacetes.jsx";
import Sapatos from "./paginas/Sapatos.jsx";
import Roupa from "./paginas/Roupa.jsx";
import Oculos from "./paginas/Oculos.jsx";
import Servicos from "./paginas/Servicos.jsx";
import Marcacoes from "./paginas/Marcacoes.jsx";
import Contactos from "./paginas/Contactos.jsx";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Página inicial */}
        <Route path="/" element={<App />} />

        {/* Estrada */}
        <Route path="/estrada/opcao-1" element={<EstradaOpcao1 />} />
        <Route path="/estrada/opcao-2" element={<EstradaOpcao2 />} />
        <Route path="/estrada/opcao-3" element={<EstradaOpcao3 />} />

        {/* BTT */}
        <Route path="/btt/opcao-1" element={<BttOpcao1 />} />
        <Route path="/btt/opcao-2" element={<BttOpcao2 />} />
        <Route path="/btt/opcao-3" element={<BttOpcao3 />} />

        {/* Gravel */}
        <Route path="/gravel/opcao-1" element={<GravelOpcao1 />} />
        <Route path="/gravel/opcao-2" element={<GravelOpcao2 />} />
        <Route path="/gravel/opcao-3" element={<GravelOpcao3 />} />

        {/* Acessórios */}
        <Route path="/acessorios/gps-e-conta-kms" element={<GpsContaKms />} />
        <Route path="/acessorios/pedais" element={<Pedais />} />
        <Route path="/acessorios/luzes" element={<Luzes />} />
        <Route path="/acessorios/bolsas" element={<Bolsas />} />

        {/* Equipamento */}
        <Route path="/equipamento/capacetes" element={<Capacetes />} />
        <Route path="/equipamento/sapatos" element={<Sapatos />} />
        <Route path="/equipamento/roupa" element={<Roupa />} />
        <Route path="/equipamento/oculos" element={<Oculos />} />

        {/* Oficina */}
        <Route path="/oficina/servicos" element={<Servicos />} />
        <Route path="/oficina/marcacoes" element={<Marcacoes />} />

        {/* Contactos */}
        <Route path="/contactos" element={<Contactos />} />
        
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);

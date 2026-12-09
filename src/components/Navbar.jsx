import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { buscarBicicletas } from '../services/buscarBicicleta'
import { agruparPorCategoria, etiquetaCategoria } from '../services/categorias'
import { useAuth } from '../context/useAuth.js'
import { useCarrinho } from '../context/useCarrinho.js'
import './navbar.css'
import logo from '../assets/logo.jpg'

// Menu principal. Para mudar nomes, opções ou endereços, edita esta lista.
// "to" é o endereço da página (igual ao path da Route no main.jsx).
// "mega: true" = menu grande com as bicicletas em colunas (vem do JSON).
const menu = [
  { titulo: 'Bicicletas', to: '/bicicletas', mega: true },
  {
    titulo: 'Acessórios',
    to: '/acessorios',
    opcoes: [
      { nome: 'Gps e Conta-kms', to: '/acessorios/gps-e-conta-kms' },
      { nome: 'Pedais', to: '/acessorios/pedais' },
      { nome: 'Luzes', to: '/acessorios/luzes' },
      { nome: 'Bolsas', to: '/acessorios/bolsas' },
    ],
  },
  {
    titulo: 'Equipamento',
    to: '/equipamento',
    opcoes: [
      { nome: 'Capacetes', to: '/equipamento/capacetes' },
      { nome: 'Sapatos', to: '/equipamento/sapatos' },
      { nome: 'Roupa', to: '/equipamento/roupa' },
      { nome: 'Óculos', to: '/equipamento/oculos' },
    ],
  },
  {
    titulo: 'Oficina',
    to: '/oficina',
    opcoes: [
      { nome: 'Serviços', to: '/oficina/servicos' },
      { nome: 'Marcações', to: '/oficina/marcacoes' },
    ],
  },
  { titulo: 'Contactos', to: '/contactos' },
]

// As bicicletas só são pedidas uma vez, mesmo que a navbar apareça em várias páginas
let pedidoBicicletas = null

function carregarBicicletas() {
  if (!pedidoBicicletas) {
    pedidoBicicletas = buscarBicicletas().catch(erro => {
      console.log(erro)
      pedidoBicicletas = null
      return []
    })
  }
  return pedidoBicicletas
}

// Fecha o menu do telemóvel depois de clicar num link
function fecharMenu() {
  const caixa = document.getElementById('menu-toggle')
  if (caixa) caixa.checked = false
}

function Navbar() {

  const { cliente, abrirModal, sair } = useAuth()
  const { quantidadeTotal } = useCarrinho()
  const [bicicletas, setBicicletas] = useState([])

  useEffect(() => {
    carregarBicicletas().then(lista => setBicicletas(lista))
  }, [])

  // [{ categoria: 'estrada', itens: [bicicletas...] }, ...]
  const colunas = agruparPorCategoria(bicicletas)

  return (
    <header className="navbar">
      <Link to="/" className="navbar__logo" aria-label="PedalaRia - página inicial" onClick={fecharMenu}>
        <img src={logo} alt="PedalaRia" />
      </Link>

      <input type="checkbox" id="menu-toggle" className="navbar__toggle" />
      <label htmlFor="menu-toggle" className="navbar__burger" aria-label="Abrir menu">
        <span></span>
        <span></span>
        <span></span>
      </label>

      <nav className="navbar__menu" aria-label="Navegação principal">
        <ul>
          {menu.map((item) => (
            <li key={item.titulo} className="navbar__item">
              {item.to ? (
                <Link to={item.to} className="navbar__link" onClick={fecharMenu}>
                  {item.titulo}
                </Link>
              ) : (
                <span className="navbar__link" tabIndex={0}>
                  {item.titulo}
                </span>
              )}

              {/* Menu grande: uma coluna por categoria de bicicleta */}
              {item.mega && colunas.length > 0 && (
                <div className="dropdown dropdown--mega">
                  <div className="mega">
                    {colunas.map((coluna) => (
                      <div key={coluna.categoria} className="mega__coluna">
                        <Link
                          className="mega__titulo"
                          to={`/${coluna.categoria}`}
                          onClick={fecharMenu}
                        >
                          {etiquetaCategoria(coluna.categoria)}
                        </Link>
                        <ul>
                          {coluna.itens.map((bicicleta) => (
                            <li key={bicicleta.id}>
                              <Link to={`/bicicletas/${bicicleta.id}`} onClick={fecharMenu}>
                                {bicicleta.marca} {bicicleta.modelo}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Menus simples */}
              {item.opcoes?.length > 0 && (
                <div className="dropdown">
                  <ul className="dropdown__panel">
                    {item.opcoes.map((opcao) => (
                      <li key={opcao.to}>
                        <Link to={opcao.to} onClick={fecharMenu}>
                          {opcao.nome}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div className="navbar__auth">
        <Link to="/carrinho" className="navbar__carrinho" aria-label={`Carrinho (${quantidadeTotal} artigos)`} onClick={fecharMenu}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M3 4h2l2.4 11h10.2L20 7H6.2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="9" cy="19.5" r="1.4" fill="currentColor" />
            <circle cx="17" cy="19.5" r="1.4" fill="currentColor" />
          </svg>
          {quantidadeTotal > 0 && <span className="navbar__contador">{quantidadeTotal}</span>}
        </Link>
        {cliente ? (
          <>
            <span className="navbar__ola">Olá, {cliente.nome.split(' ')[0]}</span>
            <button className="link-registar" onClick={sair}>Sair</button>
          </>
        ) : (
          <>
            <button className="btn-entrar" onClick={() => abrirModal('entrar')}>Entrar</button>
            <button className="link-registar" onClick={() => abrirModal('registar')}>Registar</button>
          </>
        )}
      </div>
    </header>
  )
}

export default Navbar

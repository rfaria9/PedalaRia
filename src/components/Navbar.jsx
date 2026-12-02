import { Link } from 'react-router-dom'

// Menu principal. Para mudar nomes, opções ou endereços, edita esta lista.
// "to" é o endereço da página (igual ao path da Route no main.jsx). Um título sem "to" só abre o menu a descer.
const menu = [
  {
    titulo: 'Estrada',
    opcoes: [
      { nome: 'Opção 1', to: '/estrada/opcao-1' },
      { nome: 'Opção 2', to: '/estrada/opcao-2' },
      { nome: 'Opção 3', to: '/estrada/opcao-3' },
    ],
  },
  {
    titulo: 'BTT',
    opcoes: [
      { nome: 'Opção 1', to: '/btt/opcao-1' },
      { nome: 'Opção 2', to: '/btt/opcao-2' },
      { nome: 'Opção 3', to: '/btt/opcao-3' },
    ],
  },
  {
    titulo: 'Gravel',
    opcoes: [
      { nome: 'Opção 1', to: '/gravel/opcao-1' },
      { nome: 'Opção 2', to: '/gravel/opcao-2' },
      { nome: 'Opção 3', to: '/gravel/opcao-3' },
    ],
  },
  {
    titulo: 'Acessórios',
    opcoes: [
      { nome: 'Gps e Conta-kms', to: '/acessorios/gps-e-conta-kms' },
      { nome: 'Pedais', to: '/acessorios/pedais' },
      { nome: 'Luzes', to: '/acessorios/luzes' },
      { nome: 'Bolsas', to: '/acessorios/bolsas' },
    ],
  },
  {
    titulo: 'Equipamento',
    opcoes: [
      { nome: 'Capacetes', to: '/equipamento/capacetes' },
      { nome: 'Sapatos', to: '/equipamento/sapatos' },
      { nome: 'Roupa', to: '/equipamento/roupa' },
      { nome: 'Óculos', to: '/equipamento/oculos' },
    ],
  },
  {
    titulo: 'Oficina',
    opcoes: [
      { nome: 'Serviços', to: '/oficina/servicos' },
      { nome: 'Marcações', to: '/oficina/marcacoes' },
    ],
  },
  { titulo: 'Contactos', to: '/contactos', opcoes: [] },
]

// Fecha o menu do telemóvel depois de clicar num link
function fecharMenu() {
  const caixa = document.getElementById('menu-toggle')
  if (caixa) caixa.checked = false
}

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="navbar__logo" aria-label="PedalaRia - página inicial" onClick={fecharMenu}>
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
          <circle cx="6" cy="16" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="18" cy="16" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M6 16l4-8h5l3 8M10 8l3 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>PedalaRia</span>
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

              {item.opcoes.length > 0 && (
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

      <button className="navbar__search" aria-label="Pesquisar">
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M15.5 15.5L21 21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>
    </header>
  )
}

export default Navbar
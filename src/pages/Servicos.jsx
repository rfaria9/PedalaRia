import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import { useDados } from '../hooks/useDados.js'
import { buscarServicos } from '../services/oficina.js'
import { formatarPreco } from '../services/buscarProdutos.js'
import '../components/oficina.css'

function Servicos() {

  const { dados: servicos, aCarregar, falhou } = useDados(buscarServicos, 'servicos')

  return (
    <>
      <Navbar />
      <main className="pagina pagina--larga">
        <p className="pagina__categoria">Oficina</p>
        <h1 className="pagina__titulo">Serviços</h1>
        <hr className="pagina__linha" />
        <p className="pagina__texto">
          Tratamos da tua bicicleta na nossa oficina. Escolhe um serviço e marca a data que te der mais jeito.
        </p>

        {aCarregar && <p className="produto__carregar">A carregar...</p>}
        {falhou && <p className="produto__carregar">Não foi possível carregar os serviços. O json-server está ligado?</p>}

        {servicos && (
          <ul className="servicos">
            {servicos.map(s => (
              <li key={s.id} className="servico">
                <h2 className="servico__nome">{s.nome}</h2>
                <p className="servico__descricao">{s.descricao}</p>
                <p className="servico__info">
                  <span>{s.duracao} min</span>
                  <span>desde {formatarPreco(s.preco)}</span>
                </p>
                <Link to={`/oficina/marcacoes?servico=${s.id}`} className="servico__marcar">Marcar</Link>
              </li>
            ))}
          </ul>
        )}
      </main>
    </>
  )
}

export default Servicos

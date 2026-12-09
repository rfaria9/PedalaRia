import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import '../components/oficina.css'

export default function Oficina() {
  return (
    <>
      <Navbar />
      <main className="pagina pagina--larga oficina-pagina">
        <p className="pagina__categoria">PedalaRia</p>
        <h1 className="pagina__titulo">Oficina</h1>
        <hr className="pagina__linha" />
        <p className="pagina__texto">
          Na oficina PedalaRia cuidamos da tua bicicleta para que possas pedalar com segurança,
          conforto e confiança. Fazemos manutenção preventiva, diagnóstico e reparações,
          com atenção aos componentes e às necessidades de cada ciclista. Consulta os serviços
          disponíveis e marca o atendimento que melhor se adapta à tua bicicleta.
        </p>
        <div className="oficina-acoes">
          <section className="oficina-acao">
            <h2>Serviços de oficina</h2>
            <p>Consulta os serviços disponíveis, respetivas descrições, duração estimada e preços.</p>
            <Link to="/oficina/servicos" className="servico__marcar">Ver serviços</Link>
          </section>
          <section className="oficina-acao">
            <h2>Marcações</h2>
            <p>Escolhe o serviço, indica o dia e seleciona um dos horários disponíveis.</p>
            <Link to="/oficina/marcacoes" className="servico__marcar">Fazer marcação</Link>
          </section>
        </div>
      </main>
    </>
  )
}

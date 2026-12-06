import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'

// Aparece quando o endereço não existe (ex.: /qualquer-coisa)
function NaoEncontrada() {
  return (
    <>
      <Navbar />
      <main className="pagina">
        <p className="pagina__categoria">Erro 404</p>
        <h1 className="pagina__titulo">Página não encontrada</h1>
        <hr className="pagina__linha" />
        <p className="pagina__texto">
          O endereço que abriste não existe. <Link to="/" style={{ textDecoration: 'underline' }}>Voltar ao início</Link>
        </p>
      </main>
    </>
  )
}

export default NaoEncontrada

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import CartaoProduto from './CartaoProduto.jsx'
import { buscarBicicletas } from '../services/buscarBicicleta'
import { etiquetaCategoria } from '../services/categorias'
import './catalogo.css'

const DESCRICOES = {
  estrada: 'Bicicletas leves e eficientes, desenhadas para velocidade em estrada, treinos e competição.',
  btt: 'Modelos robustos para trilhos e montanha, com opções de hardtail e suspensão total.',
  gravel: 'Bicicletas versáteis para estrada, caminhos e aventuras, prontas para percorrer qualquer percurso.',
}

// Catálogo de uma categoria de bicicletas, reutilizando os dados do db.json.
export default function PaginaCategoriaBicicletas({ categoria }) {
  const [resultado, setResultado] = useState({ categoria: null, bicicletas: null, falhou: false })

  useEffect(() => {
    let cancelado = false
    buscarBicicletas()
      .then(lista => {
        if (!cancelado) {
          setResultado({
            categoria,
            bicicletas: lista.filter(b => b.categoria?.toLowerCase() === categoria),
            falhou: false,
          })
        }
      })
      .catch(erro => {
        console.error(erro)
        if (!cancelado) setResultado({ categoria, bicicletas: null, falhou: true })
      })
    return () => { cancelado = true }
  }, [categoria])

  const aCarregar = resultado.categoria !== categoria
  const bicicletas = aCarregar ? null : resultado.bicicletas
  const titulo = etiquetaCategoria(categoria)

  return (
    <>
      <Navbar />
      <main className="produto">
        <nav className="produto__migalhas" aria-label="Localização">
          <Link to="/">Início</Link><span>/</span>
          <Link to="/bicicletas">Bicicletas</Link><span>/</span>
          <span>{titulo}</span>
        </nav>
        <header className="catalogo__cabecalho">
          <h1 className="catalogo__titulo">{titulo}</h1>
          {bicicletas && <p className="catalogo__contagem">{bicicletas.length} {bicicletas.length === 1 ? 'bicicleta' : 'bicicletas'}</p>}
        </header>
        <p className="categoria__descricao">{DESCRICOES[categoria]}</p>
        {aCarregar && <p className="produto__carregar">A carregar bicicletas...</p>}
        {!aCarregar && resultado.falhou && <p className="produto__carregar">Não foi possível carregar os dados. O json-server está ligado?</p>}
        {bicicletas?.length === 0 && <p className="produto__carregar">De momento não existem bicicletas nesta categoria.</p>}
        {bicicletas?.length > 0 && (
          <div className="catalogo">
            {bicicletas.map(b => <CartaoProduto key={b.id} produto={b} para={`/bicicletas/${b.id}`} />)}
          </div>
        )}
      </main>
    </>
  )
}

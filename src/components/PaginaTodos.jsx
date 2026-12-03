import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { buscarTodos } from '../services/buscarProdutos'
import { agruparPorCategoria, etiquetaCategoria } from '../services/categorias'
import Navbar from './Navbar.jsx'
import CartaoProduto from './CartaoProduto.jsx'
import './catalogo.css'

// Todos os produtos de uma lista, em grelha e separados por categoria.
// lista: 'bicicletas' | 'acessorios' | 'equipamentos'
// para(produto): endereço da página de cada produto
export default function PaginaTodos({ lista, titulo, para }) {

    const [produtos, setProdutos] = useState(null)
    const [falhou, setFalhou] = useState(false)

    useEffect(() => {

        setProdutos(null)
        setFalhou(false)

        buscarTodos(lista)
            .then(resultado => setProdutos(resultado))
            .catch(erro => {
                console.log(erro)
                setFalhou(true)
            })

    }, [lista])

    const grupos = produtos ? agruparPorCategoria(produtos) : []

    return (
        <>
            <Navbar />

            <main className="produto">
                <nav className="produto__migalhas" aria-label="Localização">
                    <Link to="/">Início</Link>
                    <span>/</span>
                    <span>{titulo}</span>
                </nav>

                <header className="catalogo__cabecalho">
                    <h1 className="catalogo__titulo">{titulo}</h1>
                    {produtos && <p className="catalogo__contagem">{produtos.length} produtos</p>}
                </header>

                {!produtos && !falhou && <p className="produto__carregar">A carregar...</p>}

                {falhou && (
                    <p className="produto__carregar">
                        Não foi possível carregar os dados. O json-server está ligado?
                    </p>
                )}

                {grupos.map(grupo => (
                    <section key={grupo.categoria} className="grupo">
                        <h2 className="grupo__titulo">
                            {etiquetaCategoria(grupo.categoria)}
                            <span>{grupo.itens.length} {grupo.itens.length === 1 ? 'produto' : 'produtos'}</span>
                        </h2>

                        <div className="catalogo">
                            {grupo.itens.map(p => (
                                <CartaoProduto key={p.id} produto={p} para={para(p)} />
                            ))}
                        </div>
                    </section>
                ))}
            </main>
        </>
    )
}

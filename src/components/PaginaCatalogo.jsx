import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { buscarProdutos } from '../services/buscarProdutos'
import Navbar from './Navbar.jsx'
import CartaoProduto from './CartaoProduto.jsx'
import './catalogo.css'

// Grelha com todos os produtos de um tipo (ex.: todos os capacetes).
// lista: 'acessorios' ou 'equipamentos'
// categoria: texto igual ao campo "categoria" do JSON
// grupo/titulo: só servem para o título e o caminho no topo
export default function PaginaCatalogo({ lista, categoria, grupo, titulo }) {

    // Guardamos o pedido a que o resultado pertence (ver PaginaDetalhe)
    const pedido = `${lista}|${categoria}`
    const [resultado, setResultado] = useState({ pedido: null, produtos: null, falhou: false })

    useEffect(() => {

        let cancelado = false

        buscarProdutos(lista, categoria)
            .then(produtos => {
                if (!cancelado) setResultado({ pedido, produtos, falhou: false })
            })
            .catch(erro => {
                console.log(erro)
                if (!cancelado) setResultado({ pedido, produtos: null, falhou: true })
            })

        return () => { cancelado = true }

    }, [lista, categoria, pedido])

    const aCarregar = resultado.pedido !== pedido
    const falhou = !aCarregar && resultado.falhou
    const produtos = aCarregar ? null : resultado.produtos

    return (
        <>
            <Navbar />

            <main className="produto">
                <nav className="produto__migalhas" aria-label="Localização">
                    <Link to="/">Início</Link>
                    <span>/</span>
                    <span>{grupo}</span>
                    <span>/</span>
                    <span>{titulo}</span>
                </nav>

                <header className="catalogo__cabecalho">
                    <h1 className="catalogo__titulo">{titulo}</h1>
                    {produtos && (
                        <p className="catalogo__contagem">
                            {produtos.length} {produtos.length === 1 ? 'produto' : 'produtos'}
                        </p>
                    )}
                </header>

                {!produtos && !falhou && <p className="produto__carregar">A carregar...</p>}

                {falhou && (
                    <p className="produto__carregar">
                        Não foi possível carregar os dados. O json-server está ligado?
                    </p>
                )}

                {produtos && produtos.length === 0 && (
                    <p className="produto__carregar">Não há produtos nesta categoria.</p>
                )}

                {produtos && produtos.length > 0 && (
                    <div className="catalogo">
                        {produtos.map(p => (
                            <CartaoProduto key={p.id} produto={p} para={`/produto/${p.id}`} />
                        ))}
                    </div>
                )}
            </main>
        </>
    )
}

import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { buscarProdutos, urlImagem, formatarPreco } from '../services/buscarProdutos'
import Navbar from './Navbar.jsx'
import ImagemProduto from './ImagemProduto.jsx'
import './catalogo.css'

// Grelha com todos os produtos de um tipo (ex.: todos os capacetes).
// lista: 'acessorios' ou 'equipamentos'
// categoria: texto igual ao campo "categoria" do JSON
// grupo/titulo: só servem para o título e o caminho no topo
export default function PaginaCatalogo({ lista, categoria, grupo, titulo }) {

    const [produtos, setProdutos] = useState(null)

    useEffect(() => {

        setProdutos(null)

        buscarProdutos(lista, categoria)
            .then(resultado => setProdutos(resultado))
            .catch(erro => {
                console.log(erro)
                setProdutos([])
            })

    }, [lista, categoria])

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

                {!produtos && <p className="produto__carregar">A carregar...</p>}

                {produtos && produtos.length === 0 && (
                    <p className="produto__carregar">Não há produtos nesta categoria.</p>
                )}

                {produtos && produtos.length > 0 && (
                    <div className="catalogo">
                        {produtos.map(p => (
                            <article key={p.id} className="cartao">
                                <div className="cartao__imagem">
                                    <ImagemProduto src={urlImagem(p.imagem)} alt={`${p.marca} ${p.modelo}`} />
                                </div>
                                <div className="cartao__corpo">
                                    <p className="cartao__marca">{p.marca}</p>
                                    <h2 className="cartao__modelo">{p.modelo}</h2>
                                    <p className="cartao__descricao">{p.descricao}</p>
                                    <p className="cartao__preco">{formatarPreco(p.preco, p.moeda)}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </main>
        </>
    )
}

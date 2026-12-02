import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { buscarBicicleta } from '../services/buscarBicicleta'
import { urlImagem, formatarPreco } from '../services/buscarProdutos'
import Navbar from './Navbar.jsx'
import ImagemProduto from './ImagemProduto.jsx'

const TAMANHOS = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL']

// Página de uma bicicleta. Recebe o id (ex.: "EST001") e o nome da categoria.
export default function PaginaBicicleta({ id, categoria }) {

    const [bicicleta, setBicicleta] = useState(null)
    const [estado, setEstado] = useState('a-carregar')
    const [imagemAtual, setImagemAtual] = useState(0)
    const [tamanho, setTamanho] = useState('M')
    const [ampliada, setAmpliada] = useState(false)

    useEffect(() => {

        setEstado('a-carregar')
        setImagemAtual(0)

        buscarBicicleta(id)
            .then(resultado => {
                setBicicleta(resultado)
                setEstado(resultado ? 'ok' : 'erro')
            })
            .catch(erro => {
                console.log(erro)
                setEstado('erro')
            })

    }, [id])

    const imagens = bicicleta?.imagens ?? (bicicleta?.imagem ? [bicicleta.imagem] : [])
    const total = Math.max(imagens.length, 1)
    const nome = bicicleta ? `${bicicleta.marca} ${bicicleta.modelo}` : ''

    return (
        <>
            <Navbar />

            <main className="produto">
                <nav className="produto__migalhas" aria-label="Localização">
                    <Link to="/">Início</Link>
                    <span>/</span>
                    <span>{categoria}</span>
                    {estado === 'ok' && (
                        <>
                            <span>/</span>
                            <span>{nome}</span>
                        </>
                    )}
                </nav>

                {estado === 'a-carregar' && <p className="produto__carregar">A carregar...</p>}
                {estado === 'erro' && <p className="produto__carregar">Bicicleta não encontrada.</p>}

                {estado === 'ok' && (
                    <div className="produto__layout">

                        {/* ===== Galeria ===== */}
                        <section className={ampliada ? 'galeria galeria--ampliada' : 'galeria'}>
                            <div className="galeria__imagem">
                                <ImagemProduto key={imagens[imagemAtual]} src={urlImagem(imagens[imagemAtual])} alt={nome} />
                            </div>

                            <button
                                className="galeria__ampliar"
                                onClick={() => setAmpliada(!ampliada)}
                                aria-label={ampliada ? 'Fechar imagem ampliada' : 'Ampliar imagem'}
                            >
                                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                                    <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>

                        </section>

                        {/* ===== Informação ===== */}
                        <aside className="produto__info">
                            <div className="produto__bloco">
                                <h1 className="produto__nome">{nome}</h1>
                                <p className="produto__preco">{formatarPreco(bicicleta.preco, bicicleta.moeda)}</p>
                            </div>

                            {bicicleta.descricao && (
                                <div className="produto__bloco">
                                    <h2 className="produto__subtitulo">Descrição</h2>
                                    <p className="produto__descricao">{bicicleta.descricao}</p>
                                </div>
                            )}

                            {bicicleta.caracteristicas?.length > 0 && (
                                <div className="produto__bloco">
                                    <h2 className="produto__subtitulo">Características principais</h2>
                                    <ul className="produto__lista">
                                        {bicicleta.caracteristicas.map(c => (
                                            <li key={c}>{c}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            <div className="produto__bloco">
                                <h2 className="produto__subtitulo">Tamanho: {tamanho}</h2>
                                <div className="tamanhos">
                                    {(bicicleta.tamanhos ?? TAMANHOS).map(t => (
                                        <button
                                            key={t}
                                            className={t === tamanho ? 'tamanhos__botao tamanhos__botao--ativo' : 'tamanhos__botao'}
                                            onClick={() => setTamanho(t)}
                                            aria-pressed={t === tamanho}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="produto__bloco">
                                <Link to="/contactos" className="produto__loja">
                                    <strong>Consultar Disponibilidade</strong>
                                    
                                </Link>
                            </div>

                            <div className="produto__bloco produto__codigo">
                                <strong>Código do produto</strong>
                                <span>{bicicleta.codigo ?? bicicleta.id}</span>
                            </div>
                        </aside>
                    </div>
                )}
            </main>
        </>
    )
}

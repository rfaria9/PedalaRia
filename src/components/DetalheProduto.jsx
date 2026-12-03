import { useState } from 'react'
import { Link } from 'react-router-dom'
import { urlImagem, formatarPreco } from '../services/buscarProdutos'
import ImagemProduto from './ImagemProduto.jsx'

const TAMANHOS = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL']

// Galeria + painel de informação.
// comTamanhos: mostra os botões de tamanho (bicicletas sim, acessórios não).
function DetalheProduto({ produto, comTamanhos = false }) {

    const [imagemAtual, setImagemAtual] = useState(0)
    const [tamanho, setTamanho] = useState('M')
    const [ampliada, setAmpliada] = useState(false)

    const imagens = produto.imagens ?? (produto.imagem ? [produto.imagem] : [])
    const total = Math.max(imagens.length, 1)
    const nome = `${produto.marca} ${produto.modelo}`.trim()

    return (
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
                    <p className="produto__preco">{formatarPreco(produto.preco, produto.moeda)}</p>
                </div>

                {produto.descricao && (
                    <div className="produto__bloco">
                        <h2 className="produto__subtitulo">Descrição</h2>
                        <p className="produto__descricao">{produto.descricao}</p>
                    </div>
                )}

                {produto.caracteristicas?.length > 0 && (
                    <div className="produto__bloco">
                        <h2 className="produto__subtitulo">Características principais</h2>
                        <ul className="produto__lista">
                            {produto.caracteristicas.map(c => (
                                <li key={c}>{c}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {comTamanhos && (
                    <div className="produto__bloco">
                        <h2 className="produto__subtitulo">Tamanho: {tamanho}</h2>
                        <div className="tamanhos">
                            {(produto.tamanhos ?? TAMANHOS).map(t => (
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
                )}

                <div className="produto__bloco">
                    <Link to="/contactos" className="produto__loja">
                        <strong>Consultar stock</strong>
                    </Link>
                </div>

                <div className="produto__bloco produto__codigo">
                    <strong>Código do produto</strong>
                    <span>{produto.codigo ?? produto.id}</span>
                </div>
            </aside>

        </div>
    )
}

export default DetalheProduto

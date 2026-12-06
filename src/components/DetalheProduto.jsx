import { useState } from 'react'
import { Link } from 'react-router-dom'
import { urlImagem, formatarPreco, listaDoId } from '../services/buscarProdutos'
import { useCarrinho } from '../context/useCarrinho.js'
import ImagemProduto from './ImagemProduto.jsx'

const TAMANHOS = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL']

// Stock do tamanho escolhido.
// stock pode ser um número (acessórios) ou um objeto { M: 2, L: 0 } (bicicletas).
// Devolve null quando não há informação.
function stockDoTamanho(stock, tamanho) {
    if (typeof stock === 'number') return stock
    if (stock && typeof stock === 'object') return stock[tamanho] ?? 0
    return null
}

// Estado (cor + texto) a mostrar a partir do stock
function descreverStock(stock, tamanho, comTamanhos) {

    const n = stockDoTamanho(stock, tamanho)

    if (n === null) {
        return { tipo: 'neutro', titulo: 'Sem informação de stock', texto: 'Fala com a loja para confirmar.' }
    }

    const onde = comTamanhos ? ` no tamanho ${tamanho}` : ''

    if (n === 0) {
        if (comTamanhos && typeof stock === 'object') {
            const outros = Object.keys(stock).filter(t => stock[t] > 0)
            if (outros.length > 0) {
                return { tipo: 'esgotado', titulo: `Tamanho ${tamanho} esgotado`, texto: `Disponível em: ${outros.join(', ')}.` }
            }
            return { tipo: 'esgotado', titulo: 'Esgotado', texto: 'Esgotado em todos os tamanhos.' }
        }
        return { tipo: 'esgotado', titulo: 'Esgotado', texto: 'De momento não temos unidades.' }
    }

    if (n <= 3) {
        return { tipo: 'poucas', titulo: 'Últimas unidades', texto: `${n} ${n === 1 ? 'unidade' : 'unidades'} em stock${onde}.` }
    }

    return { tipo: 'disponivel', titulo: 'Disponível', texto: `${n} unidades em stock${onde}.` }
}

// Galeria + painel de informação.
// comTamanhos: mostra os botões de tamanho (bicicletas sim, acessórios não).
function DetalheProduto({ produto, comTamanhos = false }) {

    const [tamanho, setTamanho] = useState('M')
    const [ampliada, setAmpliada] = useState(false)
    const [adicionado, setAdicionado] = useState(false)

    const { itens, pronto, adicionar } = useCarrinho()

    const imagem = produto.imagens?.[0] ?? produto.imagem
    const nome = `${produto.marca} ${produto.modelo}`.trim()

    // disponibilidade: aparece logo, e nas bicicletas muda com o tamanho escolhido
    const resumo = descreverStock(produto.stock, tamanho, comTamanhos)
    const emStock = stockDoTamanho(produto.stock, tamanho) ?? 0

    // quantas unidades deste produto/tamanho já estão no carrinho
    const chave = `${produto.id}|${comTamanhos ? tamanho : ''}`
    const noCarrinho = itens.find(i => i.chave === chave)?.quantidade ?? 0
    const podeAdicionar = pronto && emStock - noCarrinho > 0

    function escolherTamanho(t) {
        setTamanho(t)
        setAdicionado(false)
    }

    function juntarAoCarrinho() {
        adicionar({
            id: produto.id,
            lista: listaDoId(produto.id),
            nome,
            preco: produto.preco,
            imagem,
            tamanho: comTamanhos ? tamanho : null,
            max: emStock,
        })
        setAdicionado(true)
    }

    function classeTamanho(t) {
        let classe = 'tamanhos__botao'
        if (t === tamanho) classe += ' tamanhos__botao--ativo'
        if (stockDoTamanho(produto.stock, t) === 0) classe += ' tamanhos__botao--esgotado'
        return classe
    }

    return (
        <div className="produto__layout">

            {/* ===== Galeria ===== */}
            <section className={ampliada ? 'galeria galeria--ampliada' : 'galeria'}>
                <div className="galeria__imagem">
                    <ImagemProduto key={imagem} src={urlImagem(imagem)} alt={nome} />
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
                                    className={classeTamanho(t)}
                                    onClick={() => escolherTamanho(t)}
                                    aria-pressed={t === tamanho}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                <div className="produto__bloco">
                    <div className={`stock__estado stock__estado--${resumo.tipo}`} aria-live="polite">
                        <span className="stock__ponto" aria-hidden="true"></span>
                        <div>
                            <strong className="stock__titulo">{resumo.titulo}</strong>
                            <span>{resumo.texto}</span>
                        </div>
                    </div>

                    <button className="stock__botao" onClick={juntarAoCarrinho} disabled={!podeAdicionar}>
                        {emStock === 0
                            ? 'Indisponível'
                            : noCarrinho >= emStock
                                ? 'Já tens todo o stock no carrinho'
                                : 'Adicionar ao carrinho'}
                    </button>

                    {adicionado && (
                        <p className="stock__adicionado" role="status">
                            Adicionado ao carrinho. <Link to="/carrinho">Ver carrinho</Link>
                        </p>
                    )}

                    <Link to="/contactos" className="stock__loja">Falar com a loja</Link>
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

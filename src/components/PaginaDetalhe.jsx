import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import DetalheProduto from './DetalheProduto.jsx'

// Página de um produto. O id vem do endereço (ex.: /bicicletas/EST001).
// buscar(id): função que vai buscar o produto
// grupo: { texto, to } para o caminho no topo
// categoria(produto): { texto, to? } da categoria do produto
export default function PaginaDetalhe({ buscar, grupo, categoria, comTamanhos = false }) {

    const { id } = useParams()

    // Guardamos o id a que o resultado pertence. Se o id do endereço for outro,
    // ainda estamos a carregar (não é preciso pôr o estado a zero no useEffect).
    const [resultado, setResultado] = useState({ id: null, produto: null, falhou: false })

    useEffect(() => {

        let cancelado = false

        buscar(id)
            .then(produto => {
                if (!cancelado) setResultado({ id, produto, falhou: false })
            })
            .catch(erro => {
                console.log(erro)
                if (!cancelado) setResultado({ id, produto: null, falhou: true })
            })

        return () => { cancelado = true }

    }, [buscar, id])

    const aCarregar = resultado.id !== id
    const falhou = !aCarregar && resultado.falhou
    const produto = aCarregar ? null : resultado.produto
    const naoExiste = !aCarregar && !falhou && !produto

    const cat = produto ? categoria(produto) : null

    return (
        <>
            <Navbar />

            <main className="produto">
                <nav className="produto__migalhas" aria-label="Localização">
                    <Link to="/">Início</Link>
                    <span>/</span>
                    <Link to={grupo.to}>{grupo.texto}</Link>
                    {cat && (
                        <>
                            <span>/</span>
                            {cat.to ? <Link to={cat.to}>{cat.texto}</Link> : <span>{cat.texto}</span>}
                            <span>/</span>
                            <span>{produto.marca} {produto.modelo}</span>
                        </>
                    )}
                </nav>

                {aCarregar && <p className="produto__carregar">A carregar...</p>}
                {naoExiste && <p className="produto__carregar">Produto não encontrado.</p>}
                {falhou && (
                    <p className="produto__carregar">
                        Não foi possível carregar os dados. O json-server está ligado?
                    </p>
                )}

                {produto && (
                    <DetalheProduto
                        key={produto.id}
                        produto={produto}
                        comTamanhos={comTamanhos}
                    />
                )}
            </main>
        </>
    )
}

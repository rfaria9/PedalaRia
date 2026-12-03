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
    const [produto, setProduto] = useState(null)
    const [estado, setEstado] = useState('a-carregar')

    useEffect(() => {

        setEstado('a-carregar')

        buscar(id)
            .then(resultado => {
                setProduto(resultado)
                setEstado(resultado ? 'ok' : 'erro')
            })
            .catch(erro => {
                console.log(erro)
                setEstado('falhou')
            })

    }, [id])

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

                {estado === 'a-carregar' && <p className="produto__carregar">A carregar...</p>}
                {estado === 'erro' && <p className="produto__carregar">Produto não encontrado.</p>}
                {estado === 'falhou' && (
                    <p className="produto__carregar">
                        Não foi possível carregar os dados. O json-server está ligado?
                    </p>
                )}

                {estado === 'ok' && <DetalheProduto key={produto.id} produto={produto} comTamanhos={comTamanhos} />}
            </main>
        </>
    )
}

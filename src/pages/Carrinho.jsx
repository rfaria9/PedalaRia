import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import ImagemProduto from '../components/ImagemProduto.jsx'
import { useAuth } from '../context/useAuth.js'
import { useCarrinho } from '../context/useCarrinho.js'
import { finalizarCompra } from '../services/encomendas.js'
import { caminhoProduto, urlImagem, formatarPreco } from '../services/buscarProdutos.js'
import '../components/carrinho.css'

function Carrinho() {

  const { cliente, abrirModal } = useAuth()
  const { itens, pronto, total, mudarQuantidade, remover, esvaziar } = useCarrinho()

  const [aConfirmar, setAConfirmar] = useState(false) // pergunta de validação aberta
  const [aPagar, setAPagar] = useState(false)
  const [erro, setErro] = useState('')
  const [encomenda, setEncomenda] = useState(null)    // compra feita

  function finalizar() {
    setErro('')
    if (!cliente) return abrirModal('entrar')
    setAConfirmar(true)
  }

  async function confirmarPagamento() {
    setAPagar(true)
    setErro('')
    try {
      const feita = await finalizarCompra(cliente, itens)
      esvaziar()
      setEncomenda(feita)
    } catch (e) {
      setErro(e instanceof TypeError ? 'Não foi possível ligar ao servidor. O json-server está ligado?' : e.message)
    } finally {
      setAPagar(false)
      setAConfirmar(false)
    }
  }

  // ----- compra concluída -----
  if (encomenda) {
    return (
      <>
        <Navbar />
        <main className="pagina pagina--larga">
          <p className="pagina__categoria">Carrinho</p>
          <h1 className="pagina__titulo">Compra confirmada</h1>
          <hr className="pagina__linha" />
          <p className="pagina__texto">
            Obrigado, {cliente?.nome.split(' ')[0]}! A encomenda <strong>n.º {encomenda.id}</strong> no valor
            de <strong>{formatarPreco(encomenda.total)}</strong> foi registada.
          </p>
          <p className="carrinho__nota">Pagamento simulado — projeto de aula, nenhum valor foi cobrado.</p>
          <Link to="/" className="carrinho__botao carrinho__botao--link">Voltar ao início</Link>
        </main>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="pagina pagina--larga">
        <p className="pagina__categoria">Loja</p>
        <h1 className="pagina__titulo">Carrinho</h1>
        <hr className="pagina__linha" />

        {!pronto && <p className="pagina__texto">A carregar...</p>}

        {pronto && itens.length === 0 && (
          <p className="pagina__texto">
            O carrinho está vazio.{' '}
            {cliente ? (
              <Link to="/bicicletas" className="carrinho__sublinhado">Comece a comprar</Link>
            ) : (
              <button className="carrinho__sublinhado carrinho__link" onClick={() => abrirModal('entrar')}>
                Iniciar sessão
              </button>
            )}
          </p>
        )}

        {pronto && itens.length > 0 && (
          <div className="carrinho">
            <ul className="carrinho__lista">
              {itens.map(item => (
                <li key={item.chave} className="carrinho__item">
                  <Link to={caminhoProduto(item.id)} className="carrinho__foto">
                    <ImagemProduto src={urlImagem(item.imagem)} alt={item.nome} />
                  </Link>

                  <div className="carrinho__dados">
                    <Link to={caminhoProduto(item.id)} className="carrinho__nome">{item.nome}</Link>
                    {item.tamanho && <span className="carrinho__detalhe">Tamanho {item.tamanho}</span>}
                    <span className="carrinho__detalhe">{formatarPreco(item.preco)}</span>
                    <button className="carrinho__remover" onClick={() => remover(item.chave)}>Remover</button>
                  </div>

                  <div className="carrinho__quantidade" aria-label="Quantidade">
                    <button onClick={() => mudarQuantidade(item.chave, item.quantidade - 1)} aria-label="Menos um">−</button>
                    <span>{item.quantidade}</span>
                    <button
                      onClick={() => mudarQuantidade(item.chave, item.quantidade + 1)}
                      disabled={item.quantidade >= item.max}
                      aria-label="Mais um"
                    >+</button>
                  </div>

                  <strong className="carrinho__subtotal">{formatarPreco(item.preco * item.quantidade)}</strong>
                </li>
              ))}
            </ul>

            <aside className="carrinho__resumo">
              <h2>Resumo</h2>
              <p className="carrinho__total"><span>Total</span><strong>{formatarPreco(total)}</strong></p>

              {erro && <p className="modal__erro" role="alert">{erro}</p>}

              <button className="carrinho__botao" onClick={finalizar}>
                {cliente ? 'Finalizar compra' : 'Entrar para finalizar'}
              </button>

              {!cliente && (
                <p className="carrinho__nota">O carrinho fica guardado na tua conta quando entrares.</p>
              )}
            </aside>
          </div>
        )}
      </main>

      {/* Pergunta de validação do pagamento (simulada) */}
      {aConfirmar && (
        <div className="modal" onMouseDown={(e) => e.target === e.currentTarget && !aPagar && setAConfirmar(false)}>
          <div className="modal__caixa" role="dialog" aria-modal="true" aria-label="Confirmar pagamento">
            <h2 className="modal__titulo">Confirmar pagamento</h2>
            <p>Confirmas o pagamento de <strong>{formatarPreco(total)}</strong>?</p>
            <p className="carrinho__nota">Simulação para a aula: não é pedido nenhum dado de pagamento.</p>
            <button className="modal__enviar" onClick={confirmarPagamento} disabled={aPagar}>
              {aPagar ? 'A processar...' : 'Sim, confirmar pagamento'}
            </button>
            <p className="modal__nota">
              <button className="modal__link" onClick={() => setAConfirmar(false)} disabled={aPagar}>Cancelar</button>
            </p>
          </div>
        </div>
      )}
    </>
  )
}

export default Carrinho

import { Link } from 'react-router-dom'
import { urlImagem, formatarPreco } from '../services/buscarProdutos'
import ImagemProduto from './ImagemProduto.jsx'
import './catalogo.css'

// Cartão de um produto na grelha. "para" é a página do produto.
function CartaoProduto({ produto, para }) {
  return (
    <Link to={para} className="cartao">
      <div className="cartao__imagem">
        <ImagemProduto src={urlImagem(produto.imagem)} alt={`${produto.marca} ${produto.modelo}`} />
      </div>
      <div className="cartao__corpo">
        <p className="cartao__marca">{produto.marca}</p>
        <h2 className="cartao__modelo">{produto.modelo}</h2>
        <p className="cartao__descricao">{produto.descricao}</p>
        <p className="cartao__preco">{formatarPreco(produto.preco, produto.moeda)}</p>
      </div>
    </Link>
  )
}

export default CartaoProduto

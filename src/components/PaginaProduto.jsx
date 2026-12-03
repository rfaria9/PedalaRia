import { useParams } from 'react-router-dom'
import { buscarProduto } from '../services/buscarProdutos'
import { ROTAS_CATEGORIA } from '../services/categorias'
import PaginaDetalhe from './PaginaDetalhe.jsx'

// /produto/:id  (acessórios e equipamento, sem tamanhos)
export default function PaginaProduto() {

    const { id } = useParams()

    const grupo = id.startsWith('EQP')
        ? { texto: 'Equipamento', to: '/equipamento' }
        : { texto: 'Acessórios', to: '/acessorios' }

    return (
        <PaginaDetalhe
            buscar={buscarProduto}
            grupo={grupo}
            categoria={produto => ({ texto: produto.categoria, to: ROTAS_CATEGORIA[produto.categoria] })}
        />
    )
}

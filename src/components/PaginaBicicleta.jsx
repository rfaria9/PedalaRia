import { buscarBicicleta } from '../services/buscarBicicleta'
import { etiquetaCategoria } from '../services/categorias'
import PaginaDetalhe from './PaginaDetalhe.jsx'

// /bicicletas/:id  (com tamanhos)
export default function PaginaBicicleta() {
    return (
        <PaginaDetalhe
            buscar={buscarBicicleta}
            grupo={{ texto: 'Bicicletas', to: '/bicicletas' }}
            categoria={bicicleta => ({ texto: etiquetaCategoria(bicicleta.categoria) })}
            comTamanhos
        />
    )
}

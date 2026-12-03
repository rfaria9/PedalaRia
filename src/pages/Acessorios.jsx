import PaginaTodos from '../components/PaginaTodos.jsx'

export default function Acessorios() {
  return <PaginaTodos lista="acessorios" titulo="Acessórios" para={p => `/produto/${p.id}`} />
}

import PaginaTodos from '../components/PaginaTodos.jsx'

export default function Equipamento() {
  return <PaginaTodos lista="equipamentos" titulo="Equipamento" para={p => `/produto/${p.id}`} />
}

import PaginaTodos from '../components/PaginaTodos.jsx'

export default function Bicicletas() {
  return <PaginaTodos lista="bicicletas" titulo="Bicicletas" para={p => `/bicicletas/${p.id}`} />
}

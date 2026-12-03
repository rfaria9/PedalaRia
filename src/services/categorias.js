// Nome bonito das categorias de bicicletas (no JSON estão em minúsculas)
const ETIQUETAS = { estrada: 'Estrada', btt: 'BTT', gravel: 'Gravel' }

export function etiquetaCategoria(categoria) {
  return ETIQUETAS[categoria] ?? categoria
}

// Página com a grelha de cada tipo de acessório / equipamento
export const ROTAS_CATEGORIA = {
  'GPS / Ciclocomputador': '/acessorios/gps-e-conta-kms',
  'Pedais de encaixe': '/acessorios/pedais',
  'Luzes': '/acessorios/luzes',
  'Bolsas': '/acessorios/bolsas',
  'Capacetes': '/equipamento/capacetes',
  'Roupa de ciclismo': '/equipamento/roupa',
  'Calçado de ciclismo': '/equipamento/sapatos',
  'Óculos': '/equipamento/oculos',
}

// [{ categoria, itens: [...] }] pela ordem em que as categorias aparecem
export function agruparPorCategoria(produtos) {
  const grupos = []

  for (const produto of produtos) {
    let grupo = grupos.find(g => g.categoria === produto.categoria)
    if (!grupo) {
      grupo = { categoria: produto.categoria, itens: [] }
      grupos.push(grupo)
    }
    grupo.itens.push(produto)
  }

  return grupos
}

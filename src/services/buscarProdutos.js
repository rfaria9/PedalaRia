// Lê os acessórios e equipamentos do JSON.
// Coloca o ficheiro JSON em src/data/produtos.json
// (se já o carregas de outro sítio, muda só esta linha de import).
import dados from '../data/produtos.json'

// lista = 'acessorios' ou 'equipamentos'
// categoria = texto igual ao campo "categoria" do JSON
export function buscarProdutos(lista, categoria) {
  const produtos = (dados[lista] ?? []).filter(p => p.categoria === categoria)
  return Promise.resolve(produtos)
}

// As imagens estão em public/imagens/ (ex.: public/imagens/FoilRCPro.jpg)
export function urlImagem(nome) {
  if (!nome) return null
  if (nome.startsWith('http') || nome.startsWith('/')) return nome
  return `/imagens/${nome}`
}

export function formatarPreco(valor, moeda = 'EUR') {
  return new Intl.NumberFormat('pt-PT', { style: 'currency', currency: moeda }).format(valor)
}

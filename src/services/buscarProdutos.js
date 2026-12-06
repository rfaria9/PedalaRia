import { API } from './api'

// lista = 'acessorios' ou 'equipamentos'
// categoria = texto igual ao campo "categoria" do JSON
export async function buscarProdutos(lista, categoria) {

  const resposta = await fetch(`${API}/${lista}?categoria=${encodeURIComponent(categoria)}`)

  if (!resposta.ok) throw new Error(`Erro ${resposta.status} ao pedir ${lista}`)

  return resposta.json()
}

// lista = 'bicicletas', 'acessorios' ou 'equipamentos' (todos os produtos)
export async function buscarTodos(lista) {

  const resposta = await fetch(`${API}/${lista}`)

  if (!resposta.ok) throw new Error(`Erro ${resposta.status} ao pedir ${lista}`)

  return resposta.json()
}

// Um acessório ou equipamento pelo id (ACE001, EQP003...)
export async function buscarProduto(id) {

  let lista = null
  if (id.startsWith('ACE')) lista = 'acessorios'
  if (id.startsWith('EQP')) lista = 'equipamentos'
  if (!lista) return undefined

  const resposta = await fetch(`${API}/${lista}/${id}`)

  if (!resposta.ok) return undefined

  return resposta.json()
}

// O caminho da imagem no JSON é relativo à pasta public/
// (ex.: "fotos/2288158.jpg" -> public/fotos/2288158.jpg)
export function urlImagem(nome) {
  if (!nome) return null
  if (nome.startsWith('http')) return nome
  return encodeURI(nome.startsWith('/') ? nome : `/${nome}`)
}

export function formatarPreco(valor, moeda = 'EUR') {
  return new Intl.NumberFormat('pt-PT', { style: 'currency', currency: moeda }).format(valor)
}

// Em que lista do json-server está um produto (pelo prefixo do id)
export function listaDoId(id) {
  if (id.startsWith('ACE')) return 'acessorios'
  if (id.startsWith('EQP')) return 'equipamentos'
  return 'bicicletas'
}

// Endereço da página de um produto
export function caminhoProduto(id) {
  return listaDoId(id) === 'bicicletas' ? `/bicicletas/${id}` : `/produto/${id}`
}

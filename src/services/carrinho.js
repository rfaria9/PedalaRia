import { API } from './api'

// ---- Carrinho do visitante (sem login): fica só neste browser ----
const CHAVE_VISITANTE = 'pedalaria-carrinho-visitante'

export function lerCarrinhoVisitante() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_VISITANTE)) ?? []
  } catch {
    return []
  }
}

export function guardarCarrinhoVisitante(itens) {
  try {
    if (itens.length > 0) localStorage.setItem(CHAVE_VISITANTE, JSON.stringify(itens))
    else localStorage.removeItem(CHAVE_VISITANTE)
  } catch {
    // sem localStorage: o carrinho dura só até recarregar a página
  }
}

// ---- Carrinho do cliente: fica no json-server (coleção "carrinhos", id = id do cliente) ----
export async function lerCarrinhoCliente(clienteId) {

  const resposta = await fetch(`${API}/carrinhos/${clienteId}`)

  if (resposta.status === 404) return []
  if (!resposta.ok) throw new Error('Não foi possível ler o carrinho.')

  return (await resposta.json()).itens
}

export async function guardarCarrinhoCliente(clienteId, itens) {

  const cabecalho = { 'Content-Type': 'application/json' }
  const corpo = JSON.stringify({ id: clienteId, itens, atualizadoEm: new Date().toISOString() })

  let resposta = await fetch(`${API}/carrinhos/${clienteId}`, { method: 'PUT', headers: cabecalho, body: corpo })

  // ainda não existe carrinho deste cliente: cria
  if (resposta.status === 404) {
    resposta = await fetch(`${API}/carrinhos`, { method: 'POST', headers: cabecalho, body: corpo })
  }

  if (!resposta.ok) throw new Error('Não foi possível guardar o carrinho.')
}

// Junta dois carrinhos (soma as quantidades dos itens iguais)
export function juntarCarrinhos(a, b) {

  const resultado = a.map(item => ({ ...item }))

  for (const item of b) {
    const existente = resultado.find(i => i.chave === item.chave)
    if (existente) {
      existente.quantidade = Math.min(existente.quantidade + item.quantidade, existente.max ?? 99)
    } else {
      resultado.push({ ...item })
    }
  }

  return resultado
}

import { API } from './api'

const cabecalho = { 'Content-Type': 'application/json' }

// Finaliza a compra: confirma o stock, desconta-o e guarda a encomenda.
// Lança um Error com mensagem em português se algo falhar.
export async function finalizarCompra(cliente, itens) {

  // 1) produtos atuais (o stock pode ter mudado desde que foram para o carrinho)
  const ids = [...new Set(itens.map(i => `${i.lista}/${i.id}`))]
  const atuais = {}

  for (const caminho of ids) {
    const resposta = await fetch(`${API}/${caminho}`)
    if (!resposta.ok) throw new Error('Um dos produtos já não existe. Remove-o do carrinho.')
    atuais[caminho] = await resposta.json()
  }

  // 2) confirma o stock e calcula o novo
  for (const item of itens) {
    const produto = atuais[`${item.lista}/${item.id}`]
    const disponivel = item.tamanho ? produto.stock?.[item.tamanho] ?? 0 : produto.stock ?? 0
    if (item.quantidade > disponivel) {
      const onde = item.tamanho ? ` (tamanho ${item.tamanho})` : ''
      throw new Error(`${item.nome}${onde}: só há ${disponivel} em stock. Ajusta a quantidade.`)
    }
    if (item.tamanho) produto.stock[item.tamanho] = disponivel - item.quantidade
    else produto.stock = disponivel - item.quantidade
  }

  // 3) grava o novo stock
  for (const caminho of ids) {
    const resposta = await fetch(`${API}/${caminho}`, {
      method: 'PATCH',
      headers: cabecalho,
      body: JSON.stringify({ stock: atuais[caminho].stock }),
    })
    if (!resposta.ok) throw new Error('Não foi possível atualizar o stock.')
  }

  // 4) guarda a encomenda
  const total = itens.reduce((soma, i) => soma + i.preco * i.quantidade, 0)

  const resposta = await fetch(`${API}/encomendas`, {
    method: 'POST',
    headers: cabecalho,
    body: JSON.stringify({
      clienteId: cliente.id,
      itens,
      total,
      moeda: 'EUR',
      data: new Date().toISOString(),
      estado: 'paga (simulação)',
    }),
  })

  if (!resposta.ok) throw new Error('Não foi possível guardar a encomenda.')

  return resposta.json()
}

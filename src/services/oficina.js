import { API } from './api'

export async function buscarServicos() {
  const resposta = await fetch(`${API}/servicos`)
  if (!resposta.ok) throw new Error(`Erro ${resposta.status} ao pedir serviços`)
  return resposta.json()
}

// Marcações já feitas para um dia (data = "2026-12-10")
export async function buscarMarcacoesDoDia(data) {
  const resposta = await fetch(`${API}/marcacoes?data=${encodeURIComponent(data)}`)
  if (!resposta.ok) throw new Error(`Erro ${resposta.status} ao pedir marcações`)
  return resposta.json()
}

export async function criarMarcacao(marcacao) {

  // outra pessoa pode ter marcado a mesma hora entretanto
  const doDia = await buscarMarcacoesDoDia(marcacao.data)
  if (doDia.some(m => m.hora === marcacao.hora)) {
    throw new Error('Esse horário acabou de ser ocupado. Escolhe outro.')
  }

  const resposta = await fetch(`${API}/marcacoes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...marcacao, criadoEm: new Date().toISOString() }),
  })

  if (!resposta.ok) throw new Error('Não foi possível guardar a marcação.')

  return resposta.json()
}

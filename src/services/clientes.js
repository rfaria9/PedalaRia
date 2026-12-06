import { API } from './api'

// A palavra-passe nunca é guardada em texto: guardamos só o resultado de SHA-256.
// (Para um projeto de aula chega. Num site a sério, isto faz-se no servidor.)
async function cifrar(texto) {
  const bytes = new TextEncoder().encode(texto)
  const hash = await crypto.subtle.digest('SHA-256', bytes)
  return [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, '0')).join('')
}

// Devolve o cliente sem a palavra-passe cifrada
function semPassword(cliente) {
  const resto = { ...cliente }
  delete resto.password
  return resto
}

async function procurarPorEmail(email) {
  const resposta = await fetch(`${API}/clientes?email=${encodeURIComponent(email)}`)
  if (!resposta.ok) throw new Error('Não foi possível consultar os clientes.')
  const encontrados = await resposta.json()
  return encontrados[0]
}

export async function registarCliente({ nome, email, password }) {

  email = email.trim().toLowerCase()

  if (await procurarPorEmail(email)) {
    throw new Error('Já existe uma conta com este email.')
  }

  const resposta = await fetch(`${API}/clientes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      nome: nome.trim(),
      email,
      password: await cifrar(`${email}:${password}`),
      criadoEm: new Date().toISOString(),
    }),
  })

  if (!resposta.ok) throw new Error('Não foi possível criar a conta.')

  return semPassword(await resposta.json())
}

export async function entrarCliente(email, password) {

  email = email.trim().toLowerCase()

  const cliente = await procurarPorEmail(email)

  if (!cliente || cliente.password !== await cifrar(`${email}:${password}`)) {
    throw new Error('Email ou palavra-passe incorretos.')
  }

  return semPassword(cliente)
}

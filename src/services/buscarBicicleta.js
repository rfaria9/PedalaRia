import { API } from './api'

export async function buscarBicicleta(id) {

    const resposta = await fetch(`${API}/bicicletas/${id}`)

    // 404 = não existe nenhuma bicicleta com esse id
    if (!resposta.ok) return undefined

    return resposta.json()
}

// Todas as bicicletas (usado no menu da navbar)
export async function buscarBicicletas() {

    const resposta = await fetch(`${API}/bicicletas`)

    if (!resposta.ok) throw new Error(`Erro ${resposta.status} ao pedir bicicletas`)

    return resposta.json()
}

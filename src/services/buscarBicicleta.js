// export async function buscarBicicleta(id) {

//     const resposta = await fetch("/catalogo.json")

//     const dados = await resposta.json()

//     return dados.bicicletas.find(
//         item => item.id === id
//     )
// }

import dados from '../data/produtos.json'

export async function buscarBicicleta(id) {

    return dados.bicicletas.find(
        item => item.id === id
    )
}
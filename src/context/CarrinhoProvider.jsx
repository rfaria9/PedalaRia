import { useState, useEffect } from 'react'
import { CarrinhoContext } from './carrinhoContext.js'
import { useAuth } from './useAuth.js'
import {
  lerCarrinhoVisitante,
  guardarCarrinhoVisitante,
  lerCarrinhoCliente,
  guardarCarrinhoCliente,
  juntarCarrinhos,
} from '../services/carrinho.js'

// O carrinho pertence a quem está na sessão:
//  - com login: guardado no json-server (continua mais tarde, mesmo depois de sair);
//  - sem login: guardado neste browser. Ao entrar, junta-se ao carrinho da conta.
export function CarrinhoProvider({ children }) {

  const { cliente } = useAuth()
  const dono = cliente ? cliente.id : 'visitante'

  // "dono" diz de quem são os itens; se for diferente do atual, ainda estamos a carregar
  const [estado, setEstado] = useState({ dono: null, itens: [] })

  useEffect(() => {

    let cancelado = false

    async function carregar() {

      if (dono === 'visitante') return lerCarrinhoVisitante()

      const doVisitante = lerCarrinhoVisitante()
      let daConta = []

      try {
        daConta = await lerCarrinhoCliente(dono)
      } catch (erro) {
        console.log(erro)
      }

      if (doVisitante.length === 0) return daConta

      // o que foi posto no carrinho antes de entrar passa para a conta
      const juntos = juntarCarrinhos(daConta, doVisitante)
      guardarCarrinhoVisitante([])
      guardarCarrinhoCliente(dono, juntos).catch(console.log)
      return juntos
    }

    carregar().then(itens => {
      if (!cancelado) setEstado({ dono, itens })
    })

    return () => { cancelado = true }

  }, [dono])

  const pronto = estado.dono === dono
  const itens = pronto ? estado.itens : []

  function atualizar(novos) {
    setEstado({ dono, itens: novos })
    if (dono === 'visitante') guardarCarrinhoVisitante(novos)
    else guardarCarrinhoCliente(dono, novos).catch(console.log)
  }

  // item: { id, lista, nome, preco, imagem, tamanho, max }
  function adicionar(item, quantidade = 1) {
    if (!pronto) return
    const chave = `${item.id}|${item.tamanho ?? ''}`
    const existente = itens.find(i => i.chave === chave)
    if (existente) {
      atualizar(itens.map(i => i.chave === chave
        ? { ...i, max: item.max, quantidade: Math.min(i.quantidade + quantidade, item.max) }
        : i))
    } else {
      atualizar([...itens, { ...item, chave, quantidade: Math.min(quantidade, item.max) }])
    }
  }

  function mudarQuantidade(chave, quantidade) {
    if (quantidade < 1) return remover(chave)
    atualizar(itens.map(i => i.chave === chave ? { ...i, quantidade: Math.min(quantidade, i.max) } : i))
  }

  function remover(chave) {
    atualizar(itens.filter(i => i.chave !== chave))
  }

  function esvaziar() {
    atualizar([])
  }

  const quantidadeTotal = itens.reduce((soma, i) => soma + i.quantidade, 0)
  const total = itens.reduce((soma, i) => soma + i.preco * i.quantidade, 0)

  return (
    <CarrinhoContext.Provider
      value={{ itens, pronto, quantidadeTotal, total, adicionar, mudarQuantidade, remover, esvaziar }}
    >
      {children}
    </CarrinhoContext.Provider>
  )
}

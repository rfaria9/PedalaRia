import { useState, useEffect } from 'react'

// Vai buscar dados quando a página abre (ou quando "chave" muda).
// carregar: função que devolve uma Promise (tem de ser estável: função do módulo ou useCallback)
// chave: identifica o pedido; se mudar, volta a carregar
export function useDados(carregar, chave) {

  const [resultado, setResultado] = useState({ chave: null, dados: null, falhou: false })

  useEffect(() => {

    let cancelado = false

    carregar()
      .then(dados => {
        if (!cancelado) setResultado({ chave, dados, falhou: false })
      })
      .catch(erro => {
        console.log(erro)
        if (!cancelado) setResultado({ chave, dados: null, falhou: true })
      })

    return () => { cancelado = true }

  }, [carregar, chave])

  const aCarregar = resultado.chave !== chave

  return {
    dados: aCarregar ? null : resultado.dados,
    aCarregar,
    falhou: !aCarregar && resultado.falhou,
  }
}

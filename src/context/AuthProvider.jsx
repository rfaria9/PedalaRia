import { useState, useCallback } from 'react'
import { AuthContext } from './authContext.js'
import { registarCliente, entrarCliente } from '../services/clientes'

const CHAVE = 'pedalaria-cliente'

function lerGuardado() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE))
  } catch {
    return null
  }
}

function guardar(cliente) {
  try {
    if (cliente) localStorage.setItem(CHAVE, JSON.stringify(cliente))
    else localStorage.removeItem(CHAVE)
  } catch {
    // sem localStorage: a sessão só dura até recarregar a página
  }
}

export function AuthProvider({ children }) {

  const [cliente, setCliente] = useState(lerGuardado)
  const [modal, setModal] = useState(null) // null | 'entrar' | 'registar'

  const fecharModal = useCallback(() => setModal(null), [])

  async function entrar(email, password) {
    const c = await entrarCliente(email, password)
    setCliente(c)
    guardar(c)
    return c
  }

  async function registar(dados) {
    const c = await registarCliente(dados)
    setCliente(c)
    guardar(c)
    return c
  }

  function sair() {
    setCliente(null)
    guardar(null)
  }

  return (
    <AuthContext.Provider
      value={{ cliente, modal, abrirModal: setModal, fecharModal, entrar, registar, sair }}
    >
      {children}
    </AuthContext.Provider>
  )
}

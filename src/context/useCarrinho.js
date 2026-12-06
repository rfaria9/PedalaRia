import { useContext } from 'react'
import { CarrinhoContext } from './carrinhoContext.js'

export function useCarrinho() {
  return useContext(CarrinhoContext)
}

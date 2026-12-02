import { useState } from 'react'
import './catalogo.css'

// Mostra a imagem. Se não existir ou falhar a carregar, mostra um ícone cinzento.
// Usa key={src} no sítio onde é usado para reiniciar quando a imagem muda.
function ImagemProduto({ src, alt }) {
  const [falhou, setFalhou] = useState(false)

  if (!src || falhou) {
    return (
      <svg viewBox="0 0 64 48" className="imagem-vazia" role="img" aria-label="Sem imagem">
        <rect x="2" y="2" width="60" height="44" rx="4" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="20" cy="17" r="5" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path d="M2 38l17-14 12 10 10-8 21 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
    )
  }

  return <img src={src} alt={alt} loading="lazy" onError={() => setFalhou(true)} />
}

export default ImagemProduto

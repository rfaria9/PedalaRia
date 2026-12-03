import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import './modal.css'

const VAZIO = { nome: '', email: '', password: '', confirmar: '' }

function mensagemDeErro(erro) {
  // fetch falha com TypeError quando o servidor está desligado
  if (erro instanceof TypeError) {
    return 'Não foi possível ligar ao servidor. O json-server está ligado?'
  }
  return erro.message
}

function ModalAuth() {

  const { modal, abrirModal, fecharModal, entrar, registar } = useAuth()

  const [campos, setCampos] = useState(VAZIO)
  const [erro, setErro] = useState('')
  const [aEnviar, setAEnviar] = useState(false)
  const [sucesso, setSucesso] = useState(null)

  // Limpa o formulário sempre que o pop-up abre ou muda de separador
  useEffect(() => {
    setCampos(VAZIO)
    setErro('')
    setSucesso(null)
  }, [modal])

  // Esc fecha o pop-up; enquanto está aberto a página não faz scroll
  useEffect(() => {
    if (!modal) return

    function aoCarregar(evento) {
      if (evento.key === 'Escape') fecharModal()
    }

    document.addEventListener('keydown', aoCarregar)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', aoCarregar)
      document.body.style.overflow = ''
    }
  }, [modal])

  if (!modal) return null

  const aRegistar = modal === 'registar'

  function alterar(evento) {
    setCampos({ ...campos, [evento.target.name]: evento.target.value })
  }

  async function enviar(evento) {
    evento.preventDefault()
    setErro('')

    if (aRegistar) {
      if (campos.nome.trim().length < 2) return setErro('Escreve o teu nome.')
      if (campos.password.length < 6) return setErro('A palavra-passe precisa de pelo menos 6 caracteres.')
      if (campos.password !== campos.confirmar) return setErro('As palavras-passe não coincidem.')
    }

    setAEnviar(true)

    try {
      if (aRegistar) {
        const cliente = await registar({
          nome: campos.nome,
          email: campos.email,
          password: campos.password,
        })
        setSucesso(cliente) // mostra a confirmação dos dados guardados
      } else {
        await entrar(campos.email, campos.password)
        fecharModal()
      }
    } catch (e) {
      setErro(mensagemDeErro(e))
    } finally {
      setAEnviar(false)
    }
  }

  return (
    <div className="modal" onMouseDown={(e) => e.target === e.currentTarget && fecharModal()}>
      <div className="modal__caixa" role="dialog" aria-modal="true" aria-label={aRegistar ? 'Registar' : 'Entrar'}>

        <button className="modal__fechar" onClick={fecharModal} aria-label="Fechar">×</button>

        {sucesso ? (
          <div className="modal__sucesso">
            <h2 className="modal__titulo">Conta criada!</h2>
            <p>Bem-vindo(a), <strong>{sucesso.nome}</strong>. Os teus dados ficaram guardados:</p>
            <ul>
              <li><span>Nome</span> {sucesso.nome}</li>
              <li><span>Email</span> {sucesso.email}</li>
            </ul>
            <button className="modal__enviar" onClick={fecharModal}>Continuar</button>
          </div>
        ) : (
          <>
            <div className="modal__abas" role="tablist">
              <button
                role="tab"
                aria-selected={!aRegistar}
                className={!aRegistar ? 'modal__aba modal__aba--ativa' : 'modal__aba'}
                onClick={() => abrirModal('entrar')}
              >
                Entrar
              </button>
              <button
                role="tab"
                aria-selected={aRegistar}
                className={aRegistar ? 'modal__aba modal__aba--ativa' : 'modal__aba'}
                onClick={() => abrirModal('registar')}
              >
                Registar
              </button>
            </div>

            <h2 className="modal__titulo">{aRegistar ? 'Criar conta' : 'Entra na tua conta'}</h2>

            <form onSubmit={enviar}>
              {aRegistar && (
                <label className="campo">
                  <span>Nome</span>
                  <input name="nome" value={campos.nome} onChange={alterar} autoComplete="name" autoFocus required />
                </label>
              )}

              <label className="campo">
                <span>Email</span>
                <input name="email" type="email" value={campos.email} onChange={alterar} autoComplete="email" autoFocus={!aRegistar} required />
              </label>

              <label className="campo">
                <span>Palavra-passe</span>
                <input
                  name="password"
                  type="password"
                  value={campos.password}
                  onChange={alterar}
                  autoComplete={aRegistar ? 'new-password' : 'current-password'}
                  required
                />
              </label>

              {aRegistar && (
                <label className="campo">
                  <span>Confirmar palavra-passe</span>
                  <input name="confirmar" type="password" value={campos.confirmar} onChange={alterar} autoComplete="new-password" required />
                </label>
              )}

              {erro && <p className="modal__erro" role="alert">{erro}</p>}

              <button type="submit" className="modal__enviar" disabled={aEnviar}>
                {aEnviar ? 'A enviar...' : aRegistar ? 'Criar conta' : 'Entrar'}
              </button>
            </form>

            <p className="modal__nota">
              {aRegistar ? 'Já tens conta? ' : 'Ainda não tens conta? '}
              <button className="modal__link" onClick={() => abrirModal(aRegistar ? 'entrar' : 'registar')}>
                {aRegistar ? 'Entrar' : 'Registar'}
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  )
}

export default ModalAuth

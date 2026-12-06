import { useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import '../components/contactos.css'

// ===== EDITA AQUI os contactos e os fundadores =====
// (os dados abaixo são de exemplo: troca pelos vossos)

const CONTACTOS = [
  { titulo: 'Morada', linhas: ['Rua Dr. Pereira de Melo 274', '3860-375 Estarreja'] },
  { titulo: 'Telefone', linhas: ['+351 234 000 000', '+351 925033472'], telefone: true },
  { titulo: 'Email', linhas: ['geral@pedalaria.pt'], link: 'mailto:geral@pedalaria.pt' },
  { titulo: 'Horário', linhas: ['Segunda a Sábado', '9h–12h · 14h–19h'] },
]

// Uma só fotografia dos dois fundadores: public/fundadores/fundadores.jpg
const FOTO_FUNDADORES = '/fundadores/fundadores.jpg'

const FUNDADORES = [
  {
    nome: 'Rui Faria',
    especialidade: 'Estrada e oficina',
    texto:
      'Apaixonado por longas saídas de estrada ao longo da Ria de Aveiro, o Rui sempre achou que a bicicleta certa muda a forma como se vive o ciclismo. Fundou a PedalaRia para ajudar cada pessoa a encontrar a sua e dar aos seus clientes uma oficina onde o serviço é feito com o mesmo cuidado que ele dá à sua própria bicicleta.',
  },
  {
    nome: 'Francisco Ferreira',
    especialidade: 'BTT e gravel',
    texto:
      'O Francisco cresceu a dominar a montanha e a descobrir trilhos à volta de Estarreja, um verdadeiro especialista que não se importa de sujar o seu equipamento com lama. Fundou a loja para dar aos seus clientes uma experiência única e onde possam encontrar a bicicleta perfeita para enfrentarem a montanha e todos os desafios que ela possa trazer.',
  },
]

// Fotografia dos fundadores; se o ficheiro não existir, mostra um espaço com as iniciais
function Foto() {
  const [falhou, setFalhou] = useState(false)

  if (falhou) {
    return (
      <div className="fundadores__foto fundadores__foto--vazia" role="img" aria-label="Fotografia dos fundadores">
        {FUNDADORES.map(f => f.nome.split(' ').map(p => p[0]).slice(0, 2).join('')).join(' · ')}
      </div>
    )
  }

  return (
    <img
      className="fundadores__foto"
      src={FOTO_FUNDADORES}
      alt={`Fotografia dos fundadores ${FUNDADORES.map(f => f.nome).join(' e ')}`}
      onError={() => setFalhou(true)}
    />
  )
}

function Contactos() {
  return (
    <>
      <Navbar />
      <main className="pagina pagina--larga">
        <p className="pagina__categoria">Loja</p>
        <h1 className="pagina__titulo">Contactos</h1>
        <hr className="pagina__linha" />

        <section className="contactos" aria-label="Contactos da loja">
          {CONTACTOS.map(c => (
            <div key={c.titulo} className="contacto">
              <h2 className="contacto__titulo">{c.titulo}</h2>
              {c.linhas.map(linha => (
                <p key={linha} className="contacto__linha">
                  {c.telefone
                    ? <a href={`tel:${linha.replace(/\s/g, '')}`}>{linha}</a>
                    : c.link ? <a href={c.link}>{linha}</a> : linha}
                </p>
              ))}
            </div>
          ))}
        </section>

        <hr className="contactos__divisor" />

        <section aria-labelledby="fundadores-titulo">
          <h2 id="fundadores-titulo" className="fundadores__titulo">Os nossos fundadores</h2>

          <Foto />

          <div className="fundadores">
            {FUNDADORES.map(f => (
              <article key={f.nome} className="fundador">
                <h3 className="fundador__nome">{f.nome}</h3>
                <p className="fundador__especialidade">{f.especialidade}</p>
                <p className="fundador__texto">{f.texto}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  )
}

export default Contactos

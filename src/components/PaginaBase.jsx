import Navbar from './Navbar.jsx'

// Estrutura comum às páginas de opções ainda em construção.
function PaginaBase({ categoria, titulo }) {
  return (
    <>
      <Navbar />
      <main className="pagina">
        {categoria && <p className="pagina__categoria">{categoria}</p>}
        <h1 className="pagina__titulo">{titulo}</h1>
        <hr className="pagina__linha" />
        <p className="pagina__texto">Conteúdo da página "{titulo}" em construção.</p>
      </main>
    </>
  )
}

export default PaginaBase

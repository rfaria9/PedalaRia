import Navbar from './Navbar.jsx'

// Estrutura comum a todas as páginas de opções.
// Quando ligares as rotas, podes tirar o <Navbar /> daqui e pô-lo num Layout.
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

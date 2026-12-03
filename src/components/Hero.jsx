// Sem props mostra o hero da página inicial.
// Nas outras páginas recebe titulo, subtitulo e compacto.
function Hero({ titulo, subtitulo, compacto = false, destino = '#sobre' }) {
  return (
    <section className={compacto ? 'hero hero--compacto' : 'hero'}>
      <div className="hero__content">
        <h1 className="hero__title">
          {titulo ?? (
            <>
              PedalaRia
            </>
          )}
        </h1>
        <p className="hero__subtitle">{subtitulo ?? 'Especialistas do mundo do ciclismo em Estarreja'}</p>
      </div>

      <a href={destino} className="btn btn--light">
        Sobre nós
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>

    </section>
  )
}

export default Hero

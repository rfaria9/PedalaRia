function Hero() {
  return (
    <section className="hero">
      <div className="hero__content">
        <h1 className="hero__title">
          PedalaRia,
        </h1>
        <p className="hero__subtitle">Especialistas do mundo do ciclismo em Estarreja</p>
      </div>

      <a href="#sobre" className="btn btn--light">
        Sobre nós
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  )
}

export default Hero
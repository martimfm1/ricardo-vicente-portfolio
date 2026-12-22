import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404 — Página não encontrada",
  description: "A página que procuras não faz parte deste enquadramento.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="not-found-page" aria-labelledby="not-found-title">
      <div className="not-found-image" aria-hidden="true" />

      <header className="not-found-header">
        <Link className="not-found-brand" href="/#top" aria-label="Ricardo Vicente — voltar ao início">
          RV<span>.</span>
        </Link>
        <span className="not-found-header-label">PORTFÓLIO / RICARDO VICENTE</span>
      </header>

      <section className="not-found-content">
        <div className="not-found-number-wrap" aria-hidden="true">
          <span className="not-found-number">404</span>
          <span className="not-found-number-caption">FRAME NÃO ENCONTRADO</span>
        </div>

        <div className="not-found-message">
          <p className="not-found-kicker"><span /> FORA DE CAMPO — 404</p>
          <h1 id="not-found-title">
            Esta página não está <em>no enquadramento.</em>
          </h1>
          <p className="not-found-description">
            O endereço que procuras não existe ou já não está disponível.
            Vamos voltar à história?
          </p>

          <div className="not-found-actions">
            <Link className="not-found-primary" href="/#top">
              <span>VOLTAR AO INÍCIO</span>
              <span aria-hidden="true">↗</span>
            </Link>
            <Link className="not-found-secondary" href="/#work">
              EXPLORAR TRABALHOS
            </Link>
          </div>
        </div>
      </section>

      <footer className="not-found-footer">
        <span>RICARDO VICENTE</span>
        <span>PORTO / LISBOA · PORTUGAL</span>
        <span>FIM DE CENA? NÃO.</span>
      </footer>
    </main>
  );
}

import { portfolioContent } from "@/config/portfolio-content";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="rv-site-footer" aria-label="Rodapé do site">
      <div className="rv-page-shell">
        <div className="rv-site-footer__top rv-grid">
          <div className="rv-site-footer__identity">
            <a href="#top" className="rv-site-footer__name">{portfolioContent.identity.name}</a>
            <p className="rv-site-footer__role">{portfolioContent.identity.role}</p>
          </div>
          <p className="rv-site-footer__location">{portfolioContent.identity.location}</p>
          <a className="rv-site-footer__rights" href={`mailto:${portfolioContent.contact.email}`}>
            {portfolioContent.contact.email}
          </a>
          <a className="rv-site-footer__back" href="#top">
            Voltar ao início <span aria-hidden="true">↑</span>
          </a>
        </div>
        <div className="rv-site-footer__bottom">
          <span>© {year} {portfolioContent.identity.name}</span>
          <a href={portfolioContent.contact.instagram} target="_blank" rel="noreferrer">
            Instagram <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

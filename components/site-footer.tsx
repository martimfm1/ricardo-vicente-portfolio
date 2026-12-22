export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="rv-site-footer" aria-label="Site footer">
      <div className="rv-page-shell">
        <div className="rv-site-footer__top rv-grid">
          <div className="rv-site-footer__identity">
            <a href="#top" className="rv-site-footer__name">
              Ricardo Vicente
            </a>
            <p className="rv-site-footer__role">First Assistant Camera / Focus Puller</p>
          </div>

          <p className="rv-site-footer__location">[BASE LOCATION]</p>

          <p className="rv-site-footer__rights">[RIGHTS STATEMENT]</p>

          <a className="rv-site-footer__back" href="#top">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>

        <div className="rv-site-footer__bottom">
          <span>© {year} Ricardo Vicente</span>
          <span>First Assistant Camera / Focus Puller</span>
        </div>
      </div>
    </footer>
  );
}

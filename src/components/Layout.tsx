import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useI18n } from '../LanguageProvider'
import { AUTHOR_GITHUB_URL, DISCORD_INVITE_URL } from '../config'

export function Layout() {
  const { lang, setLang, t } = useI18n()
  const location = useLocation()

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header__inner">
          <Link to="/" className="brand">
            <span className="brand__name">{t('app.name')}</span>
          </Link>

          <nav className="nav">
            <NavLink
              to="/"
              end
              className={({ isActive }: { isActive: boolean }) =>
                isActive ? 'nav__link nav__link--active' : 'nav__link'
              }
            >
              {t('nav.home')}
            </NavLink>
            <NavLink
              to="/privacy"
              className={({ isActive }: { isActive: boolean }) =>
                isActive ? 'nav__link nav__link--active' : 'nav__link'
              }
            >
              {t('nav.privacy')}
            </NavLink>
            <NavLink
              to="/terms"
              className={({ isActive }: { isActive: boolean }) =>
                isActive ? 'nav__link nav__link--active' : 'nav__link'
              }
            >
              {t('nav.terms')}
            </NavLink>

            <a className="nav__link" href={DISCORD_INVITE_URL} target="_blank" rel="noreferrer">
              {t('nav.discord')}
            </a>
          </nav>

          <div className="lang">
            <span className="lang__label">{t('nav.language')}</span>
            <button
              type="button"
              className={lang === 'pt-BR' ? 'lang__btn lang__btn--active' : 'lang__btn'}
              onClick={() => setLang('pt-BR')}
            >
              PT
            </button>
            <button
              type="button"
              className={lang === 'en' ? 'lang__btn lang__btn--active' : 'lang__btn'}
              onClick={() => setLang('en')}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="page" key={location.pathname}>
          <Outlet />
        </div>
      </main>

      <footer className="app-footer">
        <div className="app-footer__inner">
          <span className="muted">© {new Date().getFullYear()} The Tavernkeeper</span>
          <div className="footer-links">
            <Link to="/privacy">{t('footer.privacy')}</Link>
            <Link to="/terms">{t('footer.terms')}</Link>
            <a href={DISCORD_INVITE_URL} target="_blank" rel="noreferrer">
              {t('footer.discord')}
            </a>
            <a href={AUTHOR_GITHUB_URL} target="_blank" rel="noreferrer">
              {t('footer.credit')}
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

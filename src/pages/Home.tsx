import { useMemo, useState } from 'react'
import { useI18n } from '../LanguageProvider'
import { BOT_AVATAR_URL, DISCORD_INVITE_URL } from '../config'

export function HomePage() {
  const { t } = useI18n()
  const [copied, setCopied] = useState<string | null>(null)

  const commands = useMemo(
    () => [
      { name: '/create', description: t('home.commands.create') },
      { name: '/overview', description: t('home.commands.overview') },
    ],
    [t],
  )

  async function copyCommand(cmd: string) {
    try {
      await navigator.clipboard.writeText(cmd)
      setCopied(cmd)
      window.setTimeout(() => setCopied(null), 1200)
    } catch {
      // clipboard pode estar bloqueado; ignore silenciosamente
    }
  }

  return (
    <div className="container">
      <section className="hero">
        <div className="tavern-hero">
          <div className="tavern-hero__left">
            <div className="avatar" aria-hidden>
              <img src={BOT_AVATAR_URL} alt="The Tavernkeeper" loading="eager" />
            </div>
          </div>

          <div className="tavern-hero__right">
            <h1 className="hero__title">{t('home.title')}</h1>
            <p className="hero__subtitle">{t('home.subtitle')}</p>

            <div className="callout">
              <div className="callout__title">{t('home.hero.roleplayTitle')}</div>
              <div className="callout__body">{t('home.hero.roleplayBody')}</div>
              <div className="callout__meta">{t('home.hero.knownAs')}</div>
            </div>

            <a className="cta" href={DISCORD_INVITE_URL} target="_blank" rel="noreferrer">
              {t('home.hero.joinDiscord')}
            </a>
          </div>
        </div>
      </section>

      <section className="card">
        <h2>{t('home.features.title')}</h2>
        <ul className="list">
          <li>{t('home.features.events')}</li>
          <li>{t('home.features.roles')}</li>
          <li>{t('home.features.scheduled')}</li>
          <li>{t('home.features.overview')}</li>
          <li>{t('home.features.admin')}</li>
        </ul>
      </section>

      <section className="grid">
        <div className="card">
          <h2>{t('home.howto.title')}</h2>
          <ol className="list list--ordered">
            <li>{t('home.howto.step1')}</li>
            <li>{t('home.howto.step2')}</li>
            <li>{t('home.howto.step3')}</li>
            <li>{t('home.howto.step4')}</li>
          </ol>
        </div>

        <div className="card">
          <h2>{t('home.commands.title')}</h2>
          <div className="commands">
            {commands.map((c) => (
              <div key={c.name} className="command">
                <div className="command__text">
                  <div className="command__name">{c.name}</div>
                  <div className="command__desc muted">{c.description}</div>
                </div>
                <button type="button" className="command__btn" onClick={() => copyCommand(c.name)}>
                  {copied === c.name ? t('home.commands.copied') : t('home.commands.copy')}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="card">
        <h2>{t('home.buttons.title')}</h2>
        <ul className="list">
          <li>{t('home.buttons.tank')}</li>
          <li>{t('home.buttons.heal')}</li>
          <li>{t('home.buttons.dps')}</li>
          <li>{t('home.buttons.bench')}</li>
          <li>{t('home.buttons.absence')}</li>
          <li>{t('home.buttons.leave')}</li>
          <li>{t('home.buttons.manage')}</li>
        </ul>
      </section>
    </div>
  )
}

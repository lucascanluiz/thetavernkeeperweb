import { useI18n } from '../LanguageProvider'

export function TermsPage() {
  const { t } = useI18n()

  return (
    <div className="container">
      <section className="card">
        <h1>{t('legal.terms.title')}</h1>
        <p className="muted">{t('legal.terms.updated')}</p>

        <h2>{t('legal.terms.acceptance.title')}</h2>
        <p>{t('legal.terms.acceptance.body')}</p>

        <h2>{t('legal.terms.usage.title')}</h2>
        <p>{t('legal.terms.usage.body')}</p>

        <h2>{t('legal.terms.discord.title')}</h2>
        <p>{t('legal.terms.discord.body')}</p>

        <h2>{t('legal.terms.availability.title')}</h2>
        <p>{t('legal.terms.availability.body')}</p>

        <h2>{t('legal.terms.liability.title')}</h2>
        <p>{t('legal.terms.liability.body')}</p>

        <h2>{t('legal.terms.changes.title')}</h2>
        <p>{t('legal.terms.changes.body')}</p>
      </section>
    </div>
  )
}

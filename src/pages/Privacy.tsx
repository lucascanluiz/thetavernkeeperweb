import { useI18n } from '../LanguageProvider'

export function PrivacyPage() {
  const { t } = useI18n()

  return (
    <div className="container">
      <section className="card">
        <h1>{t('legal.privacy.title')}</h1>
        <p className="muted">{t('legal.privacy.updated')}</p>
        <p>{t('legal.privacy.summary')}</p>

        <h2>{t('legal.privacy.data.title')}</h2>
        <ul className="list">
          <li>{t('legal.privacy.data.item1')}</li>
          <li>{t('legal.privacy.data.item2')}</li>
          <li>{t('legal.privacy.data.item3')}</li>
          <li>{t('legal.privacy.data.item4')}</li>
        </ul>

        <h2>{t('legal.privacy.use.title')}</h2>
        <ul className="list">
          <li>{t('legal.privacy.use.item1')}</li>
          <li>{t('legal.privacy.use.item2')}</li>
          <li>{t('legal.privacy.use.item3')}</li>
        </ul>

        <h2>{t('legal.privacy.retention.title')}</h2>
        <p>{t('legal.privacy.retention.body')}</p>

        <h2>{t('legal.privacy.sharing.title')}</h2>
        <p>{t('legal.privacy.sharing.body')}</p>

        <h2>{t('legal.privacy.security.title')}</h2>
        <p>{t('legal.privacy.security.body')}</p>

        <h2>{t('legal.privacy.rights.title')}</h2>
        <p>{t('legal.privacy.rights.body')}</p>

        <h2>{t('legal.privacy.contact.title')}</h2>
        <p>{t('legal.privacy.contact.body')}</p>
      </section>
    </div>
  )
}

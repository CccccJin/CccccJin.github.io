import { useEffect, useState } from 'react'
import { LocaleContext, ui, type Locale } from './i18n'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { ParticleBackdrop } from './components/ParticleBackdrop'
import { ProjectCard } from './components/ProjectCard'
import { Section } from './components/Section'
import { news, profile } from './data/profile'
import { projects } from './data/projects'

function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      return localStorage.getItem('locale') === 'zh' ? 'zh' : 'en'
    } catch {
      return 'en'
    }
  })

  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en'
    document.title = `${locale === 'zh' ? profile.chineseName : profile.name} — ${ui.role[locale]}`
    try {
      localStorage.setItem('locale', locale)
    } catch {
      // Language switching also works without persistent storage.
    }
  }, [locale])

  return (
    <LocaleContext.Provider value={locale}>
      <ParticleBackdrop />
      <div className="page">
        <button
          type="button"
          className="lang-toggle"
          lang={locale === 'zh' ? 'en' : 'zh-CN'}
          onClick={() => setLocale(locale === 'zh' ? 'en' : 'zh')}
        >
          {ui.toggleLabel[locale]}
        </button>

        <Header />

        <main>
          <Section id="news" title={ui.news[locale]}>
            <ul className="news-list">
              {news.map((item) => (
                <li key={`${item.date}-${item.text.en}`}>
                  <time dateTime={item.date.split('/').reverse().join('-')}>[{item.date}]</time>
                  <span>
                    {item.text[locale]}
                    {item.href && item.linkText && (
                      <span className="news-link">
                        {locale === 'zh' ? '（' : ' ('}
                        <a href={item.href} target="_blank" rel="noreferrer">
                          {item.linkText[locale]}
                        </a>
                        {locale === 'zh' ? '）' : ')'}
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="projects" title={ui.projects[locale]}>
            <div className="pub-list">
              {projects.map((project) => (
                <ProjectCard key={project.title.en} project={project} />
              ))}
            </div>
          </Section>

          <Gallery />
        </main>

        <Footer />
      </div>
    </LocaleContext.Provider>
  )
}

export default App

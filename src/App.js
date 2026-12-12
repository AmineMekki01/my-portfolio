import { useEffect, useState } from 'react';
import { content, logos, links, projectMeta, jobStacks } from './content';

const initialLang = () => {
  const saved = localStorage.getItem('lang');
  if (saved === 'en' || saved === 'fr') return saved;
  return navigator.language?.startsWith('fr') ? 'fr' : 'en';
};

const Tags = ({ items }) => (
  <div className="tags">{items.map((t) => <span key={t} className="tag">{t}</span>)}</div>
);

const Logo = ({ id, company }) =>
  logos[id]
    ? <img className="logo" src={logos[id]} alt="" />
    : <div className="logo logo-initial" aria-hidden="true">{company[0]}</div>;

function ProjectCard({ id, t, featured }) {
  const meta = projectMeta[id];
  const item = t.projects.items[id];
  return (
    <article id={id} className={featured ? 'project project-featured' : 'project card'}>
      {meta.image && <img className="shot" src={meta.image} alt={item.alt} loading="lazy" />}
      <div className="project-body">
        <h3>{item.name}</h3>
        <p>{item.text}</p>
        <Tags items={meta.stack} />
        <a className="strong-link" href={meta.url} target="_blank" rel="noopener noreferrer">{t.projects.github}</a>
      </div>
    </article>
  );
}

export default function App() {
  const [lang, setLang] = useState(initialLang);
  const t = content[lang];
  const other = lang === 'en' ? 'fr' : 'en';

  useEffect(() => {
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const cvLink = <a className="btn btn-ghost" href={t.cv} download>{t.nav.cv}</a>;

  return (
    <>
      <header className="site-header">
        <div className="wrap header-row">
          <a href="#top" className="brand">Amine Mekki</a>
          <nav>
            <a href="#career">{t.nav.career}</a>
            <a href="#projects">{t.nav.projects}</a>
            <a href="#stack">{t.nav.stack}</a>
            <button type="button" className="lang" onClick={() => setLang(other)} aria-label={t.nav.switchLabel}>{t.nav.switchTo}</button>
            <a className="btn btn-primary btn-small" href={t.cv} download>{t.nav.cv}</a>
          </nav>
        </div>
      </header>

      <main>
        <section id="top" className="band">
          <div className="wrap hero">
            <div className="hero-text">
              <div className="me">
                <img src="/images/amine.jpg" alt="Amine Mekki" />
                <div>
                  <strong>Amine Mekki</strong>
                  <span>{t.hero.role}</span>
                </div>
              </div>
              <h1>{t.hero.title}</h1>
              <p className="lead">{t.hero.lead}</p>
              <p className="lead-2">{t.hero.specs}</p>
            </div>
            <aside className="glance">
              {t.glance.rows.map(([k, v]) => (
                <div key={k} className="glance-row"><span>{k}</span><strong>{v}</strong></div>
              ))}
              <div className="glance-actions">
                <a className="btn btn-primary" href={`mailto:${links.email}`}>{t.glance.email}</a>
                {cvLink}
              </div>
              <div className="inline-links">
                <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              </div>
            </aside>
          </div>
        </section>

        <section id="career" className="band band-bordered">
          <div className="wrap">
            <h2 className="section-title">{t.career.title}</h2>
            {t.career.jobs.map((job) => (
              <div key={job.id} className="job">
                <div className="job-head">
                  <Logo id={job.id} company={job.company} />
                  <div>
                    <div className="job-company">{job.company}</div>
                    <div>{job.role}</div>
                    <div className="muted">{job.dates}, {job.place}</div>
                  </div>
                </div>
                <div className="job-body">
                  <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <Tags items={jobStacks[job.id]} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="wrap section">
          <h2 className="section-title">{t.projects.title}</h2>
          <ProjectCard id="sovren" t={t} featured />
          <div className="grid">
            <ProjectCard id="crewroom" t={t} featured />
            <ProjectCard id="healthcare" t={t} featured />
          </div>
          <div className="grid">
            <ProjectCard id="feuillet" t={t} />
            <ProjectCard id="jarvis" t={t} />
          </div>
        </section>

        <section id="stack" className="band band-bordered">
          <div className="wrap">
            <h2 className="section-title">{t.stack.title}</h2>
            <p className="muted">{t.stack.intro}</p>
            {t.stack.rows.map((row) => (
              <div key={row.label} className="stack-row">
                <div className="muted">{row.label}</div>
                <div className="stack-body">
                  {['daily', 'used', 'learning'].filter((l) => row[l]).map((l) => (
                    <div key={l} className="level"><span className="muted">{t.stack.levels[l]}</span><span className={l === 'daily' ? 'daily' : ''}>{row[l]}</span></div>
                  ))}
                  <div className="muted see">
                    {t.stack.seeIt}{' '}
                    {row.see.map(([label, href], i) => (
                      <span key={label}>{i > 0 && ', '}<a href={href}>{label}</a></span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap section contact">
          <div>
            <h2 className="section-title">{t.contact.title}</h2>
            <p className="muted">{t.contact.text}</p>
          </div>
          <div className="glance-actions">
            <a className="btn btn-primary" href={`mailto:${links.email}`}>{links.email}</a>
            {cvLink}
          </div>
        </section>
      </main>
    </>
  );
}

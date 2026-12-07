import { useEffect, useState } from 'react'
import site from './content/site.json'
import casesFile from './content/cases.json'

// Images saved by the CMS start with "/uploads/...". On GitHub Pages the site may live
// under "/<repo>/", so prefix such paths with the build's base URL.
const asset = (p) =>
  p && p.startsWith('/') ? import.meta.env.BASE_URL.replace(/\/$/, '') + p : p

const contacts = [
  { key: 'upwork', label: 'Upwork', href: (v) => v },
  { key: 'email', label: 'Email', href: (v) => `mailto:${v}` },
  { key: 'linkedin', label: 'LinkedIn', href: (v) => v },
  { key: 'telegram', label: 'Telegram', href: (v) => (v.startsWith('http') ? v : `https://t.me/${v.replace('@', '')}`) },
  { key: 'instagram', label: 'Instagram', href: (v) => (v.startsWith('http') ? v : `https://instagram.com/${v.replace('@', '')}`) },
].filter((c) => site[c.key])

function CaseModal({ item, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={item.title} onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        {item.cover && <img src={asset(item.cover)} alt="" className="modal-img" />}
        <div className="modal-body">
          <h3>{item.title}</h3>
          {item.role && <p className="role">{item.role}</p>}
          <p className="desc">{item.description}</p>
          {(item.gallery || []).map((g, i) => (
            <img key={i} src={asset(g)} alt="" className="modal-extra" loading="lazy" />
          ))}
          <ul className="chips">
            {(item.skills || []).map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const cases = casesFile.cases || []
  const [open, setOpen] = useState(null)

  return (
    <>
      <header className="hero">
        <div className="streaks" aria-hidden="true" />
        <div className="wrap">
          <p className="eyebrow">{site.location}</p>
          <h1>{site.name}</h1>
          <p className="title">{site.title}</p>
          <p className="lead">{site.tagline}</p>
          <div className="cta">
            {site.upwork && <a className="btn primary" href={site.upwork} target="_blank" rel="noreferrer">Hire me on Upwork</a>}
            <a className="btn" href="#cases">See my work</a>
          </div>
        </div>
      </header>

      <main>
        <section className="wrap section">
          <p className="about">{site.about}</p>
        </section>

        <section className="wrap section" id="services">
          <h2>What I build</h2>
          <div className="grid services">
            {(site.services || []).map((s) => (
              <article key={s.title} className="card">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap section" id="cases">
          <h2>Portfolio</h2>
          <div className="grid cases">
            {cases.map((c, i) => (
              <button key={c.title + i} className="case" onClick={() => setOpen(c)}>
                {c.cover && <img src={asset(c.cover)} alt="" loading="lazy" />}
                <span className="case-title">{c.title}</span>
                <span className="case-role">{c.role}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="wrap section" id="process">
          <h2>How I work</h2>
          <ol className="flow">
            {(site.process || []).map((p, i) => (
              <li key={p.title} className={i === 0 ? 'first' : i === site.process.length - 1 ? 'last' : ''}>
                <strong>{p.title}</strong>
                <span>{p.text}</span>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="wrap footer">
        <h2>Let's automate something</h2>
        {contacts.length ? (
          <ul className="contacts">
            {contacts.map((c) => (
              <li key={c.key}>
                <a href={c.href(site[c.key])} target="_blank" rel="noreferrer">{c.label}</a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">Add your contacts in the admin panel.</p>
        )}
        <p className="muted small">Built with React · Content managed via Git</p>
      </footer>

      {open && <CaseModal item={open} onClose={() => setOpen(null)} />}
    </>
  )
}

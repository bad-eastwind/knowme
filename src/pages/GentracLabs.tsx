import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Display, Reveal } from '../components/Motion'
import { ProjectRow } from '../components/Rows'
import { LinkedinIcon } from '../components/Icons'
import { gentraclabs, team } from '../data/gentraclabs'
import { roles } from '../data/experience'
import { projects } from '../data/projects'
import { profile } from '../data/profile'
import { stats } from '../data/stats'
import { usePageTitle } from '../hooks'

export default function GentracLabs() {
  usePageTitle(gentraclabs.name)
  const role = roles.find((r) => r.id === 'gentraclabs')
  const built = projects.filter((p) => p.track === 'gentraclabs')
  // my own card takes its counts from stats and my LinkedIn from the profile, never typed twice
  const members = team.map((m) =>
    m.id === 'anwesh-kabiraj'
      ? {
          ...m,
          linkedin: profile.links.linkedin,
          credentials: [`${stats.publications} peer-reviewed papers`, `${stats.patents} patents under evaluation`],
        }
      : m,
  )

  return (
    <article>
      <Link to="/" className="back">
        <ArrowLeft size={16} /> Home
      </Link>

      <section className="page-head">
        <p className="eyebrow">Co-founded · {gentraclabs.since}</p>
        <Display as="h1" top={gentraclabs.name} bottom="Co-founder" size="sm" />
        <Reveal delay={0.1} className="chips">
          <span className="chip chip--orange">{gentraclabs.title}</span>
          <span className="chip">{gentraclabs.since} – Present</span>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="lead">{gentraclabs.lead}</p>
        </Reveal>
        <Reveal delay={0.2}>
          <a href={gentraclabs.site} target="_blank" rel="noreferrer" className="btn btn--ghost" data-cursor>
            Visit gentraclabs.com <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </Reveal>
      </section>

      <Reveal className="pullquote">
        <blockquote>{gentraclabs.quote}</blockquote>
      </Reveal>

      <Reveal className="detail__body">
        {gentraclabs.story.map((t) => (
          <p key={t.slice(0, 24)}>{t}</p>
        ))}
      </Reveal>

      {role?.metrics ? (
        <Reveal className="metrics">
          {role.metrics.map((m) => (
            <div className="metric" key={m.label}>
              <div className="metric__v">{m.value}</div>
              <div className="metric__l">{m.label}</div>
            </div>
          ))}
        </Reveal>
      ) : null}

      <section className="section">
        <div className="section__head">
          <Display top="The founding" bottom="Team" size="sm" />
        </div>
        <div className="team">
          {members.map((m, i) => (
            <Reveal as="article" className="member" key={m.id} delay={i * 0.08}>
              <div className="member__photo">
                <img src={m.photo} alt={m.name} loading="lazy" />
                <p className="member__role">{m.role}</p>
              </div>
              <h3 className="member__name">{m.name}</h3>
              <p className="member__title">{m.title}</p>
              <p className="member__bio">{m.bio}</p>
              <ul className="member__creds">
                {m.credentials.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              {m.linkedin ? (
                <a href={m.linkedin} target="_blank" rel="noreferrer" className="icon-btn member__in" aria-label={`${m.name} on LinkedIn`} data-cursor>
                  <LinkedinIcon size={16} />
                </a>
              ) : null}
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section__head">
          <Display top="What I" bottom="Built" size="sm" />
        </div>
        <div className="rows">
          {built.map((p, i) => (
            <ProjectRow key={p.slug} p={p} i={i} />
          ))}
        </div>
        <div className="section__foot team-foot">
          <a href={gentraclabs.site} target="_blank" rel="noreferrer" className="text-link" data-cursor>
            More at gentraclabs.com <ArrowUpRight size={16} />
          </a>
          <Link to="/projects?track=gentraclabs" className="text-link">
            All GentracLabs projects <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </article>
  )
}

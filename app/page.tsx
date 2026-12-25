import { profile, projects, skills, timeline, achievements } from "../data";
import { Nav, Typewriter, Reveal, Spot, ProfileCard } from "../components/Client";

const items: [string, string][] = [["home", "Home"], ["about", "About"], ["projects", "Projects"], ["skills", "Skills"], ["journey", "Journey"], ["contact", "Contact"]];

export default function Page() {
  return (
    <>
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <Nav items={items} />
      <main>
        <section id="home" className="hero wrap">
          <div>
            <p className="hello">Hi, I'm</p>
            <h1>{profile.name}</h1>
            <p className="role">Software engineer who <Typewriter words={profile.roles} /></p>
            <p className="lede">Computer Engineering student at Thapar Institute, building retrieval-based AI tools and full-stack products that hold up outside the demo.</p>
            <div className="cta"><a className="btn pri" href="#projects">See my projects</a><a className="btn" href="#contact">Get in touch</a></div>
          </div>
          <ProfileCard />
        </section>

        <section id="about" className="wrap about-section">
          <Reveal>
            <h2>About me</h2>
            <div className="about">
              <p>{profile.about}</p>
              <div className="stats">{profile.stats.map(([v, l]) => <Spot key={l} className="card stat"><b>{v}</b><span>{l}</span></Spot>)}</div>
            </div>
          </Reveal>
        </section>

        <section id="projects" className="wrap">
          <Reveal><h2>Projects</h2></Reveal>
          <div className="projects">
            {projects.map((p) => (
              <Reveal key={p.title}>
                <Spot className="card proj">
                  <div className="proj-head"><h3>{p.title}</h3><span className="when">{p.period}</span></div>
                  <p className="blurb">{p.blurb}</p>
                  <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
                  <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                  <div className="links"><a href={p.gh} target="_blank" rel="noreferrer">GitHub</a>{p.live && <a href={p.live} target="_blank" rel="noreferrer">Live demo</a>}</div>
                </Spot>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="skills" className="wrap">
          <Reveal><h2>Skills</h2>
            <div className="skills">{skills.map(([g, list]) => (
              <Spot key={g} className="card"><h3>{g}</h3><div className="chips">{list.map((s) => <span key={s}>{s}</span>)}</div></Spot>
            ))}</div>
          </Reveal>
        </section>

        <section id="journey" className="wrap">
          <Reveal><h2>Journey</h2>
            <ol className="timeline">{timeline.map((t) => (
              <li key={t.title}><span className="when">{t.when}</span><h3>{t.title}</h3><p className="sub">{t.sub}</p>
                {t.points.length > 0 && <ul>{t.points.map((x) => <li key={x}>{x}</li>)}</ul>}</li>
            ))}</ol>
            <Spot className="card ach"><h3>Achievements</h3><ul>{achievements.map((a) => <li key={a}>{a}</li>)}</ul></Spot>
          </Reveal>
        </section>

        <section id="contact" className="wrap">
          <Reveal>
            <Spot className="card contact">
              <h2>Let's build something</h2>
              <p>Open to internships and collaborations. The fastest way to reach me is email.</p>
              <div className="cta"><a className="btn pri" href={`mailto:${profile.email}`}>{profile.email}</a>
                <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a></div>
              <p className="small">{profile.phone}</p>
            </Spot>
          </Reveal>
        </section>
      </main>
      <footer className="foot">© {new Date().getFullYear()} {profile.name}. Built with Next.js and TypeScript.</footer>
    </>
  );
}

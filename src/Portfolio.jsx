import { Fragment } from 'react';
import { IMAGE_MAP, PROJECTS } from './content';

function formatHeading(heading) {
  return heading.split(/(<br>|<em>.*?<\/em>)/).map((part, index) => (
    <Fragment key={index}>
      {part === '<br>' ? <br /> : part.startsWith('<em>') ? <em>{part.slice(4, -5)}</em> : part}
    </Fragment>
  ));
}

export default function Portfolio({ text, openProject }) {
  const projectLabel = (title) => `${text.openLabel}: ${text[title]}`;
  return (
  <main>
    <section className="hero shell" aria-labelledby="heroHeading">
      <div className="hero-top">
        <div><div className="eyebrow">{text.heroKicker}</div><h1 id="heroHeading" className="hero-heading">{text.portfolioTitle}</h1></div>
      </div>
      <div className="hero-image" role="button" tabIndex="0" aria-label={projectLabel('mainTitle')} id="heroOpen"
        onClick={(event) => openProject(event, PROJECTS[0])}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openProject(event, PROJECTS[0]);
          }
        }}><img id="heroImg" src={IMAGE_MAP[PROJECTS[0].cover]} width="2048" height="1365" alt="Contemporary residence exterior with glass walls and garden" fetchPriority="high" /><div className="hero-caption"><div><h2>{text.mainTitle}</h2></div><div className="round-arrow" aria-hidden="true">↗</div></div></div>
      <div className="hero-under"><span>{text.heroCredit}</span><span className="symbol">↓</span><span>{text.heroExplore}</span></div>
    </section>
    <section className="section shell" id="work" aria-labelledby="workNav">
      <div className="section-line"></div><div className="section-kicker"><span className="eyebrow">{text.workKicker}</span><span className="section-count">01 — 06</span></div>
      <div className="tiles residence-interiors">
        <button type="button" className="tile" onClick={(event) => openProject(event, PROJECTS[0], "residence-living")}>
          <div className="tile-photo"><img src="assets/residence-living.webp" alt="" loading="lazy" /></div>
          <div className="feature-meta"><div><h3 className="project-title">{text.resLivingTitle}</h3><div className="project-kind">{text.singleImageKind}</div></div></div>
        </button>
        <button type="button" className="tile" onClick={(event) => openProject(event, PROJECTS[0], "residence-kitchen")}>
          <div className="tile-photo"><img src="assets/residence-kitchen.png" alt="" loading="lazy" /></div>
          <div className="feature-meta"><div><h3 className="project-title">{text.resKitchenTitle}</h3><div className="project-kind">{text.singleImageKind}</div></div></div>
        </button>
      </div>
      <div className="tiles" id="projectTiles">
        {PROJECTS.slice(1).map((project) => (
          <button key={project.id} type="button" className="tile"
            aria-label={projectLabel(project.title)} onClick={(event) => openProject(event, project)}>
            <div className="tile-photo"><img src={IMAGE_MAP[project.cover]} alt={text[project.title]} /></div>
            <div className="feature-meta">
              <div>
                <div className="project-number">{project.number} / 06</div>
                <h3 className="project-title">{text[project.title]}</h3>
                <div className="project-kind">{text[project.kind]}</div>
              </div>
              <span className="project-cta" aria-hidden="true">↗</span>
            </div>
          </button>
        ))}
      </div>
    </section>

    <section className="section shell collaboration" id="collaboration" aria-labelledby="collabHeading">
      <div className="section-line"></div>
      <div className="section-kicker"><span className="eyebrow">{text.collabKicker}</span><span className="section-count">01 — 03</span></div>
      <h2 className="section-title" id="collabHeading">{formatHeading(text.collabHeading)}</h2>
      <p className="collab-intro">{text.collabIntro}</p>
      <div className="collab-panels">
        <article className="collab-panel" aria-labelledby="termsTitle">
          <div className="collab-panel-content">
            <div className="collab-upper"><span>01 / 03</span><span>{text.collabTermsTag}</span></div>
            <h3 className="collab-title" id="termsTitle">{formatHeading(text.termsTitle)}</h3>
            <div className="collab-list">
              <div className="collab-item"><div className="collab-item-head"><span className="collab-item-number">01</span><h4>{text.terms1Title}</h4></div><p>{text.terms1Body}</p></div>
              <div className="collab-item"><div className="collab-item-head"><span className="collab-item-number">02</span><h4>{text.terms2Title}</h4></div><p>{text.terms2Body}</p></div>
              <div className="collab-item"><div className="collab-item-head"><span className="collab-item-number">03</span><h4>{text.terms3Title}</h4></div><p>{text.terms3Body}</p></div>
              <div className="collab-item"><div className="collab-item-head"><span className="collab-item-number">04</span><h4>{text.terms4Title}</h4></div><p>{text.terms4Body}</p></div>
            </div>
            <div className="collab-note"><span className="collab-note-symbol" aria-hidden="true">✳</span><span>{text.termsNote}</span></div>
          </div>
          <div className="collab-photo"><img src="assets/bath-vanity.png" alt="Marble bathroom detail from Kate's visualizations" loading="eager" /><span className="collab-photo-caption">Kate / 3D Visualizer</span></div>
        </article>
        <article className="collab-panel" aria-labelledby="workflowTitle">
          <div className="collab-panel-content">
            <div className="collab-upper"><span>02 / 03</span><span>{text.collabWorkflowTag}</span></div>
            <h3 className="collab-title" id="workflowTitle">{formatHeading(text.workflowTitle)}</h3>
            <div className="collab-list">
              <div className="collab-item"><div className="collab-item-head"><span className="collab-item-number">01</span><h4>{text.workflow1Title}</h4></div><p>{text.workflow1Body}</p></div>
              <div className="collab-item"><div className="collab-item-head"><span className="collab-item-number">02</span><h4>{text.workflow2Title}</h4></div><p>{text.workflow2Body}</p></div>
              <div className="collab-item"><div className="collab-item-head"><span className="collab-item-number">03</span><h4>{text.workflow3Title}</h4></div><p>{text.workflow3Body}</p></div>
              <div className="collab-item"><div className="collab-item-head"><span className="collab-item-number">04</span><h4>{text.workflow4Title}</h4></div><p>{text.workflow4Body}</p></div>
            </div>
            <div className="collab-note"><span className="collab-note-symbol" aria-hidden="true">✳</span><span>{text.workflowNote}</span></div>
          </div>
          <div className="collab-photo"><img src="assets/neutral-bedroom.webp" alt="Sunlit neutral bedroom visualization" loading="eager" /><span className="collab-photo-caption">Kate / 3D Visualizer</span></div>
        </article>
        <article className="collab-panel" aria-labelledby="deadlinesTitle">
          <div className="collab-panel-content">
            <div className="collab-upper"><span>03 / 03</span><span>{text.collabDeadlineTag}</span></div>
            <h3 className="collab-title" id="deadlinesTitle">{formatHeading(text.deadlinesTitle)}</h3>
            <div className="collab-list">
              <div className="collab-item"><div className="collab-item-head"><span className="collab-item-number">01</span><h4>{text.deadline1Title}</h4></div><p>{text.deadline1Body}</p></div>
              <div className="collab-item"><div className="collab-item-head"><span className="collab-item-number">02</span><h4>{text.deadline2Title}</h4></div><p>{text.deadline2Body}</p></div>
              <div className="collab-item"><div className="collab-item-head"><span className="collab-item-number">03</span><h4>{text.deadline3Title}</h4></div><p>{text.deadline3Body}</p></div>
              <div className="collab-item"><div className="collab-item-head"><span className="collab-item-number">04</span><h4>{text.deadline4Title}</h4></div><p>{text.deadline4Body}</p></div>
            </div>
            <div className="collab-note"><span className="collab-note-symbol" aria-hidden="true">✳</span><span>{text.deadlineNote}</span></div>
          </div>
          <div className="collab-photo"><img src="assets/bath-wide.jpg" alt="Sunlit classic bathroom architectural visualization" loading="eager" /><span className="collab-photo-caption">Kate / 3D Visualizer</span></div>
        </article>
      </div>
    </section>
    <section className="section shell" id="about" aria-labelledby="aboutHeading">
      <div className="section-line"></div><div className="section-kicker"><span className="eyebrow">{text.aboutKicker}</span><span className="section-count">KATE / 3D</span></div>
      <div className="about">
        <h2 className="about-title" id="aboutHeading">{formatHeading(text.aboutHeading)}</h2>
        <div className="about-profile">
          <div className="about-portrait-frame">
            <img className="about-portrait" src="assets/kate-portrait-studio.png" width="1087" height="1447" alt="Kate" loading="lazy" decoding="async" />
          </div>
          <p className="about-copy">{text.aboutText}</p>
          <div className="about-caption">{text.aboutLine}</div>
        </div>
      </div>
    </section>
  </main>
  );
}

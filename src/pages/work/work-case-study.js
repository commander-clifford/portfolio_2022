import React from 'react';
import { Link } from 'react-router-dom';
import { allWork } from '../../content/publicCopy';
import './work-case-study.scss';
import CaseArt from '../../components/case-art/CaseArt';
import MediaCardLab from '../../components/media-card-lab/MediaCardLab';

const WorkCaseStudy = ({ match, projectsData = [] }) => {
  const work = allWork.find(item => item.slug === match.params.slug);
  const workIndex = allWork.findIndex(item => item.slug === match.params.slug);

  if (!work) {
    return (
      <article className="work-case container" data-transition-ready="true">
        <p className="eyebrow">Selected work</p>
        <h1>That case study is not here.</h1>
        <Link className="button button--dark" to="/">Back to selected work</Link>
      </article>
    );
  }

  const project = projectsData.find(item => item.fields?.slug === work.slug);
  const image = project?.fields?.heroImage?.fields?.file?.url;

  const next=allWork[(workIndex+1)%allWork.length];
  const previous=allWork[(workIndex-1+allWork.length)%allWork.length];
  return (
    <article className={"work-case"+(work.slug==="wbd-max"?" work-case--max":"")} data-transition-ready="true">
      <header className="work-case__header container"><p className="editorial-kicker">CN / Work / {String(workIndex+1).padStart(2,"0")} / {work.title}</p>
        <p className="eyebrow">{work.label}</p>
        <h1>{work.title}</h1>
        {work.subtitle ? <p className="work-case__subtitle">{work.subtitle}</p> : null}
        <p className="work-case__summary">{work.summary}</p>
        <div className="work-case__image"><CaseArt work={work} image={image} showSource/></div>
      </header>

      <div className="work-case__layout container">
        <aside className="work-case__role">
          <p className="eyebrow">My role</p>
          <p>{work.role}</p>
        </aside>

        <div className="work-case__sections">
          {work.sections.map(section => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
            </section>
          ))}
          {work.externalUrl ? <a className="button button--dark" href={work.externalUrl} target="_blank" rel="noreferrer">{work.externalLabel || "Visit LAAW.life"}</a> : null}
        </div>
      </div>

      {work.slug==='wbd-max'?<div className="container work-case__component-lab"><MediaCardLab/></div>:null}
      <nav className="work-case__back container" aria-label="Selected work navigation">
        <div className="work-case__previous-next">
          <Link className="button button--quiet" to={`/work/${previous.slug}`} aria-label={`Previous project: ${previous.title}`}>← {previous.title}</Link>
          <Link className="button button--quiet" to="/projects">← All projects</Link>
        </div>
        <Link className="editorial-next next-project-action" to={`/work/${next.slug}`} aria-label={`Next project: ${next.title}`}><span>NEXT PROJECT</span><strong>{next.title}<em> — {next.subtitle}</em></strong><span>View case study <b aria-hidden="true">↗</b></span></Link>
      </nav>
    </article>
  );
};
export default WorkCaseStudy;

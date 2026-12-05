import React from 'react';
import { Link } from 'react-router-dom';
import { allWork } from '../../content/publicCopy';
import './work-case-study.scss';
import CaseArt from '../../components/case-art/CaseArt';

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

  return (
    <article className="work-case" data-transition-ready="true">
      <header className="work-case__header container">
        <p className="eyebrow">{work.label}</p>
        <h1>{work.title}</h1>
        {work.subtitle ? <p className="work-case__subtitle">{work.subtitle}</p> : null}
        <p className="work-case__summary">{work.summary}</p>
        <div className="work-case__image"><CaseArt work={work} image={image}/></div>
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

      <nav className="work-case__back container" aria-label="Selected work navigation">
        <div className="work-case__previous-next">
          {workIndex > 0 ? (
            <Link className="button button--quiet" to={`/work/${allWork[workIndex - 1].slug}`} aria-label={`Previous project: ${allWork[workIndex - 1].title}`}>
              ← {allWork[workIndex - 1].title}
            </Link>
          ) : <span />}
          {workIndex < allWork.length - 1 ? (
            <Link className="button button--dark next-project-action" to={`/work/${allWork[workIndex + 1].slug}`} aria-label={`Next project: ${allWork[workIndex + 1].title}`}>
              Next project: {allWork[workIndex + 1].title} →
            </Link>
          ) : null}
        </div>
        <Link className="button button--quiet" to="/projects">← All projects</Link>
      </nav>
    </article>
  );
};

export default WorkCaseStudy;

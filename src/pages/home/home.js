import React from 'react';
import { Link } from 'react-router-dom';
import { contactCopy, highlightedWork, homeCopy, publicProfileLinks } from '../../content/publicCopy';
import CaseArt from '../../components/case-art/CaseArt';
import './home.scss';

const roles = [
  ['Warner Bros. Discovery','Accessibility, web & growth marketing'],
  ['Netflix','Interactive prototypes & design systems'],
  ['Google','Creative exploration & motion'],
  ['Intuit','Reusable web & interaction systems'],
  ['Uber','Content tooling & React'],
  ['IBM','Complex interface engineering'],
];
const focus = [
  ['01','Design engineering','High-fidelity prototypes, interaction craft and production-minded front-end work.'],
  ['02','Systems & tools','Reusable components and practical workflows that help the whole team make better work.'],
  ['03','Accessible experiences','Thoughtful interfaces that consider real users, business requirements and implementation details.'],
];

export function WorkGrid({ projectsData=[], workItems=highlightedWork }) {
  return <div className="work-grid">
    {workItems.map((work,index)=>{
      const project=projectsData.find(item=>item.fields?.slug===work.slug);
      return <article className="work-card" key={work.slug}>
        <Link className="work-card__link" to={'/work/'+work.slug} aria-label={'Read the '+work.title+' case study'}>
          <div className="work-card__media"><CaseArt work={work} image={project?.fields?.heroImage?.fields?.file?.url}/></div>
          <div className="work-card__body">
            <p className="work-card__label"><span>{String(index+1).padStart(2,'0')}</span> {work.label}</p>
            <h3>{work.title}</h3>
            <p className="work-card__subtitle">{work.subtitle}</p>
            <p className="work-card__summary">{work.summary}</p>
            <span className="work-card__action">Read case study <span aria-hidden="true">↗</span></span>
          </div>
        </Link>
      </article>
    })}
  </div>
}

const Home = ({ projectsData=[] }) => (
  <article className="home portfolio-home" data-transition-ready="true">
    <section className="home-hero container" aria-labelledby="hero-title">
      <div className="home-hero__copy">
        <p className="eyebrow home-hero__eyebrow"><span/> {homeCopy.eyebrow} · Front-end Engineer</p>
        <h1 id="hero-title">I make<br/>design <em>work.</em></h1>
        <p className="home-hero__intro">{homeCopy.introduction}</p>
        <div className="home-hero__actions">
          <a className="button button--light" href="#selected-work">Explore my work <span aria-hidden="true">↓</span></a>
          <Link className="button button--outline" to="/resume">View résumé <span aria-hidden="true">↗</span></Link>
        </div>
        <p className="home-hero__location">Culver City, California · Open to remote design and engineering opportunities</p>
      </div>
      <div className="hero-graphic" aria-hidden="true">
        <div className="hero-graphic__grid"/><div className="hero-graphic__orb hero-graphic__orb--a"/><div className="hero-graphic__orb hero-graphic__orb--b"/>
        <div className="hero-graphic__word">DESIGN<span>+</span> CODE</div>
        <div className="hero-graphic__frame"><span>IDEA</span><i/><span>INTERACTION</span><i/><span>PRODUCT</span></div>
        <div className="hero-graphic__signature">C / N<span>DESIGN ENGINEERING</span></div>
      </div>
    </section>
    <section className="career-strip container" aria-labelledby="career-title">
      <p className="eyebrow" id="career-title">Experience across teams and disciplines</p>
      <div className="career-strip__grid">{roles.map(([name,desc])=><div key={name}><strong>{name}</strong><span>{desc}</span></div>)}</div>
    </section>
    <section className="selected-work container" id="selected-work" aria-labelledby="selected-work-title">
      <div className="section-heading"><p className="eyebrow">Selected work / highlights</p><h2 id="selected-work-title">Good ideas.<br/><em>Working proof.</em></h2><p>Real projects, the problem behind each one, my contribution, and what the implementation was designed to achieve.</p></div>
      <WorkGrid projectsData={projectsData}/>
      <div className="directory-home-link"><Link className="button button--dark" to="/projects">Browse the complete project directory</Link></div>
    </section>
    <section className="focus-section container" aria-labelledby="focus-title">
      <div className="section-heading"><p className="eyebrow">What I bring</p><h2 id="focus-title">The space between<br/><em>design and engineering.</em></h2></div>
      <div className="focus-grid">{focus.map(([num,title,desc])=><div key={num}><span>{num}</span><h3>{title}</h3><p>{desc}</p></div>)}</div>
    </section>
    <section className="home-contact container" aria-labelledby="home-contact-title">
      <div><p className="eyebrow">Let’s talk</p><h2 id="home-contact-title">{contactCopy.heading}</h2><p>{contactCopy.sentence}</p></div>
      <div className="home-contact__actions"><a className="button button--light" href="mailto:cliffordRyanNelson@gmail.com">Email me <span aria-hidden="true">↗</span></a><a className="button button--outline" href={publicProfileLinks.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a><a className="button button--outline" href={process.env.PUBLIC_URL + "/Clifford_Nelson_Resume.pdf"} download>Download résumé</a></div>
    </section>
  </article>
);

export default Home;

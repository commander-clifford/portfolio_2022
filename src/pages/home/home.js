import React from 'react';
import { Link } from 'react-router-dom';
import { contactCopy, highlightedWork, homeCopy, publicProfileLinks } from '../../content/publicCopy';
import CaseArt, {MaxArtwork} from '../../components/case-art/CaseArt';
import MediaCardLab from '../../components/media-card-lab/MediaCardLab';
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
    <section className="editorial-spread container" aria-label="Clifford Nelson portfolio introduction">
      <div className="editorial-masthead">
        <h1 className="editorial-name" aria-label="Clifford Nelson"><svg viewBox="0 0 520 244" aria-hidden="true" preserveAspectRatio="xMidYMid meet"><text x="0" y="117" textLength="510" lengthAdjust="spacingAndGlyphs" className="editorial-name__first">CLIFFORD</text><text x="0" y="239" textLength="510" lengthAdjust="spacingAndGlyphs" className="editorial-name__last">NELSON</text></svg></h1>
        <div className="editorial-statement"><div className="editorial-labels"><span>DESIGN SYSTEMS<br/>PROTOTYPING<br/>UX ENGINEERING</span><span>CULVER CITY, CA<br/>OPEN TO REMOTE</span></div><h2 id="hero-title">Design<br/>that <em>works.</em></h2><p>{homeCopy.introduction}</p><div className="editorial-intro-actions"><a className="editorial-action" href="#selected-work">Explore my work</a><Link className="editorial-action editorial-action--text" to="/resume">View résumé</Link></div></div>
      </div>
      <div className="editorial-workspread">
        <div className="editorial-feature"><div className="editorial-feature__visual"><aside className="editorial-feature__flag">FEATURED<br/>PROJECT<span/></aside><MaxArtwork/></div><div className="editorial-feature__list" aria-label="Featured project chapters">
        {[['01','WBD / Max','Design engineering for streaming growth.','wbd-max'],['02','Netflix','Prototyping for what’s next.','netflix-bundles'],['03','Intuit','UX engineering in practice.','intuit-turbotax']].map(([no,brand,title,slug])=><Link key={no} to={'/work/'+slug} className="editorial-feature__row" aria-label={'Explore '+brand}><small>{no}</small><strong>{brand}</strong><span>{title}</span><b aria-hidden="true">↗</b></Link>)}</div></div>
        <div className="editorial-study"><MediaCardLab compact/><div className="editorial-role"><div><p className="editorial-kicker">Role</p><h3>Design<br/>Technologist</h3></div><div><p className="editorial-kicker">Contribution</p><ul>{['Design systems & reusable components','High-fidelity interaction design','Design-to-code implementation','Cross-functional product collaboration','Accessible, responsive interfaces'].map(item=><li key={item}>{item}</li>)}</ul></div></div></div>
      </div>
      <Link className="editorial-next" to="/work/wbd-max"><span>NEXT PROJECT</span><strong>WBD / Max <em>— Design engineering</em></strong><span>View case study <b aria-hidden="true">↗</b></span></Link>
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

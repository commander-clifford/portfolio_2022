import React from 'react';
import './case-art.scss';

const art = {
  'uber-eats-pics': { variant:'image-flow', label:'Workflow illustration: one source photo becomes several branded formats', node: (
    <><div className="art-source"><span className="art-photo"><i/><i/><i/></span><small>ONE IMAGE</small></div><div className="art-connector">→</div><div className="art-outputs"><div className="art-output art-output--square"><span/></div><div className="art-output art-output--story"><span/></div><div className="art-output art-output--wide"><span/></div></div></>
  )},
  'intuit-turbotax': { variant:'nav-flow', label:'Interaction illustration: menu trigger changes from hamburger to close', node: (
    <><div className="nav-illustration"><div className="nav-illustration__bar"><b>MENU</b><span className="art-hamburger"><i/><i/><i/></span></div><div className="nav-illustration__lines"><i/><i/><i/></div></div><div className="art-connector">→</div><div className="nav-illustration nav-illustration--open"><div className="nav-illustration__bar"><b>MENU</b><span className="art-close">×</span></div><div className="nav-illustration__lines"><i/><i/><i/></div><div className="nav-illustration__drop"><i/><i/><i/></div></div></>
  )},
  'laaw-life': { variant:'calendar-flow', label:'Workflow illustration: calendar schedule becomes a readable mobile Today card', node: (
    <><div className="art-calendar"><strong>CALENDAR</strong><div>{Array.from({length:15},(_,i)=><i key={i}/>)}</div></div><div className="art-connector">→</div><div className="art-phone"><div className="art-phone__card"><small>TODAY</small><b>Food truck</b><i/><i/><span>Location</span></div></div></>
  )},
};
export const maxReferenceUrl='https://press.wbd.com/na/media-release/hbo-max/new-max-navigation-menu-launches-today';
export function MaxArtwork({decorative=false,linkSource=true}) {
 return <figure className="max-artwork"><div className="max-artwork__frame"><div className="max-artwork__back" aria-hidden="true"/><img src={process.env.PUBLIC_URL+'/portfolio-media/max-public-context.jpg'} alt={decorative?'':'Public Max television interface showing The Pitt and left navigation'}/></div><figcaption>WBD Pressroom · public product imagery, Jan. 2025; platform context, not my implementation. {linkSource?<a href={maxReferenceUrl} target="_blank" rel="noreferrer">Source</a>:null}</figcaption></figure>;
}
export default function CaseArt({work,image,showSource=false}) {
 if(work.slug==='wbd-max')return <MaxArtwork linkSource={showSource}/>;

 if(work.slug==='write-click')return <figure className="case-art case-art--report"><img src={process.env.PUBLIC_URL + "/portfolio-media/write-click-report.png"} alt="Write Click report screenshot showing page metadata and image alt-text review on a NASA public webpage"/><figcaption>Actual Write Click report · public sample page</figcaption></figure>;
 if(image)return <figure className="case-art case-art--cms"><img src={image} alt=""/><figcaption>Project image</figcaption></figure>;
 const content=art[work.slug];
 if(!content)return <figure className="case-art case-art--archive"><div className="archive-graphic" aria-hidden="true"><span>FIELD NOTES</span><strong>{work.title}</strong><i/><small>{work.label}</small></div><figcaption>Editorial title graphic · not a project screenshot</figcaption></figure>;
 return <figure className={'case-art case-art--'+content.variant}><div className="case-art__scene" role="img" aria-label={content.label}>{content.node}</div><figcaption>Illustrative workflow · not historical UI</figcaption></figure>;
}

import React,{useMemo,useState} from 'react';
import { WorkGrid } from '../home/home';
import { allWork } from '../../content/publicCopy';
import '../home/home.scss';
import './projects.scss';

const Projects = ({projectsData=[]})=>{
 const [query,setQuery]=useState('');
 const [category,setCategory]=useState('All');
 const categories=['All',...new Set(allWork.map(work=>work.category))];
 const filtered=useMemo(()=>allWork.filter(work=>(category==='All'||work.category===category)&&[work.title,work.label,work.subtitle,work.summary].join(' ').toLowerCase().includes(query.trim().toLowerCase())),[query,category]);
 return <article className="projects portfolio-projects" data-transition-ready="true"><section className="container" aria-labelledby="projects-title">
  <header className="section-heading"><p className="eyebrow">Project directory</p><h1 id="projects-title">Good ideas. Working proof.</h1><p>Highlights, independent products and original experiments across my career.</p></header>
  <div className="directory-controls"><label htmlFor="project-search">Find a project</label><input id="project-search" type="search" placeholder="Search projects…" value={query} onChange={event=>setQuery(event.target.value)}/>
  <div role="group" aria-label="Filter projects" className="directory-filters">{categories.map(item=><button key={item} type="button" aria-pressed={category===item} onClick={()=>setCategory(item)}>{item}</button>)}</div><p role="status" className="directory-count">{filtered.length} of {allWork.length} projects</p></div>
  {filtered.length?<WorkGrid projectsData={projectsData} workItems={filtered}/>:<p>No matching projects. Try another search or category.</p>}
 </section></article>;
};
export default Projects;

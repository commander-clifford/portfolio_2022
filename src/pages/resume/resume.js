import React from 'react';
import './resume.scss';
import { careerResume } from '../../content/careerResume';

const Resume = () => (
  <article className="resume" data-transition-ready="true" aria-busy="false">
    <section className="container">
      <h1 className="w-border">Professional Experience</h1>
      <h2>{careerResume.headline}</h2>
      <p>{careerResume.summary}</p>
      <a className="btn btn-secondary btn-md" href={process.env.PUBLIC_URL + "/Clifford_Nelson_Resume.pdf"} download>Download resume (PDF)</a>
    </section>
    <section className="container">
      <h2 className="w-border">Core capabilities</h2>
      {careerResume.skills.map(skill => <p key={skill}>{skill}</p>)}
    </section>
    {careerResume.roles.map(role => (
      <section key={role.employer} className="resume-item container art__stagger-in">
        <div className="resume-item__headline-block">
          <h2 className="headline">{role.title}</h2>
          <p><i>{role.employer}</i></p>
        </div>
        <ul className="resume-item__description">{role.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
      </section>
    ))}
    <section className="container"><h2 className="w-border">Earlier experience</h2><p>{careerResume.earlier}</p></section>
    <section className="container"><h2 className="w-border">Education</h2><h3>{careerResume.education[0]}</h3><p style={{whiteSpace:'pre-line'}}>{careerResume.education[1]}</p></section>
  </article>
);
export default Resume;

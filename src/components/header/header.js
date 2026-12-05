import React from 'react';
import './header.scss';
import Nav from '../nav/nav';
import { Link } from 'react-router-dom';
export default function Header({path}) {
  return <header className="header"><div className="header__container container">
    <Link className="brand-lockup" to="/" aria-label="Clifford Nelson home"><span className="brand-lockup__mark" aria-hidden="true">C<span>.</span></span><span><strong>CLIFFORD NELSON</strong><small>DESIGN TECHNOLOGIST</small></span></Link>
    <div className="header-nav"><Nav currentPath={path}/></div>
  </div></header>;
}

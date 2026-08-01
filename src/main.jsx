import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const Icon = ({ name, size = 18 }) => {
  const paths = {
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    github: <path d="M12 2.7a9.3 9.3 0 0 0-2.94 18.12c.47.09.64-.2.64-.45v-1.8c-2.62.57-3.17-1.11-3.17-1.11-.43-1.08-1.04-1.37-1.04-1.37-.85-.58.07-.57.07-.57.94.07 1.44.97 1.44.97.84 1.43 2.2 1.02 2.74.78.08-.61.33-1.03.6-1.27-2.09-.24-4.29-1.04-4.29-4.66 0-1.03.37-1.87.97-2.53-.1-.24-.42-1.2.09-2.5 0 0 .8-.26 2.56.97a8.85 8.85 0 0 1 4.66 0c1.77-1.23 2.56-.97 2.56-.97.5 1.3.19 2.26.1 2.5.6.66.96 1.5.96 2.53 0 3.63-2.2 4.41-4.3 4.65.34.29.64.84.64 1.7v2.52c0 .25.17.54.65.45A9.3 9.3 0 0 0 12 2.7Z"/>,
    linkedin: <><path d="M6.2 9.3v9.1M6.2 5.8v.1"/><path d="M10.2 18.4v-5.2c0-2.9 5-3.1 5 0v5.2M10.2 9.3v1.2M15.2 13.2v-3.9"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    code: <><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
};

const projects = [
  { num: '01', title: 'Industrial Insight', client: 'ABB Pulp & Paper', type: 'Asset monitoring platform', description: 'A diagnostic workspace for electrical assets - connecting condition, performance signals, maintenance activity, and emerging anomalies in one focused interface.', stack: ['React.js', 'TypeScript', 'Redux', 'REST APIs'], className: 'industrial' },
  { num: '02', title: 'Network Modernization', client: 'Simnovus', type: '4G / 5G validation', description: 'Telecom validation tooling and analytical dashboards that help engineering teams assess network reliability, capacity, and signal performance.', stack: ['React.js', 'Node.js', 'Tailwind', 'Jest'], className: 'network' },
  { num: '03', title: 'Warehouse Flow', client: 'MSC', type: 'Supply chain management', description: 'Responsive operational workflows and real-time dashboards for warehouse activity, inventory visibility, and faster decision-making.', stack: ['React.js', 'Redux', 'REST APIs', 'MUI'], className: 'warehouse' }
];

function App() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    const onScroll = () => {
      const sections = ['home','work','about','contact'];
      const current = sections.find(id => { const el = document.getElementById(id); return el && el.getBoundingClientRect().top > -160 && el.getBoundingClientRect().top < 360; });
      if (current) setActive(current);
    };
    window.addEventListener('scroll', onScroll); return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const nav = ['home', 'work', 'about', 'contact'];
  return <main>
    <nav className="nav"><a className="brand" href="#home">K<span>.</span>S</a><button className="menu" onClick={() => setMenu(!menu)} aria-label="Open menu"><Icon name="menu"/></button><div className={'navlinks '+(menu?'open':'')}>{nav.map(item => <a key={item} href={'#'+item} onClick={() => setMenu(false)} className={active === item ? 'active':''}>{item}</a>)}</div><a className="nav-cta" href="mailto:kamalesh2110@gmail.com">Let’s talk <Icon name="arrow" size={16}/></a></nav>
    <section id="home" className="hero section"><div className="hero-copy"><p className="eyebrow reveal">Senior software engineer <i/> Frontend specialist</p><h1 className="reveal delay-1">I turn complex<br/>systems into <em>clear</em><br/>digital experiences.</h1><p className="intro reveal delay-2">I’m Kamalesh Shaw - a Bengaluru-based frontend engineer crafting scalable, high-performance products for the teams who keep the world moving.</p><div className="hero-actions reveal delay-3"><a className="button primary" href="#work">Explore my work <Icon name="arrow"/></a><a className="text-link" href="https://github.com/kamalesh2110/" target="_blank" rel="noreferrer"><Icon name="github"/> GitHub</a></div></div><div className="hero-art reveal delay-2"><div className="orbit orbit-a"></div><div className="orbit orbit-b"></div><div className="orb-core"><span>6.6</span><small>years<br/>building</small></div><div className="floating-card card-top"><b>01</b><span>Frontend<br/>architecture</span></div><div className="floating-card card-bottom"><span className="pulse"></span><span>Systems<br/>in motion</span></div><div className="cross">+</div></div><div className="scroll-note">Scroll to explore <span></span></div></section>
    <section className="marquee"><div>React.js <b>✦</b> TypeScript <b>✦</b> Next.js <b>✦</b> Redux <b>✦</b> UI Engineering <b>✦</b> React.js <b>✦</b> TypeScript <b>✦</b></div></section>
    <section id="work" className="work section"><div className="section-head"><div><p className="eyebrow">Selected work</p><h2>Built for the<br/><em>real world.</em></h2></div><p>From industrial intelligence to critical operational tools, I create interfaces that make complex data feel intuitive.</p></div><div className="project-list">{projects.map((p, i) => <article className="project" key={p.num}><div className={'project-visual '+p.className}><span className="project-number">{p.num}</span><div className="screen"><div className="screen-bar"><i></i><i></i><i></i></div><div className="screen-content"><div className="metric"></div><div className="metric short"></div><div className="chart"><span></span><span></span><span></span><span></span><span></span></div><div className="data-lines"><i></i><i></i><i></i></div></div></div></div><div className="project-info"><p className="client">{p.client} <span>/</span> {p.type}</p><h3>{p.title}</h3><p>{p.description}</p><div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div></div><a className="round-arrow" href="https://github.com/kamalesh2110/" target="_blank" rel="noreferrer" aria-label={'View '+p.title}><Icon name="arrow"/></a></article>)}</div></section>
    <section id="about" className="about section"><div className="about-card"><p className="eyebrow">A little about me</p><h2>Technical depth.<br/><em>Human focus.</em></h2><p className="about-copy">Over 6.6 years, I’ve built frontend platforms in energy, telecom, ERP, supply chain, and SAP. I bring systems thinking to every screen - and I enjoy making the hard parts feel effortless.</p><a href="#contact" className="text-link">More about my approach <Icon name="arrow"/></a></div><div className="stats"><div><strong>6.6<sup>+</sup></strong><span>Years in<br/>technology</span></div><div><strong>5</strong><span>Developers<br/>led & mentored</span></div><div><strong>10k<sup>+</sup></strong><span>Active users<br/>supported</span></div><div><strong>50<sup>%</sup></strong><span>Faster data<br/>rendering</span></div></div><div className="skills"><p className="eyebrow">Toolbox</p><div>{['React.js','TypeScript','Next.js','Redux','JavaScript','Node.js','Tailwind CSS','MUI','REST APIs','GraphQL','Jest','GitLab'].map((s,i)=><span key={s} style={{'--i':i}}>{s}</span>)}</div></div></section>
    <section id="contact" className="contact section"><p className="eyebrow">Have a project in mind?</p><h2>Let’s make<br/>something <em>meaningful.</em></h2><a className="contact-mail" href="mailto:kamalesh2110@gmail.com">kamalesh2110@gmail.com <Icon name="arrow" size={28}/></a><div className="contact-footer"><span>Bengaluru, India</span><div><a href="https://www.linkedin.com/in/kamalesh2110/" target="_blank" rel="noreferrer"><Icon name="linkedin"/> LinkedIn</a><a href="https://github.com/kamalesh2110/" target="_blank" rel="noreferrer"><Icon name="github"/> GitHub</a></div><span>© 2026 Kamalesh Shaw</span></div></section>
  </main>
}
createRoot(document.getElementById('root')).render(<App/>);

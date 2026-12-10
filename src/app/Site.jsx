'use client';

import { LanguageProvider } from '../context/LanguageContext.jsx';
import Loader from './components/Loader.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Stats from './components/Stats.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import TechStack from './components/TechStack.jsx';
import Projects from './components/Projects.jsx';
import Journey from './components/Journey.jsx';
import HowIWork from './components/HowIWork.jsx';
import FAQ from './components/FAQ.jsx';
import CTA from './components/CTA.jsx';
import Testimonials from './components/Testimonials.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import AboutPageContent from './pages/AboutPage.jsx';
import ProjectDetailContent from './pages/ProjectDetailPage.jsx';
import NotFoundContent from './pages/NotFound.jsx';
import { useState } from 'react';

function PageLoader({ children }) {
  const [loading, setLoading] = useState(true);
  if (loading) return <Loader onDone={() => setLoading(false)} />;
  return children;
}

export function HomeSite({ projects }) {
  return <LanguageProvider><PageLoader><ScrollToTop /><header><Nav /><Hero /></header><main><Stats /><About /><Services /><Projects projects={projects} /><TechStack /><Journey /><HowIWork /><Testimonials /><Contact /><FAQ /><CTA /></main><footer><Footer /></footer></PageLoader></LanguageProvider>;
}

export function AboutSite() {
  return <LanguageProvider><PageLoader><ScrollToTop /><AboutPageContent /></PageLoader></LanguageProvider>;
}

export function ProjectSite({ id, project, projects }) {
  return <LanguageProvider><PageLoader><ScrollToTop /><ProjectDetailContent id={id} project={project} projects={projects} /></PageLoader></LanguageProvider>;
}

export function NotFoundSite() {
  return <LanguageProvider><NotFoundContent /></LanguageProvider>;
}

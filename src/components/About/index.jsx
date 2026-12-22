import {
  SiBootstrap,
  SiCloudflare,
  SiCss,
  SiDrupal,
  SiGit,
  SiGoogleanalytics,
  SiGoogletagmanager,
  SiGooglesearchconsole,
  SiGraphql,
  SiGreensock,
  SiHtml5,
  SiJavascript,
  SiJquery,
  SiPagespeedinsights,
  SiPhp,
  SiReact,
  SiSass,
  SiStorybook,
  SiSwiper,
  SiVuedotjs,
  SiWordpress,
  SiWpengine,
} from 'react-icons/si';
import {
  FaBoxesStacked,
  FaCloudArrowUp,
  FaCubes,
  FaDiagramProject,
  FaEnvelopeOpenText,
  FaFileCode,
  FaFileLines,
  FaFlask,
  FaFolderTree,
  FaGaugeHigh,
  FaJava,
  FaLayerGroup,
  FaMagnifyingGlass,
  FaPlug,
  FaPuzzlePiece,
  FaScroll,
  FaServer,
  FaVideo,
  FaWpforms,
} from 'react-icons/fa6';
import AnimatedLetters from '../AnimatedLetters';
import { ResumeLink } from '../Resume';
import './index.scss';
import { useState } from 'react';

// Each skill shows its logo where one exists. Tools without a public logo
// (Adobe products, AEM internals, smaller SaaS tools) use a generic icon in
// the site's teal instead (no color given).
const skillGroups = [
  {
    id: 'core',
    title: 'Languages & Core Technologies',
    items: [
      { name: 'HTML5', Icon: SiHtml5, color: '#f06529' },
      { name: 'CSS3', Icon: SiCss, color: '#3b9bf0' },
      { name: 'SCSS', Icon: SiSass, color: '#e07aaa' },
      { name: 'JavaScript', Icon: SiJavascript, color: '#f7df1e' },
      { name: 'PHP', Icon: SiPhp, color: '#9a9fe0' },
      { name: 'Java', Icon: FaJava, color: '#f89820' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Libraries',
    items: [
      { name: 'React', Icon: SiReact, color: '#61dafb' },
      { name: 'Vue.js', Icon: SiVuedotjs, color: '#42b883' },
      { name: 'jQuery', Icon: SiJquery, color: '#4fa3e0' },
      { name: 'Bootstrap', Icon: SiBootstrap, color: '#a47ff0' },
      { name: 'GSAP', Icon: SiGreensock, color: '#88ce02' },
      { name: 'ScrollTrigger', Icon: FaScroll, color: '#88ce02' },
      { name: 'Swiper', Icon: SiSwiper, color: '#8f6cff' },
    ],
  },
  {
    id: 'cms',
    title: 'CMS & Digital Experience Platforms',
    items: [
      { name: 'WordPress', Icon: SiWordpress, color: '#4aa3df' },
      { name: 'Adobe Experience Manager (AEM)', Icon: FaCubes, color: '#ff3b2f' },
      { name: 'Adobe Experience Platform', Icon: FaLayerGroup, color: '#ff3b2f' },
      { name: 'Drupal', Icon: SiDrupal, color: '#3ba6e8' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools & Component Systems',
    items: [
      { name: 'Git', Icon: SiGit, color: '#f05032' },
      { name: 'Storybook', Icon: SiStorybook, color: '#ff4785' },
      { name: 'AEM Core Components', Icon: FaPuzzlePiece, color: '#ff3b2f' },
      { name: 'REST APIs', Icon: FaPlug },
      { name: 'GraphQL', Icon: SiGraphql, color: '#e535ab' },
      { name: 'Sling Models', Icon: FaDiagramProject },
      { name: 'OSGi', Icon: FaBoxesStacked },
      { name: 'JCR', Icon: FaFolderTree },
      { name: 'HTL', Icon: FaFileCode },
    ],
  },
  {
    id: 'marketing',
    title: 'Marketing, Analytics & Integrations',
    items: [
      { name: 'Coveo', Icon: FaMagnifyingGlass },
      { name: 'VWO', Icon: FaFlask },
      { name: 'Google Analytics 4', Icon: SiGoogleanalytics, color: '#f9ab00' },
      { name: 'Google Tag Manager', Icon: SiGoogletagmanager, color: '#5b9bf5' },
      { name: 'Google Search Console', Icon: SiGooglesearchconsole, color: '#5b9bf5' },
      { name: 'Vidyard', Icon: FaVideo },
      { name: 'Gravity Forms', Icon: FaWpforms },
      { name: 'Contact Form 7', Icon: FaEnvelopeOpenText },
    ],
  },
  {
    id: 'infra',
    title: 'Infrastructure & Performance',
    items: [
      { name: 'Cloudflare', Icon: SiCloudflare, color: '#f38020' },
      { name: 'WP Engine', Icon: SiWpengine, color: '#0ecad4' },
      { name: 'Adobe Cloud Manager', Icon: FaCloudArrowUp, color: '#ff3b2f' },
      { name: 'AEM Dispatcher', Icon: FaServer, color: '#ff3b2f' },
      { name: 'PageSpeed Insights', Icon: SiPagespeedinsights, color: '#4caf7a' },
      { name: 'Core Web Vitals', Icon: FaGaugeHigh, color: '#4caf7a' },
    ],
  },
];

const groupTitle = Object.fromEntries(skillGroups.map((g) => [g.id, g.title]));

// Honeycomb tiles, laid out in rows of 4 / 3 / 4 / 3 / 4 / 3.
// Adobe logos aren't available as icons, so AEM and AEP use a text badge.
const hexRows = [
  [
    { name: 'Adobe Experience Manager', label: 'AEM', text: 'AEM', color: '#ff3b2f', group: 'cms' },
    { name: 'React', label: 'React', Icon: SiReact, color: '#61dafb', group: 'frameworks' },
    { name: 'JavaScript', label: 'JavaScript', Icon: SiJavascript, color: '#f7df1e', group: 'core' },
    { name: 'WordPress', label: 'WordPress', Icon: SiWordpress, color: '#4aa3df', group: 'cms' },
  ],
  [
    { name: 'Adobe Experience Platform', label: 'AEP', text: 'AEP', color: '#ff3b2f', group: 'cms' },
    { name: 'HTML5', label: 'HTML5', Icon: SiHtml5, color: '#f06529', group: 'core' },
    { name: 'CSS3', label: 'CSS3', Icon: SiCss, color: '#3b9bf0', group: 'core' },
  ],
  [
    { name: 'SCSS', label: 'SCSS', Icon: SiSass, color: '#e07aaa', group: 'core' },
    { name: 'Java', label: 'Java', Icon: FaJava, color: '#f89820', group: 'core' },
    { name: 'Vue.js', label: 'Vue.js', Icon: SiVuedotjs, color: '#42b883', group: 'frameworks' },
    { name: 'GSAP', label: 'GSAP', Icon: SiGreensock, color: '#88ce02', group: 'frameworks' },
  ],
  [
    { name: 'PHP', label: 'PHP', Icon: SiPhp, color: '#9a9fe0', group: 'core' },
    { name: 'Drupal', label: 'Drupal', Icon: SiDrupal, color: '#3ba6e8', group: 'cms' },
    { name: 'Bootstrap', label: 'Bootstrap', Icon: SiBootstrap, color: '#a47ff0', group: 'frameworks' },
  ],
  [
    { name: 'GraphQL', label: 'GraphQL', Icon: SiGraphql, color: '#e535ab', group: 'tools' },
    { name: 'Storybook', label: 'Storybook', Icon: SiStorybook, color: '#ff4785', group: 'tools' },
    { name: 'Git', label: 'Git', Icon: SiGit, color: '#f05032', group: 'tools' },
    { name: 'Cloudflare', label: 'Cloudflare', Icon: SiCloudflare, color: '#f38020', group: 'infra' },
  ],
  [
    { name: 'Google Analytics 4', label: 'GA4', Icon: SiGoogleanalytics, color: '#f9ab00', group: 'marketing' },
    { name: 'Google Tag Manager', label: 'GTM', Icon: SiGoogletagmanager, color: '#5b9bf5', group: 'marketing' },
    { name: 'Core Web Vitals', label: 'Web Vitals', Icon: SiPagespeedinsights, color: '#4caf7a', group: 'infra' },
  ],
];

const About = () => {
  const [letterClass] = useState('text-animate')
  const aboutText = ['A','b','o','u','t',' ','M','e']
  // The skill (hexagon) or category the visitor is pointing at.
  const [activeSkill, setActiveSkill] = useState(null)
  const [activeGroup, setActiveGroup] = useState(null)

  const highlightGroup = activeSkill?.group ?? activeGroup
  let tileIndex = 0

  return (
    <>
      <div className='container'>
        <div className='row'>
          <div className='col-lg'>
            <h1>
              <AnimatedLetters letterClass={letterClass}
                strArray={aboutText}
                idx={12}/>
            </h1>
            <div className='about-me'>
              <h2 className='about-intro'>Hello, I&rsquo;m Xa Thao.</h2>
              <p>I&rsquo;m a Web Developer with 7+ years of experience building, developing, and maintaining websites and digital experiences. I started my career as a WordPress Developer intern and have since grown into a full-stack developer, working across both front-end and back-end technologies.</p>
              <p>Throughout my career, I&rsquo;ve had the opportunity to work with a variety of technologies, from building custom WordPress websites and React applications to developing enterprise-level digital experiences with Adobe Experience Manager (AEM). I enjoy working across the entire development process, translating designs into functional, responsive, and scalable solutions.</p>
              <p>My experience spans front-end development, CMS architecture, API integrations, component development, performance optimization, and collaborating with designers, developers, and cross-functional teams to bring ideas to life.</p>
              <p>I&rsquo;m always looking to expand my skill set, explore new technologies, and find better ways to build for the web.</p>
              <ResumeLink className='resume-open about-resume'>
                <FaFileLines aria-hidden='true' /> VIEW MY RESUME
              </ResumeLink>
            </div>
          </div>

          <div className='col-lg'>
            <div className={`honeycomb${highlightGroup ? ' is-filtered' : ''}`} role='list' aria-label='Key skills'>
              {hexRows.map((row, r) => (
                <div className='honeycomb__row' key={r}>
                  {row.map((skill) => {
                    const { name, label, text, Icon, color, group } = skill
                    const i = tileIndex++
                    const isMatch = highlightGroup === group
                    return (
                      <div
                        key={name}
                        role='listitem'
                        tabIndex={0}
                        aria-label={`${name}, ${groupTitle[group]}`}
                        className={`hex${isMatch ? ' is-match' : ''}${activeSkill?.name === name ? ' is-active' : ''}`}
                        style={{ '--c': color, '--i': i }}
                        onMouseEnter={() => setActiveSkill(skill)}
                        onMouseLeave={() => setActiveSkill(null)}
                        onFocus={() => setActiveSkill(skill)}
                        onBlur={() => setActiveSkill(null)}
                      >
                        <div className='hex__inner'>
                          {Icon ? <Icon className='hex__icon' aria-hidden='true' /> : <span className='hex__text' aria-hidden='true'>{text}</span>}
                          {Icon && <span className='hex__label' aria-hidden='true'>{label}</span>}
                        </div>
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
            <div className='honeycomb__caption' aria-live='polite'>
              {activeSkill ? (
                <>
                  <strong style={{ color: activeSkill.color }}>{activeSkill.name}</strong>
                  <span>{groupTitle[activeSkill.group]}</span>
                </>
              ) : activeGroup ? (
                <strong>{groupTitle[activeGroup]}</strong>
              ) : (
                <span>Hover or tap a skill, or a category below, to explore.</span>
              )}
            </div>
          </div>
        </div>

        <section className='skills' aria-labelledby='skills-heading'>
          <h2 id='skills-heading' className='skills__heading'>Skills &amp; Tools</h2>
          {/* Not <ul>/<li>: Contact's global `ul li` styles would hide them. */}
          <div className='skills__grid'>
            {skillGroups.map(({ id, title, items }, g) => (
              <div
                key={id}
                className={`skills__card${highlightGroup === id ? ' is-active' : ''}`}
                style={{ '--g': g }}
                onMouseEnter={() => setActiveGroup(id)}
                onMouseLeave={() => setActiveGroup(null)}
              >
                <h3 className='skills__title'>{title}</h3>
                <div className='skills__chips'>
                  {items.map(({ name, Icon, color }) => (
                    <span className='skills__chip' key={name}>
                      <Icon className='skills__chip-icon' style={color ? { color } : undefined} aria-hidden='true' />
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}

export default About

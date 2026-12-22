import './index.scss';
import { Link } from 'react-router';
import { useState } from 'react'
import AnimatedLetters from '../AnimatedLetters';
import heroPortrait from '../../assets/images/hero_Cutout.png';
import { FaArrowRight } from "react-icons/fa";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { FaJava } from 'react-icons/fa6';
import {
    SiBootstrap,
    SiCloudflare,
    SiCss,
    SiDrupal,
    SiGit,
    SiGraphql,
    SiGreensock,
    SiHtml5,
    SiJavascript,
    SiJquery,
    SiPhp,
    SiReact,
    SiSass,
    SiStorybook,
    SiVuedotjs,
    SiWordpress,
} from 'react-icons/si';
import Typical from "../Typical";
import { ResumeLink } from "../Resume";
import { FaFileLines } from "react-icons/fa6";

const heroSteps = [
    ' Senior Web Developer',
    2000,
    ' Full Stack Developer',
    2000,
    ' Music Enthusiast',
    2000,
    ' Sports Enthusiast',
    2000,
    ' Outdoor Enthusiast',
    2000,
    ' Gamer',
    2000
];

// Logos for the scrolling tech strip. Adobe logos aren't available as icons,
// so AEM uses a text badge.
const techStack = [
    { name: 'AEM', badge: 'AEM', color: '#ff3b2f' },
    { name: 'React', Icon: SiReact, color: '#61dafb' },
    { name: 'WordPress', Icon: SiWordpress, color: '#4aa3df' },
    { name: 'JavaScript', Icon: SiJavascript, color: '#f7df1e' },
    { name: 'Vue.js', Icon: SiVuedotjs, color: '#42b883' },
    { name: 'GSAP', Icon: SiGreensock, color: '#88ce02' },
    { name: 'HTML5', Icon: SiHtml5, color: '#f06529' },
    { name: 'CSS3', Icon: SiCss, color: '#3b9bf0' },
    { name: 'SCSS', Icon: SiSass, color: '#e07aaa' },
    { name: 'Java', Icon: FaJava, color: '#f89820' },
    { name: 'PHP', Icon: SiPhp, color: '#9a9fe0' },
    { name: 'GraphQL', Icon: SiGraphql, color: '#e535ab' },
    { name: 'Storybook', Icon: SiStorybook, color: '#ff4785' },
    { name: 'Drupal', Icon: SiDrupal, color: '#3ba6e8' },
    { name: 'Bootstrap', Icon: SiBootstrap, color: '#a47ff0' },
    { name: 'jQuery', Icon: SiJquery, color: '#5aa9e6' },
    { name: 'Git', Icon: SiGit, color: '#f05032' },
    { name: 'Cloudflare', Icon: SiCloudflare, color: '#f38020' },
];

const Home = () =>{
    const [letterClass] = useState('text-animate')
    const nameArray = [' ','X', 'a']
    const lnameArray = ['T','h','a','o']

    return (
        <div className='container home'>
            <section className='hero'>
                <div className='hero__content'>
                    <h1>
                        <span className={letterClass} style={{ '--i': 11 }}>H</span>
                        <span className={letterClass} style={{ '--i': 12 }}>i,</span>
                        <br />
                        <span className={letterClass} style={{ '--i': 13 }}>I</span>
                        <span className={letterClass} style={{ '--i': 14 }}>'m</span>
                        <AnimatedLetters letterClass={letterClass}
                            strArray={nameArray}
                            idx={15}/> <AnimatedLetters letterClass={letterClass}
                            strArray={lnameArray}
                            idx={18}/>
                    </h1>
                    <h2 className="animated-hero-text">
                        I'm a <FaArrowRight className="hero-arrrow-icon"/> {' '}
                        <Typical className="hero-text-animation"
                            loop={Infinity}
                            wrapper='b'
                            steps={heroSteps} />
                    </h2>
                    <div className='hero__intro'>
                        I build, develop, and maintain websites and digital experiences, from custom
                        WordPress sites and React apps to enterprise platforms on Adobe Experience Manager.
                    </div>
                    <div className='hero__stats'>
                        <div className='hero__stat'>
                            <strong>7+</strong>
                            <span>Years building<br />for the web</span>
                        </div>
                        <div className='hero__stat'>
                            <strong>AEM</strong>
                            <span>WordPress<br />&amp; React</span>
                        </div>
                    </div>
                    <div className='hero__actions'>
                        <Link to="/contact" className='flat-button hero-cta'>CONTACT ME</Link>
                        <ResumeLink className='resume-open hero-resume'>
                            <FaFileLines aria-hidden='true' /> RESUME
                        </ResumeLink>
                        <div className="social-icons-container">
                            <a href='https://www.linkedin.com/in/thaoxa/' target="_blank" rel="noreferrer" aria-label="LinkedIn" className='social-bubble'>
                                <FontAwesomeIcon icon={faLinkedin} />
                            </a>
                            <a href='https://github.com/XaThao10/' target="_blank" rel="noreferrer" aria-label="GitHub" className='social-bubble'>
                                <FontAwesomeIcon icon={faGithub} />
                            </a>
                            <a href='mailto:xathao7@gmail.com' aria-label="Email" className='social-bubble'>
                                <FontAwesomeIcon icon={faEnvelope} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Portrait cut out from its studio backdrop, so only the person sits on the page. */}
                <div className='hero__visual' aria-hidden='true'>
                    <div className='hero__portrait'>
                        {/* Black-and-white base, the same photo in color swept in on top,
                            and a gradient outline traced just ahead of the color. */}
                        <img className='hero__portrait-base' src={heroPortrait} alt='' fetchPriority='high' />
                        <img className='hero__portrait-color' src={heroPortrait} alt='' />
                        <div className='hero__outline'>
                            <div className='hero__outline-line' />
                        </div>
                    </div>
                </div>
            </section>

            <section className='tech-marquee' aria-label='Technologies I work with'>
                <div className='tech-marquee__label'>Tech I work with</div>
                <div className='tech-marquee__viewport'>
                    {/* The list is repeated once so the strip can loop seamlessly. */}
                    <div className='tech-marquee__track'>
                        {[...techStack, ...techStack].map(({ name, Icon, badge, color }, i) => (
                            <span
                                key={`${name}-${i}`}
                                className='tech-marquee__item'
                                style={{ '--c': color }}
                                aria-hidden={i >= techStack.length ? 'true' : undefined}
                            >
                                {Icon
                                    ? <Icon className='tech-marquee__icon' aria-hidden='true' />
                                    : <span className='tech-marquee__badge' aria-hidden='true'>{badge}</span>}
                                <span>{name}</span>
                            </span>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home

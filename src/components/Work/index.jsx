import './index.scss';
import AnimatedLetters from '../AnimatedLetters';
import { useState } from 'react';
import anaplanImage from '../../assets/images/anaplan.jpg';


const Work = () => {

    const [letterClass] = useState('text-animate')
    const projectText = ['P','r','o','j','e','c','t','s']
    const projectsInfo = [
        {
            title: "Anaplan",
            description: "An enterprise-level website where I develop and maintain reusable AEM components and page templates, translating designs into responsive, high-performing pages alongside designers, developers, and marketing teams.",
            cms: "CMS: Adobe Experience Manager (AEM)",
            theme: "Built with: AEM Core Components, HTL, Sling Models",
            image: anaplanImage,
            url: "https://www.anaplan.com/",
        },
        {
            title: "React Movie App",
            description: "This is a React movie app that I built. This started off as a travel app tutorial but I built off it and converted it to a movie app.",
            cms: "Built with React",
            theme: "This site is built with React. All images are used for development and practice only.",
            image: 'https://res.cloudinary.com/xathao-info/image/upload/v1671643596/Site%20images/movie-app_husa02.png',
            url: "https://xa-react-movie-app.netlify.app/",
        },
        {
            title: "Adams Development",
            description: "Worked with my team on the design, then helped build the site from start to finish.",
            cms: "CMS: WordPress",
            theme: "Theme: Divi",
            image: 'https://res.cloudinary.com/xathao-info/image/upload/v1661271672/Site images/Adams_amhtsl.png',
            url: "https://www.adamsdevelopment.com/",
        },
        {
            title: "Brothers Excavating",
            description: "Handled design, setup, and development alongside the team, from kickoff all the way to launch.",
            cms: "CMS: WordPress",
            theme: "Theme: Divi",
            image: 'https://res.cloudinary.com/xathao-info/image/upload/v1661271674/Site images/Brother-Excavating_vrai57.png',
            url: "https://brothersexcavatingllc.com/",
        },
        {
            title: "Comfort Gallery",
            description: "Partnered with my team and the client to design the site from the ground up.",
            cms: "CMS: WordPress",
            theme: "Theme: Divi",
            image: 'https://res.cloudinary.com/xathao-info/image/upload/v1661271675/Site images/Comfort-gallery_ykjwxj.png',
            url: "https://thecomfortgallery.com/",
        },
        {
            title: "Peoria Law Firm",
            description: "A content-heavy law firm site. I worked closely with the client and my team to design it from beginning to end.",
            cms: "None",
            theme: "Theme: Divi",
            image: 'https://res.cloudinary.com/xathao-info/image/upload/v1661271673/Site%20images/Peoria-Law-Frim_mlxlkw.jpg',
            url: "https://www.peorialawfirm.com/",
        },
        {
            title: "Quality Connection",
            description: "Designed with my team while working directly with the client, from the first concept through launch.",
            cms: "CMS: WordPress",
            theme: "Theme: Divi",
            image: 'https://res.cloudinary.com/xathao-info/image/upload/v1661271674/Site%20images/Quality-Control_iqenuo.jpg',
            url: "https://peoriajatc.com/",
        },
        {
            title: "Sherrill's Pest Control",
            description: "A site for a local pest control business that my team and I designed from start to finish.",
            cms: "CMS: WordPress",
            theme: "Theme: Divi",
            image: 'https://res.cloudinary.com/xathao-info/image/upload/v1661271676/Site%20images/Image%20for%20site%202/Sherill-Pest-Control_tsqy4g.jpg',
            url: "https://sherrillspestcontrol.com/",
        },
        {
            title: "Sounds Good Hearing Aids",
            description: "A site for a hearing aid provider, designed with my team from the first draft to the final launch.",
            cms: "CMS: WordPress",
            theme: "Theme: Divi",
            image: 'https://res.cloudinary.com/xathao-info/image/upload/v1661271677/Site%20images/Image%20for%20site%202/Sounds-Good_mlphqi.jpg',
            url: "https://soundsgoodhearingaids.com/",
        },
        {
            title: "South Side Mission",
            description: "A nonprofit site where I helped my team shape the design, from the initial idea to the finished site.",
            cms: "CMS: WordPress",
            theme: "Theme: Divi",
            image: 'https://res.cloudinary.com/xathao-info/image/upload/v1661271676/Site%20images/Image%20for%20site%202/SouthSide-Mission_xawgni.jpg',
            url: "https://southsidemission.org/",
        },
    ];

    const renderProject = (project, index) => {
        // Short details ("CMS: WordPress", "Theme: Divi") show as tags;
        // anything longer shows as a small note under them.
        const details = [project.cms, project.theme].filter((d) => d && d !== 'None')
        const tags = details.filter((d) => d.length <= 40)
        const notes = details.filter((d) => d.length > 40)

        return (
            <article key={index} className='project-card' style={{ '--n': index }}>
                <a href={project.url} target="_blank" rel="noreferrer" className='project-card__media' tabIndex={-1} aria-hidden='true'>
                    <img src={project.image} alt='' loading='lazy' />
                </a>
                <div className='project-card__body'>
                    <h3 className='project-card__title'>{project.title}</h3>
                    {tags.length > 0 && (
                        <div className='project-card__tags'>
                            {tags.map((tag) => (
                                <span className='project-card__tag' key={tag}>{tag}</span>
                            ))}
                        </div>
                    )}
                    {notes.map((note) => (
                        <p className='project-card__note' key={note}>{note}</p>
                    ))}
                    <p className='project-card__desc'>{project.description}</p>
                    <a href={project.url} target="_blank" rel="noreferrer" className='cardBtn card-cta'>
                        VIEW SITE
                    </a>
                </div>
            </article>
        );
    };

    return (
        <>
            <div className='container'>
                <div className='row'>
                    <div className='col-lg'>
                        <h1>
                       <AnimatedLetters letterClass={letterClass} 
                    strArray={projectText}
                    idx={12}/> 
                    </h1>
                        <div className='project-header'>
                         <div className='project-text'>
                        <p>Here are some of the projects I&rsquo;ve had the opportunity to work on throughout my career, ranging from custom WordPress websites to enterprise-level digital experiences.</p>
                        <p>My work includes front-end development, CMS implementation, reusable component development, and translating designs into responsive, user-friendly websites. These projects reflect my experience collaborating with designers, developers, and cross-functional teams to build and maintain digital experiences.</p>
                        </div>
                        </div>
                        </div>
                    <div className='grid'>
                       { projectsInfo.map(renderProject)}
                </div>
            </div>
        </div>
        </>
    )
}

export default Work
// Resume content, taken from Xa_Thao_Resume.pdf.
// The phone number is left off this page on purpose (the downloadable PDF still has it).
import {
    SiApachemaven, SiBitbucket, SiClaude, SiClickup, SiCloudflare, SiCss, SiCursor, SiElementor,
    SiFigma, SiGit, SiGithub, SiGithubcopilot, SiGoogleanalytics, SiGoogletagmanager, SiGraphql,
    SiGreensock, SiHtml5, SiJavascript, SiJira, SiJquery, SiLottiefiles, SiNodedotjs, SiNpm,
    SiPagespeedinsights, SiPhp, SiReact, SiSass, SiSwiper, SiTrello, SiVuedotjs, SiWebpack,
    SiWordpress, SiYarn, SiYoast,
} from 'react-icons/si';
import {
    FaBezierCurve, FaBolt, FaBoxesStacked, FaCircleNodes, FaCloudArrowUp, FaCubes, FaDatabase,
    FaDiagramProject, FaFileCode, FaFolderTree, FaGaugeHigh, FaImage, FaJava, FaLayerGroup,
    FaMagnifyingGlass, FaMobileScreen, FaPenRuler, FaPlug, FaPuzzlePiece, FaRobot, FaScroll,
    FaServer, FaSliders, FaTerminal, FaVideo, FaWandMagicSparkles,
} from 'react-icons/fa6';
import { VscVscode } from 'react-icons/vsc';

// The original PDF, served from public/.
export const resumePdf = '/Xa_Thao_Resume.pdf'

export const profile = {
    name: 'Xa Thao',
    title: 'Senior Web Developer | AEM Developer',
    focus: 'AEM as a Cloud Service (AEMaaCS) · Front-End and Full-Stack Development · WordPress',
    location: 'Oakdale, MN',
    email: 'xathao7@gmail.com',
    github: 'https://github.com/XaThao10/',
    linkedin: 'https://www.linkedin.com/in/thaoxa/',
}

export const summary =
    'Versatile Senior Web Developer with 7+ years of experience designing, building, and maintaining production websites across agency and enterprise environments. Strong front-end engineering skills in JavaScript, React, Vue, responsive design, and interactive UI and animation (GSAP), with full-stack experience across PHP, Java, and REST/GraphQL integrations. Turns Figma designs into scalable, reusable components and templates on AEM (4+ years on AEMaaCS) and WordPress, mentors junior developers, and partners with designers, marketers, and engineers from concept through launch.'

// Numbers shown as animated stats. `from` is where the count starts.
export const highlights = [
    { id: 'years', kind: 'count', from: 0, to: 7, suffix: '+', label: 'Years building production websites' },
    { id: 'aem', kind: 'count', from: 0, to: 4, suffix: '+', label: 'Years on AEM as a Cloud Service' },
    { id: 'speed', kind: 'gauge', from: 30, to: 70, label: 'Google PageSpeed score, raised from 30' },
    { id: 'coverage', kind: 'bar', from: 20, to: 80, suffix: '%', label: 'Code coverage, raised from 20%' },
]

export const experience = [
    {
        id: 'anaplan',
        role: 'Senior Web Developer',
        company: 'Anaplan',
        location: 'Minneapolis, MN',
        dates: 'Feb 2022 – Present',
        current: true,
        points: [
            'Contributed to the website migration from WordPress to Adobe Experience Manager as a Cloud Service (AEMaaCS), consolidating legacy components into a reusable component library.',
            'Led the rebrand and rebuild of the blog and news experience, from AEM component architecture to front-end implementation.',
            'Raised the Google PageSpeed Insights score from 30 to 70 by diagnosing production issues with PageSpeed Insights and Cloudflare and optimizing assets and interactive UI (GSAP, ScrollTrigger, Swiper).',
            'Raised code coverage from 20% to 80% by refactoring legacy code across the platform, improving maintainability.',
            'Mentor junior developers, help onboard new team members, and review pull requests; work with contractors to maintain code quality and consistent standards.',
            'Build and maintain AEMaaCS components and templates for 4+ years, translating Figma designs into responsive, production-ready code from design handoffs.',
            'Integrate REST APIs, GraphQL, and third-party platforms such as Coveo and Vidyard, and use AI-assisted development tools to accelerate delivery.',
        ],
        tags: ['AEMaaCS', 'HTL', 'Sling', 'GSAP', 'Cloudflare', 'GraphQL', 'Coveo'],
    },
    {
        id: 'mvs',
        role: 'E-Commerce Web Developer',
        company: 'Midwest Veterinary Supply',
        location: 'Lakeville, MN',
        dates: 'Apr 2021 – Feb 2022',
        points: [
            'Developed and maintained e-commerce features, troubleshooting transaction and checkout issues to improve user experience and site performance.',
            'Implemented front-end enhancements and back-end integrations for dynamic content, and improved site stability through ongoing debugging, monitoring, and optimization.',
        ],
        tags: ['E-commerce', 'Checkout', 'Integrations'],
    },
    {
        id: 'mwc',
        role: 'WordPress Developer / Web Developer',
        company: 'Midwest Communications, Inc.',
        location: 'Wausau, WI',
        dates: 'Jan 2019 – Mar 2021',
        points: [
            'Built and maintained responsive, SEO-optimized WordPress websites (Divi, Elementor) for multiple properties, with analytics and tracking (Google Analytics, Google Tag Manager, Google My Business).',
            'Managed domains, SSL, and deployment for multiple websites to ensure reliable uptime, and served as the direct technical point of contact for stakeholders.',
        ],
        tags: ['WordPress', 'Divi', 'Elementor', 'SEO', 'GA / GTM'],
    },
]

// Skills with the same brand icons and colors as the About page.
// Items without a `color` use a generic icon in the site's teal.
export const skills = [
    {
        title: 'AEM Development',
        items: [
            { name: 'AEM as a Cloud Service (AEMaaCS)', Icon: FaCloudArrowUp, color: '#ff3b2f' },
            { name: 'AEM Sites', Icon: FaCubes, color: '#ff3b2f' },
            { name: 'AEM Edge Delivery Services (EDS)', Icon: FaBolt, color: '#ff3b2f' },
            { name: 'Component library development', Icon: FaPuzzlePiece, color: '#ff3b2f' },
            { name: 'HTL (Sightly)', Icon: FaFileCode },
            { name: 'Sling', Icon: FaDiagramProject },
            { name: 'OSGi', Icon: FaBoxesStacked },
            { name: 'JCR', Icon: FaFolderTree },
            { name: 'CRXDE Lite', Icon: FaTerminal },
            { name: 'Granite UI', Icon: FaSliders },
            { name: 'Maven', Icon: SiApachemaven, color: '#e0435e' },
        ],
    },
    {
        title: 'Languages',
        items: [
            { name: 'HTML5', Icon: SiHtml5, color: '#f06529' },
            { name: 'CSS3', Icon: SiCss, color: '#3b9bf0' },
            { name: 'SCSS/Sass', Icon: SiSass, color: '#e07aaa' },
            { name: 'JavaScript (ES6+)', Icon: SiJavascript, color: '#f7df1e' },
            { name: 'PHP', Icon: SiPhp, color: '#9a9fe0' },
            { name: 'Java', Icon: FaJava, color: '#f89820' },
            { name: 'SQL', Icon: FaDatabase, color: '#4fa3e0' },
            { name: 'Node.js', Icon: SiNodedotjs, color: '#6cc24a' },
        ],
    },
    {
        title: 'Front-End',
        items: [
            { name: 'React', Icon: SiReact, color: '#61dafb' },
            { name: 'Vue.js', Icon: SiVuedotjs, color: '#42b883' },
            { name: 'jQuery', Icon: SiJquery, color: '#4fa3e0' },
            { name: 'Responsive and mobile-first design', Icon: FaMobileScreen },
            { name: 'Figma-to-code', Icon: SiFigma, color: '#ff7262' },
            { name: 'Reusable components', Icon: FaPuzzlePiece },
        ],
    },
    {
        title: 'UI and Animation',
        items: [
            { name: 'GSAP', Icon: SiGreensock, color: '#88ce02' },
            { name: 'ScrollTrigger', Icon: FaScroll, color: '#88ce02' },
            { name: 'DrawSVGPlugin', Icon: FaBezierCurve, color: '#88ce02' },
            { name: 'Swiper', Icon: SiSwiper, color: '#8f6cff' },
            { name: 'Lottie', Icon: SiLottiefiles, color: '#00ddb3' },
            { name: 'AOS', Icon: FaWandMagicSparkles },
        ],
    },
    {
        title: 'CMS and Platforms',
        items: [
            { name: 'WordPress', Icon: SiWordpress, color: '#4aa3df' },
            { name: 'Divi', Icon: FaLayerGroup, color: '#a47ff0' },
            { name: 'Elementor', Icon: SiElementor, color: '#e2496b' },
            { name: 'Beaver Builder', Icon: FaPenRuler },
            { name: 'IBM WebSphere', Icon: FaServer },
        ],
    },
    {
        title: 'Integrations and APIs',
        items: [
            { name: 'REST APIs', Icon: FaPlug },
            { name: 'GraphQL', Icon: SiGraphql, color: '#e535ab' },
            { name: 'Coveo', Icon: FaMagnifyingGlass },
            { name: 'Vidyard', Icon: FaVideo },
            { name: 'Google Analytics', Icon: SiGoogleanalytics, color: '#f9ab00' },
            { name: 'Google Tag Manager', Icon: SiGoogletagmanager, color: '#5b9bf5' },
            { name: 'Yoast SEO', Icon: SiYoast, color: '#c0478a' },
        ],
    },
    {
        title: 'Performance',
        items: [
            { name: 'Google PageSpeed Insights', Icon: SiPagespeedinsights, color: '#4caf7a' },
            { name: 'Core Web Vitals', Icon: FaGaugeHigh, color: '#4caf7a' },
            { name: 'Cloudflare (caching and CDN)', Icon: SiCloudflare, color: '#f38020' },
            { name: 'Asset optimization', Icon: FaImage },
        ],
    },
    {
        title: 'Tools and Workflow',
        items: [
            { name: 'Git', Icon: SiGit, color: '#f05032' },
            { name: 'GitHub', Icon: SiGithub, color: '#e6edf3' },
            { name: 'Bitbucket', Icon: SiBitbucket, color: '#4c9aff' },
            { name: 'VS Code', Icon: VscVscode, color: '#3ba6e8' },
            { name: 'NPM', Icon: SiNpm, color: '#e5383b' },
            { name: 'Yarn', Icon: SiYarn, color: '#4fa3d1' },
            { name: 'Webpack', Icon: SiWebpack, color: '#8ed6fb' },
            { name: 'Figma', Icon: SiFigma, color: '#ff7262' },
            { name: 'Jira', Icon: SiJira, color: '#4c9aff' },
            { name: 'Workfront', Icon: FaCircleNodes },
            { name: 'Trello', Icon: SiTrello, color: '#4c9aff' },
            { name: 'ClickUp', Icon: SiClickup, color: '#9b8cff' },
        ],
    },
    {
        title: 'AI-Assisted Development',
        items: [
            { name: 'Claude', Icon: SiClaude, color: '#d97757' },
            { name: 'ChatGPT', Icon: FaRobot },
            { name: 'Cursor', Icon: SiCursor, color: '#e6edf3' },
            { name: 'GitHub Copilot', Icon: SiGithubcopilot, color: '#e6edf3' },
        ],
    },
]

export const education = {
    degree: 'Bachelor of Science (B.S.)',
    field: 'Web and Digital Media Development and Computer Information Systems',
    school: 'University of Wisconsin – Stevens Point',
    dates: '2013 – 2017',
}

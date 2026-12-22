import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import {
    FaArrowRight,
    FaBriefcase,
    FaChevronDown,
    FaDownload,
    FaEnvelope,
    FaGithub,
    FaGraduationCap,
    FaLinkedin,
    FaLocationDot,
    FaPause,
    FaPlay,
    FaXmark,
} from 'react-icons/fa6';
import { education, experience, highlights, profile, resumePdf, skills, summary } from './resumeData';
import './index.scss';

export const RESUME_HASH = '#resume'

// Link that opens the resume over the current page (adds #resume to the URL).
export const ResumeLink = ({ className, children }) => (
    <Link to={{ hash: RESUME_HASH }} state={{ resumeFromLink: true }} className={className}>
        {children}
    </Link>
)

const sections = [
    { id: 'resume-summary', label: 'Summary' },
    { id: 'resume-impact', label: 'Impact' },
    { id: 'resume-experience', label: 'Experience' },
    { id: 'resume-skills', label: 'Skills' },
    { id: 'resume-education', label: 'Education' },
]

// Auto-scroll: starts shortly after opening and glides through the resume.
const AUTO_DELAY = 2200 // ms before it starts
const AUTO_SPEED = 70 // px per second
const AUTO_DWELL = 1400 // ms pause as each section reaches the top

const prefersReducedMotion = () =>
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

// Counts from `from` to `to` once `active` turns true.
const useCountUp = (from, to, active, delay = 0, duration = 1600) => {
    const [value, setValue] = useState(from)
    const [started, setStarted] = useState(false)
    useEffect(() => {
        if (!active) return
        if (prefersReducedMotion()) { setValue(to); setStarted(true); return }
        let raf
        let start = 0
        const tick = (now) => {
            if (!start) { start = now; setStarted(true) }
            const t = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - t, 3)
            setValue(Math.round(from + (to - from) * eased))
            if (t < 1) raf = requestAnimationFrame(tick)
        }
        const t = setTimeout(() => { raf = requestAnimationFrame(tick) }, delay)
        return () => { clearTimeout(t); cancelAnimationFrame(raf) }
    }, [from, to, active, delay, duration])
    return [value, started]
}

// Cards take turns: each one appears and counts only after the previous
// one has finished. Keep STAT_STEP in sync with --stat-step in index.scss.
const STAT_START = 600 // ms before the first card counts
const STAT_STEP = 1500 // ms between cards
const STAT_COUNT = 1100 // ms each count takes

const Highlight = ({ item, active, index }) => {
    const [value, started] = useCountUp(item.from, item.to, active, STAT_START + index * STAT_STEP, STAT_COUNT)
    const done = started && value === item.to
    const state = `${started ? ' is-counting' : ''}${done ? ' is-done' : ''}`

    if (item.kind === 'gauge') {
        // Semicircle gauge: arc, tick marks, a needle and a glowing tip that follow the score.
        const R = 52
        const length = Math.PI * R
        const angle = Math.PI * (1 - value / 100)
        const tipX = 60 + R * Math.cos(angle)
        const tipY = 62 - R * Math.sin(angle)
        const startAngle = Math.PI * (1 - item.from / 100)
        return (
            <div className={`resume-stat resume-card resume-stat--gauge${state}`}>
                <svg viewBox='0 0 120 72' className='resume-gauge' aria-hidden='true'>
                    <defs>
                        <linearGradient id='resume-gauge-grad' x1='0' x2='1'>
                            <stop offset='0%' stopColor='#ff6b6b' />
                            <stop offset='50%' stopColor='#ffe53f' />
                            <stop offset='100%' stopColor='#2cd4bf' />
                        </linearGradient>
                    </defs>
                    {Array.from({ length: 11 }, (_, i) => {
                        const t = Math.PI * (1 - i / 10)
                        return (
                            <line
                                key={i}
                                className={`resume-gauge__tick${i * 10 <= value ? ' is-lit' : ''}`}
                                x1={60 + 40 * Math.cos(t)} y1={62 - 40 * Math.sin(t)}
                                x2={60 + 44 * Math.cos(t)} y2={62 - 44 * Math.sin(t)}
                            />
                        )
                    })}
                    <path d='M8 62 A52 52 0 0 1 112 62' className='resume-gauge__track' />
                    <path
                        d='M8 62 A52 52 0 0 1 112 62'
                        className='resume-gauge__fill'
                        style={{ strokeDasharray: length, strokeDashoffset: length * (1 - value / 100) }}
                    />
                    {/* Where the score started. */}
                    <circle className='resume-gauge__start' cx={60 + R * Math.cos(startAngle)} cy={62 - R * Math.sin(startAngle)} r='3' />
                    <line className='resume-gauge__needle' x1='60' y1='62' x2={60 + 34 * Math.cos(angle)} y2={62 - 34 * Math.sin(angle)} />
                    <circle className='resume-gauge__hub' cx='60' cy='62' r='4.5' />
                    <circle className='resume-gauge__tip' cx={tipX} cy={tipY} r='5' />
                </svg>
                <strong className='resume-stat__value'>
                    <span className='resume-stat__from'>{item.from}</span>
                    <FaArrowRight aria-hidden='true' />
                    <span className='resume-stat__num'>{value}</span>
                </strong>
                <span className='resume-stat__label'>{item.label}</span>
            </div>
        )
    }

    if (item.kind === 'bar') {
        return (
            <div className={`resume-stat resume-card resume-stat--bar${state}`}>
                <strong className='resume-stat__value'>
                    <span className='resume-stat__from'>{item.from}{item.suffix}</span>
                    <FaArrowRight aria-hidden='true' />
                    <span className='resume-stat__num'>{value}{item.suffix}</span>
                </strong>
                <div className='resume-bar' aria-hidden='true'>
                    <div className='resume-bar__track'>
                        <div className='resume-bar__fill' style={{ width: `${value}%` }} />
                        {[25, 50, 75].map((t) => <span key={t} className='resume-bar__tick' style={{ left: `${t}%` }} />)}
                        <div className='resume-bar__start' style={{ left: `${item.from}%` }} />
                    </div>
                    <span className='resume-bar__head' style={{ left: `${value}%` }} />
                </div>
                <span className='resume-stat__label'>{item.label}</span>
            </div>
        )
    }

    return (
        <div className={`resume-stat resume-card resume-stat--count${state}`}>
            <span className='resume-stat__ring' aria-hidden='true' />
            <strong className='resume-stat__value resume-stat__value--big'>
                {/* Re-keyed on each step so every new number rolls in. */}
                <span className='resume-stat__digit' key={value}>{value}</span>
                <span className='resume-stat__plus'>{item.suffix}</span>
            </strong>
            <span className='resume-stat__label'>{item.label}</span>
        </div>
    )
}

const Job = ({ job, index, open, onToggle }) => (
    <article
        className={`resume-job resume-card${open ? ' is-open' : ''}${job.current ? ' is-current' : ''}`}
        style={{ '--i': index }}
        data-job={job.id}
    >
        <span className='resume-job__dot' aria-hidden='true' />
        <button
            type='button'
            className='resume-job__head'
            aria-expanded={open}
            aria-controls={`${job.id}-details`}
            onClick={onToggle}
        >
            <span className='resume-job__when'>
                {job.dates}
                {job.current && <span className='resume-job__now'>Now</span>}
            </span>
            <span className='resume-job__role'>{job.role}</span>
            <span className='resume-job__company'>{job.company} · {job.location}</span>
            <FaChevronDown className='resume-job__chevron' aria-hidden='true' />
        </button>
        <div className='resume-job__body' id={`${job.id}-details`}>
            <div className='resume-job__inner'>
                <ul className='resume-job__points'>
                    {job.points.map((p, i) => (
                        <li key={i} style={{ '--j': i }}>{p}</li>
                    ))}
                </ul>
                <div className='resume-job__tags'>
                    {job.tags.map((t, i) => <span key={t} style={{ '--j': i }}>{t}</span>)}
                </div>
            </div>
        </div>
    </article>
)

const ResumeModal = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const isOpen = location.hash === RESUME_HASH

    // Stay mounted while the closing animation plays.
    const [mounted, setMounted] = useState(isOpen)
    const [closing, setClosing] = useState(false)
    const [seen, setSeen] = useState({})
    const [activeSection, setActiveSection] = useState(sections[0].id)
    const [openJobs, setOpenJobs] = useState({ anaplan: true })
    const [activeSkill, setActiveSkill] = useState(null)
    const [autoScroll, setAutoScroll] = useState(false)

    const panelRef = useRef(null)
    const bodyRef = useRef(null)
    const closeRef = useRef(null)
    const returnFocusRef = useRef(null)
    const autoRef = useRef(false)

    useEffect(() => {
        if (isOpen) {
            returnFocusRef.current = document.activeElement
            setMounted(true)
            setClosing(false)
        } else if (mounted) {
            setClosing(true)
            setAutoScroll(false)
            const t = setTimeout(() => {
                setMounted(false)
                setClosing(false)
                setSeen({})
                setOpenJobs({ anaplan: true })
                returnFocusRef.current?.focus?.()
            }, prefersReducedMotion() ? 0 : 380)
            return () => clearTimeout(t)
        }
    }, [isOpen]) // eslint-disable-line react-hooks/exhaustive-deps

    const close = useCallback(() => {
        // Opened from a link on this site: step back so the browser's Back button stays tidy.
        if (location.state?.resumeFromLink) navigate(-1)
        else navigate({ pathname: location.pathname, search: location.search, hash: '' }, { replace: true })
    }, [location, navigate])

    // Lock page scroll, focus the panel, handle Escape and keep Tab inside.
    useEffect(() => {
        if (!mounted) return
        const prevOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        closeRef.current?.focus({ preventScroll: true })

        const onKey = (e) => {
            if (e.key === 'Escape') { e.preventDefault(); close() }
            if (e.key !== 'Tab' || !panelRef.current) return
            const focusables = panelRef.current.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
            if (!focusables.length) return
            const first = focusables[0]
            const last = focusables[focusables.length - 1]
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
        }
        document.addEventListener('keydown', onKey)
        return () => {
            document.body.style.overflow = prevOverflow
            document.removeEventListener('keydown', onKey)
        }
    }, [mounted, close])

    // Reveal sections as they scroll in, track the current one, and open
    // each job card as auto-scroll reaches it.
    useEffect(() => {
        if (!mounted || !bodyRef.current) return
        const root = bodyRef.current
        const targets = sections.map((s) => root.querySelector(`#${s.id}`)).filter(Boolean)
        if (typeof IntersectionObserver === 'undefined') {
            setSeen(Object.fromEntries(sections.map((s) => [s.id, true])))
            return
        }
        const revealer = new IntersectionObserver((entries) => {
            entries.forEach((en) => {
                if (en.isIntersecting) setSeen((s) => (s[en.target.id] ? s : { ...s, [en.target.id]: true }))
            })
        }, { root, threshold: 0.12 })
        const spy = new IntersectionObserver((entries) => {
            entries.forEach((en) => { if (en.isIntersecting) setActiveSection(en.target.id) })
        }, { root, rootMargin: '-35% 0px -60% 0px' })
        const jobs = new IntersectionObserver((entries) => {
            entries.forEach((en) => {
                const id = en.target.dataset.job
                if (en.isIntersecting && autoRef.current) setOpenJobs((o) => (o[id] ? o : { ...o, [id]: true }))
            })
        }, { root, rootMargin: '0px 0px -25% 0px' })
        targets.forEach((t) => { revealer.observe(t); spy.observe(t) })
        root.querySelectorAll('[data-job]').forEach((j) => jobs.observe(j))
        return () => { revealer.disconnect(); spy.disconnect(); jobs.disconnect() }
    }, [mounted])

    // Scroll progress bar, written straight to a CSS variable (no re-render).
    useEffect(() => {
        if (!mounted || !bodyRef.current) return
        const body = bodyRef.current
        let raf = 0
        const update = () => {
            raf = 0
            const max = body.scrollHeight - body.clientHeight
            panelRef.current?.style.setProperty('--progress', max > 0 ? (body.scrollTop / max).toFixed(4) : '0')
        }
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
        update()
        body.addEventListener('scroll', onScroll, { passive: true })
        return () => { body.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
    }, [mounted])

    // Start auto-scroll a moment after opening (not for reduced motion).
    useEffect(() => {
        if (!mounted || closing || prefersReducedMotion()) return
        const t = setTimeout(() => setAutoScroll(true), AUTO_DELAY)
        return () => clearTimeout(t)
    }, [mounted, closing])

    // The auto-scroll loop. It pauses briefly at each section and stops for
    // good as soon as the visitor scrolls, touches, clicks or presses a key.
    useEffect(() => {
        autoRef.current = autoScroll
        const body = bodyRef.current
        if (!autoScroll || !body) return

        let raf
        let last = performance.now()
        let pos = body.scrollTop
        let dwellUntil = 0
        const passed = new Set()
        const tops = sections.map((s) => body.querySelector(`#${s.id}`)?.offsetTop ?? 0)

        const tick = (now) => {
            const dt = Math.min(now - last, 64)
            last = now
            const max = body.scrollHeight - body.clientHeight
            if (Math.abs(body.scrollTop - pos) > 4) pos = body.scrollTop // jumped via the nav
            if (now >= dwellUntil) {
                pos = Math.min(pos + (AUTO_SPEED * dt) / 1000, max)
                body.scrollTop = pos
                tops.forEach((top, i) => {
                    if (i > 0 && !passed.has(i) && pos >= top - 24) {
                        passed.add(i)
                        dwellUntil = now + AUTO_DWELL
                    }
                })
            }
            if (pos >= max - 1) { setAutoScroll(false); return }
            raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)

        const stop = () => setAutoScroll(false)
        const onKey = (e) => {
            if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(e.key)) stop()
        }
        body.addEventListener('wheel', stop, { passive: true })
        body.addEventListener('touchstart', stop, { passive: true })
        body.addEventListener('pointerdown', stop)
        document.addEventListener('keydown', onKey)
        return () => {
            cancelAnimationFrame(raf)
            body.removeEventListener('wheel', stop)
            body.removeEventListener('touchstart', stop)
            body.removeEventListener('pointerdown', stop)
            document.removeEventListener('keydown', onKey)
        }
    }, [autoScroll])

    const toggleAuto = () => {
        const body = bodyRef.current
        // Replay from the top if it already reached the end.
        if (!autoScroll && body && body.scrollTop >= body.scrollHeight - body.clientHeight - 2) body.scrollTop = 0
        setAutoScroll((a) => !a)
    }

    const jumpTo = (id) => {
        const el = bodyRef.current?.querySelector(`#${id}`)
        if (!el) return
        setAutoScroll(false)
        bodyRef.current.scrollTo({ top: el.offsetTop - 24, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
        setActiveSection(id)
    }

    // Spotlight that follows the pointer across cards, plus a slight 3D tilt on stats.
    const onPointerMove = (e) => {
        const card = e.target.closest?.('.resume-card')
        if (!card) return
        const r = card.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width
        const y = (e.clientY - r.top) / r.height
        card.style.setProperty('--mx', `${x * 100}%`)
        card.style.setProperty('--my', `${y * 100}%`)
        if (card.classList.contains('resume-stat')) {
            card.style.setProperty('--rx', `${(0.5 - y) * 10}deg`)
            card.style.setProperty('--ry', `${(x - 0.5) * 12}deg`)
        }
    }
    const onPointerOut = (e) => {
        const card = e.target.closest?.('.resume-stat')
        if (card && !card.contains(e.relatedTarget)) {
            card.style.setProperty('--rx', '0deg')
            card.style.setProperty('--ry', '0deg')
        }
    }

    if (!mounted) return null

    const sectionClass = (id) => `resume-section${seen[id] ? ' is-in' : ''}`

    return (
        <div className={`resume${closing ? ' is-closing' : ''}`}>
            <div className='resume__backdrop' onClick={close} aria-hidden='true' />
            <div
                className={`resume__panel${autoScroll ? ' is-auto' : ''}`}
                ref={panelRef}
                role='dialog'
                aria-modal='true'
                aria-labelledby='resume-name'
            >
                <div className='resume__glow' aria-hidden='true' />
                <div className='resume__sparks' aria-hidden='true'>
                    {Array.from({ length: 10 }, (_, i) => <span key={i} style={{ '--s': i }} />)}
                </div>

                <header className='resume__header'>
                    <div className='resume__id'>
                        <p className='resume__eyebrow'>Resume</p>
                        <h2 id='resume-name' className='resume__name' aria-label={profile.name}>
                            {profile.name.split('').map((ch, i) => (
                                <span key={i} style={{ '--k': i }} aria-hidden='true'>{ch === ' ' ? '\u00a0' : ch}</span>
                            ))}
                        </h2>
                        <p className='resume__title'>{profile.title}</p>
                        <p className='resume__focus'>{profile.focus}</p>
                    </div>
                    <div className='resume__actions'>
                        <button
                            type='button'
                            className={`resume__icon-btn resume__auto${autoScroll ? ' is-on' : ''}`}
                            onClick={toggleAuto}
                            aria-pressed={autoScroll}
                            aria-label={autoScroll ? 'Pause auto-scroll' : 'Play auto-scroll'}
                            title={autoScroll ? 'Pause auto-scroll' : 'Auto-scroll'}
                        >
                            <svg className='resume__auto-ring' viewBox='0 0 44 44' aria-hidden='true'>
                                <circle cx='22' cy='22' r='20' pathLength='1' />
                            </svg>
                            {autoScroll ? <FaPause aria-hidden='true' /> : <FaPlay aria-hidden='true' />}
                        </button>
                        <a className='resume__pdf' href={resumePdf} target='_blank' rel='noreferrer' download='Xa_Thao_Resume.pdf'>
                            <FaDownload aria-hidden='true' /> <span>PDF</span>
                        </a>
                        <button type='button' className='resume__icon-btn resume__close' ref={closeRef} onClick={close} aria-label='Close resume'>
                            <FaXmark aria-hidden='true' />
                        </button>
                    </div>
                    <ul className='resume__contact'>
                        <li><FaLocationDot aria-hidden='true' /> {profile.location}</li>
                        <li><a href={`mailto:${profile.email}`}><FaEnvelope aria-hidden='true' /> {profile.email}</a></li>
                        <li><a href={profile.github} target='_blank' rel='noreferrer'><FaGithub aria-hidden='true' /> GitHub</a></li>
                        <li><a href={profile.linkedin} target='_blank' rel='noreferrer'><FaLinkedin aria-hidden='true' /> LinkedIn</a></li>
                    </ul>
                </header>

                <div className='resume__progress' aria-hidden='true' />

                <div className='resume__layout'>
                    <nav className='resume__nav' aria-label='Resume sections'>
                        {sections.map((s) => (
                            <button
                                key={s.id}
                                type='button'
                                className={activeSection === s.id ? 'is-active' : ''}
                                aria-current={activeSection === s.id ? 'true' : undefined}
                                onClick={() => jumpTo(s.id)}
                            >
                                {s.label}
                            </button>
                        ))}
                    </nav>

                    <div className='resume__body' ref={bodyRef} onPointerMove={onPointerMove} onPointerOut={onPointerOut}>
                        <section id='resume-summary' className={sectionClass('resume-summary')} aria-label='Summary'>
                            <h3 className='resume-section__title'>Summary</h3>
                            <p className='resume-summary'>
                                {summary.split(' ').map((word, i) => (
                                    <span key={i} style={{ '--w': i }}>{word} </span>
                                ))}
                            </p>
                        </section>

                        <section id='resume-impact' className={sectionClass('resume-impact')} aria-label='Impact'>
                            <h3 className='resume-section__title'>Impact</h3>
                            <div className='resume-stats'>
                                {highlights.map((h, i) => (
                                    <div key={h.id} className='resume-stats__cell' style={{ '--i': i }}>
                                        <Highlight item={h} index={i} active={!!seen['resume-impact']} />
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section id='resume-experience' className={sectionClass('resume-experience')} aria-label='Experience'>
                            <h3 className='resume-section__title'><FaBriefcase aria-hidden='true' /> Experience</h3>
                            <div className='resume-timeline'>
                                {experience.map((job, i) => (
                                    <Job
                                        key={job.id}
                                        job={job}
                                        index={i}
                                        open={!!openJobs[job.id]}
                                        onToggle={() => setOpenJobs((o) => ({ ...o, [job.id]: !o[job.id] }))}
                                    />
                                ))}
                            </div>
                        </section>

                        <section id='resume-skills' className={sectionClass('resume-skills')} aria-label='Technical skills'>
                            <h3 className='resume-section__title'>Technical Skills</h3>
                            <div className={`resume-skills${activeSkill !== null ? ' is-filtered' : ''}`}>
                                {skills.map((group, g) => (
                                    <div
                                        key={group.title}
                                        className={`resume-skills__group resume-card${activeSkill === g ? ' is-active' : ''}`}
                                        style={{ '--i': g }}
                                        onMouseEnter={() => setActiveSkill(g)}
                                        onMouseLeave={() => setActiveSkill(null)}
                                    >
                                        <h4>{group.title}</h4>
                                        <div className='resume-skills__chips'>
                                            {group.items.map(({ name, Icon, color }, j) => (
                                                <span
                                                    key={name}
                                                    className='resume-chip'
                                                    style={{ '--j': j, ...(color ? { '--c': color } : {}) }}
                                                >
                                                    <Icon className='resume-chip__icon' aria-hidden='true' />
                                                    {name}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section id='resume-education' className={sectionClass('resume-education')} aria-label='Education'>
                            <h3 className='resume-section__title'><FaGraduationCap aria-hidden='true' /> Education</h3>
                            <div className='resume-edu resume-card'>
                                <div className='resume-edu__cap' aria-hidden='true'><FaGraduationCap /></div>
                                <div>
                                    <p className='resume-edu__degree'>{education.degree}</p>
                                    <p className='resume-edu__field'>{education.field}</p>
                                    <p className='resume-edu__school'>{education.school} · {education.dates}</p>
                                </div>
                            </div>
                            <div className='resume-cta'>
                                <p>Like what you see?</p>
                                <div className='resume-cta__actions'>
                                    <a className='resume-cta__pdf' href={resumePdf} target='_blank' rel='noreferrer' download='Xa_Thao_Resume.pdf'>
                                        <FaDownload aria-hidden='true' /> DOWNLOAD PDF
                                    </a>
                                    <Link to='/contact' className='flat-button resume-cta__btn'>LET&rsquo;S TALK</Link>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ResumeModal

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router";
import "./index.scss";
import Logo from "../../assets/images/Xa_Logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAnglesLeft,
  faArrowRight,
  faEnvelope,
  faHome,
  faLaptopCode,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";

const links = [
  { to: "/", label: "Home", hint: "Start here", icon: faHome },
  { to: "/about", label: "About", hint: "Who I am", icon: faUser },
  { to: "/work", label: "Work", hint: "Projects", icon: faLaptopCode },
  { to: "/contact", label: "Contact", hint: "Say hello", icon: faEnvelope },
];

const socials = [
  { href: "https://www.linkedin.com/in/thaoxa/", label: "LinkedIn", icon: faLinkedin },
  { href: "https://github.com/XaThao10/", label: "GitHub", icon: faGithub },
  { href: "mailto:xathao7@gmail.com", label: "Email", icon: faEnvelope },
];

const MOBILE_BREAKPOINT = 860;
const STORAGE_KEY = "xa-sidebar-collapsed";

// Start collapsed on medium screens unless the visitor already chose.
const initialCollapsed = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved !== null) return saved === "true";
  return window.innerWidth < 1200;
};

function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [collapsed, setCollapsed] = useState(initialCollapsed);
  const [indicator, setIndicator] = useState({ top: 0, height: 0, visible: false });
  const sidebarRef = useRef(null);
  const listRef = useRef(null);
  const location = useLocation();

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Mobile top bar: stronger background once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the mobile menu; going wide closes it too.
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > MOBILE_BREAKPOINT && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(collapsed));
  }, [collapsed]);

  // Slide the highlight to the active sidebar link.
  useLayoutEffect(() => {
    const update = () => {
      const list = listRef.current;
      const active = list?.querySelector(".site-sidebar__link.active");
      if (active) {
        // Measure against the list itself (offsetTop can point at the <li> instead).
        const top = active.getBoundingClientRect().top - list.getBoundingClientRect().top;
        setIndicator({ top, height: active.offsetHeight, visible: true });
      } else {
        setIndicator((prev) => ({ ...prev, visible: false }));
      }
    };
    update();
    document.fonts?.ready.then(update);
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [location.pathname, collapsed]);

  // Spotlight glow that follows the cursor across the sidebar.
  const onSidebarMove = (e) => {
    const el = sidebarRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <>
      {/* Desktop: side navigation */}
      <aside
        ref={sidebarRef}
        className={`site-sidebar${collapsed ? " is-collapsed" : ""}`}
        onMouseMove={onSidebarMove}
      >
        <div className="site-sidebar__top">
          <NavLink end to="/" className="site-sidebar__logo" aria-label="Xa Thao, home">
            <img src={Logo} alt="" />
          </NavLink>
          <div className="site-sidebar__brand">
            <span className="site-sidebar__name">Xa Thao</span>
            <span className="site-sidebar__role">Senior Web Developer</span>
            <span className="site-sidebar__role">Full Stack Developer</span>
          </div>
        </div>

        <nav className="site-sidebar__nav" aria-label="Main">
          {/* Not a <ul>: Contact's global `ul li` styles would clip and animate the items. */}
          <div className="site-sidebar__list" ref={listRef}>
            <span
              className="site-sidebar__indicator"
              aria-hidden="true"
              style={{
                transform: `translateY(${indicator.top}px)`,
                height: indicator.height,
                opacity: indicator.visible ? 1 : 0,
              }}
            />
            {links.map(({ to, label, hint, icon }, i) => (
              <NavLink key={to} end to={to} className="site-sidebar__link" data-label={label}>
                <span className="site-sidebar__num">0{i + 1}</span>
                <span className="site-sidebar__icon">
                  <FontAwesomeIcon icon={icon} />
                </span>
                <span className="site-sidebar__text">
                  <span className="site-sidebar__label">{label}</span>
                  <span className="site-sidebar__hint">{hint}</span>
                </span>
                <FontAwesomeIcon icon={faArrowRight} className="site-sidebar__arrow" />
              </NavLink>
            ))}
          </div>
        </nav>

        <div className="site-sidebar__bottom">
          <div className="site-sidebar__socials">
            {socials.map(({ href, label, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="site-sidebar__social social-bubble"
                aria-label={label}
                data-label={label}
              >
                <FontAwesomeIcon icon={icon} />
              </a>
            ))}
          </div>

          <button
            type="button"
            className="site-sidebar__collapse"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            data-label={collapsed ? "Expand" : "Collapse"}
          >
            <FontAwesomeIcon icon={faAnglesLeft} />
            <span className="site-sidebar__collapse-text">Collapse</span>
          </button>
        </div>
      </aside>

      {/* Mobile: top bar with dropdown menu */}
      <header className={`site-nav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
        <div className="site-nav__inner">
          <NavLink end to="/" className="site-nav__logo" aria-label="Xa Thao, home">
            <img src={Logo} alt="" width="72" />
          </NavLink>

          <button
            type="button"
            className="site-nav__toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-nav-mobile"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        <nav id="site-nav-mobile" className="site-nav__mobile" aria-label="Main" hidden={!open}>
          {links.map(({ to, label, icon }, i) => (
            <NavLink
              key={to}
              end
              to={to}
              className="site-nav__mobile-link"
              style={{ "--i": i }}
              onClick={() => setOpen(false)}
            >
              <FontAwesomeIcon icon={icon} className="site-nav__icon" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </header>
    </>
  );
}

export default NavBar;

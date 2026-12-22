import { Outlet, useLocation } from 'react-router';
import { useLayoutEffect } from 'react';
import Sidebar from '../Sidebar';
import './index.scss';
import 'bootstrap/dist/css/bootstrap.css';
import NavBar from "../NavBar";
import ResumeModal from "../Resume";
import Sparks from "../Sparks";


const Layout = () => {
    const location = useLocation()

    // Start every page at the top. 'instant' skips Bootstrap's smooth scrolling,
    // so the new page doesn't visibly scroll up as it appears.
    useLayoutEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }, [location.pathname])

    return (
    <div className='App'>
        {/* Floating sparks behind every page. */}
        <Sparks />

        <NavBar />
        {/* Re-keyed on every route so the progress bar and page transition replay. */}
        <div className='route-progress' key={`bar-${location.pathname}`} aria-hidden='true' />
        <main className='site-main'>
            <div className='page-transition' key={location.pathname}>
                <Outlet/>
            </div>
        </main>
        {/* Opens over any page when the URL ends in #resume. */}
        <ResumeModal />
    </div>
    )
}

export default Layout
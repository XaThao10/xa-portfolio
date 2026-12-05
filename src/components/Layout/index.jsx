import { Outlet, useLocation } from 'react-router';
import Sidebar from '../Sidebar';
import './index.scss';
import 'bootstrap/dist/css/bootstrap.css';
import NavBar from "../NavBar";


const Layout = () => {
    const location = useLocation()

    return (
    <div className='App'>
        
        <NavBar />
        {/* Re-keyed on every route so the progress bar and page transition replay. */}
        <div className='route-progress' key={`bar-${location.pathname}`} aria-hidden='true' />
        <main className='site-main'>
            <div className='page-transition' key={location.pathname}>
                <Outlet/>
            </div>
        </main>
    </div>
    )
}

export default Layout
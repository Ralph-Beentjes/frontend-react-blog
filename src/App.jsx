import './App.css'
import logoNav from './assets/logo-medium.png'
import {NavLink, Route, Routes} from "react-router-dom";
import HomePage from "./pages/homePage/HomePage.jsx";
import NewBlogPage from "./pages/newBlogPage/NewBlogPage.jsx";
import OverviewPage from "./pages/overviewPage/OverviewPage.jsx";
import ErrorPage from "./pages/errorPage/ErrorPage.jsx";
import BlogPage from "./pages/blogPost/BlogPage.jsx";

function App() {
    return (
        <>
        <nav className="navbar">
            <div className="navbar-logo-container">
                <img src={logoNav} className="navbar-logo" alt="logo" />
            </div>
            <ul className="navbar-links">
                <li>
                    <NavLink className={({ isActive }) => isActive ? 'active-menu-link' : 'default-menu-link'} to="/">Home</NavLink>
                </li>
                <li>
                    <NavLink className={({ isActive }) => isActive ? 'active-menu-link' : 'default-menu-link'} to="/all-blogs">Alle Posts</NavLink>
                </li>
                <li>
                    <NavLink className={({ isActive }) => isActive ? 'active-menu-link' : 'default-menu-link'} to="/new-blog">Nieuwe Post</NavLink>
                </li>
            </ul>
        </nav>
        <Routes>
            <Route path="/" element={<HomePage/>}/>
            <Route path="/new-blog" element={<NewBlogPage/>}/>
            <Route path="/all-blogs" element={<OverviewPage/>}/>
            <Route path="/error" element={<ErrorPage/>}/>
            <Route path="/posts/:id" element={<BlogPage/>}/>
        </Routes>
        </>
    )
}

export default App

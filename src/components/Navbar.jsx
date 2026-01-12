import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <nav className="navbar">
            <div className="container nav-container">
                <Link to="/" className="logo">
                    Theewra Worldwide
                </Link>

                <button
                    className="mobile-toggle"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? '✕' : '☰'}
                </button>

                <div className={`nav-links ${isOpen ? 'open' : ''}`}>
                    <Link to="/" className={isActive('/')} onClick={() => setIsOpen(false)}>Home</Link>
                    <Link to="/services" className={isActive('/services')} onClick={() => setIsOpen(false)}>Services</Link>
                    <Link to="/about" className={isActive('/about')} onClick={() => setIsOpen(false)}>About</Link>
                    <Link to="/contact" className={isActive('/contact')} onClick={() => setIsOpen(false)}>Contact</Link>
                </div>
            </div>
        </nav>
    );
}

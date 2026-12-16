import React, { useState } from 'react';
import { Link } from "react-router-dom";
import { HashLink } from 'react-router-hash-link';
import logoEspiral from '../logo.png';

const navLinks = [
    { to: '/#laboratorios', label: 'Laboratorios' },
    { to: '/#portafolio', label: 'Explóranos' },
    { to: '/#servicios', label: 'Aliémonos' },
    { to: '/#nosotros', label: 'Conócenos' },
    { to: '/#contacto', label: 'Bailemos' },
];

const NavBar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="site-header">
            <nav className="navbar-container" aria-label="Navegación principal">
                <div className="logo">
                    <Link to="/" onClick={() => setMobileMenuOpen(false)}>
                        <img src={logoEspiral} loading="lazy" alt="Espiral Raiz Danza Experimental" />
                        <div>
                            <span>Espiral Raiz <br /></span>
                            <span>Danza Experimental <br /></span>
                        </div>
                    </Link>
                </div>

                {/* Desktop Navigation Links */}
                <div className="desktop-nav">
                    {navLinks.map((link) => (
                        <HashLink
                            key={link.to}
                            smooth
                            to={link.to}
                            className="desktop-nav-link"
                        >
                            {link.label}
                        </HashLink>
                    ))}
                </div>

                {/* Mobile Hamburger Toggle Button */}
                <button
                    type="button"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-expanded={mobileMenuOpen}
                    aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                    className={`menu-open ${mobileMenuOpen ? 'is-open' : ''}`}
                >
                    <span className="burger1"></span>
                    <span className="burger2"></span>
                    <span className="burger3"></span>
                </button>
            </nav>

            {/* Mobile Menu Panel */}
            {mobileMenuOpen && (
                <div className="mobile-menu-panel">
                    {navLinks.map((link) => (
                        <HashLink
                            key={link.to}
                            smooth
                            to={link.to}
                            onClick={() => setMobileMenuOpen(false)}
                            className="mobile-nav-link"
                        >
                            {link.label}
                        </HashLink>
                    ))}
                </div>
            )}
        </header>
    );
};

export default NavBar;

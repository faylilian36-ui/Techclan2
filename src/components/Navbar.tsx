import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, ChevronDown, LogIn, Menu, X, Zap } from 'lucide-react';
import { loginRoles } from '../data/users';
import './Navbar.css';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 16);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const handleLogin = (role: string) => {
        setDropdownOpen(false);
        setMobileOpen(false);
        navigate(`/dashboard/${role}`);
    };

    return (
        <motion.nav
            className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
        >
            <div className="container navbar__inner">
                {/* Logo */}
                <Link to="/" className="navbar__logo">
                    <div className="navbar__logo-icon">
                        <Cpu size={20} strokeWidth={2.5} />
                    </div>
                    <span className="navbar__logo-text">TechClan</span>
                </Link>

                {/* Desktop nav links */}
                <ul className="navbar__links">
                    <li><a href="#about" className="navbar__link">About</a></li>
                    <li><a href="#what-we-do" className="navbar__link">What We Do</a></li>
                    <li><a href="#team" className="navbar__link">Team</a></li>
                </ul>

                {/* Login dropdown */}
                <div className="navbar__actions">
                    <div className="navbar__dropdown-wrap" ref={dropdownRef}>
                        <button
                            className="btn btn-primary btn-sm navbar__login-btn"
                            onClick={() => setDropdownOpen(o => !o)}
                            id="login-dropdown-trigger"
                        >
                            <LogIn size={15} />
                            Login
                            <ChevronDown
                                size={14}
                                style={{ transform: dropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}
                            />
                        </button>

                        <AnimatePresence>
                            {dropdownOpen && (
                                <motion.div
                                    className="navbar__dropdown"
                                    initial={{ opacity: 0, y: -8, scale: 0.97 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -8, scale: 0.97 }}
                                    transition={{ duration: 0.15 }}
                                >
                                    <p className="navbar__dropdown-label">Login as</p>
                                    {loginRoles.map(r => (
                                        <button
                                            key={r.value}
                                            className="navbar__dropdown-item"
                                            onClick={() => handleLogin(r.value)}
                                        >
                                            <Zap size={13} className="navbar__dropdown-icon" />
                                            {r.label}
                                        </button>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Mobile hamburger */}
                    <button
                        className="navbar__hamburger"
                        onClick={() => setMobileOpen(o => !o)}
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        className="navbar__mobile"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                    >
                        <a href="#about" className="navbar__mobile-link" onClick={() => setMobileOpen(false)}>About</a>
                        <a href="#what-we-do" className="navbar__mobile-link" onClick={() => setMobileOpen(false)}>What We Do</a>
                        <a href="#team" className="navbar__mobile-link" onClick={() => setMobileOpen(false)}>Team</a>
                        <div className="navbar__mobile-divider" />
                        <p className="navbar__dropdown-label" style={{ padding: '0 16px 8px' }}>Login as</p>
                        {loginRoles.map(r => (
                            <button key={r.value} className="navbar__mobile-link navbar__mobile-role" onClick={() => handleLogin(r.value)}>
                                {r.label}
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}

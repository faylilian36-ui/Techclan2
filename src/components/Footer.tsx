import { Cpu, Globe, MessageCircle, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container footer__inner">
                <div className="footer__brand">
                    <Link to="/" className="footer__logo">
                        <div className="footer__logo-icon">
                            <Cpu size={18} strokeWidth={2.5} />
                        </div>
                        <span>TechClan</span>
                    </Link>
                    <p className="footer__tagline">Driving campus technology evolution.</p>
                    <div className="footer__socials">
                        <a href="#" className="footer__social" aria-label="GitHub"><Globe size={18} /></a>
                        <a href="#" className="footer__social" aria-label="Twitter"><MessageCircle size={18} /></a>
                        <a href="#" className="footer__social" aria-label="LinkedIn"><Share2 size={18} /></a>
                    </div>
                </div>

                <div className="footer__links">
                    <div className="footer__col">
                        <h4>Platform</h4>
                        <a href="#about">About</a>
                        <a href="#what-we-do">What We Do</a>
                        <a href="#team">Team</a>
                    </div>
                    <div className="footer__col">
                        <h4>Dashboards</h4>
                        <Link to="/dashboard/founder">Founder</Link>
                        <Link to="/dashboard/co-founder">Co-Founder</Link>
                        <Link to="/dashboard/backend-lead">Backend Lead</Link>
                        <Link to="/dashboard/guest">Guest View</Link>
                    </div>
                    <div className="footer__col">
                        <h4>Community</h4>
                        <a href="#">Join TechClan</a>
                        <a href="#">Mentor Program</a>
                        <a href="#">Projects</a>
                    </div>
                </div>
            </div>

            <div className="container footer__bottom">
                <span>© {year} TechClan. All rights reserved.</span>
                <span className="footer__made">Made with ⚡ on campus</span>
            </div>
        </footer>
    );
}

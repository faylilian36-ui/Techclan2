import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Cpu, Home, Bell, LogOut, ChevronDown, Bot, ChevronRight, Menu, X
} from 'lucide-react';
import { loginRoles } from '../data/users';
import './DashboardShell.css';

interface NavItem {
    icon: React.ReactNode;
    label: string;
    id: string;
}

interface DashboardShellProps {
    navItems: NavItem[];
    activeTab: string;
    onTabChange: (id: string) => void;
    children: React.ReactNode;
    roleLabel: string;
    roleColor: string;
}

export default function DashboardShell({
    navItems, activeTab, onTabChange, children, roleLabel, roleColor
}: DashboardShellProps) {
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [roleDropdown, setRoleDropdown] = useState(false);
    const [aiOpen, setAiOpen] = useState(false);
    const [aiInput, setAiInput] = useState('');
    const [aiMessages, setAiMessages] = useState<{ role: string; text: string }[]>([
        { role: 'ai', text: 'Hey! I\'m TechClan AI. Ask me anything about the team, projects, or campus tech.' }
    ]);

    const handleLogin = (role: string) => {
        setRoleDropdown(false);
        navigate(`/dashboard/${role}`);
    };

    const handleAiSend = () => {
        if (!aiInput.trim()) return;
        const userMsg = aiInput.trim();
        setAiMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setAiInput('');
        setTimeout(() => {
            const responses = [
                'Great question! TechClan is always exploring cutting-edge solutions on campus.',
                'Based on this week\'s activity, the Frontend team is leading in task completions.',
                'The backend infrastructure is scaling well — Ian\'s team has done a great job.',
                'Our next milestone is the Supabase integration sprint starting Monday.',
                'TechClan currently has 15 active members across 5 specializations.',
            ];
            const reply = responses[Math.floor(Math.random() * responses.length)];
            setAiMessages(prev => [...prev, { role: 'ai', text: reply }]);
        }, 900);
    };

    return (
        <div className="shell">
            {/* Sidebar */}
            <motion.aside
                className={`shell__sidebar ${sidebarOpen ? 'shell__sidebar--open' : 'shell__sidebar--collapsed'}`}
                animate={{ width: sidebarOpen ? 240 : 64 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
            >
                {/* Logo */}
                <div className="shell__sidebar-logo">
                    <div className="shell__sidebar-logomark">
                        <Cpu size={18} strokeWidth={2.5} />
                    </div>
                    {sidebarOpen && <span className="shell__sidebar-brand">TechClan</span>}
                </div>

                {/* Toggle */}
                <button className="shell__sidebar-toggle" onClick={() => setSidebarOpen(o => !o)}>
                    {sidebarOpen ? <ChevronRight size={15} /> : <Menu size={15} />}
                </button>

                {/* Role chip */}
                {sidebarOpen && (
                    <div className="shell__sidebar-role" style={{ background: `${roleColor}18`, borderColor: `${roleColor}30`, color: roleColor }}>
                        {roleLabel}
                    </div>
                )}

                {/* Nav */}
                <nav className="shell__nav">
                    <button
                        className={`shell__nav-item ${activeTab === 'home' ? 'active' : ''}`}
                        onClick={() => navigate('/')}
                        title="Home"
                    >
                        <Home size={18} />
                        {sidebarOpen && <span>Home</span>}
                    </button>

                    {navItems.map(item => (
                        <button
                            key={item.id}
                            className={`shell__nav-item ${activeTab === item.id ? 'active' : ''}`}
                            onClick={() => onTabChange(item.id)}
                            title={item.label}
                        >
                            {item.icon}
                            {sidebarOpen && <span>{item.label}</span>}
                        </button>
                    ))}

                    <button className="shell__nav-item" onClick={() => setAiOpen(o => !o)} title="AI Assistant">
                        <Bot size={18} />
                        {sidebarOpen && <span>AI Assistant</span>}
                    </button>
                </nav>

                {/* Logout */}
                <button className="shell__nav-item shell__nav-logout" onClick={() => navigate('/')} title="Exit">
                    <LogOut size={18} />
                    {sidebarOpen && <span>Exit Dashboard</span>}
                </button>
            </motion.aside>

            {/* Main */}
            <div className="shell__main">
                {/* Top bar */}
                <header className="shell__topbar">
                    <div className="shell__topbar-left">
                        <button className="shell__mobile-toggle" onClick={() => setSidebarOpen(o => !o)}>
                            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                        <div className="shell__breadcrumb">
                            <Link to="/" className="shell__breadcrumb-link">TechClan</Link>
                            <ChevronRight size={14} className="shell__breadcrumb-sep" />
                            <span>{navItems.find(n => n.id === activeTab)?.label ?? 'Dashboard'}</span>
                        </div>
                    </div>

                    <div className="shell__topbar-right">
                        {/* Role switcher */}
                        <div className="shell__role-switcher">
                            <button
                                className="shell__role-btn"
                                onClick={() => setRoleDropdown(o => !o)}
                                style={{ borderColor: `${roleColor}40`, color: roleColor }}
                            >
                                {roleLabel}
                                <ChevronDown size={13} />
                            </button>
                            <AnimatePresence>
                                {roleDropdown && (
                                    <motion.div
                                        className="shell__role-dropdown"
                                        initial={{ opacity: 0, y: -8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -8 }}
                                        transition={{ duration: 0.15 }}
                                    >
                                        <p className="shell__role-dropdown-label">Switch Role</p>
                                        {loginRoles.map(r => (
                                            <button key={r.value} className="shell__role-dropdown-item" onClick={() => handleLogin(r.value)}>
                                                {r.label}
                                            </button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <button className="shell__topbar-btn" title="Notifications">
                            <Bell size={17} />
                            <span className="shell__notif-dot" />
                        </button>
                    </div>
                </header>

                {/* Page content */}
                <main className="shell__content">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.25 }}
                        >
                            {children}
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>

            {/* AI Panel */}
            <AnimatePresence>
                {aiOpen && (
                    <motion.div
                        className="shell__ai-panel"
                        initial={{ x: 340, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 340, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                    >
                        <div className="shell__ai-header">
                            <div className="shell__ai-title">
                                <Bot size={18} />
                                TechClan AI
                            </div>
                            <button className="shell__ai-close" onClick={() => setAiOpen(false)}><X size={16} /></button>
                        </div>
                        <div className="shell__ai-messages">
                            {aiMessages.map((m, i) => (
                                <div key={i} className={`shell__ai-msg shell__ai-msg--${m.role}`}>
                                    {m.text}
                                </div>
                            ))}
                        </div>
                        <div className="shell__ai-input-row">
                            <input
                                className="shell__ai-input"
                                placeholder="Ask TechClan AI anything…"
                                value={aiInput}
                                onChange={e => setAiInput(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleAiSend()}
                            />
                            <button className="btn btn-primary btn-sm" onClick={handleAiSend}>Send</button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

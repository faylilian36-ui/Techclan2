import { useState } from 'react';
import { LayoutDashboard, Users, FolderOpen, Megaphone } from 'lucide-react';
import DashboardShell from './DashboardShell';
import { teamMembers } from '../data/users';
import { announcements } from '../data/announcements';
import './Dashboard.css';

const navItems = [
    { icon: <LayoutDashboard size={18} />, label: 'Overview', id: 'overview' },
    { icon: <FolderOpen size={18} />, label: 'Projects', id: 'projects' },
    { icon: <Users size={18} />, label: 'Team', id: 'team' },
    { icon: <Megaphone size={18} />, label: 'Announcements', id: 'announcements' },
];

export default function GuestDashboard() {
    const [activeTab, setActiveTab] = useState('overview');

    const renderContent = () => {
        switch (activeTab) {
            case 'overview': return (
                <div>
                    <div className="db-page-header">
                        <h1 className="db-page-title">Guest View</h1>
                        <p className="db-page-sub">You have read-only access. Explore TechClan's public information.</p>
                    </div>
                    <div className="db-notice">👁️ Read-only access. Log in with a role to unlock dashboards and features.</div>
                    <div className="db-stats-row" style={{ marginTop: 20 }}>
                        {[
                            { label: 'Team Members', value: teamMembers.length, color: '#4f46e5', icon: '👥' },
                            { label: 'Public Projects', value: '4', color: '#10b981', icon: '📁' },
                            { label: 'Announcements', value: announcements.length, color: '#0ea5e9', icon: '📢' },
                        ].map((s, i) => (
                            <div className="db-stat-card" key={i} style={{ borderTopColor: s.color }}>
                                <div className="db-stat-icon">{s.icon}</div>
                                <div className="db-stat-value" style={{ color: s.color }}>{s.value}</div>
                                <div className="db-stat-label">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            );
            case 'projects': return (
                <div>
                    <div className="db-page-header"><h1 className="db-page-title">Public Projects</h1></div>
                    <div className="db-notice">👁️ Read-only</div>
                    <div className="db-grid-2" style={{ marginTop: 16 }}>
                        {['TechClan Platform', 'Campus Event App', 'AI Mentor Bot', 'Member Portal'].map((p, i) => (
                            <div key={i} className="db-card db-project-card">
                                <div className="db-project-icon">📦</div>
                                <div className="db-project-name">{p}</div>
                                <div className="db-project-meta">
                                    <span className="badge status-in-progress">In Progress</span>
                                    <span className="db-project-members">🔒 private details</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            );
            case 'team': return (
                <div>
                    <div className="db-page-header"><h1 className="db-page-title">Team</h1></div>
                    <div className="db-grid-2">
                        {teamMembers.map(m => (
                            <div key={m.id} className="db-card db-guest-member">
                                <img src={m.avatar_url} alt={m.name} className="db-guest-avatar" />
                                <div>
                                    <div className="db-guest-name">{m.name}</div>
                                    <div className={`badge role-${m.role}`}>{m.title}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            );
            case 'announcements': return (
                <div>
                    <div className="db-page-header"><h1 className="db-page-title">Public Announcements</h1></div>
                    {announcements.filter(a => a.tag !== 'urgent').map(a => (
                        <div key={a.id} className="db-card db-ann-card">
                            <div className="db-ann-header">
                                <span className={`badge tag-${a.tag}`}>{a.tag}</span>
                                <span className="db-ann-date">{a.created_at}</span>
                            </div>
                            <div className="db-ann-title">{a.title}</div>
                            <div className="db-ann-content">{a.content}</div>
                            <div className="db-ann-by">— {a.created_by}</div>
                        </div>
                    ))}
                </div>
            );
            default: return null;
        }
    };

    return (
        <DashboardShell navItems={navItems} activeTab={activeTab} onTabChange={setActiveTab} roleLabel="Guest" roleColor="#8a94a6">
            {renderContent()}
        </DashboardShell>
    );
}

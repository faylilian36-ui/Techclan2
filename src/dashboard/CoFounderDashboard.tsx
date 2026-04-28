import { useState } from 'react';
import { LayoutDashboard, FolderOpen, Users, Bug } from 'lucide-react';
import DashboardShell from './DashboardShell';
import { tasks } from '../data/tasks';
import { announcements } from '../data/announcements';
import './Dashboard.css';

const navItems = [
    { icon: <LayoutDashboard size={18} />, label: 'Overview', id: 'overview' },
    { icon: <FolderOpen size={18} />, label: 'Projects', id: 'projects' },
    { icon: <Users size={18} />, label: 'Team', id: 'team' },
    { icon: <Bug size={18} />, label: 'Issues', id: 'issues' },
];

export default function CoFounderDashboard() {
    const [activeTab, setActiveTab] = useState('overview');

    const renderContent = () => {
        switch (activeTab) {
            case 'overview': return (
                <div>
                    <div className="db-page-header">
                        <h1 className="db-page-title">Co-Founder Dashboard</h1>
                        <p className="db-page-sub">Manage projects and keep the team aligned.</p>
                    </div>
                    <div className="db-stats-row">
                        {[
                            { label: 'Open Projects', value: '4', color: '#0ea5e9', icon: '📁' },
                            { label: 'In Progress', value: tasks.filter(t => t.status === 'in-progress').length, color: '#f59e0b', icon: '⚡' },
                            { label: 'Completed', value: tasks.filter(t => t.status === 'done').length, color: '#10b981', icon: '✅' },
                            { label: 'Blocked', value: tasks.filter(t => t.status === 'blocked').length, color: '#ef4444', icon: '🔴' },
                        ].map((s, i) => (
                            <div className="db-stat-card" key={i} style={{ borderTopColor: s.color }}>
                                <div className="db-stat-icon">{s.icon}</div>
                                <div className="db-stat-value" style={{ color: s.color }}>{s.value}</div>
                                <div className="db-stat-label">{s.label}</div>
                            </div>
                        ))}
                    </div>
                    <div className="db-card">
                        <h3 className="db-card-title">Recent Announcements</h3>
                        <div className="db-list">
                            {announcements.slice(0, 3).map(a => (
                                <div key={a.id} className="db-list-item">
                                    <span className={`badge tag-${a.tag}`}>{a.tag}</span>
                                    <div className="db-list-body">
                                        <div className="db-list-title">{a.title}</div>
                                        <div className="db-list-sub">{a.created_by} · {a.created_at}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="db-notice" style={{ marginTop: 16 }}>🔒 You have limited editing rights. Core data deletion requires Founder approval.</div>
                </div>
            );
            case 'projects': return (
                <div>
                    <div className="db-page-header"><h1 className="db-page-title">Projects</h1></div>
                    <div className="db-grid-2">
                        {['TechClan Platform', 'Campus Event App', 'AI Mentor Bot', 'Member Portal'].map((p, i) => (
                            <div key={i} className="db-card db-project-card">
                                <div className="db-project-icon">📦</div>
                                <div className="db-project-name">{p}</div>
                                <div className="db-project-meta">
                                    <span className="badge status-in-progress">In Progress</span>
                                    <span className="db-project-members">4 members</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            );
            case 'team': return (
                <div>
                    <div className="db-page-header"><h1 className="db-page-title">Team</h1></div>
                    <div className="db-list">
                        {tasks.slice(0, 8).map(t => (
                            <div key={t.id} className="db-list-item">
                                <span className={`badge status-${t.status}`}>{t.status}</span>
                                <div className="db-list-body">
                                    <div className="db-list-title">{t.title}</div>
                                    <div className="db-list-sub">{t.assigned_to} · {t.role}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            );
            case 'issues': return (
                <div>
                    <div className="db-page-header"><h1 className="db-page-title">Issues</h1></div>
                    <div className="db-list">
                        {tasks.map(t => (
                            <div key={t.id} className="db-card db-issue-card">
                                <div className="db-issue-header">
                                    <span className={`badge status-${t.status}`}>{t.status}</span>
                                    <span className={`db-priority priority-${t.priority}`}>● {t.priority}</span>
                                </div>
                                <div className="db-issue-title">{t.title}</div>
                                <div className="db-issue-meta">Assigned to {t.assigned_to} · {t.created_at}</div>
                            </div>
                        ))}
                    </div>
                </div>
            );
            default: return null;
        }
    };

    return (
        <DashboardShell navItems={navItems} activeTab={activeTab} onTabChange={setActiveTab} roleLabel="Co-Founder" roleColor="#0ea5e9">
            {renderContent()}
        </DashboardShell>
    );
}

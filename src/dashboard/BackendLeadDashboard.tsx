import { useState } from 'react';
import { LayoutDashboard, CheckSquare, GitBranch, Database } from 'lucide-react';
import DashboardShell from './DashboardShell';
import { tasks } from '../data/tasks';
import './Dashboard.css';

const navItems = [
    { icon: <LayoutDashboard size={18} />, label: 'Overview', id: 'overview' },
    { icon: <CheckSquare size={18} />, label: 'Tasks', id: 'tasks' },
    { icon: <GitBranch size={18} />, label: 'Architecture', id: 'architecture' },
    { icon: <Database size={18} />, label: 'API Endpoints', id: 'api' },
];

const endpoints = [
    { method: 'GET', path: '/api/v1/users', desc: 'Fetch all team members' },
    { method: 'POST', path: '/api/v1/tasks', desc: 'Create a new task' },
    { method: 'GET', path: '/api/v1/announcements', desc: 'List announcements' },
    { method: 'PUT', path: '/api/v1/tasks/:id', desc: 'Update a task status' },
    { method: 'DELETE', path: '/api/v1/tasks/:id', desc: 'Delete task (lead only)' },
    { method: 'GET', path: '/api/v1/analytics', desc: 'Fetch analytics data' },
];

const methodColor: Record<string, string> = { GET: '#10b981', POST: '#3b82f6', PUT: '#f59e0b', DELETE: '#ef4444' };

export default function BackendLeadDashboard() {
    const [activeTab, setActiveTab] = useState('overview');
    const myTasks = tasks.filter(t => t.role === 'backend-lead' || t.role === 'backend-dev');

    const renderContent = () => {
        switch (activeTab) {
            case 'overview': return (
                <div>
                    <div className="db-page-header">
                        <h1 className="db-page-title">Backend Lead Dashboard</h1>
                        <p className="db-page-sub">Manage backend tasks, assign issues, and oversee architecture.</p>
                    </div>
                    <div className="db-stats-row">
                        {[
                            { label: 'Backend Tasks', value: myTasks.length, color: '#f59e0b', icon: '⚙️' },
                            { label: 'In Progress', value: myTasks.filter(t => t.status === 'in-progress').length, color: '#0ea5e9', icon: '🔄' },
                            { label: 'Done', value: myTasks.filter(t => t.status === 'done').length, color: '#10b981', icon: '✅' },
                            { label: 'Blocked', value: myTasks.filter(t => t.status === 'blocked').length, color: '#ef4444', icon: '🔴' },
                        ].map((s, i) => (
                            <div className="db-stat-card" key={i} style={{ borderTopColor: s.color }}>
                                <div className="db-stat-icon">{s.icon}</div>
                                <div className="db-stat-value" style={{ color: s.color }}>{s.value}</div>
                                <div className="db-stat-label">{s.label}</div>
                            </div>
                        ))}
                    </div>
                    <div className="db-card" style={{ marginTop: 20 }}>
                        <h3 className="db-card-title">Recent Backend Tasks</h3>
                        <div className="db-list">
                            {myTasks.slice(0, 5).map(t => (
                                <div key={t.id} className="db-list-item">
                                    <span className={`badge status-${t.status}`}>{t.status}</span>
                                    <div className="db-list-body">
                                        <div className="db-list-title">{t.title}</div>
                                        <div className="db-list-sub">{t.assigned_to} · <span className={`priority-${t.priority}`}>{t.priority}</span></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            );
            case 'tasks': return (
                <div>
                    <div className="db-page-header"><h1 className="db-page-title">Backend Tasks</h1></div>
                    <div className="db-list">
                        {myTasks.map(t => (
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
            case 'architecture': return (
                <div>
                    <div className="db-page-header"><h1 className="db-page-title">System Architecture</h1></div>
                    <div className="db-card db-arch-diagram">
                        <div className="db-arch-row">
                            <div className="db-arch-box db-arch-client">🌐 Client (React)</div>
                            <div className="db-arch-arrow">→</div>
                            <div className="db-arch-box db-arch-api">⚡ API Gateway</div>
                            <div className="db-arch-arrow">→</div>
                            <div className="db-arch-box db-arch-db">🗄️ Supabase (PostgreSQL)</div>
                        </div>
                        <div className="db-arch-desc">
                            The TechClan platform uses a React frontend communicating with a REST API layer backed by Supabase for real-time data and authentication.
                        </div>
                        <div className="db-arch-services">
                            {['Auth Service', 'Task Service', 'Announcement Service', 'Analytics Service'].map((s, i) => (
                                <div key={i} className="db-arch-service">{s}</div>
                            ))}
                        </div>
                    </div>
                </div>
            );
            case 'api': return (
                <div>
                    <div className="db-page-header"><h1 className="db-page-title">API Endpoints</h1></div>
                    <div className="db-card">
                        <div className="db-list">
                            {endpoints.map((e, i) => (
                                <div key={i} className="db-endpoint-row">
                                    <span className="db-endpoint-method" style={{ background: methodColor[e.method] + '18', color: methodColor[e.method] }}>{e.method}</span>
                                    <code className="db-endpoint-path">{e.path}</code>
                                    <span className="db-endpoint-desc">{e.desc}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            );
            default: return null;
        }
    };

    return (
        <DashboardShell navItems={navItems} activeTab={activeTab} onTabChange={setActiveTab} roleLabel="Backend Lead" roleColor="#f59e0b">
            {renderContent()}
        </DashboardShell>
    );
}

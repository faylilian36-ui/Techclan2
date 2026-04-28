import { useState } from 'react';
import { LayoutDashboard, Terminal, Zap } from 'lucide-react';
import DashboardShell from './DashboardShell';
import { tasks } from '../data/tasks';
import './Dashboard.css';

const navItems = [
    { icon: <LayoutDashboard size={18} />, label: 'My Tasks', id: 'overview' },
    { icon: <Zap size={18} />, label: 'API Mocks', id: 'api' },
    { icon: <Terminal size={18} />, label: 'Debug Logs', id: 'logs' },
];

const debugLogs = [
    { level: 'INFO', time: '12:04:11', msg: 'Database connection established' },
    { level: 'WARN', time: '12:04:45', msg: 'Slow query detected: tasks.findAll (>250ms)' },
    { level: 'ERROR', time: '12:05:02', msg: 'RLS policy violation on table `profiles` — row 44' },
    { level: 'INFO', time: '12:05:15', msg: 'Auth token refreshed for user cyr001' },
    { level: 'INFO', time: '12:06:00', msg: 'Task updated: t13 → status: in-progress' },
    { level: 'WARN', time: '12:06:30', msg: 'API rate limit approaching: 85/100 requests/min' },
];

const levelColor: Record<string, string> = { INFO: '#10b981', WARN: '#f59e0b', ERROR: '#ef4444' };

const mockEndpoints = [
    { method: 'GET', path: '/api/v1/tasks', response: '200 OK', latency: '42ms' },
    { method: 'POST', path: '/api/v1/tasks', response: '201 Created', latency: '88ms' },
    { method: 'PUT', path: '/api/v1/tasks/t13', response: '200 OK', latency: '55ms' },
    { method: 'GET', path: '/api/v1/users', response: '200 OK', latency: '38ms' },
];
const methodColor: Record<string, string> = { GET: '#10b981', POST: '#3b82f6', PUT: '#f59e0b', DELETE: '#ef4444' };

export default function BackendDevDashboard() {
    const [activeTab, setActiveTab] = useState('overview');
    const myTasks = tasks.filter(t => t.role === 'backend-dev');

    const renderContent = () => {
        switch (activeTab) {
            case 'overview': return (
                <div>
                    <div className="db-page-header">
                        <h1 className="db-page-title">Backend Dev</h1>
                        <p className="db-page-sub">Your assigned tasks and current sprint progress.</p>
                    </div>
                    <div className="db-stats-row">
                        {[
                            { label: 'My Tasks', value: myTasks.length, color: '#f59e0b', icon: '📋' },
                            { label: 'Done', value: myTasks.filter(t => t.status === 'done').length, color: '#10b981', icon: '✅' },
                            { label: 'In Progress', value: myTasks.filter(t => t.status === 'in-progress').length, color: '#0ea5e9', icon: '🔄' },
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
                        <h3 className="db-card-title">Assigned Tasks</h3>
                        <div className="db-list">
                            {myTasks.map(t => (
                                <div key={t.id} className="db-list-item">
                                    <span className={`badge status-${t.status}`}>{t.status}</span>
                                    <div className="db-list-body">
                                        <div className="db-list-title">{t.title}</div>
                                        <div className="db-list-sub">{t.assigned_to} · <span className={`priority-${t.priority}`}>{t.priority} priority</span> · {t.created_at}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            );
            case 'api': return (
                <div>
                    <div className="db-page-header"><h1 className="db-page-title">API Mock Endpoints</h1></div>
                    <div className="db-card">
                        <div className="db-list">
                            {mockEndpoints.map((e, i) => (
                                <div key={i} className="db-endpoint-row">
                                    <span className="db-endpoint-method" style={{ background: methodColor[e.method] + '18', color: methodColor[e.method] }}>{e.method}</span>
                                    <code className="db-endpoint-path">{e.path}</code>
                                    <span className="db-endpoint-desc" style={{ color: 'var(--success)' }}>{e.response}</span>
                                    <span className="db-endpoint-latency">{e.latency}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            );
            case 'logs': return (
                <div>
                    <div className="db-page-header"><h1 className="db-page-title">Debug Logs</h1></div>
                    <div className="db-card db-log-terminal">
                        {debugLogs.map((l, i) => (
                            <div key={i} className="db-log-line">
                                <span className="db-log-time">{l.time}</span>
                                <span className="db-log-level" style={{ color: levelColor[l.level] }}>[{l.level}]</span>
                                <span className="db-log-msg">{l.msg}</span>
                            </div>
                        ))}
                    </div>
                </div>
            );
            default: return null;
        }
    };

    return (
        <DashboardShell navItems={navItems} activeTab={activeTab} onTabChange={setActiveTab} roleLabel="Backend Dev" roleColor="#f59e0b">
            {renderContent()}
        </DashboardShell>
    );
}

import { useState } from 'react';
import { LayoutDashboard, CheckSquare, Palette, Layers } from 'lucide-react';
import DashboardShell from './DashboardShell';
import { tasks } from '../data/tasks';
import './Dashboard.css';

const navItems = [
    { icon: <LayoutDashboard size={18} />, label: 'Overview', id: 'overview' },
    { icon: <CheckSquare size={18} />, label: 'UI Tasks', id: 'tasks' },
    { icon: <Layers size={18} />, label: 'Components', id: 'components' },
    { icon: <Palette size={18} />, label: 'Design System', id: 'design' },
];

const components = [
    { name: 'Button', status: 'done', variants: 4 },
    { name: 'Card', status: 'done', variants: 3 },
    { name: 'Navbar', status: 'done', variants: 1 },
    { name: 'Modal', status: 'in-progress', variants: 2 },
    { name: 'Data Table', status: 'in-progress', variants: 1 },
    { name: 'Form Fields', status: 'todo', variants: 5 },
    { name: 'Charts', status: 'todo', variants: 3 },
    { name: 'Toast Notifications', status: 'todo', variants: 2 },
];

const tokens = [
    { name: '--accent', value: '#4f46e5', type: 'color' },
    { name: '--bg-card', value: '#ffffff', type: 'color' },
    { name: '--radius-xl', value: '24px', type: 'spacing' },
    { name: '--shadow-md', value: '0 4px 16px rgba…', type: 'shadow' },
    { name: '--font-sans', value: 'Plus Jakarta Sans', type: 'font' },
];

export default function FrontendLeadDashboard() {
    const [activeTab, setActiveTab] = useState('overview');
    const myTasks = tasks.filter(t => t.role.includes('frontend'));

    const renderContent = () => {
        switch (activeTab) {
            case 'overview': return (
                <div>
                    <div className="db-page-header">
                        <h1 className="db-page-title">Frontend Lead Dashboard</h1>
                        <p className="db-page-sub">Track UI tasks, component progress, and the design system.</p>
                    </div>
                    <div className="db-stats-row">
                        {[
                            { label: 'UI Tasks', value: myTasks.length, color: '#10b981', icon: '🎨' },
                            { label: 'Components', value: components.length, color: '#4f46e5', icon: '🔲' },
                            { label: 'Done', value: components.filter(c => c.status === 'done').length, color: '#10b981', icon: '✅' },
                            { label: 'In Progress', value: components.filter(c => c.status === 'in-progress').length, color: '#0ea5e9', icon: '⚡' },
                        ].map((s, i) => (
                            <div className="db-stat-card" key={i} style={{ borderTopColor: s.color }}>
                                <div className="db-stat-icon">{s.icon}</div>
                                <div className="db-stat-value" style={{ color: s.color }}>{s.value}</div>
                                <div className="db-stat-label">{s.label}</div>
                            </div>
                        ))}
                    </div>
                    <div className="db-card" style={{ marginTop: 20 }}>
                        <h3 className="db-card-title">Active Frontend Tasks</h3>
                        <div className="db-list">
                            {myTasks.slice(0, 5).map(t => (
                                <div key={t.id} className="db-list-item">
                                    <span className={`badge status-${t.status}`}>{t.status}</span>
                                    <div className="db-list-body">
                                        <div className="db-list-title">{t.title}</div>
                                        <div className="db-list-sub">{t.assigned_to}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            );
            case 'tasks': return (
                <div>
                    <div className="db-page-header"><h1 className="db-page-title">UI Tasks Board</h1></div>
                    <div className="db-kanban">
                        {['todo', 'in-progress', 'done'].map(s => (
                            <div key={s} className="db-kanban-col">
                                <div className="db-kanban-header">
                                    <span className={`badge status-${s}`}>{s}</span>
                                    <span className="db-kanban-count">{myTasks.filter(t => t.status === s).length}</span>
                                </div>
                                {myTasks.filter(t => t.status === s).map(t => (
                                    <div key={t.id} className="db-kanban-card">
                                        <div className="db-kanban-title">{t.title}</div>
                                        <div className="db-kanban-meta">{t.assigned_to}</div>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            );
            case 'components': return (
                <div>
                    <div className="db-page-header"><h1 className="db-page-title">Component Tracking</h1></div>
                    <div className="db-table-wrap">
                        <table className="db-table">
                            <thead><tr><th>Component</th><th>Status</th><th>Variants</th></tr></thead>
                            <tbody>
                                {components.map((c, i) => (
                                    <tr key={i}>
                                        <td><strong>{c.name}</strong></td>
                                        <td><span className={`badge status-${c.status}`}>{c.status}</span></td>
                                        <td>{c.variants}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            );
            case 'design': return (
                <div>
                    <div className="db-page-header"><h1 className="db-page-title">Design System Preview</h1></div>
                    <div className="db-card" style={{ marginBottom: 20 }}>
                        <h3 className="db-card-title">Design Tokens</h3>
                        <div className="db-list">
                            {tokens.map((t, i) => (
                                <div key={i} className="db-token-row">
                                    <code className="db-token-name">{t.name}</code>
                                    <div className="db-token-val">{t.type === 'color' && <span className="db-token-swatch" style={{ background: t.value }} />} {t.value}</div>
                                    <span className="badge tag-general">{t.type}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="db-card">
                        <h3 className="db-card-title">Button Variants</h3>
                        <div className="db-design-preview">
                            <button className="btn btn-primary">Primary</button>
                            <button className="btn btn-outline">Outline</button>
                            <button className="btn btn-ghost">Ghost</button>
                            <button className="btn btn-primary btn-sm">Small</button>
                            <button className="btn btn-primary btn-lg">Large</button>
                        </div>
                    </div>
                </div>
            );
            default: return null;
        }
    };

    return (
        <DashboardShell navItems={navItems} activeTab={activeTab} onTabChange={setActiveTab} roleLabel="Frontend Lead" roleColor="#10b981">
            {renderContent()}
        </DashboardShell>
    );
}

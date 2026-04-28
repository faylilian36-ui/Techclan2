import { useState } from 'react';
import { LayoutDashboard, FileText, DollarSign, Clock } from 'lucide-react';
import DashboardShell from './DashboardShell';
import './Dashboard.css';

const navItems = [
    { icon: <LayoutDashboard size={18} />, label: 'Overview', id: 'overview' },
    { icon: <FileText size={18} />, label: 'Meeting Minutes', id: 'minutes' },
    { icon: <DollarSign size={18} />, label: 'Revenue', id: 'revenue' },
    { icon: <Clock size={18} />, label: 'Activity Log', id: 'logs' },
];

const minutes = [
    { date: '2026-04-25', topic: 'Sprint Planning Q2', attendees: 12, status: 'Published' },
    { date: '2026-04-18', topic: 'Supabase Migration Review', attendees: 8, status: 'Published' },
    { date: '2026-04-11', topic: 'Frontend Design Review', attendees: 6, status: 'Draft' },
    { date: '2026-04-04', topic: 'Founding Team Standup', attendees: 3, status: 'Published' },
];

const revenueData = [
    { source: 'Hackathon Prize', amount: 'KES 15,000', date: '2026-03-20' },
    { source: 'Sponsorship (TechCorp)', amount: 'KES 30,000', date: '2026-04-01' },
    { source: 'Workshop Fees', amount: 'KES 8,500', date: '2026-04-10' },
];

const logs = [
    '2026-04-28 09:12 — Gregory posted an announcement',
    '2026-04-27 14:30 — Ian updated task: "RBAC Setup"',
    '2026-04-26 11:05 — Joseph completed "Design System v2"',
    '2026-04-25 08:55 — Repository push by Caleb (feat/dashboard)',
    '2026-04-24 16:00 — Sprint meeting notes uploaded by Annie',
];

export default function SecretaryDashboard() {
    const [activeTab, setActiveTab] = useState('overview');
    const [uploadText, setUploadText] = useState('');
    const [uploaded, setUploaded] = useState(false);

    const renderContent = () => {
        switch (activeTab) {
            case 'overview': return (
                <div>
                    <div className="db-page-header">
                        <h1 className="db-page-title">Secretary Dashboard</h1>
                        <p className="db-page-sub">Manage records, meeting minutes, and activity logs.</p>
                    </div>
                    <div className="db-stats-row">
                        {[
                            { label: 'Meetings Logged', value: minutes.length, color: '#ec4899', icon: '📋' },
                            { label: 'Total Revenue', value: 'KES 53.5K', color: '#10b981', icon: '💰' },
                            { label: 'Log Entries', value: logs.length, color: '#0ea5e9', icon: '🕐' },
                            { label: 'Drafts', value: '1', color: '#f59e0b', icon: '✏️' },
                        ].map((s, i) => (
                            <div className="db-stat-card" key={i} style={{ borderTopColor: s.color }}>
                                <div className="db-stat-icon">{s.icon}</div>
                                <div className="db-stat-value" style={{ color: s.color }}>{s.value}</div>
                                <div className="db-stat-label">{s.label}</div>
                            </div>
                        ))}
                    </div>
                    <div className="db-card" style={{ marginTop: 20 }}>
                        <h3 className="db-card-title">Upload Meeting Notes (UI Demo)</h3>
                        <div className="db-input-row">
                            <input className="db-input" placeholder="Notes title or content…" value={uploadText} onChange={e => { setUploadText(e.target.value); setUploaded(false); }} />
                            <button className="btn btn-primary btn-sm" onClick={() => { if (uploadText) setUploaded(true); }}>Upload</button>
                        </div>
                        {uploaded && <div className="db-success">✅ Notes uploaded successfully!</div>}
                    </div>
                </div>
            );
            case 'minutes': return (
                <div>
                    <div className="db-page-header"><h1 className="db-page-title">Meeting Minutes</h1></div>
                    <div className="db-table-wrap">
                        <table className="db-table">
                            <thead><tr><th>Date</th><th>Topic</th><th>Attendees</th><th>Status</th></tr></thead>
                            <tbody>
                                {minutes.map((m, i) => (
                                    <tr key={i}>
                                        <td>{m.date}</td>
                                        <td><strong>{m.topic}</strong></td>
                                        <td>{m.attendees}</td>
                                        <td><span className={`badge ${m.status === 'Published' ? 'tag-general' : 'tag-event'}`}>{m.status}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            );
            case 'revenue': return (
                <div>
                    <div className="db-page-header"><h1 className="db-page-title">Revenue Overview</h1></div>
                    <div className="db-table-wrap">
                        <table className="db-table">
                            <thead><tr><th>Source</th><th>Amount</th><th>Date</th></tr></thead>
                            <tbody>
                                {revenueData.map((r, i) => (
                                    <tr key={i}><td><strong>{r.source}</strong></td><td style={{ color: 'var(--success)', fontWeight: 700 }}>{r.amount}</td><td>{r.date}</td></tr>
                                ))}
                                <tr style={{ borderTop: '2px solid var(--border)' }}><td><strong>Total</strong></td><td style={{ color: 'var(--success)', fontWeight: 800 }}>KES 53,500</td><td>—</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            );
            case 'logs': return (
                <div>
                    <div className="db-page-header"><h1 className="db-page-title">Activity Log</h1></div>
                    <div className="db-card">
                        <div className="db-list">
                            {logs.map((l, i) => (
                                <div key={i} className="db-list-item">
                                    <div className="db-log-dot" />
                                    <div className="db-list-body"><div className="db-list-title">{l}</div></div>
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
        <DashboardShell navItems={navItems} activeTab={activeTab} onTabChange={setActiveTab} roleLabel="Secretary" roleColor="#ec4899">
            {renderContent()}
        </DashboardShell>
    );
}

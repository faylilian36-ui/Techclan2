import { useState } from 'react';
import {
    LayoutDashboard, Megaphone, Target, Users, Bug, BarChart2, Lightbulb
} from 'lucide-react';
import DashboardShell from './DashboardShell';
import { announcements } from '../data/announcements';
import { tasks } from '../data/tasks';
import { teamMembers } from '../data/users';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import './Dashboard.css';

const activityData = [
    { day: 'Mon', tasks: 4 }, { day: 'Tue', tasks: 7 }, { day: 'Wed', tasks: 5 },
    { day: 'Thu', tasks: 9 }, { day: 'Fri', tasks: 6 }, { day: 'Sat', tasks: 3 }, { day: 'Sun', tasks: 2 },
];

const navItems = [
    { icon: <LayoutDashboard size={18} />, label: 'Overview', id: 'overview' },
    { icon: <Megaphone size={18} />, label: 'Announcements', id: 'announcements' },
    { icon: <Target size={18} />, label: 'Milestones', id: 'milestones' },
    { icon: <Users size={18} />, label: 'Team', id: 'team' },
    { icon: <Bug size={18} />, label: 'Issues', id: 'issues' },
    { icon: <BarChart2 size={18} />, label: 'Analytics', id: 'analytics' },
];

export default function FounderDashboard() {
    const [activeTab, setActiveTab] = useState('overview');
    const [newAnnouncement, setNewAnnouncement] = useState('');
    const [localAnnouncements, setLocalAnnouncements] = useState(announcements);

    const postAnnouncement = () => {
        if (!newAnnouncement.trim()) return;
        setLocalAnnouncements(prev => [{
            id: `a${Date.now()}`, title: newAnnouncement, content: 'Posted just now.',
            created_by: 'Gregory Steve', created_at: new Date().toISOString().split('T')[0], tag: 'general'
        }, ...prev]);
        setNewAnnouncement('');
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'overview': return (
                <div>
                    <div className="db-page-header">
                        <h1 className="db-page-title">Founder Dashboard</h1>
                        <p className="db-page-sub">Welcome back, Gregory. Here's what's happening across TechClan.</p>
                    </div>
                    <div className="db-stats-row">
                        {[
                            { label: 'Team Members', value: '15', color: '#4f46e5', icon: '👥' },
                            { label: 'Active Tasks', value: tasks.filter(t => t.status === 'in-progress').length, color: '#0ea5e9', icon: '⚡' },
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
                    {/* Quick Ann */}
                    <div className="db-card db-quick-post">
                        <h3 className="db-card-title"><Megaphone size={16} /> Post Announcement</h3>
                        <div className="db-input-row">
                            <input className="db-input" placeholder="Write an announcement…" value={newAnnouncement} onChange={e => setNewAnnouncement(e.target.value)} onKeyDown={e => e.key === 'Enter' && postAnnouncement()} />
                            <button className="btn btn-primary btn-sm" onClick={postAnnouncement}>Post</button>
                        </div>
                    </div>
                    {/* Recent announcements */}
                    <div className="db-card" style={{ marginTop: 20 }}>
                        <h3 className="db-card-title">Recent Announcements</h3>
                        <div className="db-list">
                            {localAnnouncements.slice(0, 3).map(a => (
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
                    <div className="db-ai-insight"><Lightbulb size={16} /> <strong>AI Insight:</strong> Frontend team is most active this week with 7 tasks in progress.</div>
                </div>
            );
            case 'announcements': return (
                <div>
                    <div className="db-page-header">
                        <h1 className="db-page-title">Announcements</h1>
                    </div>
                    <div className="db-card db-quick-post">
                        <div className="db-input-row">
                            <input className="db-input" placeholder="Write a new announcement…" value={newAnnouncement} onChange={e => setNewAnnouncement(e.target.value)} />
                            <button className="btn btn-primary btn-sm" onClick={postAnnouncement}>Post</button>
                        </div>
                    </div>
                    <div className="db-list" style={{ marginTop: 16 }}>
                        {localAnnouncements.map(a => (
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
                </div>
            );
            case 'milestones': return (
                <div>
                    <div className="db-page-header"><h1 className="db-page-title">Milestones</h1></div>
                    <div className="db-milestones">
                        {[
                            { title: 'Phase 1: Core Platform', done: true, date: '2026-03-01' },
                            { title: 'Phase 2: Role Dashboards', done: true, date: '2026-04-15' },
                            { title: 'Phase 3: Supabase Integration', done: false, date: '2026-05-30' },
                            { title: 'Phase 4: AI Assistant Live', done: false, date: '2026-06-20' },
                            { title: 'Phase 5: Public Launch', done: false, date: '2026-07-01' },
                        ].map((m, i) => (
                            <div key={i} className={`db-milestone ${m.done ? 'db-milestone--done' : ''}`}>
                                <div className="db-milestone-dot">{m.done ? '✓' : i + 1}</div>
                                <div>
                                    <div className="db-milestone-title">{m.title}</div>
                                    <div className="db-milestone-date">{m.date}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            );
            case 'team': return (
                <div>
                    <div className="db-page-header"><h1 className="db-page-title">Team Activity</h1></div>
                    <div className="db-table-wrap">
                        <table className="db-table">
                            <thead><tr><th>Member</th><th>Role</th><th>Tasks Done</th><th>In Progress</th></tr></thead>
                            <tbody>
                                {teamMembers.map(m => {
                                    const done = tasks.filter(t => t.assigned_to === m.name && t.status === 'done').length;
                                    const ip = tasks.filter(t => t.assigned_to === m.name && t.status === 'in-progress').length;
                                    return (
                                        <tr key={m.id}>
                                            <td><div className="db-table-member"><img src={m.avatar_url} className="db-table-avatar" alt={m.name} />{m.name}</div></td>
                                            <td><span className={`badge role-${m.role}`}>{m.title}</span></td>
                                            <td><strong style={{ color: 'var(--success)' }}>{done}</strong></td>
                                            <td><strong style={{ color: 'var(--info)' }}>{ip}</strong></td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            );
            case 'issues': return (
                <div>
                    <div className="db-page-header"><h1 className="db-page-title">Issue Tracker</h1></div>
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
            case 'analytics': return (
                <div>
                    <div className="db-page-header"><h1 className="db-page-title">Analytics</h1></div>
                    <div className="db-card" style={{ marginBottom: 20 }}>
                        <h3 className="db-card-title">Weekly Task Activity</h3>
                        <ResponsiveContainer width="100%" height={220}>
                            <BarChart data={activityData} barSize={28}>
                                <XAxis dataKey="day" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                                <Tooltip cursor={{ fill: 'var(--accent-light)' }} contentStyle={{ border: '1px solid var(--border)', borderRadius: 10, fontSize: 12 }} />
                                <Bar dataKey="tasks" radius={[6, 6, 0, 0]}>
                                    {activityData.map((_, i) => <Cell key={i} fill={i === 3 ? 'var(--accent)' : '#c7d2fe'} />)}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="db-stats-row">
                        {[
                            { label: 'Task Completion Rate', value: '73%' },
                            { label: 'Avg Tasks / Member', value: '2.1' },
                            { label: 'Blockers This Week', value: '1' },
                            { label: 'Open Issues', value: tasks.filter(t => t.status !== 'done').length },
                        ].map((s, i) => (
                            <div className="db-stat-card" key={i} style={{ borderTopColor: 'var(--accent)' }}>
                                <div className="db-stat-value" style={{ color: 'var(--accent)' }}>{s.value}</div>
                                <div className="db-stat-label">{s.label}</div>
                            </div>
                        ))}
                    </div>
                    <div className="db-ai-insight"><Lightbulb size={16} /> <strong>AI Insight:</strong> Thursday is TechClan's most productive day — 9 tasks completed on average.</div>
                </div>
            );
            default: return null;
        }
    };

    return (
        <DashboardShell navItems={navItems} activeTab={activeTab} onTabChange={setActiveTab} roleLabel="Founder" roleColor="#7c3aed">
            {renderContent()}
        </DashboardShell>
    );
}

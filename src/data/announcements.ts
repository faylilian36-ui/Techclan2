export interface Announcement {
    id: string;
    title: string;
    content: string;
    created_by: string;
    created_at: string;
    tag: 'general' | 'milestone' | 'event' | 'urgent';
}

export const announcements: Announcement[] = [
    {
        id: 'a1',
        title: 'TechClan v1.0 Launch 🚀',
        content: 'We are officially launching the TechClan platform today! This marks a huge milestone for our community. Every member has played a role — thank you all for your hard work and dedication.',
        created_by: 'Gregory Steve',
        created_at: '2026-04-28',
        tag: 'milestone',
    },
    {
        id: 'a2',
        title: 'Weekly Standup — Friday 3PM',
        content: 'Reminder that our weekly standup is scheduled for Friday at 3PM in the Tech Lab. All leads are required to present their team\'s progress this sprint.',
        created_by: 'Lenox',
        created_at: '2026-04-26',
        tag: 'event',
    },
    {
        id: 'a3',
        title: 'Supabase Integration Sprint Begins',
        content: 'Backend team: the Supabase integration sprint officially starts Monday. Ian will share the schema and environment variables in the group chat.',
        created_by: 'Gregory Steve',
        created_at: '2026-04-24',
        tag: 'general',
    },
    {
        id: 'a4',
        title: 'New Frontend Guidelines Published',
        content: 'Joseph has published the updated frontend component guidelines. All frontend devs must review before starting new components. Check the design system docs.',
        created_by: 'Joseph',
        created_at: '2026-04-22',
        tag: 'general',
    },
    {
        id: 'a5',
        title: '⚠️ Production Deployment Freeze',
        content: 'No deployments to production until further notice. We are resolving a critical database migration issue. Only hotfixes authorized by Ian will be allowed.',
        created_by: 'Ian',
        created_at: '2026-04-20',
        tag: 'urgent',
    },
];

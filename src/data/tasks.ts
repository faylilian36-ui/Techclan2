export interface Task {
    id: string;
    title: string;
    assigned_to: string;
    role: string;
    status: 'todo' | 'in-progress' | 'done' | 'blocked';
    priority: 'low' | 'medium' | 'high';
    created_at: string;
}

export const tasks: Task[] = [
    { id: 't1', title: 'Set up Supabase project', assigned_to: 'Ian', role: 'backend-lead', status: 'done', priority: 'high', created_at: '2026-04-01' },
    { id: 't2', title: 'Design landing page wireframes', assigned_to: 'Joseph', role: 'frontend-lead', status: 'done', priority: 'high', created_at: '2026-04-02' },
    { id: 't3', title: 'Build authentication flow', assigned_to: 'Cyprian', role: 'backend-dev', status: 'in-progress', priority: 'high', created_at: '2026-04-05' },
    { id: 't4', title: 'Implement dashboard routing', assigned_to: 'Caleb', role: 'frontend-dev', status: 'in-progress', priority: 'medium', created_at: '2026-04-06' },
    { id: 't5', title: 'Design team card components', assigned_to: 'Chloe', role: 'frontend-dev', status: 'done', priority: 'medium', created_at: '2026-04-07' },
    { id: 't6', title: 'Create API endpoints for tasks', assigned_to: 'Charles', role: 'backend-dev', status: 'in-progress', priority: 'high', created_at: '2026-04-08' },
    { id: 't7', title: 'Set up CI/CD pipeline', assigned_to: 'Warren', role: 'backend-dev', status: 'todo', priority: 'medium', created_at: '2026-04-09' },
    { id: 't8', title: 'Mobile responsiveness audit', assigned_to: 'Lane', role: 'frontend-dev', status: 'todo', priority: 'medium', created_at: '2026-04-10' },
    { id: 't9', title: 'Write meeting minutes template', assigned_to: 'Annie', role: 'secretary', status: 'done', priority: 'low', created_at: '2026-04-03' },
    { id: 't10', title: 'Implement real-time notifications', assigned_to: 'Cacciatore', role: 'backend-dev', status: 'todo', priority: 'high', created_at: '2026-04-11' },
    { id: 't11', title: 'Create media kit assets', assigned_to: 'Innocent', role: 'media', status: 'in-progress', priority: 'low', created_at: '2026-04-12' },
    { id: 't12', title: 'Refactor component library', assigned_to: 'Sandie', role: 'frontend-dev', status: 'todo', priority: 'low', created_at: '2026-04-13' },
    { id: 't13', title: 'Database schema optimization', assigned_to: 'Cynthia', role: 'backend-dev', status: 'blocked', priority: 'high', created_at: '2026-04-14' },
    { id: 't14', title: 'Implement role-based access control', assigned_to: 'Ian', role: 'backend-lead', status: 'in-progress', priority: 'high', created_at: '2026-04-15' },
    { id: 't15', title: 'Launch social media campaign', assigned_to: 'Innocent', role: 'media', status: 'todo', priority: 'medium', created_at: '2026-04-16' },
];

export const CONFIG = Object.freeze({
  API_BASE: '',
  SUPABASE_URL: '',
  SUPABASE_ANON_KEY: '',
  SUPABASE_TABLES: Object.freeze({
    users: 'app_users',
    news: 'news',
    claims: 'claims',
    proposals: 'proposals',
    meetings: 'meetings',
    meetingNotes: 'meeting_notes',
    docs: 'docs',
    salaryPeriods: 'salary_periods',
    notifications: 'notifications'
  }),
  SUPABASE_RPC: Object.freeze({
    login: 'login_user',
    register: 'register_user'
  })
});

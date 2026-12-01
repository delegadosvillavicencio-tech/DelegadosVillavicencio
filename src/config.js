export const CONFIG = Object.freeze({
  API_BASE: '',
  SUPABASE_URL: 'https://amdbfjbizavliiatvpnw.supabase.co',
  SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_BO861GRlKmlZRLsWlPjDUQ_2f2qeL-c',
  SUPABASE_AUTH_DOMAIN: 'delegados.local',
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
    register: 'register_user',
    cancelRegistration: 'cancel_user_registration',
    deleteUser: 'delete_app_user'
  })
});

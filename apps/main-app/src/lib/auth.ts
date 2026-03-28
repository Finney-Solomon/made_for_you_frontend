// export const ROLE_REDIRECTS = {
//   customer: 'http://app.madeforyou.local',
//   creator: 'http://dashboard.madeforyou.local',
//   super_admin: 'http://admin.madeforyou.local'
// };
export const ROLE_REDIRECTS = {
  customer: 'http://localhost:3000',
  creator: 'http://localhost:3001',
  super_admin: 'http://localhost:3003',
};

export const redirectByRole = (roles: string[]) => {
  if (roles.includes('super_admin')) {
    const win = window.open(ROLE_REDIRECTS.super_admin, '_blank');
    if (!win) return false;
    window.location.href = '/marketplace'; // Let admin also fall back into marketplace on their main tab
    return true;
  }

  if (roles.includes('creator')) {
    const win = window.open(ROLE_REDIRECTS.creator, '_blank');
    if (!win) return false;
    window.location.href = '/marketplace'; // Main tab fallback 
    return true;
  }

  window.location.href = '/marketplace';
  return true;
};

export const hasRole = (roles: string[] = [], role: string) => roles.includes(role);
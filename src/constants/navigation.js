export const PUBLIC_NAV_LINKS = [
  { label: 'Home', hash: '#home', route: '/' },
  { label: 'Features', hash: '#features', route: '/' },
  { label: 'Dashboard', hash: '#dashboard', route: '/' },
  { label: 'About', hash: '#about', route: '/' },
  { label: 'Contact', hash: '#contact', route: '/contact' },
];

export const SIDEBAR_PRIMARY_NAV = [
  { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'Students', path: '/students', icon: 'Users' },
  { label: 'Attendance', path: '/attendance', icon: 'CalendarCheck' },
  { label: 'Courses', path: '/courses', icon: 'BookOpen' },
  { label: 'Faculty', path: '/faculty', icon: 'GraduationCap' },
  { label: 'Examinations', path: '/examinations', icon: 'FileCheck2' },
  { label: 'Analytics', path: '/analytics', icon: 'LineChart' },
  { label: 'Practicum 2', path: '/practicum-2', icon: 'Layers' },
];

export const SIDEBAR_ACCOUNT_NAV = [
  { label: 'Settings', path: '/settings', icon: 'Settings' },
  { label: 'Profile', path: '/profile', icon: 'UserCheck' },
];

export const FOOTER_GROUPS = [
  {
    heading: 'Platform',
    links: [
      { label: 'Dashboard', to: '/dashboard' },
      { label: 'Students', to: '/students' },
      { label: 'Attendance', to: '/attendance' },
      { label: 'Examinations', to: '/examinations' },
    ],
  },
  {
    heading: 'Academics',
    links: [
      { label: 'Courses', to: '/courses' },
      { label: 'Faculty', to: '/faculty' },
      { label: 'Analytics', to: '/analytics' },
      { label: 'Settings', to: '/settings' },
    ],
  },
  {
    heading: 'Institution',
    links: [
      { label: 'Overview', to: '/#about' },
      { label: 'Features', to: '/#features' },
      { label: 'Profile', to: '/profile' },
      { label: 'Contact', to: '/contact' },
    ],
  },
];

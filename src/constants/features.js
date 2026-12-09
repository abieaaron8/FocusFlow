export const PLATFORM_FEATURES = [
  {
    id: 'student-management',
    title: 'Student Management',
    description:
      'Maintain verified enrollment profiles, advising notes, and academic transcripts in one structured directory.',
    icon: 'Users',
    route: '/students',
    tag: 'Directory',
  },
  {
    id: 'attendance',
    title: 'Attendance',
    description:
      'Capture daily lecture and lab participation with instant cohort averages and quiet absence alerts.',
    icon: 'CalendarCheck',
    route: '/attendance',
    tag: 'Daily Sync',
  },
  {
    id: 'examinations',
    title: 'Examinations',
    description:
      'Coordinate exam rooms, invigilation schedules, moderated grade entry, and timely result publication.',
    icon: 'FileCheck2',
    route: '/examinations',
    tag: 'Assessment',
  },
  {
    id: 'course-registration',
    title: 'Course Registration',
    description:
      'Manage prerequisite checks, section seat limits, and add-drop windows without enrollment bottlenecks.',
    icon: 'BookOpen',
    route: '/courses',
    tag: 'Enrollment',
  },
  {
    id: 'analytics',
    title: 'Analytics',
    description:
      'Monitor cohort retention, department attendance trends, and grading distributions with clear visual reports.',
    icon: 'LineChart',
    route: '/analytics',
    tag: 'Insights',
  },
  {
    id: 'faculty',
    title: 'Faculty',
    description:
      'Balance teaching loads, office hours, and thesis supervision across every academic department.',
    icon: 'GraduationCap',
    route: '/faculty',
    tag: 'Workload',
  },
  {
    id: 'notifications',
    title: 'Notifications',
    description:
      'Deliver targeted campus circulars, grade release notices, and deadline reminders cleanly.',
    icon: 'Bell',
    route: '/settings',
    tag: 'Broadcast',
  },
  {
    id: 'certificates',
    title: 'Certificates',
    description:
      'Generate verifiable digital transcripts, enrollment letters, and degree completion records.',
    icon: 'Award',
    route: '/students',
    tag: 'Credentials',
  },
  {
    id: 'fee-management',
    title: 'Fee Management',
    description:
      'Track semester tuition billing, scholarship waivers, and clearance statuses alongside registration.',
    icon: 'Receipt',
    route: '/settings',
    tag: 'Bursar',
  },
  {
    id: 'timetable',
    title: 'Timetable',
    description:
      'Build conflict-free lecture room allocations and lab blocks synchronized with faculty calendars.',
    icon: 'Clock',
    route: '/courses',
    tag: 'Scheduling',
  },
];

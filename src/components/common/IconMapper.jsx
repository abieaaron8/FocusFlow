import {
  Users,
  CalendarCheck,
  FileCheck2,
  BookOpen,
  LineChart,
  GraduationCap,
  Bell,
  Award,
  Receipt,
  Clock,
  LayoutDashboard,
  Settings,
  UserCheck,
  Sparkles,
  Layers,
} from 'lucide-react';

const ICON_REGISTRY = {
  Users,
  CalendarCheck,
  FileCheck2,
  BookOpen,
  LineChart,
  GraduationCap,
  Bell,
  Award,
  Receipt,
  Clock,
  LayoutDashboard,
  Settings,
  UserCheck,
  Sparkles,
  Layers,
};

export function IconMapper({ name, size = 19, className = '', strokeWidth = 1.65 }) {
  const IconComponent = ICON_REGISTRY[name] || Sparkles;
  return (
    <IconComponent
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden="true"
    />
  );
}

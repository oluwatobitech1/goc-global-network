/**
 * Icon registry. Content refers to icons by name, so siteContent.js stays plain data.
 * To use another Lucide icon, import it here and add it to `registry`.
 *
 * Usage: <Icon name="Building2" size={24} strokeWidth={1.5} />
 */
import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Circle,
  Compass,
  Globe2,
  GraduationCap,
  HardHat,
  Heart,
  HeartHandshake,
  Lightbulb,
  Megaphone,
  Network,
  ShieldCheck,
  Sprout,
  TrendingUp,
  Users,
} from 'lucide-react';

const registry = {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Compass,
  Globe2,
  GraduationCap,
  HardHat,
  Heart,
  HeartHandshake,
  Lightbulb,
  Megaphone,
  Network,
  ShieldCheck,
  Sprout,
  TrendingUp,
  Users,
};

export default function Icon({ name, ...props }) {
  const Component = registry[name] ?? Circle;
  return <Component aria-hidden="true" {...props} />;
}

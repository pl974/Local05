import React from 'react';
import {
  Laptop,
  Box,
  Printer,
  Shirt,
  Star,
  Wifi,
  Coffee,
  Clock,
  Users,
  Zap,
  Palette,
  ArrowRight,
  Menu,
  X,
  ChevronDown,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Check,
  Rocket,
  Play,
  ArrowUp,
  GraduationCap,
  Music,
  Car,
  Puzzle,
  FileText,
  Loader2,
  Download,
  Info,
  ShieldCheck
} from 'lucide-react';

const icons = {
  laptop: Laptop,
  cube: Box,
  printer: Printer,
  shirt: Shirt,
  star: Star,
  wifi: Wifi,
  coffee: Coffee,
  clock: Clock,
  users: Users,
  zap: Zap,
  palette: Palette,
  'arrow-right': ArrowRight,
  menu: Menu,
  x: X,
  'chevron-down': ChevronDown,
  mail: Mail,
  phone: Phone,
  'map-pin': MapPin,
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
  check: Check,
  rocket: Rocket,
  play: Play,
  'arrow-up': ArrowUp,
  'graduation-cap': GraduationCap,
  music: Music,
  car: Car,
  'puzzle-piece': Puzzle,
  'file-text': FileText,
  'loader-2': Loader2,
  download: Download,
  info: Info,
  'shield-check': ShieldCheck,
};

interface IconProps {
  name: keyof typeof icons;
  className?: string;
  size?: number;
}

export const Icon: React.FC<IconProps> = ({
  name,
  className = '',
  size = 24
}) => {
  const IconComponent = icons[name];

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }

  return (
    <IconComponent
      size={size}
      className={className}
    />
  );
};
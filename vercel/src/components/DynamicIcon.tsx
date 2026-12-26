import React from 'react';
import {
  Boxes,
  Briefcase,
  Code,
  Code2,
  Cpu,
  ExternalLink,
  Flame,
  FolderGit2,
  GitBranch,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Microchip,
  Send,
  Sparkles,
  Target,
  Terminal,
  Trophy,
  User,
  Video,
  Wrench,
  Zap,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ElementType> = {
  Boxes,
  Briefcase,
  Code,
  Code2,
  Cpu,
  ExternalLink,
  Flame,
  FolderGit2,
  GitBranch,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Microchip,
  Send,
  Sparkles,
  Target,
  Terminal,
  Trophy,
  User,
  Video,
  Wrench,
  Zap,
};

interface DynamicIconProps {
  name: string;
  className?: string;
  size?: number;
}

export const DynamicIcon: React.FC<DynamicIconProps> = ({
  name,
  className = 'w-4 h-4',
  size,
}) => {
  const IconComponent = ICON_MAP[name] || Sparkles;
  return <IconComponent className={className} size={size} />;
};

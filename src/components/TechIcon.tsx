import {
  BarChart3,
  Braces,
  Cloud,
  Code2,
  Cpu,
  Database,
  Eye,
  FileSpreadsheet,
  GitBranch,
  Github,
  Globe,
  Hand,
  Layers,
  LayoutGrid,
  LayoutTemplate,
  MonitorSmartphone,
  MousePointerClick,
  Radio,
  Server,
  ShoppingBag,
  Triangle,
  Webhook,
  Workflow,
} from 'lucide-react';

interface TechIconProps {
  iconKey: string;
  className?: string;
}

export function TechIcon({ iconKey, className = 'h-4 w-4' }: TechIconProps) {
  switch (iconKey) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 3c-3.5 0-4 1.5-4 3v2h5v1H6.5C4.5 9 3 10.5 3 13s1.5 4 3.5 4H8v-2.2C8 12.6 9.6 11 11.8 11H15c1.7 0 3-1.3 3-3V6c0-1.5-1.5-3-6-3Z" />
          <path d="M12 21c3.5 0 4-1.5 4-3v-2h-5v-1h6.5c2 0 3.5-1.5 3.5-4s-1.5-4-3.5-4H16v2.2c0 2.2-1.6 3.8-3.8 3.8H9c-1.7 0-3 1.3-3 3v2c0 1.5 1.5 3 6 3Z" />
          <circle cx="10.2" cy="5.8" r="0.65" fill="currentColor" />
          <circle cx="13.8" cy="18.2" r="0.65" fill="currentColor" />
        </svg>
      );
    case 'javascript':
      return <Braces className={className} aria-hidden="true" />;
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M7.5 10.5h5M10 10.5V17" />
          <path d="M16.8 11.3c-.6-.6-1.4-.9-2.1-.6-.8.3-.9 1.4-.1 1.9l1.3.7c.9.5.9 1.8 0 2.4-.8.6-2 .5-2.7-.2" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="1.8" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'node':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8Z" />
          <path d="M9.5 14.5v-5l5 5v-5" />
        </svg>
      );
    case 'html':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="m4 3 1.5 16L12 21l6.5-2L20 3H4Z" />
          <path d="M16 8H8.4l.3 3.5h6.9l-.5 4.8-3.1.9-3.1-.9-.2-2" />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="m4 3 1.5 16L12 21l6.5-2L20 3H4Z" />
          <path d="M8 8h8l-.5 3.5H9.5m6 0-.5 4.8-3 .9-3-.9-.2-2" />
        </svg>
      );
    case 'database':
      return <Database className={className} aria-hidden="true" />;
    case 'server':
      return <Server className={className} aria-hidden="true" />;
    case 'chart':
      return <BarChart3 className={className} aria-hidden="true" />;
    case 'sheet':
      return <FileSpreadsheet className={className} aria-hidden="true" />;
    case 'responsive':
      return <MonitorSmartphone className={className} aria-hidden="true" />;
    case 'api':
      return <Webhook className={className} aria-hidden="true" />;
    case 'socket':
      return <Radio className={className} aria-hidden="true" />;
    case 'eye':
      return <Eye className={className} aria-hidden="true" />;
    case 'hand':
      return <Hand className={className} aria-hidden="true" />;
    case 'mouse':
      return <MousePointerClick className={className} aria-hidden="true" />;
    case 'globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'layout':
      return <LayoutTemplate className={className} aria-hidden="true" />;
    case 'bag':
      return <ShoppingBag className={className} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={className} aria-hidden="true" />;
    case 'github':
      return <Github className={className} aria-hidden="true" />;
    case 'code':
      return <Code2 className={className} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={className} aria-hidden="true" />;
    case 'triangle':
      return <Triangle className={className} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'workflow':
      return <Workflow className={className} aria-hidden="true" />;
    case 'grid':
      return <LayoutGrid className={className} aria-hidden="true" />;
    default:
      return <Code2 className={className} aria-hidden="true" />;
  }
}

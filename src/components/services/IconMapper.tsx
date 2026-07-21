import {
  Globe,
  Database,
  Link,
  Cloud,
  Wallet,
  Server,
  Zap,
  Monitor,
  Blocks,
  ShieldCheck,
  Workflow,
  Building2,
  Cpu,
  Code2,
  Settings2,
  BarChart3,
  Lock,
} from "lucide-react";

interface Props {
  icon: string;
}

const icons = {
  globe: Globe,
  database: Database,
  link: Link,
  api: Blocks,
  cloud: Cloud,
  wallet: Wallet,
  server: Server,
  zap: Zap,
  monitor: Monitor,

  // Enterprise
  shield: ShieldCheck,
  workflow: Workflow,
  building: Building2,
  cpu: Cpu,
  code: Code2,
  settings: Settings2,
  analytics: BarChart3,
  lock: Lock,
};

export default function IconMapper({ icon }: Props) {
  const Icon = icons[icon as keyof typeof icons] ?? Globe;

  return (
    <Icon
      size={38}
      strokeWidth={2.2}
    />
  );
}
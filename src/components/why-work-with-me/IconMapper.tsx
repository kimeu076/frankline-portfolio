import {
  Building2,
  Database,
  ShieldCheck,
  Network,
  Zap,
  Server,
  MonitorSmartphone,
  Lightbulb,
  Code2,
  CircleCheckBig,
  BriefcaseBusiness,
  Cpu,
  Workflow,
  Lock,
} from "lucide-react";

interface Props {
  icon: string;
}

const icons = {
  building: Building2,
  database: Database,
  shield: ShieldCheck,
  network: Network,
  zap: Zap,
  server: Server,
  monitor: MonitorSmartphone,
  lightbulb: Lightbulb,
  code: Code2,
  check: CircleCheckBig,

  // Additional icons for future use
  briefcase: BriefcaseBusiness,
  cpu: Cpu,
  workflow: Workflow,
  lock: Lock,
};

export default function IconMapper({ icon }: Props) {
  const Icon = icons[icon as keyof typeof icons] ?? Code2;

  return <Icon size={40} strokeWidth={2.2} />;
}
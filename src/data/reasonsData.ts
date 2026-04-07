import { Users, Wifi, Shield, Network } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface Reason {
  id?: string;
  icon: string;
  title: string;
  description: string;
  order: number;
}

export const iconMap: Record<string, LucideIcon> = {
  Users,
  Wifi,
  Shield,
  Network,
};

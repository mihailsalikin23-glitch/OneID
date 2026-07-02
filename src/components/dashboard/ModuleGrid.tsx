import {
  Globe2,
  KeyRound,
  Archive,
  Phone,
  Mail,
  ScanFace,
  AppWindow,
  Cloud,
  Store,
} from "lucide-react";
import { ModuleCard } from "./ModuleCard";
import type { OneIDModule } from "@/types";

const modules: OneIDModule[] = [
  {
    id: "vpn",
    title: "VPN",
    description: "Encrypted connection across all your devices.",
    icon: Globe2,
    status: "active",
    metric: "Frankfurt · 12ms",
    accent: "success",
  },
  {
    id: "passwords",
    title: "Passwords",
    description: "128 saved logins, synced and encrypted.",
    icon: KeyRound,
    status: "active",
    metric: "3 weak passwords",
    accent: "warning",
  },
  {
    id: "storage",
    title: "Secure Storage",
    description: "Notes, documents and recovery codes.",
    icon: Archive,
    status: "active",
    metric: "2.1 GB used",
    accent: "primary",
  },
  {
    id: "numbers",
    title: "Virtual Numbers",
    description: "Disposable numbers for verification.",
    icon: Phone,
    status: "inactive",
    metric: "None active",
    accent: "primary",
  },
  {
    id: "emails",
    title: "Virtual Emails",
    description: "Masked inboxes that forward to you.",
    icon: Mail,
    status: "active",
    metric: "4 aliases",
    accent: "primary",
  },
  {
    id: "authenticator",
    title: "Authenticator",
    description: "One-tap codes for every account.",
    icon: ScanFace,
    status: "active",
    metric: "18 codes",
    accent: "success",
  },
  {
    id: "browser-profiles",
    title: "Browser Profiles",
    description: "Isolated identities for sensitive browsing.",
    icon: AppWindow,
    status: "attention",
    metric: "1 needs renewal",
    accent: "warning",
  },
  {
    id: "cloud-storage",
    title: "Cloud Storage",
    description: "Private, end-to-end encrypted backups.",
    icon: Cloud,
    status: "active",
    metric: "48 GB free",
    accent: "primary",
  },
  {
    id: "marketplace",
    title: "Marketplace",
    description: "Extend OneID with premium services.",
    icon: Store,
    status: "active",
    accent: "primary",
  },
];

export function ModuleGrid() {
  return (
    <section className="px-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-base font-semibold">Modules</h2>
        <span className="text-xs text-text-secondary">{modules.length} total</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {modules.map((module, i) => (
          <ModuleCard key={module.id} module={module} index={i} />
        ))}
      </div>
    </section>
  );
}

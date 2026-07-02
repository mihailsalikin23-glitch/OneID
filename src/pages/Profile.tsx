import { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Smartphone,
  Radio,
  Globe,
  Moon,
  CreditCard,
  Settings,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, Avatar, Badge, Switch, Button } from "@/components/ui";
import { useAppStore } from "@/store/useAppStore";

interface SettingRow {
  id: string;
  label: string;
  detail: string;
  icon: typeof Settings;
  kind: "nav" | "toggle";
}

const settingRows: SettingRow[] = [
  { id: "subscription", label: "Subscription", detail: "OneID Pro", icon: Sparkles, kind: "nav" },
  { id: "devices", label: "Devices", detail: "3 connected", icon: Smartphone, kind: "nav" },
  { id: "sessions", label: "Sessions", detail: "2 active", icon: Radio, kind: "nav" },
  { id: "language", label: "Language", detail: "English", icon: Globe, kind: "nav" },
  { id: "theme", label: "Dark appearance", detail: "Always on for OneID", icon: Moon, kind: "toggle" },
  { id: "payments", label: "Payments", detail: "Visa •••• 4242", icon: CreditCard, kind: "nav" },
  { id: "settings", label: "Settings", detail: "Notifications, privacy", icon: Settings, kind: "nav" },
];

export function Profile() {
  const profile = useAppStore((s) => s.profile);
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className="space-y-6">
      <PageHeader title="Profile" />

      <section className="px-5">
        <Card glow="none" className="flex items-center gap-4">
          <Avatar initials={profile.avatarInitials} size="lg" online />
          <div className="min-w-0 flex-1">
            <p className="font-display text-base font-semibold">{profile.name}</p>
            <p className="text-xs text-text-secondary">{profile.handle}</p>
          </div>
          <Badge tone="primary">{profile.plan}</Badge>
        </Card>
      </section>

      <section className="px-5">
        <Card glow="success" className="flex items-center justify-between bg-gradient-to-br from-success/10 to-transparent">
          <div>
            <p className="text-sm font-semibold">Upgrade to OneID Ultra</p>
            <p className="mt-1 text-xs text-text-secondary">Unlock every module, unlimited.</p>
          </div>
          <Button size="sm">Upgrade</Button>
        </Card>
      </section>

      <section className="px-5">
        <Card glow="none" className="divide-y divide-white/5 p-0">
          {settingRows.map((row, i) => (
            <motion.div
              key={row.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.04 * i, duration: 0.35 }}
              className="flex items-center gap-3 px-5 py-4 first:pt-5 last:pb-5"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white/5 text-text-secondary">
                <row.icon className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">{row.label}</p>
                <p className="truncate text-xs text-text-secondary">{row.detail}</p>
              </div>
              {row.kind === "toggle" ? (
                <Switch checked={darkMode} onChange={setDarkMode} label={row.label} />
              ) : (
                <ChevronRight className="h-4 w-4 shrink-0 text-text-secondary" />
              )}
            </motion.div>
          ))}
        </Card>
      </section>

      <section className="px-5">
        <Button variant="ghost" className="w-full justify-center text-danger hover:bg-danger/10 hover:text-danger" icon={<LogOut />}>
          Sign out
        </Button>
      </section>
    </div>
  );
}

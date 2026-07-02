import { motion } from "framer-motion";
import { CheckCircle2, AlertTriangle, XCircle, Globe2, ScanLine } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { StatusRing } from "@/components/dashboard/StatusRing";
import { Card, Switch, Button, Badge } from "@/components/ui";
import { useAppStore } from "@/store/useAppStore";
import type { SecurityCheck } from "@/types";
import { useState } from "react";
import { telegram } from "@/services/telegram";

const checks: SecurityCheck[] = [
  { id: "1", label: "Password strength", status: "warning", detail: "3 passwords need updating" },
  { id: "2", label: "Leak monitor", status: "passed", detail: "No leaked credentials found" },
  { id: "3", label: "Two-factor authentication", status: "warning", detail: "2 accounts missing 2FA" },
  { id: "4", label: "VPN encryption", status: "passed", detail: "Active on all devices" },
  { id: "5", label: "Recent scans", status: "passed", detail: "Last scan 2 minutes ago" },
];

const statusIcon = {
  passed: { icon: CheckCircle2, className: "text-success" },
  warning: { icon: AlertTriangle, className: "text-warning" },
  failed: { icon: XCircle, className: "text-danger" },
};

export function Security() {
  const securityScore = useAppStore((s) => s.securityScore);
  const pushToast = useAppStore((s) => s.pushToast);
  const [vpnEnabled, setVpnEnabled] = useState(true);
  const [scanning, setScanning] = useState(false);

  function runScan() {
    setScanning(true);
    telegram.haptic("medium");
    window.setTimeout(() => {
      setScanning(false);
      pushToast({ title: "Scan complete", description: "No new threats found.", tone: "success" });
      telegram.notify("success");
    }, 1600);
  }

  return (
    <div className="space-y-8">
      <PageHeader title="Security" subtitle="Your protection at a glance" />
      <StatusRing score={securityScore} />

      <section className="px-5">
        <Card glow="none" className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-success/10 text-success">
              <Globe2 className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-medium">VPN Protection</p>
              <p className="text-xs text-text-secondary">Frankfurt, DE · 12ms</p>
            </div>
          </div>
          <Switch checked={vpnEnabled} onChange={setVpnEnabled} label="Toggle VPN" />
        </Card>
      </section>

      <section className="px-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-base font-semibold">Security Checks</h2>
          <Button size="sm" variant="secondary" icon={<ScanLine />} isLoading={scanning} onClick={runScan}>
            {scanning ? "Scanning" : "Run scan"}
          </Button>
        </div>
        <Card glow="none" className="divide-y divide-white/5 p-0">
          {checks.map((check, i) => {
            const { icon: Icon, className } = statusIcon[check.status];
            return (
              <motion.div
                key={check.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i, duration: 0.35 }}
                className="flex items-center gap-3 px-5 py-4 first:pt-5 last:pb-5"
              >
                <Icon className={`h-5 w-5 shrink-0 ${className}`} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{check.label}</p>
                  <p className="truncate text-xs text-text-secondary">{check.detail}</p>
                </div>
                {check.status === "warning" && (
                  <Badge tone="warning" dot>
                    Fix
                  </Badge>
                )}
              </motion.div>
            );
          })}
        </Card>
      </section>
    </div>
  );
}

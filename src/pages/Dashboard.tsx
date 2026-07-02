import { Header } from "@/components/layout/Header";
import { StatusRing } from "@/components/dashboard/StatusRing";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { ModuleGrid } from "@/components/dashboard/ModuleGrid";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { Recommendations } from "@/components/dashboard/Recommendations";
import { useAppStore } from "@/store/useAppStore";

export function Dashboard() {
  const securityScore = useAppStore((s) => s.securityScore);

  return (
    <div className="space-y-8">
      <Header />
      <StatusRing score={securityScore} />
      <QuickActions />
      <ModuleGrid />
      <Recommendations />
      <RecentActivity />
    </div>
  );
}

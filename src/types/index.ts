import type { LucideIcon } from "lucide-react";

export type ModuleId =
  | "vpn"
  | "passwords"
  | "storage"
  | "numbers"
  | "emails"
  | "authenticator"
  | "browser-profiles"
  | "cloud-storage"
  | "marketplace";

export type ModuleStatus = "active" | "attention" | "inactive";

export interface OneIDModule {
  id: ModuleId;
  title: string;
  description: string;
  icon: LucideIcon;
  status: ModuleStatus;
  metric?: string;
  accent: "primary" | "success" | "warning" | "danger";
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  icon: LucideIcon;
  tone: "success" | "warning" | "danger" | "neutral";
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  actionLabel: string;
  icon: LucideIcon;
  priority: "high" | "medium" | "low";
}

export interface MarketplaceProduct {
  id: string;
  name: string;
  category: "VPN" | "Numbers" | "Emails" | "Browser Profiles" | "Cloud Storage" | "Subscriptions";
  price: string;
  billingPeriod: string;
  description: string;
  icon: LucideIcon;
  popular?: boolean;
  accent: "primary" | "success" | "warning";
}

export interface SecurityCheck {
  id: string;
  label: string;
  status: "passed" | "warning" | "failed";
  detail: string;
}

export interface VaultItem {
  id: string;
  label: string;
  type: "password" | "note" | "file" | "recovery-code" | "api-key" | "document";
  updatedAt: string;
  icon: LucideIcon;
}

export interface UserProfile {
  name: string;
  handle: string;
  plan: "Free" | "OneID Pro" | "OneID Ultra";
  avatarInitials: string;
  deviceCount: number;
  sessionCount: number;
}

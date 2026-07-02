import { create } from "zustand";
import type { UserProfile } from "@/types";

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone: "success" | "danger" | "warning" | "neutral";
}

interface AppState {
  profile: UserProfile;
  securityScore: number;
  toasts: ToastMessage[];
  pushToast: (toast: Omit<ToastMessage, "id">) => void;
  dismissToast: (id: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  profile: {
    name: "Alex Carter",
    handle: "@alexcarter",
    plan: "OneID Pro",
    avatarInitials: "AC",
    deviceCount: 3,
    sessionCount: 2,
  },
  securityScore: 98,
  toasts: [],
  pushToast: (toast) =>
    set((state) => ({
      toasts: [...state.toasts, { ...toast, id: crypto.randomUUID() }],
    })),
  dismissToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),
}));

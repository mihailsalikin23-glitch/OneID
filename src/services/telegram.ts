/**
 * Thin wrapper around the Telegram Mini Apps WebApp API.
 *
 * All direct `window.Telegram.WebApp` access lives here so the rest of the
 * app never touches the global object directly — this keeps components
 * testable outside of Telegram and gives us one place to patch behavior
 * if the SDK contract changes.
 */

type HapticStyle = "light" | "medium" | "heavy" | "rigid" | "soft";
type NotificationStyle = "error" | "success" | "warning";

interface TelegramWebApp {
  ready: () => void;
  expand: () => void;
  enableClosingConfirmation: () => void;
  setHeaderColor: (color: string) => void;
  setBackgroundColor: (color: string) => void;
  colorScheme: "light" | "dark";
  initDataUnsafe: {
    user?: {
      id: number;
      first_name: string;
      last_name?: string;
      username?: string;
      language_code?: string;
      photo_url?: string;
    };
  };
  HapticFeedback?: {
    impactOccurred: (style: HapticStyle) => void;
    notificationOccurred: (type: NotificationStyle) => void;
    selectionChanged: () => void;
  };
  BackButton: {
    show: () => void;
    hide: () => void;
    onClick: (cb: () => void) => void;
    offClick: (cb: () => void) => void;
  };
}

declare global {
  interface Window {
    Telegram?: { WebApp: TelegramWebApp };
  }
}

function getWebApp(): TelegramWebApp | null {
  return typeof window !== "undefined" && window.Telegram ? window.Telegram.WebApp : null;
}

export const telegram = {
  /** Call once on app boot. Safe to call outside Telegram (no-ops). */
  init() {
    const app = getWebApp();
    if (!app) return;
    app.ready();
    app.expand();
    app.setHeaderColor("#09090B");
    app.setBackgroundColor("#09090B");
  },

  getUser() {
    return getWebApp()?.initDataUnsafe.user ?? null;
  },

  haptic(style: HapticStyle = "light") {
    getWebApp()?.HapticFeedback?.impactOccurred(style);
  },

  notify(type: NotificationStyle) {
    getWebApp()?.HapticFeedback?.notificationOccurred(type);
  },

  selectionChanged() {
    getWebApp()?.HapticFeedback?.selectionChanged();
  },

  isInsideTelegram(): boolean {
    return getWebApp() !== null;
  },
};

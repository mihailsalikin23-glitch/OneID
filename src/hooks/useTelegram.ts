import { useEffect } from "react";
import { telegram } from "@/services/telegram";

/**
 * Boots the Telegram WebApp SDK once on mount. Outside of Telegram
 * (e.g. local dev in a browser) every call is a safe no-op, so the app
 * renders identically either way.
 */
export function useTelegram() {
  useEffect(() => {
    telegram.init();
  }, []);

  return {
    user: telegram.getUser(),
    isInsideTelegram: telegram.isInsideTelegram(),
    haptic: telegram.haptic,
  };
}

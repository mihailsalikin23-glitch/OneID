import { useNavigate } from "react-router-dom";
import { Fingerprint } from "lucide-react";
import { Avatar } from "@/components/ui";
import { useAppStore } from "@/store/useAppStore";

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 5) return "Good night";
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export function Header() {
  const profile = useAppStore((s) => s.profile);
  const navigate = useNavigate();

  return (
    <header className="flex items-center justify-between px-5 pt-[max(env(safe-area-inset-top),20px)]">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-gradient-to-br from-primary-hover to-primary shadow-glow">
          <Fingerprint className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="text-xs text-text-secondary">{getGreeting()},</p>
          <p className="font-display text-base font-semibold leading-tight">{profile.name.split(" ")[0]}</p>
        </div>
      </div>
      <button onClick={() => navigate("/profile")} aria-label="Open profile">
        <Avatar initials={profile.avatarInitials} online />
      </button>
    </header>
  );
}

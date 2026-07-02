import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { LayoutGrid, ShieldCheck, Store, Lock, User } from "lucide-react";
import { telegram } from "@/services/telegram";
import { cn } from "@/utils/cn";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutGrid },
  { to: "/security", label: "Security", icon: ShieldCheck },
  { to: "/marketplace", label: "Marketplace", icon: Store },
  { to: "/vault", label: "Vault", icon: Lock },
  { to: "/profile", label: "Profile", icon: User },
];

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex justify-center pb-[max(env(safe-area-inset-bottom),16px)] px-4">
      <div className="glass-strong flex items-center gap-1 rounded-xl px-2 py-2 shadow-card">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            onClick={() => telegram.selectionChanged()}
            aria-label={label}
            className="relative flex h-12 w-14 items-center justify-center rounded-md"
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-md bg-primary/15 shadow-glow"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <Icon
                  className={cn(
                    "relative h-5 w-5 transition-colors duration-200",
                    isActive ? "text-primary" : "text-text-secondary"
                  )}
                />
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

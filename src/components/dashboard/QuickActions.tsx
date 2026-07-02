import { motion } from "framer-motion";
import { ShieldPlus, KeyRound, ScanLine, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { telegram } from "@/services/telegram";

const actions = [
  { id: "vpn", label: "Enable VPN", icon: ShieldPlus, to: "/security" },
  { id: "password", label: "New password", icon: KeyRound, to: "/vault" },
  { id: "scan", label: "Run scan", icon: ScanLine, to: "/security" },
  { id: "add", label: "Add module", icon: Plus, to: "/marketplace" },
];

export function QuickActions() {
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-4 gap-3 px-5">
      {actions.map((action, i) => (
        <motion.button
          key={action.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 + i * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          whileTap={{ scale: 0.94 }}
          onClick={() => {
            telegram.haptic("light");
            navigate(action.to);
          }}
          className="glass flex flex-col items-center gap-2 rounded-md py-3.5 transition-all duration-300 ease-expensive hover:border-white/15 hover:shadow-glow"
        >
          <action.icon className="h-5 w-5 text-primary" />
          <span className="text-center text-[11px] leading-tight text-text-secondary">{action.label}</span>
        </motion.button>
      ))}
    </div>
  );
}

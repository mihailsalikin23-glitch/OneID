import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { AnimatedBackground } from "./AnimatedBackground";
import { BottomNav } from "./BottomNav";
import { ToastContainer } from "@/components/ui";

export function AppLayout() {
  const location = useLocation();

  return (
    <div className="relative min-h-screen w-full">
      <AnimatedBackground />
      <ToastContainer />
      <main className="mx-auto min-h-screen w-full max-w-lg pb-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <BottomNav />
    </div>
  );
}

import { motion } from "framer-motion";
import { KeyRound, FileText, File, RotateCcw, Code2, IdCard, Lock, Plus } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, Button } from "@/components/ui";
import type { VaultItem } from "@/types";

const items: VaultItem[] = [
  { id: "1", label: "Netflix", type: "password", updatedAt: "2d ago", icon: KeyRound },
  { id: "2", label: "Passport scan", type: "document", updatedAt: "1w ago", icon: IdCard },
  { id: "3", label: "Recovery codes — GitHub", type: "recovery-code", updatedAt: "3w ago", icon: RotateCcw },
  { id: "4", label: "Stripe API key", type: "api-key", updatedAt: "1mo ago", icon: Code2 },
  { id: "5", label: "Apartment lease.pdf", type: "file", updatedAt: "2mo ago", icon: File },
  { id: "6", label: "Travel notes", type: "note", updatedAt: "3mo ago", icon: FileText },
];

const typeLabel: Record<VaultItem["type"], string> = {
  password: "Password",
  note: "Note",
  file: "File",
  "recovery-code": "Recovery Code",
  "api-key": "API Key",
  document: "Document",
};

export function Vault() {
  return (
    <div className="space-y-6">
      <PageHeader title="Vault" subtitle="Encrypted, and only visible to you" />

      <section className="px-5">
        <Card glow="none" className="flex items-center gap-3 border-primary/20 bg-primary/[0.04]">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
            <Lock className="h-5 w-5" />
          </span>
          <p className="text-xs leading-relaxed text-text-secondary">
            End-to-end encrypted. Not even OneID can read your vault contents.
          </p>
        </Card>
      </section>

      <section className="px-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-base font-semibold">All Items</h2>
          <Button size="sm" variant="secondary" icon={<Plus />}>
            Add
          </Button>
        </div>
        <Card glow="none" className="divide-y divide-white/5 p-0">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.04 * i, duration: 0.35 }}
              className="flex items-center gap-3 px-5 py-4 first:pt-5 last:pb-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white/5 text-text-secondary">
                <item.icon className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{item.label}</p>
                <p className="text-xs text-text-secondary">
                  {typeLabel[item.type]} · Updated {item.updatedAt}
                </p>
              </div>
            </motion.div>
          ))}
        </Card>
      </section>
    </div>
  );
}

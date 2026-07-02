import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, Globe2, Phone, Mail, AppWindow, Cloud, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Input, Tag, Card, Button, Badge } from "@/components/ui";
import type { MarketplaceProduct } from "@/types";

const categories = ["All", "VPN", "Numbers", "Emails", "Browser Profiles", "Cloud Storage", "Subscriptions"] as const;

const products: MarketplaceProduct[] = [
  {
    id: "1",
    name: "OneID VPN Pro",
    category: "VPN",
    price: "$4.99",
    billingPeriod: "/mo",
    description: "Unlimited bandwidth across 42 countries.",
    icon: Globe2,
    popular: true,
    accent: "primary",
  },
  {
    id: "2",
    name: "Virtual Number — US",
    category: "Numbers",
    price: "$1.50",
    billingPeriod: "/mo",
    description: "Receive SMS verification codes privately.",
    icon: Phone,
    accent: "success",
  },
  {
    id: "3",
    name: "Email Alias Bundle",
    category: "Emails",
    price: "$2.99",
    billingPeriod: "/mo",
    description: "10 masked inboxes that forward instantly.",
    icon: Mail,
    accent: "primary",
  },
  {
    id: "4",
    name: "Isolated Browser Profile",
    category: "Browser Profiles",
    price: "$3.49",
    billingPeriod: "/mo",
    description: "A clean fingerprint for sensitive sessions.",
    icon: AppWindow,
    accent: "warning",
  },
  {
    id: "5",
    name: "Cloud Vault 100GB",
    category: "Cloud Storage",
    price: "$5.99",
    billingPeriod: "/mo",
    description: "End-to-end encrypted backups, zero-knowledge.",
    icon: Cloud,
    accent: "primary",
  },
  {
    id: "6",
    name: "OneID Ultra",
    category: "Subscriptions",
    price: "$14.99",
    billingPeriod: "/mo",
    description: "Every module, unlimited, one subscription.",
    icon: Sparkles,
    popular: true,
    accent: "success",
  },
];

const accentClasses = {
  primary: "bg-primary/10 text-primary",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
};

export function Marketplace() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]>("All");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="space-y-6">
      <PageHeader title="Marketplace" subtitle="Extend your digital identity" />

      <div className="px-5">
        <Input
          placeholder="Search services..."
          icon={<Search />}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {categories.map((c) => (
          <Tag key={c} active={category === c} onClick={() => setCategory(c)}>
            {c}
          </Tag>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 px-5 sm:grid-cols-2">
        {filtered.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <Card interactive glow={product.accent} className="flex flex-col gap-4">
              <div className="flex items-start justify-between">
                <span className={`flex h-11 w-11 items-center justify-center rounded-md ${accentClasses[product.accent]}`}>
                  <product.icon className="h-5 w-5" />
                </span>
                {product.popular && <Badge tone="primary">Popular</Badge>}
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold">{product.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-text-secondary">{product.description}</p>
              </div>
              <div className="flex items-center justify-between pt-1">
                <p className="font-display text-lg font-bold">
                  {product.price}
                  <span className="text-xs font-normal text-text-secondary">{product.billingPeriod}</span>
                </p>
                <Button size="sm">Get</Button>
              </div>
            </Card>
          </motion.div>
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full py-10 text-center text-sm text-text-secondary">
            No services match "{query}".
          </p>
        )}
      </div>
    </div>
  );
}

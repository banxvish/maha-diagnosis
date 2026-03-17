import { motion } from "framer-motion";
import { useElder } from "@/context/ElderContext";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  color: "primary" | "success" | "warning" | "destructive";
  delay?: number;
}

const colorMap = {
  primary: "bg-primary/10 text-primary",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  destructive: "bg-destructive/10 text-destructive",
};

export function StatsCard({ title, value, subtitle, icon: Icon, color, delay = 0 }: StatsCardProps) {
  const { isElderMode } = useElder();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.4, 0, 0.2, 1] }}
      className={`bg-card rounded-3xl card-shadow transition-shadow duration-200 hover:card-shadow-hover ${
        isElderMode ? "p-8" : "p-6"
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <span className={`${isElderMode ? "text-lg" : "text-sm"} font-medium text-muted-foreground`}>{title}</span>
        <div className={`${colorMap[color]} rounded-2xl ${isElderMode ? "p-3" : "p-2.5"}`}>
          <Icon className={`${isElderMode ? "w-6 h-6" : "w-5 h-5"}`} strokeWidth={2} />
        </div>
      </div>
      <p className={`${isElderMode ? "text-4xl" : "text-2xl"} font-bold text-card-foreground`}>{value}</p>
      {subtitle && (
        <p className={`${isElderMode ? "text-base" : "text-sm"} text-muted-foreground mt-1`}>{subtitle}</p>
      )}
    </motion.div>
  );
}

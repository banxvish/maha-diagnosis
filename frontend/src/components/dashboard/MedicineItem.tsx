import { useElder } from "@/context/ElderContext";
import { useState } from "react";
import { recordHistory } from "@/api";

interface MedicineItemProps {
  name: string;
  time: string;
  dose: string;
  id: number;
}

export function MedicineItem({ name, time, dose, id }: MedicineItemProps) {
  const { isElderMode } = useElder();
  const [status, setStatus] = useState<"pending" | "taken" | "skipped">("pending");

  const handleAction = async (newStatus: "taken" | "skipped") => {
    try {
      await recordHistory({
        medicine_id: id,
        date: new Date().toISOString().split('T')[0],
        status: newStatus
      });
      setStatus(newStatus);
    } catch (error) {
      console.error("Failed to record history:", error);
    }
  };

  if (status !== "pending") {
    return (
      <div className={`flex items-center justify-between border-b border-border last:border-0 opacity-60 ${isElderMode ? "py-6" : "py-4"}`}>
        <div className="flex items-center gap-4">
          <div className={`flex items-center justify-center rounded-2xl bg-muted text-muted-foreground font-bold ${isElderMode ? "w-16 h-16 text-lg" : "w-12 h-12 text-sm"}`}>
            {time}
          </div>
          <div>
            <h4 className={`${isElderMode ? "text-2xl" : "text-base"} font-semibold text-foreground line-through`}>{name}</h4>
            <p className={`${isElderMode ? "text-lg" : "text-sm"} text-muted-foreground`}>{dose}</p>
          </div>
        </div>
        <span className={`font-semibold ${status === "taken" ? "text-success" : "text-warning"} ${isElderMode ? "text-lg" : "text-sm"}`}>
          {status === "taken" ? "✓ Taken" : "⊘ Skipped"}
        </span>
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-between border-b border-border last:border-0 ${isElderMode ? "py-6" : "py-4"}`}>
      <div className="flex items-center gap-4">
        <div className={`flex items-center justify-center rounded-2xl bg-muted text-muted-foreground font-bold ${isElderMode ? "w-16 h-16 text-lg" : "w-12 h-12 text-sm"}`}>
          {time}
        </div>
        <div>
          <h4 className={`${isElderMode ? "text-2xl" : "text-base"} font-semibold text-foreground`}>{name}</h4>
          <p className={`${isElderMode ? "text-lg" : "text-sm"} text-muted-foreground`}>{dose}</p>
        </div>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => handleAction("taken")}
          className={`bg-success/10 text-success font-bold rounded-xl transition-all duration-200 active:scale-95 hover:bg-success/20 ${
            isElderMode ? "px-6 py-3 text-lg" : "px-4 py-2 text-sm"
          }`}
        >
          Taken
        </button>
        <button
          onClick={() => handleAction("skipped")}
          className={`bg-muted text-muted-foreground font-bold rounded-xl transition-all duration-200 active:scale-95 hover:bg-accent ${
            isElderMode ? "px-6 py-3 text-lg" : "px-4 py-2 text-sm"
          }`}
        >
          Skip
        </button>
      </div>
    </div>
  );
}

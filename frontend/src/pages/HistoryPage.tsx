import { useElder } from "@/context/ElderContext";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { getHistory, getMedicines, History, Medicine } from "@/api";

const statusBadge: Record<string, string> = {
  taken: "bg-success/10 text-success",
  missed: "bg-destructive/10 text-destructive",
  skipped: "bg-warning/10 text-warning",
};

export default function HistoryPage() {
  const { isElderMode } = useElder();
  const [historyData, setHistoryData] = useState<History[]>([]);
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [histData, medsData] = await Promise.all([getHistory(), getMedicines()]);
        setHistoryData(histData.reverse()); // Show newest first ideally
        setMedicines(medsData);
      } catch (error) {
         console.error("Failed to load history data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getMedDetails = (id: number) => {
    const med = medicines.find((m) => m.id === id);
    return med ? { name: med.name, time: med.time } : { name: `Unknown Medicine #${id}`, time: "--" };
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className={`${isElderMode ? "text-4xl" : "text-2xl"} font-bold text-foreground mb-1`}>History</h1>
        <p className={`${isElderMode ? "text-lg" : "text-sm"} text-muted-foreground`}>Your medicine intake history</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-card rounded-3xl card-shadow overflow-hidden"
      >
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              {["Date", "Medicine", "Time", "Status"].map((h) => (
                <th key={h} className={`text-left font-semibold text-muted-foreground ${isElderMode ? "px-6 py-5 text-lg" : "px-4 py-3 text-sm"}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
                <tr>
                   <td colSpan={4} className="text-center py-5 text-muted-foreground">Loading History...</td>
                </tr>
            ) : historyData.length === 0 ? (
                <tr>
                   <td colSpan={4} className="text-center py-5 text-muted-foreground">No history logged yet.</td>
                </tr>
            ) : historyData.map((row) => {
              const med = getMedDetails(row.medicine_id);
              return (
                <tr key={row.id} className="border-b border-border last:border-0 transition-colors hover:bg-muted/50">
                  <td className={`font-medium text-foreground ${isElderMode ? "px-6 py-5 text-lg" : "px-4 py-3 text-sm"}`}>{row.date}</td>
                  <td className={`font-semibold text-foreground ${isElderMode ? "px-6 py-5 text-xl" : "px-4 py-3 text-base"}`}>{med.name}</td>
                  <td className={`text-muted-foreground ${isElderMode ? "px-6 py-5 text-lg" : "px-4 py-3 text-sm"}`}>{med.time}</td>
                  <td className={`${isElderMode ? "px-6 py-5" : "px-4 py-3"}`}>
                    <span className={`inline-block font-bold capitalize rounded-xl ${statusBadge[row.status] || 'bg-muted'} ${isElderMode ? "px-4 py-2 text-base" : "px-3 py-1 text-xs"}`}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}

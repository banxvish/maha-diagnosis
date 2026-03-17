import { Pill, AlertTriangle, TrendingUp, CalendarCheck } from "lucide-react";
import { NextDoseCard } from "@/components/dashboard/NextDoseCard";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { MedicineItem } from "@/components/dashboard/MedicineItem";
import { ReminderPopup } from "@/components/modals/ReminderPopup";
import { useElder } from "@/context/ElderContext";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getMedicines, getAdherenceReport, Medicine, AdherenceReport } from "@/api";

export default function Dashboard() {
  const { isElderMode } = useElder();
  const [showReminder, setShowReminder] = useState(false);
  const [activeAlarm, setActiveAlarm] = useState<Medicine | null>(null);
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [report, setReport] = useState<AdherenceReport | null>(null);

  const fetchData = async () => {
    try {
      const [medsData, reportData] = await Promise.all([
        getMedicines(),
        getAdherenceReport()
      ]);
      setMedicines(medsData);
      setReport(reportData);
    } catch (error) {
      console.error("Failed to load dashboard data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAlarm = (med: Medicine) => {
    setActiveAlarm(med);
    setShowReminder(true);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className={`${isElderMode ? "text-4xl" : "text-2xl"} font-bold text-foreground mb-1`}>Dashboard</h1>
        <p className={`${isElderMode ? "text-lg" : "text-sm"} text-muted-foreground`}>Your medicine overview for today</p>
      </div>

      <NextDoseCard medicines={medicines} onAlarm={handleAlarm} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatsCard title="Today's Medicines" value={medicines.length.toString()} subtitle="Scheduled for today" icon={Pill} color="primary" delay={0.1} />
        <StatsCard title="Missed Doses" value={report?.missed.toString() || "0"} subtitle={report && report.missed > 0 ? "Needs attention" : "Great job!"} icon={AlertTriangle} color={report && report.missed > 0 ? "destructive" : "success"} delay={0.15} />
        <StatsCard title="Adherence Score" value={report ? `${Math.round(report.adherence)}%` : "0%"} subtitle="Overall Rate" icon={TrendingUp} color="primary" delay={0.2} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.25, ease: [0.4, 0, 0.2, 1] }}
        className={`bg-card rounded-3xl card-shadow ${isElderMode ? "p-8" : "p-6"}`}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className={`${isElderMode ? "text-2xl" : "text-lg"} font-bold text-card-foreground`}>Today's Schedule</h3>
          <button
            onClick={() => handleAlarm({ id: 999, name: "Test Med", time: "10:00", dosage: "10mg", frequency: "Daily", stock: 10 })}
            className={`text-primary font-semibold transition-all hover:opacity-80 ${isElderMode ? "text-lg" : "text-sm"}`}
          >
            Test Reminder
          </button>
        </div>
        <div>
          {medicines.length === 0 ? (
             <p className="text-muted-foreground text-center py-4">No medicines scheduled.</p>
          ) : (
            medicines.map((med) => (
              <MedicineItem 
                key={med.id} 
                id={med.id || 0}
                name={med.name}
                time={med.time}
                dose={`${med.dosage} — ${med.notes || med.frequency}`} 
              />
            ))
          )}
        </div>
      </motion.div>

      <ReminderPopup 
        isOpen={showReminder} 
        onClose={() => setShowReminder(false)} 
        medicineName={activeAlarm?.name || "Test Med"}
        dosage={`${activeAlarm?.dosage} — ${activeAlarm?.notes || activeAlarm?.frequency}`}
        medicineId={activeAlarm?.id || 0}
        onSuccess={() => {
           fetchData(); // Sync adherence history live
        }}
      />
    </div>
  );
}

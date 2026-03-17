import { useElder } from "@/context/ElderContext";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { TrendingUp, AlertTriangle, CalendarCheck, BarChart3, Download } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import html2canvas from "html2canvas";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts";
import { getAdherenceReport, getHistory, AdherenceReport, History } from "@/api";

// Helper to get last 7 days names
const getLast7Days = () => {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const result = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    result.push({
      dateStr: d.toISOString().split('T')[0],
      day: days[d.getDay()],
      taken: 0,
      missed: 0
    });
  }
  return result;
};

export default function Reports() {
  const { isElderMode } = useElder();
  const [reportData, setReportData] = useState<AdherenceReport | null>(null);
  const [weeklyData, setWeeklyData] = useState(getLast7Days());
  const reportRef = useRef<HTMLDivElement>(null);

  const handleExport = async () => {
    if (!reportRef.current) return;
    try {
      const canvas = await html2canvas(reportRef.current, { scale: 2, useCORS: true });
      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = "Maha-Weekly-Health-Report.png";
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Export failed", err);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [rep, hist] = await Promise.all([
          getAdherenceReport(),
          getHistory()
        ]);
        setReportData(rep);
        
        const week = getLast7Days();
        hist.forEach(h => {
          const dayIndex = week.findIndex(w => w.dateStr === h.date);
          if (dayIndex !== -1) {
            if (h.status === 'taken') week[dayIndex].taken += 1;
            else if (h.status === 'missed' || h.status === 'skipped') week[dayIndex].missed += 1;
          }
        });
        setWeeklyData(week);

      } catch (error) {
        console.error("Failed to fetch report data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-6 bg-background p-4 rounded-3xl" ref={reportRef}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className={`${isElderMode ? "text-4xl" : "text-2xl"} font-bold text-foreground mb-1`}>Reports</h1>
          <p className={`${isElderMode ? "text-lg" : "text-sm"} text-muted-foreground`}>Your weekly medicine adherence report</p>
        </div>
        <button 
           onClick={handleExport}
           className={`flex items-center gap-2 bg-primary text-primary-foreground font-bold rounded-xl transition-all hover:-translate-y-1 active:scale-95 primary-shadow w-fit ${isElderMode ? 'px-6 py-4 text-xl' : 'px-4 py-2.5 text-sm'}`}
        >
           <Download className={isElderMode ? "w-6 h-6" : "w-4 h-4"} />
           <span>Export as Image</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatsCard title="Adherence Rate" value={reportData ? `${Math.round(reportData.adherence)}%` : "0%"} subtitle="Based on today" icon={TrendingUp} color="success" delay={0.05} />
        <StatsCard title="Missed Today" value={reportData ? reportData.missed.toString() : "0"} subtitle={`Out of ${reportData?.total || 0} scheduled`} icon={AlertTriangle} color={reportData && reportData.missed > 0 ? "destructive" : "warning"} delay={0.1} />
        <StatsCard title="Total Medicines" value={reportData ? reportData.total.toString() : "0"} subtitle="Active" icon={CalendarCheck} color="primary" delay={0.15} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className={`bg-card rounded-3xl card-shadow ${isElderMode ? "p-8" : "p-6"}`}
      >
        <h3 className={`${isElderMode ? "text-2xl" : "text-lg"} font-bold text-card-foreground mb-6`}>Weekly Summary</h3>
        <div style={{ height: isElderMode ? 350 : 260 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: isElderMode ? 16 : 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: isElderMode ? 16 : 12 }} />
              <Tooltip contentStyle={{ borderRadius: 16, border: "none", boxShadow: "var(--shadow-card)" }} />
              <Bar dataKey="taken" fill="hsl(var(--success))" radius={[8, 8, 0, 0]} name="Taken" />
              <Bar dataKey="missed" fill="hsl(var(--destructive))" radius={[8, 8, 0, 0]} name="Missed" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
}

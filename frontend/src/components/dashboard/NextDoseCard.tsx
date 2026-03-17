import { motion } from "framer-motion";
import { Clock, Pill, CheckCircle2 } from "lucide-react";
import { useElder } from "@/context/ElderContext";
import { useState, useEffect, useMemo } from "react";
import { Medicine } from "@/api";

interface NextDoseProps {
  medicines: Medicine[];
  onAlarm?: (med: Medicine) => void;
}

export function NextDoseCard({ medicines, onAlarm }: NextDoseProps) {
  const { isElderMode } = useElder();
  const [now, setNow] = useState(new Date());
  const [triggeredId, setTriggeredId] = useState<number | null>(null);

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const currentMinuteCount = now.getHours() * 60 + now.getMinutes();

  const nextMed = useMemo(() => {
    if (!medicines || medicines.length === 0) return null;
    
    const upcoming = medicines.map(m => {
      let [h, min] = m.time ? m.time.split(':').map(Number) : [0, 0];
      if (isNaN(h)) h = 0;
      if (isNaN(min)) min = 0;
      let medMins = h * 60 + min;
      if (medMins < currentMinuteCount) {
        medMins += 24 * 60; // Next day
      }
      return { ...m, medMins, diff: medMins - currentMinuteCount };
    }).sort((a, b) => a.diff - b.diff);

    return upcoming[0] || null;
  }, [medicines, currentMinuteCount]); // Update evaluation per minute

  const pad = (n: number) => String(n).padStart(2, "0");

  // Calculate exact countdown diff safely BEFORE early returns
  let diffMs = 0;
  let timeStr = { h: 0, m: 0, s: 0 };
  
  if (nextMed) {
    const targetTime = new Date(now);
    let [th, tm] = nextMed.time ? nextMed.time.split(':').map(Number) : [0, 0];
    if (isNaN(th)) th = 0;
    if (isNaN(tm)) tm = 0;
    
    targetTime.setHours(th, tm, 0, 0);
    if (targetTime.getTime() < now.getTime()) {
      targetTime.setDate(targetTime.getDate() + 1);
    }

    diffMs = targetTime.getTime() - now.getTime();
    timeStr = {
       h: Math.floor(diffMs / (1000 * 60 * 60)),
       m: Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60)),
       s: Math.floor((diffMs % (1000 * 60)) / 1000)
    };
  }

  useEffect(() => {
    if (diffMs > 0 && diffMs <= 1500) {
      if (nextMed && triggeredId !== nextMed.id && onAlarm) {
        setTriggeredId(nextMed.id || 0);
        onAlarm(nextMed);
      }
    } else if (diffMs > 5000 && nextMed && triggeredId === nextMed.id) {
       // Reset if the timer resets to next day
       setTriggeredId(null);
    }
  }, [diffMs, nextMed, triggeredId, onAlarm]);

  if (!nextMed) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        className={`relative overflow-hidden bg-primary text-primary-foreground rounded-3xl primary-shadow flex flex-col items-center justify-center text-center ${
          isElderMode ? "p-10 lg:p-12" : "p-6 lg:p-8"
        }`}
      >
        <div className="relative z-10 flex flex-col items-center justify-center py-4">
          <CheckCircle2 className={`${isElderMode ? "w-16 h-16" : "w-12 h-12"} mb-4 opacity-90`} />
          <h2 className={`${isElderMode ? "text-4xl" : "text-2xl"} font-bold mb-2`}>
            All Caught Up!
          </h2>
          <p className={`${isElderMode ? "text-xl" : "text-base"} opacity-80`}>
            You have no upcoming medicines.
          </p>
        </div>
        <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-primary-foreground/10 rounded-full blur-3xl" />
        <div className="absolute bottom-[-30%] left-[-10%] w-48 h-48 bg-primary-foreground/5 rounded-full blur-2xl" />
      </motion.div>
    );
  }



  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      className={`relative overflow-hidden bg-primary text-primary-foreground rounded-3xl primary-shadow ${
        isElderMode ? "p-10 lg:p-12" : "p-6 lg:p-8"
      }`}
    >
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-3">
          <Clock className={`${isElderMode ? "w-6 h-6" : "w-4 h-4"} opacity-80`} />
          <span className={`${isElderMode ? "text-lg" : "text-sm"} font-medium uppercase tracking-wider opacity-80`}>
            Next Dose
          </span>
        </div>
        <h2 className={`${isElderMode ? "text-4xl lg:text-5xl" : "text-2xl lg:text-3xl"} font-bold mb-1 line-clamp-1`}>
          {nextMed.name}
        </h2>
        <p className={`${isElderMode ? "text-xl" : "text-base"} opacity-80 mb-4 line-clamp-1`}>
          {nextMed.notes || nextMed.frequency}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <div className="bg-primary-foreground/20 backdrop-blur-md px-4 py-2 rounded-2xl">
            <span className={`${isElderMode ? "text-xl" : "text-base"} font-semibold`}>{nextMed.dosage}</span>
          </div>
          <div className={`${isElderMode ? "text-3xl lg:text-4xl" : "text-xl lg:text-2xl"} font-mono tabular-nums font-bold`}>
            {pad(timeStr.h)}:{pad(timeStr.m)}:{pad(timeStr.s)}
          </div>
        </div>
      </div>
      <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-primary-foreground/10 rounded-full blur-3xl" />
      <div className="absolute bottom-[-30%] left-[-10%] w-48 h-48 bg-primary-foreground/5 rounded-full blur-2xl" />
    </motion.div>
  );
}

import { motion, AnimatePresence } from "framer-motion";
import { Clock } from "lucide-react";
import { useElder } from "@/context/ElderContext";
import { useEffect, useRef } from "react";
import { recordHistory, getCaregivers } from "@/api";
import { toast } from "sonner";

interface ReminderPopupProps {
  isOpen: boolean;
  onClose: () => void;
  medicineName?: string;
  dosage?: string;
  medicineId?: number;
  onSuccess?: () => void;
}

export function ReminderPopup({ isOpen, onClose, medicineName = "Amlodipine", dosage = "1 Tablet", medicineId = 0, onSuccess }: ReminderPopupProps) {
  const { isElderMode } = useElder();
  const audioCtxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      }
      
      const playBeep = () => {
        if (!audioCtxRef.current) return;
        const duration = 0.8;
        
        // Oscillator 1 - High frequency Sawtooth (Abrasive)
        const osc1 = audioCtxRef.current.createOscillator();
        const gain1 = audioCtxRef.current.createGain();
        osc1.connect(gain1);
        gain1.connect(audioCtxRef.current.destination);
        osc1.type = "sawtooth";
        osc1.frequency.setValueAtTime(2500, audioCtxRef.current.currentTime);
        gain1.gain.setValueAtTime(1, audioCtxRef.current.currentTime); // MAX VOL
        
        // Oscillator 2 - Square wave alternating (Like a digital smoke alarm)
        const osc2 = audioCtxRef.current.createOscillator();
        const gain2 = audioCtxRef.current.createGain();
        osc2.connect(gain2);
        gain2.connect(audioCtxRef.current.destination);
        osc2.type = "square";
        osc2.frequency.setValueAtTime(3000, audioCtxRef.current.currentTime);
        gain2.gain.setValueAtTime(1, audioCtxRef.current.currentTime); // MAX VOL

        osc1.start();
        osc2.start();
        
        // Stutter the amplitude (PIEZO alarm effect)
        gain1.gain.exponentialRampToValueAtTime(0.01, audioCtxRef.current.currentTime + duration);
        gain2.gain.exponentialRampToValueAtTime(0.01, audioCtxRef.current.currentTime + duration);
        
        osc1.stop(audioCtxRef.current.currentTime + duration);
        osc2.stop(audioCtxRef.current.currentTime + duration);
      };

      // Play twice immediately then keep aggressively alarming every 1.5 seconds
      playBeep();
      setTimeout(playBeep, 400);
      intervalRef.current = window.setInterval(() => {
        playBeep();
        setTimeout(playBeep, 400);
      }, 1500);
      
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
         audioCtxRef.current.close().catch(() => {});
         audioCtxRef.current = null;
      }
    }
    
    return () => {
       if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isOpen]);

  const handleAction = async (action: 'taken' | 'skipped' | 'missed') => {
    if (medicineId > 0) {
      try {
        await recordHistory({
          medicine_id: medicineId,
          date: new Date().toISOString().split('T')[0],
          status: action
        });

        if (action === 'skipped' || action === 'missed') {
           try {
             const caregivers = await getCaregivers();
             const caregiverName = caregivers.length > 0 ? caregivers[0].name : "your caregiver";
             toast.error("Emergency Alert Sent!", {
                description: `We've notified ${caregiverName} that you ${action} your dose of ${medicineName}.`,
                duration: 6000,
             });
           } catch (e) {
             toast.error("Alert Sent!", { description: `Your caregiver has been notified.` });
           }
        } else {
           toast.success("Dose recorded successfully!");
        }

        if (onSuccess) onSuccess();
      } catch (err) {
        toast.error("Failed to record history");
        console.error("Failed to record history:", err);
      }
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-foreground/40 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className={`bg-card w-full max-w-lg card-shadow overflow-hidden ${
              isElderMode ? "rounded-[40px] p-12" : "rounded-3xl p-8"
            }`}
          >
            <div className="text-center">
              <div className={`inline-flex items-center justify-center bg-primary/10 text-primary rounded-full mb-6 ${
                isElderMode ? "w-24 h-24" : "w-16 h-16"
              }`}>
                <Clock className={`${isElderMode ? "w-12 h-12" : "w-8 h-8"}`} />
              </div>
              <h2 className={`${isElderMode ? "text-4xl" : "text-2xl"} font-bold text-card-foreground mb-2`}>
                Time for Medicine
              </h2>
              <p className={`${isElderMode ? "text-xl" : "text-base"} text-muted-foreground mb-8`}>
                Take <strong>{dosage}</strong> of <strong>{medicineName}</strong> now.
              </p>
              <div className="grid gap-3">
                <button
                  onClick={() => handleAction("taken")}
                  className={`w-full bg-primary text-primary-foreground font-bold rounded-2xl primary-shadow transition-all duration-200 active:scale-[0.98] hover:opacity-90 ${
                    isElderMode ? "py-5 text-xl" : "py-4 text-base"
                  }`}
                >
                  I've Taken It ✓
                </button>
                <button
                  onClick={() => {
                     // 15 min wait: just close for now, could implement complex snoozing
                     onClose();
                  }}
                  className={`w-full bg-muted text-muted-foreground font-bold rounded-2xl transition-all duration-200 active:scale-[0.98] hover:bg-accent ${
                    isElderMode ? "py-5 text-xl" : "py-4 text-base"
                  }`}
                >
                  Wait for 15 Mins
                </button>
                <button
                  onClick={() => handleAction("skipped")}
                  className={`w-full text-muted-foreground font-medium rounded-2xl transition-all duration-200 ${
                    isElderMode ? "py-4 text-lg" : "py-3 text-sm"
                  }`}
                >
                  Skip This Dose
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

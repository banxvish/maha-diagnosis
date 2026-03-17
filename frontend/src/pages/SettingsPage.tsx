import { useElder } from "@/context/ElderContext";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Moon, Sun, Accessibility, Volume2 } from "lucide-react";
import { getCaregivers, createCaregiver, updateCaregiver, Caregiver, getHistory, getMedicines } from "@/api";

export default function SettingsPage() {
  const { isElderMode, toggleElderMode, isDarkMode, toggleDarkMode } = useElder();
  const [voiceReminder, setVoiceReminder] = useState(true);
  const [caregiver, setCaregiver] = useState<Caregiver | null>(null);
  const [caregiverName, setCaregiverName] = useState("");
  const [caregiverPhone, setCaregiverPhone] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchCaregiver = async () => {
      try {
        const data = await getCaregivers();
        if (data && data.length > 0) {
          setCaregiver(data[0]);
          setCaregiverName(data[0].name);
          setCaregiverPhone(data[0].phone);
        }
      } catch (error) {
        console.error("Failed to load caregiver info", error);
      }
    };
    fetchCaregiver();
  }, []);

  const handleSaveCaregiver = async () => {
    setSaving(true);
    try {
      if (caregiver?.id) {
         await updateCaregiver(caregiver.id, { name: caregiverName, phone: caregiverPhone });
      } else {
         const newCaregiver = await createCaregiver({ name: caregiverName, phone: caregiverPhone });
         setCaregiver(newCaregiver);
      }
    } catch (error) {
       console.error("Failed to save caregiver", error);
    } finally {
       setSaving(false);
    }
  };


  const inputClass = `w-full rounded-2xl border border-border bg-background px-4 text-foreground transition-all focus:outline-none focus:ring-2 focus:ring-ring ${
    isElderMode ? "h-14 text-lg" : "h-11 text-sm"
  }`;

  const ToggleSwitch = ({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) => (
    <button
      onClick={onToggle}
      className={`relative inline-flex shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${
        enabled ? "bg-primary" : "bg-muted"
      } ${isElderMode ? "h-9 w-16" : "h-7 w-12"}`}
    >
      <span className={`inline-block transform rounded-full bg-card shadow-md ring-0 transition-transform duration-200 ${
        isElderMode ? "h-8 w-8" : "h-6 w-6"
      } ${enabled ? (isElderMode ? "translate-x-7" : "translate-x-5") : "translate-x-0"}`} />
    </button>
  );

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className={`${isElderMode ? "text-4xl" : "text-2xl"} font-bold text-foreground mb-1`}>Settings</h1>
        <p className={`${isElderMode ? "text-lg" : "text-sm"} text-muted-foreground`}>Manage your preferences</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
        className={`bg-card rounded-3xl card-shadow ${isElderMode ? "p-8" : "p-6"}`}>
        <h3 className={`${isElderMode ? "text-2xl" : "text-lg"} font-bold text-card-foreground mb-4`}>Caregiver Info</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={`block mb-1 font-medium text-foreground ${isElderMode ? "text-lg" : "text-sm"}`}>Name</label>
            <input className={inputClass} value={caregiverName} onChange={(e) => setCaregiverName(e.target.value)} placeholder="e.g. Sarah Johnson" />
          </div>
          <div>
            <label className={`block mb-1 font-medium text-foreground ${isElderMode ? "text-lg" : "text-sm"}`}>Phone</label>
            <input className={inputClass} value={caregiverPhone} onChange={(e) => setCaregiverPhone(e.target.value)} placeholder="e.g. +1 555-0123" />
          </div>
        </div>
        <button 
           onClick={handleSaveCaregiver} 
           disabled={saving}
           className={`mt-4 bg-primary text-primary-foreground font-bold rounded-2xl primary-shadow transition-all active:scale-95 hover:opacity-90 ${isElderMode ? "px-6 py-3 text-lg" : "px-4 py-2 text-sm"} disabled:opacity-50`}
        >
           {saving ? "Saving..." : "Save Caregiver"}
        </button>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}
        className={`bg-card rounded-3xl card-shadow ${isElderMode ? "p-8" : "p-6"} space-y-6`}>
        <h3 className={`${isElderMode ? "text-2xl" : "text-lg"} font-bold text-card-foreground`}>Preferences</h3>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`rounded-2xl bg-primary/10 text-primary ${isElderMode ? "p-3" : "p-2.5"}`}>
              <Volume2 className={`${isElderMode ? "w-6 h-6" : "w-5 h-5"}`} />
            </div>
            <div>
              <p className={`font-semibold text-foreground ${isElderMode ? "text-xl" : "text-base"}`}>Voice Reminders</p>
              <p className={`text-muted-foreground ${isElderMode ? "text-base" : "text-sm"}`}>Speak medicine name aloud</p>
            </div>
          </div>
          <ToggleSwitch enabled={voiceReminder} onToggle={() => setVoiceReminder(!voiceReminder)} />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`rounded-2xl bg-primary/10 text-primary ${isElderMode ? "p-3" : "p-2.5"}`}>
              {isDarkMode ? <Sun className={`${isElderMode ? "w-6 h-6" : "w-5 h-5"}`} /> : <Moon className={`${isElderMode ? "w-6 h-6" : "w-5 h-5"}`} />}
            </div>
            <div>
              <p className={`font-semibold text-foreground ${isElderMode ? "text-xl" : "text-base"}`}>Dark Mode</p>
              <p className={`text-muted-foreground ${isElderMode ? "text-base" : "text-sm"}`}>Easier on the eyes at night</p>
            </div>
          </div>
          <ToggleSwitch enabled={isDarkMode} onToggle={toggleDarkMode} />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`rounded-2xl bg-primary/10 text-primary ${isElderMode ? "p-3" : "p-2.5"}`}>
              <Accessibility className={`${isElderMode ? "w-6 h-6" : "w-5 h-5"}`} />
            </div>
            <div>
              <p className={`font-semibold text-foreground ${isElderMode ? "text-xl" : "text-base"}`}>Elder Mode</p>
              <p className={`text-muted-foreground ${isElderMode ? "text-base" : "text-sm"}`}>Larger text and buttons</p>
            </div>
          </div>
          <ToggleSwitch enabled={isElderMode} onToggle={toggleElderMode} />
        </div>
      </motion.div>

    </div>
  );
}

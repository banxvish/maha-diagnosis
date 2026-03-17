import { useElder } from "@/context/ElderContext";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus, Pencil, Trash2, Pill } from "lucide-react";
import { getMedicines, createMedicine, deleteMedicine, Medicine } from "@/api";

export default function Medicines() {
  const { isElderMode } = useElder();
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", dosage: "", time: "", frequency: "Daily", stock: "", notes: "" });
  const [loading, setLoading] = useState(true);

  const fetchMedicines = async () => {
    try {
      const data = await getMedicines();
      setMedicines(data);
    } catch (error) {
      console.error("Failed to fetch medicines:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  const handleAdd = async () => {
    if (!form.name || !form.dosage || !form.time) return;
    try {
      const newMed = await createMedicine({
        ...form,
        stock: Number(form.stock) || 0,
      });
      setMedicines([...medicines, newMed]);
      setForm({ name: "", dosage: "", time: "", frequency: "Daily", stock: "", notes: "" });
      setShowForm(false);
    } catch (error) {
      console.error("Failed to create medicine:", error);
    }
  };

  const handleDelete = async (id: number | undefined) => {
    if (!id) return;
    try {
      await deleteMedicine(id);
      setMedicines(medicines.filter((m) => m.id !== id));
    } catch (error) {
      console.error("Failed to delete medicine:", error);
    }
  };

  const inputClass = `w-full rounded-2xl border border-border bg-background px-4 text-foreground transition-all focus:outline-none focus:ring-2 focus:ring-ring ${
    isElderMode ? "h-14 text-lg" : "h-11 text-sm"
  }`;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`${isElderMode ? "text-4xl" : "text-2xl"} font-bold text-foreground mb-1`}>Medicines</h1>
          <p className={`${isElderMode ? "text-lg" : "text-sm"} text-muted-foreground`}>Manage your medicine schedule</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className={`flex items-center gap-2 bg-primary text-primary-foreground font-bold rounded-2xl primary-shadow transition-all duration-200 active:scale-95 hover:opacity-90 ${
            isElderMode ? "px-6 py-4 text-lg" : "px-5 py-3 text-sm"
          }`}
        >
          <Plus className={`${isElderMode ? "w-5 h-5" : "w-4 h-4"}`} />
          Add Medicine
        </button>
      </div>

      {showForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className={`bg-card rounded-3xl card-shadow ${isElderMode ? "p-8" : "p-6"}`}
        >
          <h3 className={`${isElderMode ? "text-2xl" : "text-lg"} font-bold text-card-foreground mb-4`}>Add New Medicine</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={`block mb-1 font-medium text-foreground ${isElderMode ? "text-lg" : "text-sm"}`}>Medicine Name *</label>
              <input className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Amlodipine" />
            </div>
            <div>
              <label className={`block mb-1 font-medium text-foreground ${isElderMode ? "text-lg" : "text-sm"}`}>Dosage *</label>
              <input className={inputClass} value={form.dosage} onChange={(e) => setForm({ ...form, dosage: e.target.value })} placeholder="e.g. 5mg" />
            </div>
            <div>
              <label className={`block mb-1 font-medium text-foreground ${isElderMode ? "text-lg" : "text-sm"}`}>Time *</label>
              <input className={inputClass} type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
            </div>
            <div>
              <label className={`block mb-1 font-medium text-foreground ${isElderMode ? "text-lg" : "text-sm"}`}>Frequency</label>
              <select className={inputClass} value={form.frequency} onChange={(e) => setForm({ ...form, frequency: e.target.value })}>
                <option>Daily</option>
                <option>Weekly</option>
                <option>As Needed</option>
              </select>
            </div>
            <div>
              <label className={`block mb-1 font-medium text-foreground ${isElderMode ? "text-lg" : "text-sm"}`}>Stock Count</label>
              <input className={inputClass} type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} placeholder="Optional" />
            </div>
            <div>
              <label className={`block mb-1 font-medium text-foreground ${isElderMode ? "text-lg" : "text-sm"}`}>Notes</label>
              <input className={inputClass} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Optional" />
            </div>
          </div>
          <div className="flex gap-3 mt-6">
            <button onClick={handleAdd} className={`bg-primary text-primary-foreground font-bold rounded-2xl primary-shadow transition-all active:scale-95 hover:opacity-90 ${isElderMode ? "px-8 py-4 text-lg" : "px-6 py-3 text-sm"}`}>
              Save Medicine
            </button>
            <button onClick={() => setShowForm(false)} className={`bg-muted text-muted-foreground font-bold rounded-2xl transition-all active:scale-95 ${isElderMode ? "px-8 py-4 text-lg" : "px-6 py-3 text-sm"}`}>
              Cancel
            </button>
          </div>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        className={`bg-card rounded-3xl card-shadow overflow-hidden`}
      >
        <div className={`overflow-x-auto`}>
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                {["Medicine", "Dosage", "Time", "Frequency", "Stock", "Actions"].map((h) => (
                  <th key={h} className={`text-left font-semibold text-muted-foreground ${isElderMode ? "px-6 py-5 text-lg" : "px-4 py-3 text-sm"}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="text-center py-5 text-muted-foreground">Loading Medicines...</td>
                </tr>
              ) : medicines.length === 0 ? (
                 <tr>
                  <td colSpan={6} className="text-center py-5 text-muted-foreground">No Medicines Found. Please add some.</td>
                </tr>
               ) : medicines.map((med) => (
                <tr key={med.id} className="border-b border-border last:border-0 transition-colors hover:bg-muted/50">
                  <td className={`font-semibold text-foreground ${isElderMode ? "px-6 py-5 text-xl" : "px-4 py-3 text-base"}`}>
                    <div className="flex items-center gap-3">
                      <div className={`rounded-xl bg-primary/10 text-primary flex items-center justify-center ${isElderMode ? "w-10 h-10" : "w-8 h-8"}`}>
                        <Pill className="w-4 h-4" />
                      </div>
                      {med.name}
                    </div>
                  </td>
                  <td className={`text-muted-foreground ${isElderMode ? "px-6 py-5 text-lg" : "px-4 py-3 text-sm"}`}>{med.dosage}</td>
                  <td className={`text-muted-foreground ${isElderMode ? "px-6 py-5 text-lg" : "px-4 py-3 text-sm"}`}>{med.time}</td>
                  <td className={`text-muted-foreground ${isElderMode ? "px-6 py-5 text-lg" : "px-4 py-3 text-sm"}`}>{med.frequency}</td>
                  <td className={`font-medium ${isElderMode ? "px-6 py-5 text-lg" : "px-4 py-3 text-sm"} ${med.stock < 10 ? "text-destructive" : "text-foreground"}`}>
                    {med.stock} {med.stock < 10 && "⚠"}
                  </td>
                  <td className={`${isElderMode ? "px-6 py-5" : "px-4 py-3"}`}>
                    <div className="flex gap-2">
                       {/* Edit temporarily disabled to focus on DB hookup */}
                      <button className={`rounded-xl bg-muted text-muted-foreground transition-all hover:bg-accent active:scale-95 ${isElderMode ? "p-3" : "p-2"} opacity-50 cursor-not-allowed`}>
                        <Pencil className={`${isElderMode ? "w-5 h-5" : "w-4 h-4"}`} />
                      </button>
                      <button onClick={() => handleDelete(med.id)} className={`rounded-xl bg-destructive/10 text-destructive transition-all hover:bg-destructive/20 active:scale-95 ${isElderMode ? "p-3" : "p-2"}`}>
                        <Trash2 className={`${isElderMode ? "w-5 h-5" : "w-4 h-4"}`} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

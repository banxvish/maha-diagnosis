import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Pill, ShieldCheck, Clock, Activity } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function LandingPage() {
  const { isAuthenticated } = useAuth();

  const features = [
    { icon: Clock, title: "Timely Reminders", desc: "Never miss a dose with our smart audio & visual alerts." },
    { icon: Activity, title: "Health Tracking", desc: "Monitor your adherence scores & stay on top of your schedule." },
    { icon: ShieldCheck, title: "Caregiver Secure", desc: "Sync your data safely so your loved ones have peace of mind." }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="px-6 py-6 lg:px-12 flex items-center justify-between border-b border-border bg-card/50 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-12 h-12 overflow-hidden shrink-0">
            <img src="/Untitled%20design%20(1).png" alt="Cura Logo" className="w-full h-full object-contain drop-shadow-md" />
          </div>
          <span className="font-bold text-foreground text-3xl tracking-tight">Cura</span>
        </div>
        {isAuthenticated ? (
          <Link 
            to="/dashboard"
            className="bg-primary/10 text-primary font-bold px-6 py-3 rounded-xl transition hover:bg-primary hover:text-primary-foreground text-lg"
          >
            Go to Dashboard
          </Link>
        ) : (
          <Link 
            to="/login"
            className="bg-primary/10 text-primary font-bold px-6 py-3 rounded-xl transition hover:bg-primary hover:text-primary-foreground text-lg"
          >
            Sign In
          </Link>
        )}
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-6xl mx-auto w-full">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6 border border-primary/20">
             <span className="relative flex h-3 w-3">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
               <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
             </span>
             v1.0 is Live
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-foreground mb-6 leading-tight tracking-tight">
            Your personal <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">
               health companion
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            The simplest, most beautiful way to manage your medications, track history, and connect with your caregivers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {isAuthenticated ? (
              <Link 
                to="/dashboard"
                className="w-full sm:w-auto bg-primary text-primary-foreground font-bold px-10 py-5 rounded-2xl text-xl primary-shadow hover:-translate-y-1 transition-transform"
              >
                Go to Dashboard
              </Link>
            ) : (
              <Link 
                to="/login"
                className="w-full sm:w-auto bg-primary text-primary-foreground font-bold px-10 py-5 rounded-2xl text-xl primary-shadow hover:-translate-y-1 transition-transform"
              >
                Get Started Free
              </Link>
            )}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 w-full">
          {features.map((feature, i) => (
            <motion.div 
               key={i}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.5, delay: i * 0.1 + 0.3 }}
               className="bg-card p-8 rounded-3xl card-shadow border border-border/50 text-left"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                 <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}

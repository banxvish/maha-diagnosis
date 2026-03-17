import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Navigate, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Pill, User, Lock } from "lucide-react";
import { useElder } from "@/context/ElderContext";

export default function Login() {
  const { isElderMode } = useElder();
  const { login, register, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isLoginFlow, setIsLoginFlow] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || password.length < 3) {
      setError("Please enter a username and a password (min 3 chars).");
      return;
    }
    setError("");
    let success = false;
    if (isLoginFlow) {
      success = await login(username, password);
    } else {
      success = await register(username, password);
    }
    
    if (success) {
      navigate("/dashboard");
    } else {
      setError(isLoginFlow ? "Invalid login. If you previously had an account, it may have been reset. Please click 'Sign Up' below to create a new one!" : "Username already exists. Please choose a different one or Sign In.");
    }
  };

  const inputClass = `w-full rounded-2xl border border-border bg-background px-4 text-foreground transition-all focus:outline-none focus:ring-2 focus:ring-ring pl-12 ${
    isElderMode ? "h-16 text-xl" : "h-14 text-base"
  }`;

  return (
    <div className="min-h-screen flex w-full items-center justify-center p-4 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`w-full max-w-md bg-card rounded-3xl card-shadow ${isElderMode ? "p-10" : "p-8"}`}
      >
        <div className="flex flex-col items-center justify-center mb-8">
          <div className={`flex items-center justify-center mb-4 overflow-hidden shrink-0 ${isElderMode ? "w-32 h-32" : "w-24 h-24"}`}>
            <img src="/Untitled%20design%20(1).png" alt="Cura Logo" className="w-full h-full object-contain drop-shadow-md" />
          </div>
          <h1 className={`font-bold text-foreground text-center ${isElderMode ? "text-4xl" : "text-3xl"}`}>
            {isLoginFlow ? "Welcome to Cura" : "Create Account"}
          </h1>
          <p className={`text-muted-foreground text-center mt-2 ${isElderMode ? "text-xl" : "text-base"}`}>
            {isLoginFlow ? "Please log in to your account" : "Sign up to track your health"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
             <div className="p-4 bg-destructive/10 text-destructive rounded-2xl text-center font-medium">
               {error}
             </div>
          )}

          <div className="relative">
            <User className={`absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground ${isElderMode ? "w-6 h-6" : "w-5 h-5"}`} />
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="relative">
            <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground ${isElderMode ? "w-6 h-6" : "w-5 h-5"}`} />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            className={`w-full bg-primary text-primary-foreground font-bold rounded-2xl primary-shadow transition-all active:scale-95 hover:opacity-90 ${
              isElderMode ? "h-16 text-2xl" : "h-14 text-lg"
            }`}
          >
            {isLoginFlow ? "Sign In" : "Sign Up"}
          </button>
          
          <button
            type="button"
            onClick={() => { setIsLoginFlow(!isLoginFlow); setError(""); }}
            className="w-full text-center text-primary font-semibold hover:underline mt-4 block"
          >
            {isLoginFlow ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}

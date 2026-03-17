import { Sun, Moon, Accessibility } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useElder } from "@/context/ElderContext";
import { useAuth } from "@/context/AuthContext";

export function HeaderBar() {
  const { isElderMode, toggleElderMode, isDarkMode, toggleDarkMode } = useElder();
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-card/80 backdrop-blur-md px-4 lg:px-6"
      style={{ height: isElderMode ? '72px' : '56px' }}
    >
      <div className="flex items-center gap-3">
        <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
        <h2 className={`font-semibold text-foreground hidden sm:block ${isElderMode ? 'text-xl' : 'text-base'}`}>
          Good morning {user?.username ? `${user.username}` : ""}! You're doing great. 💊
        </h2>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={toggleElderMode}
          className={`flex items-center gap-2 rounded-xl border border-border px-3 transition-all duration-200 hover:bg-accent ${
            isElderMode
              ? 'h-12 text-base bg-primary text-primary-foreground border-primary hover:bg-primary/90'
              : 'h-9 text-sm'
          }`}
          title="Toggle Elder Mode"
        >
          <Accessibility className={`${isElderMode ? 'w-5 h-5' : 'w-4 h-4'}`} strokeWidth={2.5} />
          <span className="hidden sm:inline">{isElderMode ? 'Elder On' : 'Elder'}</span>
        </button>

        <button
          onClick={toggleDarkMode}
          className={`flex items-center justify-center rounded-xl border border-border transition-all duration-200 hover:bg-accent ${
            isElderMode ? 'w-12 h-12' : 'w-9 h-9'
          }`}
          title="Toggle Dark Mode"
        >
          {isDarkMode ? (
            <Sun className={`${isElderMode ? 'w-5 h-5' : 'w-4 h-4'}`} />
          ) : (
            <Moon className={`${isElderMode ? 'w-5 h-5' : 'w-4 h-4'}`} />
          )}
        </button>
      </div>
    </header>
  );
}

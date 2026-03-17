import { LayoutDashboard, Pill, History, BarChart3, Settings, Menu, LogOut } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import { useElder } from "@/context/ElderContext";
import { useAuth } from "@/context/AuthContext";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";

const items = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Medicines", url: "/medicines", icon: Pill },
  { title: "History", url: "/history", icon: History },
  { title: "Reports", url: "/reports", icon: BarChart3 },
  { title: "Settings", url: "/settings", icon: Settings },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();
  const { isElderMode } = useElder();
  const { logout } = useAuth();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader 
        className={`flex flex-row items-center border-b border-border shrink-0 transition-all ${collapsed ? 'justify-center px-0' : (isElderMode ? 'justify-start px-6' : 'justify-start px-4')}`} 
        style={{ height: isElderMode ? '72px' : '56px' }}
      >
        {!collapsed && (
          <div className="flex items-center gap-3 h-full">
            <div className="flex items-center justify-center w-8 h-8 lg:w-10 lg:h-10 overflow-hidden shrink-0">
              <img src="/Untitled%20design%20(1).png" alt="Cura Logo" className="w-full h-full object-contain drop-shadow-sm" />
            </div>
            <span className={`font-bold text-foreground ${isElderMode ? 'text-2xl' : 'text-xl'}`}>
              Cura
            </span>
          </div>
        )}
        {collapsed && (
          <div className="flex items-center justify-center w-8 h-8 lg:w-10 lg:h-10 mx-auto overflow-hidden shrink-0">
            <img src="/Untitled%20design%20(1).png" alt="Cura Logo" className="w-full h-full object-contain drop-shadow-sm" />
          </div>
        )}
      </SidebarHeader>

      <SidebarContent className={`${isElderMode ? 'px-4' : 'px-2'}`}>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title} className={`${isElderMode ? 'mb-2' : 'mb-1'}`}>
                  <SidebarMenuButton asChild className={`${isElderMode ? 'h-14 text-lg' : 'h-11'}`}>
                    <NavLink
                      to={item.url}
                      end={item.url === "/dashboard"}
                      className="flex items-center gap-3 rounded-xl px-3 py-2 text-sidebar-foreground transition-all duration-200 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                      activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-semibold"
                    >
                      <item.icon className={`${isElderMode ? 'w-6 h-6' : 'w-5 h-5'} shrink-0`} strokeWidth={2} />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className={`${isElderMode ? 'p-6' : 'p-4'}`}>
        <button 
           onClick={logout}
           className={`w-full flex items-center justify-center gap-2 rounded-xl bg-destructive/10 text-destructive font-bold transition-all hover:bg-destructive hover:text-destructive-foreground active:scale-95 ${isElderMode ? 'px-6 py-4 text-xl mb-4' : 'px-4 py-2 text-sm mb-2'}`}
        >
          <LogOut className={`${isElderMode ? 'w-6 h-6' : 'w-4 h-4'} shrink-0`} strokeWidth={2.5} />
          {!collapsed && <span>Sign Out</span>}
        </button>

        {!collapsed && (
          <p className="text-xs text-muted-foreground text-center">
            Cura v1.0 — Your health companion
          </p>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}

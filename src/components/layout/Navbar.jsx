import { useState, useRef, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useLocation } from "react-router-dom";
import { Bell, ChevronRight, Menu, Search } from "lucide-react";
import { cn } from "../../utils/cn";
import NotificationDropdown from "../notifications/NotificationDropdown";

const Navbar = ({ onMenuClick }) => {
  const { user } = useAuth();
  const location = useLocation();
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const notifRef = useRef(null);

  const pathnames = location.pathname.split("/").filter((x) => x);

  useEffect(() => {
    function handleClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setIsNotifOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [notifRef]);
  
  return (
    <header className="h-16 bg-white border-b border-border sticky top-0 z-40 px-4 md:px-8 shadow-subtle">
      <div className="h-full flex items-center justify-between gap-4">
        {/* Left Side: Menu Toggle + Breadcrumbs */}
        <div className="flex items-center gap-3 md:gap-4 overflow-hidden">
            <button 
                onClick={onMenuClick}
                className="p-2 -ml-2 rounded-lg hover:bg-soft text-muted lg:hidden shrink-0"
            >
                <Menu size={20} />
            </button>
            
            {/* Breadcrumbs - Hidden on very small screens, visible on md+ */}
            <div className="hidden md:flex items-center gap-2 overflow-hidden">
                <span className="text-[10px] font-bold text-muted/60 uppercase tracking-widest shrink-0">HRM</span>
                {pathnames.map((name, i) => (
                    <div key={i} className="flex items-center gap-2">
                        <ChevronRight size={14} className="text-border shrink-0" />
                        <span className={cn(
                            "text-xs font-semibold uppercase tracking-wide truncate",
                            i === pathnames.length - 1 ? "text-foreground" : "text-muted"
                        )}>
                            {name.replace("-", " ")}
                        </span>
                    </div>
                ))}
            </div>

            {/* Simple Page Title - Visible on Mobile */}
            <h2 className="text-sm font-bold text-foreground truncate md:hidden">
              {pathnames[pathnames.length - 1]?.replace("-", " ") || "Dashboard"}
            </h2>
        </div>

        {/* Right Side: Actions + User */}
        <div className="flex items-center gap-2 md:gap-4 shrink-0">
            {/* Global Search - Hidden on small mobile */}
            <button className="p-2 rounded-lg text-muted hover:bg-soft hover:text-foreground hidden sm:flex">
              <Search size={20} />
            </button>

            {/* Notification Bell */}
            <div className="relative" ref={notifRef}>
                <button 
                    onClick={() => setIsNotifOpen(!isNotifOpen)}
                    className={cn(
                    "relative p-2 rounded-lg transition-all",
                    isNotifOpen ? "bg-soft text-primary" : "text-muted hover:bg-soft hover:text-foreground"
                    )}
                >
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full ring-2 ring-white"></span>
                </button>
                {isNotifOpen && <NotificationDropdown onClose={() => setIsNotifOpen(false)} />}
            </div>
            
            <div className="h-6 w-px bg-border hidden sm:block"></div>

            {/* User Profile */}
            <div className="flex items-center gap-2 md:gap-3 group cursor-pointer pl-1">
                <div className="text-right hidden sm:block">
                    <p className="text-sm font-bold text-foreground leading-none truncate max-w-[120px]">{user?.name}</p>
                    <p className="text-[10px] text-muted font-bold uppercase tracking-wider mt-1">{user?.role}</p>
                </div>
                <div className="relative">
                    <img
                        src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name}&background=4f46e5&color=fff`}
                        alt={user?.name}
                        className="w-8 h-8 md:w-9 md:h-9 rounded-full object-cover border-2 border-border group-hover:border-primary transition-colors shrink-0"
                    />
                    <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-success rounded-full ring-2 ring-white"></div>
                </div>
            </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

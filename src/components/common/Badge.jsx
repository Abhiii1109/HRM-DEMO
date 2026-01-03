import { cn } from "../../utils/cn";

const Badge = ({ children, variant = "default", className, dot = false }) => {
  const variants = {
    default: "bg-soft text-muted border-border",
    success: "bg-success-soft text-success border-success/20",
    warning: "bg-warning-soft text-warning border-warning/20",
    error: "bg-error-soft text-error border-error/20",
    info: "bg-info-soft text-info border-info/20",
    primary: "bg-primary/10 text-primary border-primary/20",
  };

  const dotColors = {
    default: "bg-muted",
    success: "bg-success",
    warning: "bg-warning",
    error: "bg-error",
    info: "bg-info",
    primary: "bg-primary",
  };

  return (
    <span className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border", 
        variants[variant], 
        className
    )}>
      {dot && <span className={cn("w-1.5 h-1.5 rounded-full", dotColors[variant])}></span>}
      {children}
    </span>
  );
};

export default Badge;

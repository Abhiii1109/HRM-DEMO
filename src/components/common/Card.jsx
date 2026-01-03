import { cn } from "../../utils/cn";
import Skeleton from "./Skeleton";

const Card = ({ children, className, title, subtitle, loading, accent, icon: Icon, ...props }) => {
  const accentColors = {
    primary: "border-l-primary",
    success: "border-l-success",
    warning: "border-l-warning",
    error: "border-l-error",
    info: "border-l-info",
  };

  return (
    <div 
      className={cn(
        "bg-white rounded-xl border border-border shadow-card transition-all duration-300 hover:shadow-lift",
        "p-6",
        accent && `border-l-4 ${accentColors[accent]}`,
        className
      )} 
      {...props}
    >
      {(title || subtitle || Icon) && (
        <div className="mb-6 flex items-start justify-between">
          <div className="flex-1">
            {title && <h3 className="text-lg font-semibold text-foreground leading-tight">{title}</h3>}
            {subtitle && <p className="text-sm text-muted mt-1 leading-relaxed">{subtitle}</p>}
          </div>
          {Icon && (
            <div className="ml-4 p-2 rounded-lg bg-soft text-muted">
              <Icon size={20} />
            </div>
          )}
        </div>
      )}
      
      {loading ? (
        <div className="space-y-4">
          <Skeleton className="h-4 w-3/4 rounded-md" />
          <Skeleton className="h-32 w-full rounded-lg" />
        </div>
      ) : (
        children
      )}
    </div>
  );
};

export default Card;

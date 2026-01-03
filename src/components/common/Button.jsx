import { cn } from "../../utils/cn";

const Button = ({ children, variant = "primary", className, size = "md", ...props }) => {
  const baseStyles = "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]";
  
  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2.5 text-sm",
    lg: "px-6 py-3 text-base",
  };
  
  const variants = {
    primary: "bg-primary text-primary-foreground hover:bg-primary-hover shadow-md hover:shadow-lg focus:ring-primary",
    secondary: "bg-white text-primary border-2 border-primary hover:bg-soft focus:ring-primary",
    ghost: "text-muted hover:bg-soft hover:text-foreground",
    success: "bg-success text-success-foreground hover:opacity-90 shadow-md hover:shadow-lg",
    danger: "bg-error text-error-foreground hover:opacity-90 shadow-md hover:shadow-lg",
  };

  return (
    <button className={cn(baseStyles, sizes[size], variants[variant], className)} {...props}>
      {children}
    </button>
  );
};

export default Button;

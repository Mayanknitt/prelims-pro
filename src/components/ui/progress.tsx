import * as React from "react";
import { cn } from "@/lib/utils";

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  max?: number;
  variant?: "default" | "success" | "warning";
}

function Progress({
  className,
  value = 0,
  max = 100,
  variant = "default",
  ...props
}: ProgressProps) {
  const percentage = Math.min((value / max) * 100, 100);

  const variantStyles = {
    default: "bg-blue-600",
    success: "bg-green-600",
    warning: "bg-amber-500",
  };

  return (
    <div
      className={cn(
        "h-2 w-full overflow-hidden rounded-full bg-gray-100",
        className
      )}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      {...props}
    >
      <div
        className={cn(
          "h-full rounded-full transition-all duration-500 ease-out",
          variantStyles[variant]
        )}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}

Progress.displayName = "Progress";

export { Progress };

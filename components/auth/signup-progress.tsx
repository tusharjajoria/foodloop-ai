import { cn } from "@/lib/utils";

type SignupProgressProps = {
  step: number;
  totalSteps: number;
};

export function SignupProgress({ step, totalSteps }: SignupProgressProps) {
  return (
    <div className="w-full max-w-sm">
      <div className="relative h-1 rounded-full bg-muted">
        <div className="absolute inset-y-0 left-0 rounded-full bg-primary transition-all duration-500" style={{ width: `${((step - 1) / (totalSteps - 1)) * 100}%` }} />
      </div>
      <div className="-mt-2 flex justify-between">
        {Array.from({ length: totalSteps }).map((_, index) => {
          const itemStep = index + 1;
          return (
            <span
              key={itemStep}
              className={cn(
                "h-4 w-4 rounded-full border-2 border-muted bg-background transition-all duration-300",
                itemStep <= step && "scale-110 border-primary bg-primary"
              )}
            />
          );
        })}
      </div>
    </div>
  );
}

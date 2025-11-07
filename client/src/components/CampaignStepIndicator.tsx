import { cn } from "@/lib/utils";

interface Step {
  number: number;
  title: string;
  subtitle: string;
}

interface CampaignStepIndicatorProps {
  currentStep: number;
  steps: Step[];
}

export default function CampaignStepIndicator({ currentStep, steps }: CampaignStepIndicatorProps) {
  return (
    <div className="w-full" data-testid="campaign-step-indicator">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-center flex-1">
            <div className="flex flex-col items-center relative">
              <div
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-colors",
                  currentStep >= step.number
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                )}
                data-testid={`step-${step.number}`}
              >
                {currentStep > step.number ? (
                  <span className="material-icons text-lg">check</span>
                ) : (
                  step.number
                )}
              </div>
              <div className="mt-2 text-center min-w-[120px]">
                <p className={cn(
                  "text-xs font-medium",
                  currentStep >= step.number ? "text-foreground" : "text-muted-foreground"
                )}>
                  {step.title}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">{step.subtitle}</p>
              </div>
            </div>
            {index < steps.length - 1 && (
              <div className="flex-1 h-0.5 mx-2 mb-8">
                <div
                  className={cn(
                    "h-full transition-colors",
                    currentStep > step.number ? "bg-primary" : "bg-muted"
                  )}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

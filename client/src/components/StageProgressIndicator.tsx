interface Stage {
  number: number;
  title: string;
  subtitle: string;
}

interface StageProgressIndicatorProps {
  currentStage: number;
  stages: Stage[];
}

export default function StageProgressIndicator({ currentStage, stages }: StageProgressIndicatorProps) {
  return (
    <div className="w-full py-6">
      <div className="flex items-center justify-between relative">
        {/* Connecting Line */}
        <div className="absolute top-6 left-0 right-0 h-1 bg-muted" style={{ zIndex: 0 }}>
          <div 
            className="h-full bg-primary transition-all duration-500"
            style={{ width: `${((currentStage - 1) / (stages.length - 1)) * 100}%` }}
          />
        </div>

        {/* Stages */}
        {stages.map((stage, index) => {
          const isCompleted = stage.number < currentStage;
          const isCurrent = stage.number === currentStage;
          const stageNumber = stage.number;

          return (
            <div key={stageNumber} className="flex flex-col items-center" style={{ zIndex: 1, flex: 1 }}>
              {/* Circle */}
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                  isCompleted || isCurrent
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}
                data-testid={`stage-indicator-${stageNumber}`}
              >
                {isCompleted ? (
                  <span className="material-icons text-lg">check</span>
                ) : (
                  stageNumber
                )}
              </div>
              
              {/* Text */}
              <div className="mt-3 text-center max-w-[120px]">
                <p className={`text-sm font-medium ${
                  isCompleted || isCurrent ? 'text-foreground' : 'text-muted-foreground'
                }`}>
                  {stage.title}
                </p>
                <p className="text-xs text-muted-foreground mt-1">{stage.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

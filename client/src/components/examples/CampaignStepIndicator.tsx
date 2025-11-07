import { useState } from 'react';
import CampaignStepIndicator from '../CampaignStepIndicator';
import { Button } from '@/components/ui/button';

export default function CampaignStepIndicatorExample() {
  const [currentStep, setCurrentStep] = useState(4);

  const steps = [
    { number: 1, title: "Campaign Requisition", subtitle: "& Identification" },
    { number: 2, title: "Campaign Design", subtitle: "" },
    { number: 3, title: "Preparation", subtitle: "of Campaign Execution" },
    { number: 4, title: "Campaign Execution", subtitle: "& Calling" },
    { number: 5, title: "Campaign Analysis", subtitle: "" },
    { number: 6, title: "Campaign Reporting", subtitle: "" },
    { number: 7, title: "Report Sharing", subtitle: "" },
    { number: 8, title: "Follow-Up", subtitle: "& Impact Assessment" },
  ];

  return (
    <div className="p-8 space-y-8">
      <CampaignStepIndicator currentStep={currentStep} steps={steps} />
      <div className="flex gap-2 justify-center">
        <Button
          variant="outline"
          onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
          disabled={currentStep === 1}
        >
          Previous
        </Button>
        <Button
          onClick={() => setCurrentStep(Math.min(8, currentStep + 1))}
          disabled={currentStep === 8}
        >
          Next
        </Button>
      </div>
    </div>
  );
}

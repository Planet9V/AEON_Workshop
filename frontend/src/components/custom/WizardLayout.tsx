"use client";

import { motion } from "framer-motion";
import { CheckCircle, Circle } from "lucide-react";

const steps = [
  { step: 1, title: "Scoping", description: "Define the System under Consideration (SuC)." },
  { step: 2, title: "Impacts", description: "Define impact categories from safety analyses." },
  { step: 3, title: "Assessment", description: "Conduct the High-Level Risk Assessment." },
];

export function WizardLayout({ currentStep, children }) {
  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="w-full lg:w-1/4">
        <div className="p-4 border rounded-lg bg-card text-card-foreground">
          {steps.map((step) => (
            <div key={step.step} className="flex items-center gap-4 py-2">
              <div className="flex flex-col items-center">
                {currentStep > step.step ? (
                  <CheckCircle className="w-6 h-6 text-green-500" />
                ) : (
                  <Circle className={`w-6 h-6 ${currentStep === step.step ? 'text-primary' : 'text-muted-foreground'}`} />
                )}
                {step.step < steps.length && <div className="w-px h-8 bg-border" />}
              </div>
              <div>
                <h3 className={`font-semibold ${currentStep === step.step ? 'text-primary' : ''}`}>{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="w-full lg:w-3/4">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}

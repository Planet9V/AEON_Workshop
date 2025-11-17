"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SucForm } from "@/components/custom/SucForm";

export default function HaraWizardPage() {
  const [step, setStep] = useState(1);

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Initial Risk Assessment (HARA) Wizard</h1>
      <Card>
        <CardHeader>
          <CardTitle>
            {step === 1 && "Step 1: Define System under Consideration"}
            {step === 2 && "Step 2: Define Impact Categories"}
            {step === 3 && "Step 3: Conduct HARA Workshop"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {step === 1 && <SucForm />}
          {step === 2 && <div>Step 2 Content</div>}
          {step === 3 && <div>Step 3 Content</div>}
          <div className="flex justify-between mt-4">
            <Button onClick={prevStep} disabled={step === 1}>Previous</Button>
            <Button onClick={nextStep} disabled={step === 3}>Next</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

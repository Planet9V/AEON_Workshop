"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WizardLayout } from "@/components/custom/WizardLayout";
import { SucForm } from "@/components/custom/SucForm";
import { ImpactCategoriesStep } from "@/components/custom/ImpactCategoriesStep";
import { HaraWorkshopGrid } from "@/components/custom/HaraWorkshopGrid";

const API_URL = 'http://localhost:3001/api/hara';

export default function HaraWizardPage() {
  const [step, setStep] = useState(1);
  const sucFormRef = useRef();
  const impactCategoriesRef = useRef();
  const haraGridRef = useRef();

  const handleSave = async (data, endpoint) => {
    try {
      await fetch(`${API_URL}/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
    } catch (error) {
      console.error(`Failed to save ${endpoint} data:`, error);
    }
  };

  const nextStep = () => {
    if (step === 1) handleSave(sucFormRef.current.getFormData(), 'suc');
    if (step === 2) handleSave(impactCategoriesRef.current.getCategories(), 'impact-categories');
    setStep(s => s + 1);
  };

  const prevStep = () => setStep(s => s - 1);

  const finishWizard = () => {
    handleSave(haraGridRef.current.getRisks(), 'risks');
    console.log("Wizard finished!");
  };

  return (
    <WizardLayout currentStep={step}>
      <Card>
        <CardHeader>
          <CardTitle>
            {step === 1 && "Step 1: Define System under Consideration"}
            {step === 2 && "Step 2: Define Impact Categories"}
            {step === 3 && "Step 3: Conduct HARA Workshop"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {step === 1 && <SucForm ref={sucFormRef} />}
          {step === 2 && <ImpactCategoriesStep ref={impactCategoriesRef} />}
          {step === 3 && <HaraWorkshopGrid ref={haraGridRef} />}
          <div className="flex justify-between mt-4">
            <Button onClick={prevStep} disabled={step === 1} variant="outline">Previous</Button>
            {step < 3 && <Button onClick={nextStep}>Next</Button>}
            {step === 3 && <Button onClick={finishWizard}>Finish</Button>}
          </div>
        </CardContent>
      </Card>
    </WizardLayout>
  );
}

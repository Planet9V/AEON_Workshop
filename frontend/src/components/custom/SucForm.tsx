"use client";

import { useState, forwardRef, useImperativeHandle } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Info, Building, FileText, Locate } from "lucide-react";

export const SucForm = forwardRef((props, ref) => {
  const [formData, setFormData] = useState({});

  useImperativeHandle(ref, () => ({
    getFormData: () => formData,
  }));

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  return (
    <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-2">
        <Label htmlFor="name" className="flex items-center gap-2">
          <FileText className="w-4 h-4" /> System Name
        </Label>
        <Input id="name" placeholder="e.g., Boiler Control Loop" onChange={handleChange} />
        <p className="text-xs text-muted-foreground">
          The official name of the system being assessed.
        </p>
      </div>
      <div className="space-y-2">
        <Label htmlFor="location" className="flex items-center gap-2">
            <Building className="w-4 h-4" /> Plant / Location
        </Label>
        <Input id="location" placeholder="e.g., Springfield Plant, Sector 7G" onChange={handleChange} />
        <p className="text-xs text-muted-foreground">
            The physical location of the IACS.
        </p>
      </div>
      <div className="md:col-span-2 space-y-2">
        <Label htmlFor="description" className="flex items-center gap-2">
            <Info className="w-4 h-4" /> Description
        </Label>
        <Input id="description" placeholder="Controls the primary boiler and steam distribution..." onChange={handleChange} />
        <p className="text-xs text-muted-foreground">
            A brief, high-level description of the system's function.
        </p>
      </div>
      <div className="md:col-span-2 space-y-2">
        <Label htmlFor="boundaries" className="flex items-center gap-2">
            <Locate className="w-4 h-4" /> Network Boundaries
        </Label>
        <Input id="boundaries" placeholder="e.g., VLAN 10, 192.168.10.0/24" onChange={handleChange} />
        <p className="text-xs text-muted-foreground">
            Define the logical and physical boundaries of the SuC.
        </p>
      </div>
    </form>
  );
});

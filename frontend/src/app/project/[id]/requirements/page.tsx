"use client";

import { useState, useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RequirementsTable } from "@/components/custom/RequirementsTable";

const API_URL = 'http://localhost:3001/api/requirements';

export default function RequirementsEnginePage() {
  const [selectedZone, setSelectedZone] = useState("Zone-A");
  const [selectedSl, setSelectedSl] = useState(1);
  const [requirements, setRequirements] = useState([]);

  useEffect(() => {
    async function fetchRequirements() {
      try {
        const response = await fetch(`${API_URL}/${selectedSl}`);
        const data = await response.json();
        setRequirements(data);
      } catch (error) {
        console.error('Failed to fetch requirements:', error);
      }
    }
    fetchRequirements();
  }, [selectedSl]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Requirements Engine</h1>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Security Requirements Checklist</CardTitle>
          <div className="flex items-center gap-4">
            <Select value={selectedZone} onValueChange={setSelectedZone}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select a Zone" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Zone-A">Zone-A (SIS)</SelectItem>
                <SelectItem value="Zone-B">Zone-B (DCS)</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedSl.toString()} onValueChange={(val) => setSelectedSl(parseInt(val))}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select SL-T" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">SL-T 1</SelectItem>
                <SelectItem value="2">SL-T 2</SelectItem>
                <SelectItem value="3">SL-T 3</SelectItem>
                <SelectItem value="4">SL-T 4</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <RequirementsTable requirements={requirements} />
        </CardContent>
      </Card>
    </div>
  );
}

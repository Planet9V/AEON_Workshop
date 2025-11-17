"use client";

import { useState, forwardRef, useImperativeHandle } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { PlusCircle, Trash2, MoreVertical, MessageSquare } from "lucide-react";

const severityPills = [
    { level: 1, label: "Low", color: "bg-green-500" },
    { level: 2, label: "Medium", color: "bg-yellow-500" },
    { level: 3, label: "High", color: "bg-orange-500" },
    { level: 4, label: "Critical", color: "bg-red-500" },
    { level: 5, label: "Catastrophic", color: "bg-purple-500" },
];

export const HaraWorkshopGrid = forwardRef((props, ref) => {
  const [risks, setRisks] = useState([
    { id: 1, asset: "Boiler Control Loop", impact: 5, justification: "Worst-case scenario could lead to a catastrophic failure." },
  ]);

  useImperativeHandle(ref, () => ({
    getRisks: () => risks,
  }));

  const addRisk = () => {
    const newId = risks.length > 0 ? Math.max(...risks.map(r => r.id)) + 1 : 1;
    setRisks([...risks, { id: newId, asset: "", impact: 1, justification: "" }]);
  };

  const removeRisk = (id) => {
    setRisks(risks.filter(r => r.id !== id));
  };

  const handleChange = (id, field, value) => {
    setRisks(risks.map(r => r.id === id ? { ...r, [field]: value } : r));
  };

  return (
    <div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-1/2">High-Level Asset or Function</TableHead>
            <TableHead>Worst-Case Impact</TableHead>
            <TableHead className="text-right"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {risks.map((risk) => (
            <TableRow key={risk.id}>
              <TableCell>
                <Input value={risk.asset} onChange={(e) => handleChange(risk.id, 'asset', e.target.value)} placeholder="e.g., Water Treatment System" />
              </TableCell>
              <TableCell>
                <div className="flex gap-1">
                  {severityPills.map(pill => (
                    <button key={pill.level} className={`w-1/5 h-8 rounded-md ${risk.impact === pill.level ? pill.color : 'bg-muted hover:bg-muted/80'}`} onClick={() => handleChange(risk.id, 'impact', pill.level)} />
                  ))}
                </div>
              </TableCell>
              <TableCell className="text-right">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MessageSquare className="w-4 h-4" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent>
                    <div className="grid gap-4">
                      <div className="space-y-2">
                        <h4 className="font-medium leading-none">Justification</h4>
                        <p className="text-sm text-muted-foreground">Explain the reasoning for the assigned impact level.</p>
                      </div>
                      <Input value={risk.justification} onChange={(e) => handleChange(risk.id, 'justification', e.target.value)} />
                    </div>
                  </PopoverContent>
                </Popover>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                            <MoreVertical className="w-4 h-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => removeRisk(risk.id)}>
                            <Trash2 className="w-4 h-4 mr-2" /> Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Button onClick={addRisk} variant="outline" className="mt-4">
        <PlusCircle className="w-4 h-4 mr-2" /> Add Risk
      </Button>
    </div>
  );
});

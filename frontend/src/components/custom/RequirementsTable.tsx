"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Paperclip } from "lucide-react";
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";
import { EvidencePanel } from "./EvidencePanel";

const slColors = {
  1: "bg-blue-100 text-blue-800",
  2: "bg-yellow-100 text-yellow-800",
  3: "bg-orange-100 text-orange-800",
  4: "bg-red-100 text-red-800",
};

export function RequirementsTable({ requirements }) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[50px]"></TableHead>
            <TableHead className="w-[150px]">Requirement ID</TableHead>
            <TableHead>Description</TableHead>
            <TableHead className="w-[100px]">SL</TableHead>
            <TableHead className="w-[100px]">Evidence</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {requirements.map((req) => (
            <TableRow key={req.id}>
              <TableCell>
                <Checkbox />
              </TableCell>
              <TableCell className="font-medium">{req.id}</TableCell>
              <TableCell>{req.description}</TableCell>
              <TableCell>
                <span className={`px-2 py-1 rounded-full text-xs ${slColors[req.sl]}`}>
                  SL {req.sl}
                </span>
              </TableCell>
              <TableCell>
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="icon">
                      <Paperclip className="h-4 w-4" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent className="w-[400px] sm:w-[540px]">
                    <EvidencePanel requirement={req} />
                  </SheetContent>
                </Sheet>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

"use client";

import { useState, forwardRef, useImperativeHandle } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, PlusCircle, Flame, Shield, DollarSign, Zap } from "lucide-react";

const categoryIcons = {
  Safety: <Flame className="w-4 h-4 text-red-500" />,
  Operational: <Zap className="w-4 h-4 text-yellow-500" />,
  Financial: <DollarSign className="w-4 h-4 text-green-500" />,
  Reputation: <Shield className="w-4 h-4 text-blue-500" />,
};

const severityColors = {
  1: "bg-green-100 text-green-800",
  2: "bg-yellow-100 text-yellow-800",
  3: "bg-orange-100 text-orange-800",
  4: "bg-red-100 text-red-800",
  5: "bg-purple-100 text-purple-800",
};

export const ImpactCategoriesTable = forwardRef((props, ref) => {
  const [categories, setCategories] = useState([
    { id: 1, category: "Safety", severity: 5, description: "Potential for serious injury or loss of life." },
    { id: 2, category: "Operational", severity: 4, description: "Significant disruption to production." },
  ]);

  useImperativeHandle(ref, () => ({
    getCategories: () => categories,
  }));

  const addCategory = () => {
    const newId = categories.length > 0 ? Math.max(...categories.map(c => c.id)) + 1 : 1;
    setCategories([...categories, { id: newId, category: "", severity: 1, description: "" }]);
  };

  const removeCategory = (id) => {
    setCategories(categories.filter(c => c.id !== id));
  };

  const handleChange = (id, field, value) => {
    setCategories(categories.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  return (
    <div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-1/3">Category</TableHead>
            <TableHead className="w-1/6">Severity (1-5)</TableHead>
            <TableHead>Description</TableHead>
            <TableHead className="text-right"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {categories.map((cat) => (
            <TableRow key={cat.id}>
              <TableCell>
                <div className="flex items-center gap-2">
                  {categoryIcons[cat.category] || <div className="w-4 h-4" />}
                  <Input value={cat.category} onChange={(e) => handleChange(cat.id, 'category', e.target.value)} />
                </div>
              </TableCell>
              <TableCell>
                <Select value={cat.severity.toString()} onValueChange={(value) => handleChange(cat.id, 'severity', parseInt(value))}>
                  <SelectTrigger className={severityColors[cat.severity]}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5].map(s => (
                      <SelectItem key={s} value={s.toString()} className={severityColors[s]}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </TableCell>
              <TableCell>
                <Input value={cat.description} onChange={(e) => handleChange(cat.id, 'description', e.target.value)} />
              </TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="icon" onClick={() => removeCategory(cat.id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Button onClick={addCategory} variant="outline" className="mt-4">
        <PlusCircle className="w-4 h-4 mr-2" /> Add Category
      </Button>
    </div>
  );
});

"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FileText, Building, Server, Shield, Cpu, Info } from "lucide-react";

export function AssetForm({ asset, onSave }) {
  // In a real app, you'd use a form library like react-hook-form
  // For this mock, we'll just use a simple state object
  const [formData, setFormData] = useState(asset || {});

  const handleChange = (id, value) => {
    setFormData({ ...formData, [id]: value });
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button>
            Create Asset
        </Button>
      </SheetTrigger>
      <SheetContent className="w-[400px] sm:w-[540px]">
        <SheetHeader>
          <SheetTitle>{asset ? "Edit Asset" : "Create New Asset"}</SheetTitle>
          <SheetDescription>
            Enter the details of the IACS asset below.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right flex items-center gap-2">
                <FileText className="w-4 h-4" /> Name
            </Label>
            <Input id="name" value={formData.name || ""} onChange={(e) => handleChange('name', e.target.value)} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="asset_type" className="text-right flex items-center gap-2">
                <Cpu className="w-4 h-4" /> Type
            </Label>
            <Select onValueChange={(value) => handleChange('asset_type', value)}>
                <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select asset type" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="ED">Embedded Device (ED)</SelectItem>
                    <SelectItem value="HD">Host Device (HD)</SelectItem>
                    <SelectItem value="ND">Network Device (ND)</SelectItem>
                    <SelectItem value="SA">Software Application (SA)</SelectItem>
                </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="manufacturer" className="text-right flex items-center gap-2">
                <Building className="w-4 h-4" /> Manufacturer
            </Label>
            <Input id="manufacturer" value={formData.manufacturer || ""} onChange={(e) => handleChange('manufacturer', e.target.value)} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="criticality" className="text-right flex items-center gap-2">
                <Shield className="w-4 h-4" /> Criticality
            </Label>
            <Select onValueChange={(value) => handleChange('criticality', value)}>
                <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select criticality" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="Business">Business</SelectItem>
                    <SelectItem value="Safety">Safety</SelectItem>
                    <SelectItem value="Security">Security</SelectItem>
                </SelectContent>
            </Select>
          </div>
        </div>
        <Button onClick={() => onSave(formData)}>Save</Button>
      </SheetContent>
    </Sheet>
  );
}

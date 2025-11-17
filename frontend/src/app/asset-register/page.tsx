"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { AssetTable } from "@/components/custom/AssetTable";
import { AssetForm } from "@/components/custom/AssetForm";

const API_URL = 'http://localhost:3001/api/assets';

export default function AssetRegisterPage() {
  const [assets, setAssets] = useState([]);
  const [globalFilter, setGlobalFilter] = useState("");

  useEffect(() => {
    async function fetchAssets() {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        setAssets(data);
      } catch (error) {
        console.error('Failed to fetch assets:', error);
      }
    }
    fetchAssets();
  }, []);

  const handleSave = async (newAsset) => {
    try {
      if (newAsset.id) {
        const response = await fetch(`${API_URL}/${newAsset.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newAsset),
        });
        const savedAsset = await response.json();
        setAssets(assets.map(a => a.id === savedAsset.id ? savedAsset : a));
      } else {
        const response = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newAsset),
        });
        const savedAsset = await response.json();
        setAssets([...assets, savedAsset]);
      }
    } catch (error) {
      console.error('Failed to save asset:', error);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">IACS Asset Register</h1>
        <AssetForm onSave={handleSave} />
      </div>
      <div className="flex items-center gap-2 mb-4">
        <Search className="w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search assets..."
          value={globalFilter}
          onChange={(e) => setGlobalFilter(e.target.value)}
        />
      </div>
      <AssetTable data={assets} />
    </div>
  );
}

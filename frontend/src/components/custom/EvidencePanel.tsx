"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { FileUpload } from "./FileUpload";
import { UploadCloud, Link, Trash2, FileText as FileIcon } from "lucide-react";

const API_URL = 'http://localhost:3001/api/evidence';

export function EvidencePanel({ requirement }) {
  const [evidence, setEvidence] = useState([]);
  const [linkUrl, setLinkUrl] = useState("");

  useEffect(() => {
    async function fetchEvidence() {
      try {
        const response = await fetch(`${API_URL}/${requirement.id}`);
        const data = await response.json();
        setEvidence(data);
      } catch (error) {
        console.error('Failed to fetch evidence:', error);
      }
    }
    fetchEvidence();
  }, [requirement.id]);

  const handleAttachLink = async () => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ requirementId: requirement.id, type: "link", name: linkUrl }),
      });
      const newEvidence = await response.json();
      setEvidence([...evidence, newEvidence]);
      setLinkUrl("");
    } catch (error) {
      console.error('Failed to attach link:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        setEvidence(evidence.filter(e => e.id !== id));
    } catch (error) {
        console.error('Failed to delete evidence:', error);
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold">{requirement.id}</h2>
        <p className="text-muted-foreground">{requirement.description}</p>
      </div>
      <Separator />
      <div className="mt-6">
        <h3 className="text-md font-semibold mb-4">Attach New Evidence</h3>
        <div className="space-y-6">
          <div>
            <Label className="flex items-center gap-2 mb-2">
              <UploadCloud className="w-4 h-4" /> Upload a File
            </Label>
            <FileUpload />
          </div>
          <div>
            <Label htmlFor="link" className="flex items-center gap-2 mb-2">
              <Link className="w-4 h-4" /> Link to External Evidence
            </Label>
            <div className="flex gap-2">
              <Input id="link" placeholder="https://example.com/ticket/123" value={linkUrl} onChange={(e) => setLinkUrl(e.target.value)} />
              <Button onClick={handleAttachLink}>Attach</Button>
            </div>
          </div>
        </div>
      </div>
      <Separator className="my-6" />
      <div>
        <h3 className="text-md font-semibold mb-4">Attached Evidence</h3>
        <ul className="space-y-2">
          {evidence.map((item) => (
            <li key={item.id} className="flex items-center justify-between p-2 rounded-md border">
              <div className="flex items-center gap-2">
                {item.type === "file" ? <FileIcon className="w-4 h-4" /> : <Link className="w-4 h-4" />}
                <span>{item.name}</span>
              </div>
              <Button variant="ghost" size="icon" onClick={() => handleDelete(item.id)}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

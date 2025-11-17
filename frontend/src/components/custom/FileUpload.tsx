"use client";

import { UploadCloud } from "lucide-react";

export function FileUpload() {
  return (
    <div className="border-2 border-dashed border-muted-foreground rounded-lg p-8 text-center">
      <UploadCloud className="w-12 h-12 mx-auto text-muted-foreground" />
      <p className="mt-4 text-muted-foreground">
        Drag and drop your FMEA, HAZOP, or other safety analysis documents here.
      </p>
      <p className="text-xs text-muted-foreground mt-2">
        (PDF, DOCX, XLSX up to 10MB)
      </p>
      <button className="mt-4 text-sm font-semibold text-primary">
        Or click to browse
      </button>
    </div>
  );
}

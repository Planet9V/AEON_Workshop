"use client";

import { forwardRef, useImperativeHandle, useRef } from "react";
import { FileUpload } from "./FileUpload";
import { ImpactCategoriesTable } from "./ImpactCategoriesTable";

export const ImpactCategoriesStep = forwardRef((props, ref) => {
    const tableRef = useRef();

    useImperativeHandle(ref, () => ({
        getCategories: () => tableRef.current.getCategories(),
    }));

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold">Upload Evidence</h3>
        <p className="text-sm text-muted-foreground">
          Begin by uploading your existing safety analysis documents. This ensures your cyber risk assessment is grounded in your established safety procedures.
        </p>
        <div className="mt-4">
          <FileUpload />
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold">Define Impact Categories</h3>
        <p className="text-sm text-muted-foreground">
          Transcribe the impact categories and their severity ratings from your uploaded documents into the table below.
        </p>
        <div className="mt-4">
          <ImpactCategoriesTable ref={tableRef} />
        </div>
      </div>
    </div>
  );
});

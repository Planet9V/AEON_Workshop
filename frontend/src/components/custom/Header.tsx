"use client";

import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="flex items-center justify-between p-4 border-b">
      <h1 className="text-2xl font-bold">Cyber-62443-Assure</h1>
      <Button variant="outline">User Profile</Button>
    </header>
  );
}

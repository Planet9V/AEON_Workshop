"use client";

import { Card } from "@/components/ui/card";

export function Sidebar() {
  return (
    <aside className="w-64 p-4 border-r">
      <Card>
        <h2 className="text-lg font-bold">Navigation</h2>
        <ul>
          <li className="p-2">Dashboard</li>
          <li className="p-2">Projects</li>
          <li className="p-2">Settings</li>
        </ul>
      </Card>
    </aside>
  );
}

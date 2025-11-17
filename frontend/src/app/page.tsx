import { ThreatCanvas } from "@/components/custom/ThreatCanvas";

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Threat Modeling Canvas</h1>
      <ThreatCanvas />
    </div>
  );
}

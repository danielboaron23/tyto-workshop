import type { Metadata } from "next";
import { BackHeader } from "@/components/back-header";
import { TextBlock } from "@/components/text-block";

export const metadata: Metadata = { title: "Asthma management · Tyto" };

// Placeholder for the program welcome screen (Figma node 0:22246), so the links to /asthma resolve.
export default function AsthmaPage() {
  return (
    <div className="flex flex-1 flex-col bg-tyto-white">
      <BackHeader href="/" />
      <main className="flex flex-1 flex-col justify-center px-3 pb-11">
        <TextBlock title="Asthma management">This screen is coming soon.</TextBlock>
      </main>
    </div>
  );
}

import type { Metadata } from "next";
import { Asset } from "@/components/asset";
import { HealthToolCard } from "@/components/health-tool-card";
import { MemberPicker } from "@/components/member-picker";
import { TabBar } from "@/components/tab-bar";
import { TextBlock } from "@/components/text-block";
import { TopBar } from "@/components/top-bar";

export const metadata: Metadata = { title: "Care Center · Tyto" };

// Care Center. Figma node 0:22341.
export default function CareCenterPage() {
  return (
    <div className="flex flex-1 flex-col bg-tyto-off">
      <TopBar deviceStatus="connected" />
      <div className="mt-2.5">
        <MemberPicker />
      </div>

      <main className="mt-[9px] flex flex-col items-center gap-6 pb-[42px]">
        {/* Empty state */}
        <section className="flex w-full flex-col items-center gap-4 px-8 py-12">
          <Asset name="illustration-care-center-empty" width={162} height={116} />
          <TextBlock size="h4" tone="muted" title="Stay on top of your health">
            Track medications, symptoms and trends. When needed, share them with your clinician.
          </TextBlock>
        </section>

        <div className="w-full pl-3 pr-[13px]">
          <section className="flex flex-col gap-5 rounded-panel bg-tyto-white p-4">
            <h2 className="truncate text-s1">Add health tools</h2>
            <div className="grid grid-cols-2 gap-3">
              <HealthToolCard title="Asthma management" illustration="tool-asthma" tone="lilac" tilted href="/asthma" />
              <HealthToolCard title="Track your medication" illustration="tool-medication" tone="sand" />
              <HealthToolCard title="Join Blood pressure management" illustration="tool-blood-pressure" tone="sage" tilted />
              <HealthToolCard title="Help us improve your health" illustration="tool-more" tone="lilac" />
            </div>
          </section>
        </div>
      </main>

      <TabBar active="care-center" />
    </div>
  );
}

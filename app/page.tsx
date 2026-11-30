import { Asset } from "@/components/asset";
import { HealthToolCard } from "@/components/health-tool-card";
import { AcademyIllustration, MergeProvidersIllustration, SelfCheckupIllustration, SupportIllustration } from "@/components/illustrations";
import { PreparationCard } from "@/components/preparation-card";
import { PrepareCarousel } from "@/components/prepare-carousel";
import { PrimaryButton } from "@/components/primary-button";
import { StepProgress } from "@/components/step-progress";
import { TabBar } from "@/components/tab-bar";
import { TopBar } from "@/components/top-bar";

// Home, first-time user. Figma node 0:22328.
export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col bg-tyto-off">
      <TopBar deviceStatus="disconnected" />

      <main className="flex flex-col">
        {/* Start exam card */}
        <section className="flex min-h-[221px] flex-col justify-center gap-4 overflow-clip border-b border-tyto-gray-3 bg-tyto-white px-5 pb-[19px] pt-8">
          <div className="flex items-start justify-between">
            <div className="flex w-[197px] shrink-0 flex-col items-start gap-3">
              <div className="flex w-full flex-col gap-2">
                {/* Figma sets "Hi", the name and the comma as three texts, 2px apart */}
                <p className="flex gap-0.5 text-s1 whitespace-nowrap" aria-label="Hi Aric,">
                  <span aria-hidden>Hi</span>
                  <span aria-hidden>Aric</span>
                  <span aria-hidden>,</span>
                </p>
                <h1 className="text-h1">How are you feeling today?</h1>
              </div>
              <div className="flex flex-col items-start gap-2">
                <PrimaryButton className="w-[157px]">Start Exam</PrimaryButton>
                <p className="h-3.5 w-[164px] text-center text-cap">No additional cost</p>
              </div>
            </div>
            <div className="min-w-0">
              <Asset name="illustration-start-exam" width={136} height={132} className="!h-auto !max-w-full !shrink" />
            </div>
          </div>
        </section>

        <div className="flex flex-col gap-6 py-4 pl-3 pr-[13px]">
          <PrepareCarousel title="Prepare for your next visit">
            <PreparationCard title="Pair your Tyto" description="Tyto is for the whole household" illustration={<SelfCheckupIllustration />}>
              <StepProgress steps={[true, false, false]} />
            </PreparationCard>
            <PreparationCard
              title="Add another provider"
              description="Connect your Tyto account to another healthcare provider group more text"
              illustration={<MergeProvidersIllustration />}
            />
          </PrepareCarousel>

          <section className="flex flex-col gap-3 py-4">
            <h2 className="text-s1">Add health tools</h2>
            <div className="no-scrollbar -ml-3 -mr-[13px] flex gap-3 overflow-x-auto pl-3 pr-[13px]">
              <HealthToolCard title="Asthma management" illustration="tool-asthma" tone="lilac" tilted href="/asthma" className="w-[132px] shrink-0" />
              <HealthToolCard title="Track your medication" illustration="tool-medication" tone="sand" className="w-[132px] shrink-0" />
              <HealthToolCard title="Join Blood pressure management" illustration="tool-blood-pressure" tone="sage" tilted className="w-[132px] shrink-0" />
              <HealthToolCard title="Wanna see more?" illustration="tool-more" tone="lilac" className="w-[132px] shrink-0" />
            </div>
          </section>

          <div className="flex flex-col gap-4">
            <PreparationCard title="Academy" description="Track your health and receive tailored diagnosis" illustration={<AcademyIllustration />} />
            <PreparationCard title="Need Help" description="Track your health and receive tailored diagnosis" illustration={<SupportIllustration />} />
            <PreparationCard title="Pair external devices" description="Get your medical devices ready with Tyto now" illustration={<SelfCheckupIllustration />} />
          </div>
        </div>
      </main>

      <TabBar active="home" />
    </div>
  );
}

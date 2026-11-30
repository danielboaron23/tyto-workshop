import type { Metadata } from "next";
import { MemberSelect } from "@/components/asthma/onboarding/member-select";
import { BackHeader } from "@/components/back-header";
import { TextBlock } from "@/components/text-block";

export const metadata: Metadata = { title: "Select member · Tyto" };

// Select patient. Figma node 0:22266.
export default function SelectMemberPage() {
  return (
    <div className="flex flex-1 flex-col bg-tyto-white">
      <BackHeader />
      <TextBlock
        title={
          <>
            Who has asthma in
            <br />
            your family?
          </>
        }
        className="mt-2.5 px-3 py-2"
      >
        Enroll one member at a time
      </TextBlock>
      <MemberSelect />
    </div>
  );
}

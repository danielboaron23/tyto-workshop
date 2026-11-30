"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Asset } from "@/components/asset";
import { MemberAvatar } from "@/components/member-avatar";
import { PrimaryButton } from "@/components/primary-button";
import { eligibleMembers, unavailableMembers, type Member, type MemberId } from "@/lib/data/members";
import { useDemoStore } from "@/lib/demo-store";
import { OnboardingFooter } from "./onboarding-footer";

const ROW = "flex h-[90px] w-full items-center justify-center border-b border-tyto-gray-3 px-3 py-4";

// The gray drawings of the unavailable rows and where Figma places them in the 56px disc (same spots as MemberAvatar).
const GRAY_DRAWINGS: Partial<Record<Member["avatar"], { name: string; width: number; height: number; position: string }>> = {
  girl: { name: "avatar-girl-disabled", width: 42.3007, height: 38.2001, position: "left-[7.09px] top-[9.4px]" },
  boy: { name: "avatar-boy-disabled", width: 33.9963, height: 37.2, position: "left-[11.23px] top-[10.4px]" },
};

/** 56px gray portrait of a member who cannot join (Figma "Patient", disabled). */
function UnavailableAvatar({ kind }: { kind: Member["avatar"] }) {
  const drawing = GRAY_DRAWINGS[kind];
  // Figma only has gray drawings for the children; anything else falls back to the faded portrait.
  if (!drawing) return <MemberAvatar kind={kind} className="opacity-40 grayscale" />;
  return (
    <span className="relative block size-14 shrink-0 rounded-full bg-tyto-gray-3">
      <Asset name={drawing.name} width={drawing.width} height={drawing.height} className={`absolute ${drawing.position}`} />
    </span>
  );
}

/** Available members (pick one) and unavailable members, with the confirm button. Figma node 0:22266. */
export function MemberSelect() {
  const router = useRouter();
  const { selectMember, setStep } = useDemoStore();
  const [pickedId, setPickedId] = useState<MemberId | null>(null);

  function confirm() {
    if (!pickedId) return;
    selectMember(pickedId);
    setStep("join");
    // The page stays mounted (cacheComponents): start clean on the next visit.
    setPickedId(null);
    router.replace("/asthma/hub");
  }

  return (
    <>
      <div role="radiogroup" aria-label="Available members" className="mt-[29px] flex flex-col">
        {eligibleMembers.map((member) => {
          const picked = member.id === pickedId;
          return (
            <button
              key={member.id}
              type="button"
              role="radio"
              aria-checked={picked}
              onClick={() => setPickedId(member.id)}
              className={`${ROW} text-left ${picked ? "bg-tyto-light-purple" : "bg-tyto-white"}`}
            >
              <span className="flex h-[62px] min-w-0 max-w-[720px] flex-1 items-center justify-between">
                <span className="flex min-w-0 flex-1 items-center gap-3">
                  <MemberAvatar kind={member.avatar} />
                  <span className="min-w-0 flex-1 break-words text-b1 text-tyto-black">{member.fullName}</span>
                </span>
                <Asset name="icon-arrow-right-24" width={24} height={24} />
              </span>
            </button>
          );
        })}
      </div>

      <section className="mt-16 flex flex-col pb-3" aria-labelledby="unavailable-members">
        {/* Figma starts both texts with three spaces, which moves them a few pixels right and sets the line break: kept as drawn */}
        <div className="flex flex-col items-center gap-3 text-center whitespace-pre-wrap text-tyto-black">
          <h2 id="unavailable-members" className="w-full text-s1">
            {"   Unavailable members"}
          </h2>
          <p className="w-[301px] max-w-full text-b1">{"   Some members may not be eligible for programs due to their age"}</p>
        </div>
        <ul className="mt-[30px] flex flex-col">
          {unavailableMembers.map((member) => (
            <li key={member.id} className={`${ROW} bg-tyto-white`}>
              <span className="flex h-[62px] min-w-0 max-w-[720px] flex-1 items-center gap-3">
                <UnavailableAvatar kind={member.avatar} />
                <span className="min-w-0 flex-1 break-words text-b1 text-tyto-gray-4">{member.fullName}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <OnboardingFooter>
        <PrimaryButton onClick={confirm} disabled={!pickedId}>
          Continue
        </PrimaryButton>
      </OnboardingFooter>
    </>
  );
}

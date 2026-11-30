"use client";

import { members } from "@/lib/data/members";
import { useDemoStore } from "@/lib/demo-store";
import { Asset } from "./asset";
import { MemberAvatar } from "./member-avatar";

/** Scrollable row of household members; tapping one selects it in the demo store (Figma "Patient picker"). "Add New" is inert. */
export function MemberPicker() {
  const { selectedMemberId, selectMember } = useDemoStore();

  return (
    <div className="border-b border-tyto-gray-3">
      <div className="no-scrollbar flex items-end gap-3 overflow-x-auto pl-3 pt-5" role="tablist" aria-label="Household members">
        {members.map((member) => {
          const selected = member.id === selectedMemberId;
          return (
            <button
              key={member.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => selectMember(member.id)}
              className="flex max-w-[102px] shrink-0 flex-col items-center gap-3"
            >
              <span className="flex flex-col items-center gap-2 px-2">
                <MemberAvatar kind={member.avatar} />
                <span className={`max-w-[90px] truncate text-center text-s1 ${selected ? "text-tyto-purple" : "text-tyto-black"}`}>
                  {member.firstName}
                </span>
              </span>
              <span className={`h-1 w-full bg-tyto-purple ${selected ? "" : "opacity-0"}`} />
            </button>
          );
        })}
        <button type="button" aria-disabled="true" className="flex h-[99px] w-[92px] shrink-0 flex-col items-center gap-3">
          <span className="flex min-h-0 w-full flex-1 flex-col items-center justify-end gap-2">
            <span className="flex size-14 shrink-0 items-center p-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-tyto-purple-10">
                <Asset name="icon-plus" width={16} height={16} />
              </span>
            </span>
            <span className="text-center text-button-l whitespace-nowrap text-tyto-purple">Add New</span>
          </span>
          <span className="h-1 w-full opacity-0" />
        </button>
      </div>
    </div>
  );
}

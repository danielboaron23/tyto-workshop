import type { ReactNode } from "react";
import { Asset } from "@/components/asset";

const SHELL = "flex w-full max-w-[600px] gap-4 rounded-card bg-tyto-white p-4";

function IllustrationBox({ children }: { children: ReactNode }) {
  return <div className="relative h-16 w-[68px] shrink-0">{children}</div>;
}

export type HubCardCurrentProps = {
  title: string;
  description: string;
  /** For example "4 min". */
  time: string;
  /** Drawn in a 68x64 box. */
  illustration: ReactNode;
  /** The button, centered under the text. */
  children: ReactNode;
};

/** The step the user can start now: illustration, title, description, time and a button (Figma "Onboarding Hub card", Current step). */
export function HubCardCurrent({ title, description, time, illustration, children }: HubCardCurrentProps) {
  return (
    <li className={`${SHELL} flex-col items-start`}>
      <div className="flex w-full items-start gap-4">
        <div className="flex min-w-0 flex-1 items-start gap-4">
          <IllustrationBox>{illustration}</IllustrationBox>
          <div className="flex min-w-0 flex-1 flex-col items-start gap-1 break-words text-tyto-black">
            <h2 className="w-full text-h4">{title}</h2>
            <p className="w-[166px] max-w-full text-b2">{description}</p>
          </div>
        </div>
        <p className="shrink-0 text-b2 whitespace-nowrap text-tyto-black">{time}</p>
      </div>
      <div className="flex w-full flex-col items-center gap-2">{children}</div>
    </li>
  );
}

export type HubCardLockedProps = {
  title: string;
  time: string;
  illustration: ReactNode;
};

/** A step that is not open yet: illustration, title, time and a lock (Figma "Onboarding Hub card", Locked step). */
export function HubCardLocked({ title, time, illustration }: HubCardLockedProps) {
  return (
    <li className={`${SHELL} items-center justify-center`}>
      <div className="flex min-w-0 flex-1 items-start gap-4">
        <IllustrationBox>{illustration}</IllustrationBox>
        <h2 className="flex min-w-0 flex-1 flex-col justify-center self-stretch break-words text-h4 text-tyto-black">{title}</h2>
      </div>
      <div className="flex shrink-0 flex-col items-end justify-between self-stretch">
        <p className="text-b2 whitespace-nowrap text-tyto-black">{time}</p>
        <Asset name="icon-lock-20" width={20} height={20} alt="Locked" />
      </div>
    </li>
  );
}

/** A finished step: green check and the grayed title (Figma "Onboarding Hub card", Completed step). */
export function HubCardDone({ title }: { title: string }) {
  return (
    <li className={`${SHELL} items-center`}>
      <div className="relative h-[30px] w-[70px] shrink-0 overflow-clip">
        <Asset name="icon-step-done-24" width={24} height={24} alt="Done:" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
      </div>
      <p className="min-w-0 flex-1 break-words text-h4 text-tyto-gray-3">{title}</p>
    </li>
  );
}

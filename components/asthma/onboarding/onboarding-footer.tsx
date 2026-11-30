import type { ReactNode } from "react";

/** Sticky footer of the onboarding screens: 1px divider and a white bar that holds the button (Figma "Footer"). */
export function OnboardingFooter({ children }: { children: ReactNode }) {
  return (
    <footer className="sticky bottom-0 z-10 mt-auto flex w-full flex-col items-center">
      <div className="h-px w-full bg-tyto-gray-2" />
      <div className="flex w-full flex-col items-center bg-tyto-white pb-safe">
        <div className="flex w-full flex-col items-center gap-2.5 px-5 py-4">{children}</div>
      </div>
    </footer>
  );
}

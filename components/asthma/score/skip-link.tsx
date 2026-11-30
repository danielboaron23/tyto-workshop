import Link from "next/link";

/** "Skip" in the navigation bar of the score screens: leaves the assessment for the onboarding hub. */
export function SkipLink({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/asthma/hub"
      className={`relative text-button-s whitespace-nowrap text-tyto-black after:absolute after:-inset-x-3 after:-inset-y-3.5 ${className}`}
    >
      Skip
    </Link>
  );
}

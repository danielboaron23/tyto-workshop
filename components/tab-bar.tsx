import Link from "next/link";
import { Asset } from "./asset";

export type TabId = "home" | "care-center";

export type TabBarProps = {
  /** The tab drawn as selected. */
  active: TabId;
};

type Tab = {
  id: string;
  label: string;
  icon: string;
  iconSelected?: string;
  /** Only Home and Care Center navigate. The others are inert. */
  href?: string;
  /** Short labels give up width first on screens narrower than the 375px design. */
  shrinks?: boolean;
};

const LEFT_TABS: Tab[] = [
  { id: "home", label: "Home", icon: "nav-home", iconSelected: "nav-home-selected", href: "/", shrinks: true },
  { id: "care-center", label: "Care Center", icon: "nav-care-center", iconSelected: "nav-care-center-selected", href: "/care-center" },
];

const RIGHT_TABS: Tab[] = [
  { id: "my-exams", label: "My exams", icon: "nav-my-exams" },
  { id: "how-to", label: "How To", icon: "nav-how-to", shrinks: true },
];

function TabItem({ tab, selected }: { tab: Tab; selected: boolean }) {
  const content = (
    <>
      <span className={`h-1 w-full ${selected ? "bg-tyto-purple" : ""}`} />
      <Asset name={selected && tab.iconSelected ? tab.iconSelected : tab.icon} width={24} height={24} />
      <span className={`text-cap whitespace-nowrap ${selected ? "font-semibold text-tyto-purple" : "text-tyto-gray-5"}`}>{tab.label}</span>
    </>
  );
  const classes = `pointer-events-auto flex min-w-0 grow-0 basis-[70px] flex-col items-center gap-3 px-1 pb-3 ${tab.shrinks ? "shrink" : "shrink-0"}`;

  if (tab.href) {
    return (
      <Link href={tab.href} aria-current={selected ? "page" : undefined} className={classes}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" aria-disabled="true" className={classes}>
      {content}
    </button>
  );
}

/**
 * Bottom tab bar with the raised Start Exam button (Figma "Tab Bar Navigation").
 * Sticks to the bottom of the screen and pads for the home indicator.
 * It is 108px high and its top 22px are see-through, so put it inside the element that carries the page background.
 */
export function TabBar({ active }: TabBarProps) {
  return (
    <nav aria-label="Main" className="pointer-events-none sticky bottom-0 z-20 mt-auto shrink-0">
      <div className="relative h-[108px]">
        {/* Background: white bar with a round bump behind the Start Exam button */}
        <Asset name="tabbar-ellipse" width={68} height={68} className="absolute left-[calc(50%-0.5px)] top-0 -translate-x-1/2" />
        <div className="pointer-events-auto absolute inset-x-0 bottom-0 h-[86px] border-t border-tyto-gray-3 bg-tyto-white" />
        <Asset name="tabbar-ellipse-stroke" width={68} height={22} className="absolute left-[calc(50%-0.5px)] top-0 -translate-x-1/2" />

        <div className="absolute inset-x-0 bottom-0 flex h-[86px] items-start px-1">
          <div className="flex min-w-0 flex-1 items-start justify-start">
            {LEFT_TABS.map((tab) => (
              <TabItem key={tab.id} tab={tab} selected={tab.id === active} />
            ))}
          </div>
          <div className="w-[72px] shrink-0" />
          <div className="flex min-w-0 flex-1 items-start justify-end">
            {RIGHT_TABS.map((tab) => (
              <TabItem key={tab.id} tab={tab} selected={false} />
            ))}
          </div>

          <button
            type="button"
            aria-disabled="true"
            className="pointer-events-auto absolute left-[calc(50%-0.5px)] top-[-18px] flex w-[72px] -translate-x-1/2 flex-col items-center gap-2.5 px-2"
          >
            <span className="relative size-[60px] shrink-0 rounded-full bg-tyto-purple shadow-fab">
              <Asset name="nav-start-exam" width={28} height={28} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
            </span>
            <span className="w-16 text-center text-cap text-tyto-gray-5">Start Exam</span>
          </button>
        </div>
      </div>
      <div className="pointer-events-auto bg-tyto-white pb-safe" />
    </nav>
  );
}

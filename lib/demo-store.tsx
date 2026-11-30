"use client";

import { createContext, Suspense, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { DEFAULT_MEMBER_ID, isMemberId, type MemberId } from "@/lib/data/members";

export type DemoStepId = "join" | "score" | "exam";

export type DemoSteps = Record<DemoStepId, boolean>;

export type DemoState = {
  /** The member in focus: the Care Center row writes it, the asthma flow should overwrite it with an eligible member. */
  selectedMemberId: MemberId;
  /** Asthma onboarding steps the user has completed. */
  steps: DemoSteps;
  /** Latest asthma score out of 25, or null before the questionnaire is answered. */
  latestScore: number | null;
};

export type DemoStore = DemoState & {
  /** False on the server and during hydration, true once the state has been read from localStorage. */
  hydrated: boolean;
  selectMember: (id: MemberId) => void;
  setStep: (step: DemoStepId, done?: boolean) => void;
  setLatestScore: (score: number | null) => void;
  reset: () => void;
};

export const DEMO_STORAGE_KEY = "tyto-demo-state";

export const DEFAULT_DEMO_STATE: DemoState = {
  selectedMemberId: DEFAULT_MEMBER_ID,
  steps: { join: false, score: false, exam: false },
  latestScore: null,
};

// --- A small external store over localStorage -------------------------------

let cache: DemoState | null = null;
let checkedResetParam = false;
const listeners = new Set<() => void>();

function parseState(raw: string | null): DemoState {
  if (!raw) return DEFAULT_DEMO_STATE;
  try {
    const value = JSON.parse(raw) as Partial<DemoState> | null;
    if (!value || typeof value !== "object") return DEFAULT_DEMO_STATE;
    return {
      selectedMemberId: isMemberId(value.selectedMemberId) ? value.selectedMemberId : DEFAULT_DEMO_STATE.selectedMemberId,
      steps: {
        join: value.steps?.join === true,
        score: value.steps?.score === true,
        exam: value.steps?.exam === true,
      },
      latestScore: typeof value.latestScore === "number" && Number.isFinite(value.latestScore) ? value.latestScore : null,
    };
  } catch {
    return DEFAULT_DEMO_STATE;
  }
}

function readStorage(): DemoState {
  try {
    return parseState(window.localStorage.getItem(DEMO_STORAGE_KEY));
  } catch {
    return DEFAULT_DEMO_STATE;
  }
}

function getSnapshot(): DemoState {
  if (cache === null) {
    // A page opened with ?reset=1 starts clean, before anything is painted from the old state.
    if (!checkedResetParam) {
      checkedResetParam = true;
      if (new URLSearchParams(window.location.search).get("reset") === "1") {
        try {
          window.localStorage.removeItem(DEMO_STORAGE_KEY);
        } catch {}
      }
    }
    cache = readStorage();
  }
  return cache;
}

function getServerSnapshot(): DemoState {
  return DEFAULT_DEMO_STATE;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== null && event.key !== DEMO_STORAGE_KEY) return;
    cache = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function write(next: DemoState) {
  cache = next;
  try {
    window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((listener) => listener());
}

function selectMember(id: MemberId) {
  write({ ...getSnapshot(), selectedMemberId: id });
}

function setStep(step: DemoStepId, done = true) {
  const state = getSnapshot();
  write({ ...state, steps: { ...state.steps, [step]: done } });
}

function setLatestScore(score: number | null) {
  write({ ...getSnapshot(), latestScore: score });
}

function reset() {
  write(DEFAULT_DEMO_STATE);
}

const noopSubscribe = () => () => {};

// --- React context -----------------------------------------------------------

const DemoStoreContext = createContext<DemoStore | null>(null);

/** Clears the demo state when the current URL carries ?reset=1, then drops the parameter. */
function ResetOnQuery() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const shouldReset = searchParams.get("reset") === "1";
  const query = searchParams.toString();

  useEffect(() => {
    if (!shouldReset) return;
    reset();
    const rest = new URLSearchParams(query);
    rest.delete("reset");
    const suffix = rest.toString();
    router.replace(suffix ? `${pathname}?${suffix}` : pathname, { scroll: false });
  }, [shouldReset, query, pathname, router]);

  return null;
}

export function DemoStoreProvider({ children }: { children: ReactNode }) {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

  const store = useMemo<DemoStore>(
    () => ({ ...state, hydrated, selectMember, setStep, setLatestScore, reset }),
    [state, hydrated],
  );

  return (
    <DemoStoreContext.Provider value={store}>
      <Suspense fallback={null}>
        <ResetOnQuery />
      </Suspense>
      {children}
    </DemoStoreContext.Provider>
  );
}

export function useDemoStore(): DemoStore {
  const store = useContext(DemoStoreContext);
  if (!store) throw new Error("useDemoStore must be used inside <DemoStoreProvider>");
  return store;
}

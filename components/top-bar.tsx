import { Asset } from "./asset";

export type DeviceStatusMode = "connected" | "disconnected";

export type DeviceStatusProps = {
  /** "connected" = green badge (Care Center), "disconnected" = red badge (Home, first-time user). */
  mode: DeviceStatusMode;
  className?: string;
};

/** 34px round badge with the Tyto device (Figma "Device Status"). */
export function DeviceStatus({ mode, className = "" }: DeviceStatusProps) {
  return (
    <div
      role="img"
      aria-label={mode === "connected" ? "Tyto device connected" : "Tyto device not connected"}
      className={`relative size-[34px] shrink-0 overflow-clip ${className}`}
    >
      {mode === "connected" ? (
        <>
          <Asset name="device-status-connected-bg" width={34} height={34} className="absolute inset-0" />
          <Asset name="device-status-connected-icon" width={30} height={30} className="absolute left-0.5 top-0.5" />
        </>
      ) : (
        <>
          <Asset name="device-status-disconnected-bg" width={34} height={34} className="absolute inset-0" />
          <Asset name="device-status-disconnected-icon" width={21.3295} height={22.1499} className="absolute left-[6px] top-[6px]" />
        </>
      )}
    </div>
  );
}

export type TopBarProps = {
  deviceStatus: DeviceStatusMode;
  className?: string;
};

/** White 58px bar: menu and mail on the left, device status on the right (Figma "Navigation" on Home and Care Center). The icons are inert. */
export function TopBar({ deviceStatus, className = "" }: TopBarProps) {
  const iconButton = "relative flex size-7 items-center justify-center after:absolute after:-inset-2";
  return (
    <header className={`flex h-[58px] shrink-0 items-center justify-between bg-tyto-white p-3 ${className}`}>
      <div className="flex items-center gap-2">
        <button type="button" aria-label="Menu" className={iconButton}>
          <Asset name="icon-menu" width={28} height={28} />
        </button>
        <button type="button" aria-label="Messages" className={iconButton}>
          <Asset name="icon-mail" width={28} height={28} />
        </button>
      </div>
      <DeviceStatus mode={deviceStatus} />
    </header>
  );
}

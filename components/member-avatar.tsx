import type { MemberAvatarKind } from "@/lib/data/members";
import { Asset } from "./asset";

export type MemberAvatarProps = {
  kind: MemberAvatarKind;
  className?: string;
};

// Natural size of each drawing and where Figma places it inside the 56px circle.
const DRAWINGS: Record<MemberAvatarKind, { name: string; width: number; height: number; position: string }> = {
  mother: { name: "avatar-mother", width: 36, height: 37, position: "left-[10px] top-[8px]" },
  father: { name: "avatar-father", width: 32, height: 36.9978, position: "left-[12px] top-[10px]" },
  girl: { name: "avatar-girl", width: 42.3007, height: 38.2001, position: "left-[7.09px] top-[9.4px]" },
  boy: { name: "avatar-boy", width: 33.9963, height: 37.2, position: "left-[11.23px] top-[10.4px]" },
};

/** 56px round member portrait on a light purple disc (Figma "Patient"). */
export function MemberAvatar({ kind, className = "" }: MemberAvatarProps) {
  const drawing = DRAWINGS[kind];
  return (
    <span className={`relative block size-14 shrink-0 rounded-full bg-tyto-purple-10 ${className}`}>
      <Asset name={drawing.name} width={drawing.width} height={drawing.height} className={`absolute ${drawing.position}`} />
    </span>
  );
}

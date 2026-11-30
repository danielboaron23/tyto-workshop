export type MemberId = "veronica" | "john" | "melisandra" | "arik";

/** Which Figma avatar drawing the member uses (see components/member-avatar.tsx). */
export type MemberAvatarKind = "mother" | "father" | "girl" | "boy";

export type Member = {
  id: MemberId;
  firstName: string;
  lastName: string;
  fullName: string;
  age: number;
  avatar: MemberAvatarKind;
  /** Can be enrolled in the asthma program. Mirrors the available/unavailable split in Figma node 0:22266. */
  asthmaEligible: boolean;
};

/** Figma: "Some members may not be eligible for programs due to their age". The threshold itself is demo data. */
export const ASTHMA_PROGRAM_MIN_AGE = 12;

/** The household, in the order of the Care Center member row. */
export const members: Member[] = [
  { id: "veronica", firstName: "Veronica", lastName: "Smith", fullName: "Veronica Smith", age: 36, avatar: "mother", asthmaEligible: true },
  { id: "john", firstName: "John", lastName: "Smith", fullName: "John Smith", age: 38, avatar: "father", asthmaEligible: true },
  { id: "melisandra", firstName: "Melisandra", lastName: "Smith", fullName: "Melisandra Smith", age: 9, avatar: "girl", asthmaEligible: false },
  { id: "arik", firstName: "Arik", lastName: "Smith", fullName: "Arik Smith", age: 6, avatar: "boy", asthmaEligible: false },
];

export const DEFAULT_MEMBER_ID: MemberId = "veronica";

/** Members who can join the asthma program: Veronica, John. */
export const eligibleMembers: Member[] = members.filter((member) => member.asthmaEligible);

/** Members shown as unavailable, in the Figma order: Arik, Melisandra. */
export const unavailableMembers: Member[] = members.filter((member) => !member.asthmaEligible).reverse();

export function isMemberId(value: unknown): value is MemberId {
  return members.some((member) => member.id === value);
}

export function getMember(id: MemberId): Member {
  const member = members.find((candidate) => candidate.id === id);
  if (!member) throw new Error(`Unknown member: ${id}`);
  return member;
}

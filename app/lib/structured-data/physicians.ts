import { isClinicalPatientPhoto } from "@/app/lib/site-metadata";
import { client, teamMembersQuery, urlFor } from "@/lib/sanity";
import {
  isPublishedPhysician,
  type PhysicianProfile,
} from "@/app/lib/structured-data/graph";

type TeamImage = {
  alt?: string | null;
  asset?: { _ref?: string | null } | null;
};

export type TeamPhysicianSource = {
  _id: string;
  name: string | null;
  role: string | null;
  profileImage?: TeamImage | null;
};

function physicianImageUrl(image: TeamImage | null | undefined): string | undefined {
  const ref = image?.asset?._ref;
  if (!ref) return undefined;
  const alt = typeof image?.alt === "string" ? image.alt : undefined;
  try {
    const url = urlFor(image).width(800).url();
    if (!url || isClinicalPatientPhoto(url, alt)) return undefined;
    return url;
  } catch {
    return undefined;
  }
}

/** Physician entities from published team profiles. Physician assistants and other staff are omitted. */
export function physiciansFromTeam(members: TeamPhysicianSource[] | null | undefined): PhysicianProfile[] {
  if (!members?.length) return [];
  return members.flatMap((member) => {
    if (!isPublishedPhysician(member)) return [];
    const name = member.name?.trim();
    if (!name) return [];
    const role = member.role?.trim();
    const imageUrl = physicianImageUrl(member.profileImage);
    return [
      {
        id: member._id,
        name,
        ...(role ? { role } : {}),
        ...(imageUrl ? { imageUrl } : {}),
      },
    ];
  });
}

export async function loadPublishedPhysicians(options?: {
  revalidate?: number | false;
}): Promise<PhysicianProfile[]> {
  const members =
    options?.revalidate === undefined
      ? await client.fetch<TeamPhysicianSource[]>(teamMembersQuery)
      : await client.fetch<TeamPhysicianSource[]>(teamMembersQuery, {}, {
          useCdn: false,
          next: { revalidate: options.revalidate },
        });
  return physiciansFromTeam(members);
}

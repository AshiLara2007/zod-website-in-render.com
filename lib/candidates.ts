/** The candidate details that visitors may see. */
export interface Candidate {
  id: number;
  ref: string;
  name: string;
  age: number | null;
  job: string;
  country: string;
  religion: string;
  maritalStatus: string;
  experience: string;
  salary: number;
  returned: boolean;
  photo: string | null;
  cvKind: 'image' | 'pdf' | null;
}

export const cvUrl = (id: number) => `/api/cv/${id}`;
export const cvDownloadUrl = (id: number) => `/api/cv/${id}?download=1`;

/** Values of a field with how many candidates have it, most common first. */
export function countBy(candidates: Candidate[], field: 'job' | 'country'): [string, number][] {
  const counts = new Map<string, number>();
  candidates.forEach((c) => counts.set(c[field], (counts.get(c[field]) ?? 0) + 1));
  return Array.from(counts).sort((a, b) => b[1] - a[1]);
}

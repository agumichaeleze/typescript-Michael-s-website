export interface SpecializedTraining {
  id: number;
  category: "Associate Degree Program" | "Diploma Program" | "Corporate IT Solutions";
  discipline: string;
  description: string;
  duration?: string;
  applicationFees?: string;
  cost?: string;
  topic?: string;
  image: string;
  programObjectives?: string[];
  careerOpportunities?: string[];
  benefits?: string[];
  servicesIncluded?: string[];
}

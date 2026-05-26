export type RawProductboardRow = Record<string, string>;

export type FeatureSize = 'XS' | 'S' | 'M' | 'L' | 'XL';

export type FieldMapping = {
  name: string;
  description: string;
  status?: string;
  customerRequestCount: string;
  organizationValue: string;
  riceReach: string;
  riceImpact: string;
  riceConfidence: string;
  riceEffort: string;
  effortSize: string;
};

export type PrioritizedFeature = {
  id: string;
  name: string;
  description: string;
  status?: string;
  customerRequestCount: number;
  organizationValue: number;
  riceReach: number;
  riceImpact: number;
  riceConfidence: number;
  riceEffort: number;
  effortSize: FeatureSize;
  effortPoints: number;
  riceScore: number;
  priorityScore: number;
  rank: number;
  reasoning: string[];
  raw: RawProductboardRow;
};

export type ScoringSettings = {
  requestWeight: number;
  organizationValueWeight: number;
  riceWeight: number;
  effortPenaltyWeight: number;
  capacityBudget: number;
};

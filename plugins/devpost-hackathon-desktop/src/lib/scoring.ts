import type { FieldMapping, FeatureSize, PrioritizedFeature, RawProductboardRow, ScoringSettings } from '../types/prioritization';

export const defaultSettings: ScoringSettings = {
  requestWeight: 0.3,
  organizationValueWeight: 0.25,
  riceWeight: 0.35,
  effortPenaltyWeight: 0.1,
  capacityBudget: 18,
};

const effortPointMap: Record<FeatureSize, number> = { XS: 1, S: 2, M: 4, L: 8, XL: 13 };

function numberFrom(value: string | undefined) {
  const parsed = Number(String(value ?? '').replace(/[$,]/g, '').trim());
  return Number.isFinite(parsed) ? parsed : 0;
}

function sizeFrom(value: string | undefined): FeatureSize {
  const normalized = String(value ?? 'M').trim().toUpperCase();
  return ['XS', 'S', 'M', 'L', 'XL'].includes(normalized) ? normalized as FeatureSize : 'M';
}

function normalize(value: number, max: number) {
  if (!max) return 0;
  return Math.min(100, Math.max(0, (value / max) * 100));
}

export function scoreFeatures(rows: RawProductboardRow[], mapping: FieldMapping, settings: ScoringSettings = defaultSettings): PrioritizedFeature[] {
  const base = rows.map((row, index) => {
    const riceReach = numberFrom(row[mapping.riceReach]);
    const riceImpact = numberFrom(row[mapping.riceImpact]);
    const riceConfidence = numberFrom(row[mapping.riceConfidence]);
    const riceEffort = Math.max(1, numberFrom(row[mapping.riceEffort]));
    const effortSize = sizeFrom(row[mapping.effortSize]);
    return {
      id: `${index + 1}-${row[mapping.name] ?? 'feature'}`,
      name: row[mapping.name] || `Feature ${index + 1}`,
      description: row[mapping.description] || '',
      status: mapping.status ? row[mapping.status] : undefined,
      customerRequestCount: numberFrom(row[mapping.customerRequestCount]),
      organizationValue: numberFrom(row[mapping.organizationValue]),
      riceReach,
      riceImpact,
      riceConfidence,
      riceEffort,
      effortSize,
      effortPoints: effortPointMap[effortSize],
      riceScore: (riceReach * riceImpact * riceConfidence) / riceEffort,
      priorityScore: 0,
      rank: 0,
      reasoning: [] as string[],
      raw: row,
    };
  });

  const maxRequests = Math.max(...base.map((item) => item.customerRequestCount), 0);
  const maxOrgValue = Math.max(...base.map((item) => item.organizationValue), 0);
  const maxRice = Math.max(...base.map((item) => item.riceScore), 0);
  const maxEffort = Math.max(...base.map((item) => item.effortPoints), 0);

  return base.map((item) => {
    const requestScore = normalize(item.customerRequestCount, maxRequests);
    const organizationScore = normalize(item.organizationValue, maxOrgValue);
    const riceScore = normalize(item.riceScore, maxRice);
    const effortPenalty = normalize(item.effortPoints, maxEffort);
    const priorityScore = requestScore * settings.requestWeight + organizationScore * settings.organizationValueWeight + riceScore * settings.riceWeight - effortPenalty * settings.effortPenaltyWeight;
    const reasoning = [
      `${item.customerRequestCount} customer requests`,
      `$${Math.round(item.organizationValue).toLocaleString()} organization value signal`,
      `RICE score ${item.riceScore.toFixed(1)}`,
      `${item.effortSize} effort (${item.effortPoints} capacity points)`,
    ];
    if (item.customerRequestCount === maxRequests) reasoning.push('Strongest customer demand in this dataset');
    if (item.organizationValue === maxOrgValue) reasoning.push('Highest organization value signal');
    if (item.effortPoints >= 8) reasoning.push('High-capacity item; discuss tradeoffs with engineering');
    return { ...item, priorityScore: Number(priorityScore.toFixed(1)), reasoning };
  }).sort((a, b) => b.priorityScore - a.priorityScore).map((item, index) => ({ ...item, rank: index + 1 }));
}

export function capacityFit(features: PrioritizedFeature[], budget: number) {
  let used = 0;
  return features.map((feature) => {
    const fitsCapacity = used + feature.effortPoints <= budget;
    if (fitsCapacity) used += feature.effortPoints;
    return { ...feature, fitsCapacity, runningCapacity: used };
  });
}

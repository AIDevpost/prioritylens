import type { FieldMapping, RawProductboardRow } from '../types/prioritization';

const aliases: Record<keyof FieldMapping, string[]> = {
  name: ['feature name', 'name', 'title', 'feature'],
  description: ['description', 'details', 'summary'],
  status: ['status', 'state'],
  customerRequestCount: ['customer requests', 'request count', 'requests', '# of customer request', '# customer requests'],
  organizationValue: ['organization value', 'org value', 'account value', 'arr', 'revenue', 'size of orgs', 'org size'],
  riceReach: ['rice reach', 'reach'],
  riceImpact: ['rice impact', 'impact'],
  riceConfidence: ['rice confidence', 'confidence'],
  riceEffort: ['rice effort', 'rice effort score', 'effort'],
  effortSize: ['effort size', 'size', 'dev size', 'engineering effort'],
};

function normalizeHeader(value: string) {
  return value.trim().toLowerCase().replace(/[_-]+/g, ' ').replace(/\s+/g, ' ');
}

export function detectFieldMapping(rows: RawProductboardRow[]): Partial<FieldMapping> {
  const headers = Object.keys(rows[0] ?? {});
  const normalized = new Map(headers.map((header) => [normalizeHeader(header), header]));
  const mapping: Partial<FieldMapping> = {};

  for (const key of Object.keys(aliases) as Array<keyof FieldMapping>) {
    const match = aliases[key].map(normalizeHeader).find((alias) => normalized.has(alias));
    if (match) mapping[key] = normalized.get(match)!;
  }

  return mapping;
}

export function missingRequiredFields(mapping: Partial<FieldMapping>) {
  const required: Array<keyof FieldMapping> = ['name', 'description', 'customerRequestCount', 'organizationValue', 'riceReach', 'riceImpact', 'riceConfidence', 'riceEffort', 'effortSize'];
  return required.filter((field) => !mapping[field]);
}

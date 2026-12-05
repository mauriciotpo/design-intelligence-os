export const milestoneIds = ['commitment', 'forecast', 'design', 'engineering', 'release'];

export function validateFeature(record) {
  if (!record?.id || !record.version || !record.title || !record.market || !record.problem ||
      !Array.isArray(record.touchpoints) || !Array.isArray(record.dependencies)) {
    throw new Error('Invalid versioned Feature Record.');
  }
  for (const [stage, date] of Object.entries(record.milestones ?? {})) {
    if (!milestoneIds.includes(stage) || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        !record.milestoneEvidence?.[stage]?.source) throw new Error(`${record.id}: unsubstantiated milestone ${stage}.`);
  }
  if (record.milestones?.release && !record.milestoneEvidence.release.verified) {
    throw new Error(`${record.id}: a release date needs verified evidence.`);
  }
  if (record.discoveryDecision && record.discoveryDecision !== 'Proceed' && record.milestones?.commitment) {
    throw new Error(`${record.id}: discovery without Proceed cannot create a commitment.`);
  }
  return record;
}

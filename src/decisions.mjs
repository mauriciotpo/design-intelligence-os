const text = value => typeof value === 'string' && value.trim();
const terms = value => new Set(String(value ?? '').normalize('NFD').replace(/\p{M}/gu, '')
  .toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(word => word.length > 3));
const overlap = (left = [], right = []) => left.some(value => right.includes(value));

export function decisionAlerts(records, brief) {
  const query = terms(brief.problem);
  const superseded = new Set(records.filter(record => record.status === 'approved' && record.supersedes)
    .map(record => record.supersedes));
  return records.flatMap(record => {
    if (record.status !== 'approved' || superseded.has(record.id)) return [];
    const sameRule = text(record.ruleId) && record.ruleId === brief.ruleId;
    const sameContext = ['journeys', 'touchpoints'].filter(key => overlap(record[key], brief[key])).length;
    const common = [...terms(record.problem)].filter(word => query.has(word)).length;
    if (!sameRule && !sameContext && common < 2) return [];
    const marketMatches = text(brief.market) && (record.market === brief.market || record.market === 'global');
    const differs = sameRule && marketMatches && text(brief.proposedValue) &&
      text(record.approvedValue) && brief.proposedValue !== record.approvedValue;
    return [{
      decisionId: record.id,
      type: differs ? 'potential-conflict' : 'precedent',
      previous: {feature: record.feature ?? null, designer: record.designer ?? null, date: record.date ?? null,
        approver: record.approver ?? null, rationale: record.rationale ?? null, source: record.source ?? null,
        approvedValue: record.approvedValue ?? null, market: record.market ?? null},
      proposedValue: brief.proposedValue ?? null,
      question: differs ? 'Does the previous rule still apply, is this a scoped exception, or is this a new business decision?' : null
    }];
  });
}

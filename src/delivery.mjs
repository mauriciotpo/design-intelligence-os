const nonempty = value => typeof value === 'string' && value.trim().length > 0;

export function deliveryPreflight(manifest, report, captureHash) {
  const {build} = report;
  const captures = Array.isArray(manifest?.captures) ? manifest.captures : [];
  const claims = Array.isArray(manifest?.claims) ? manifest.claims : [];
  const checks = {
    build: manifest?.build === build && manifest?.approval?.build === build,
    journey: ['browser', 'visual', 'trace'].every(gate => report.gates[gate]?.status === 'passed'),
    rehearsalApproval: manifest?.approval?.scope === 'synthetic-rehearsal' && nonempty(manifest.approval.owner) &&
      nonempty(manifest.approval.reference),
    storyboard: nonempty(manifest?.storyboard) && nonempty(manifest?.captionsPlan),
    captures: captures.length > 0 && captures.every(id =>
      typeof id === 'string' && /^(desktop-en|mobile-de)-(initial|accepted)$/.test(id) &&
      Object.hasOwn(report.captures ?? {}, id) && captureHash(id) === report.captures[id]),
    claims: claims.length > 0 && claims.every(claim =>
      nonempty(claim?.text) && nonempty(claim.source) && ['observed-fixture', 'hypothesis'].includes(claim.kind))
  };
  return {build, checks, preflight: Object.values(checks).every(Boolean) ? 'passed' : 'blocked',
    render: 'blocked', release: 'blocked',
    limitation: 'Checks validate the synthetic rehearsal manifest. Human approval, claim accuracy, caption quality and renderer execution require separate evidence.'};
}

export function retrospective(report) {
  return {
    build: report.build, status: 'pending-human-review',
    findings: Object.entries(report.gates).filter(([, gate]) => gate.status !== 'passed')
      .map(([gate, {status, evidence}]) => ({gate, status, evidence, next: 'Assign an owner and retest before promotion.'})),
    routing: report.routing ?? {status: 'missing'},
    scope: 'Evidence from one run. Recurrence, savings and policy changes require separate validation.'
  };
}

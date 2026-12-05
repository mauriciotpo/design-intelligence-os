import revision0 from '../source-of-truth/leadership/fy27-q3-v1.json' with { type: 'json' };
import revision1 from '../source-of-truth/leadership/fy27-q4-v1.json' with { type: 'json' };
import revision2 from '../source-of-truth/leadership/vehicle-availability-v1.json' with { type: 'json' };

export const sample = {
  scope: 'synthetic',
  defaultSnapshot: 'fy27-q3-v1',
  snapshots: [revision0, revision1],
  features: [revision2]
};

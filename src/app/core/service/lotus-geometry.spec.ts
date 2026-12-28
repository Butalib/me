import type { PetalLayer } from '../models/home/lotus';
import { buildLotus } from './lotus-geometry';

const layer: PetalLayer = { petalCount: 4, length: 1, width: 0.25, baseLean: 0.5, tipLean: 1, turnOffset: 0 };

describe('buildLotus', () => {
  it('gives every petal its points', () => {
    const lotus = buildLotus([layer, { ...layer, petalCount: 2 }], 10);
    expect(lotus.pointCount).toBe(60);
    expect(lotus.positions.length).toBe(240);
    expect(lotus.shapes.length).toBe(240);
  });

  it('spreads petals evenly around the flower', () => {
    const { positions } = buildLotus([layer], 1);
    const angles = [0, 4, 8, 12].map((offset) => positions[offset]);
    expect(angles[1] - angles[0]).toBeCloseTo(Math.PI / 2);
    expect(angles[3]).toBeCloseTo((3 * Math.PI) / 2);
  });

  it('keeps points on their petal', () => {
    const { positions, pointCount } = buildLotus([layer], 200);
    for (let index = 0; index < pointCount; index++) {
      expect(Math.abs(positions[index * 4 + 2])).toBeLessThan(1.01);
    }
  });
});

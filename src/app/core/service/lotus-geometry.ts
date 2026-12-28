import type { LotusGeometry, PetalLayer } from '../models/home/lotus';

const VALUES_PER_POINT = 4;
const VEINS_PER_PETAL = 15;
const EDGE_SHARE = 0.16;
const VEIN_SHARE = 0.72;
const VEIN_SPREAD = 0.012;

export function buildLotus(
  layers: readonly PetalLayer[],
  pointsPerPetal: number,
  random: () => number = Math.random,
): LotusGeometry {
  const petals = layers.flatMap((layer) => listPetals(layer));
  const pointCount = petals.length * pointsPerPetal;
  const positions = new Float32Array(pointCount * VALUES_PER_POINT);
  const shapes = new Float32Array(pointCount * VALUES_PER_POINT);
  for (let index = 0; index < pointCount; index++) {
    const { layer, angle } = petals[Math.floor(index / pointsPerPetal)];
    const offset = index * VALUES_PER_POINT;
    positions.set([angle, random(), pickAcross(random), random()], offset);
    shapes.set([layer.length, layer.width, layer.baseLean, layer.tipLean], offset);
  }
  return { positions, shapes, pointCount };
}

function listPetals(layer: PetalLayer): { layer: PetalLayer; angle: number }[] {
  return Array.from({ length: layer.petalCount }, (_, index) => ({
    layer,
    angle: ((index + layer.turnOffset) / layer.petalCount) * Math.PI * 2,
  }));
}

/** Most points sit on veins and edges, because an even spread reads as fog. */
function pickAcross(random: () => number): number {
  const kind = random();
  if (kind < EDGE_SHARE) {
    return random() < 0.5 ? -1 : 1;
  }
  if (kind < EDGE_SHARE + VEIN_SHARE) {
    const vein = Math.floor(random() * VEINS_PER_PETAL) / (VEINS_PER_PETAL - 1);
    return vein * 2 - 1 + (random() - 0.5) * VEIN_SPREAD;
  }
  return random() * 2 - 1;
}

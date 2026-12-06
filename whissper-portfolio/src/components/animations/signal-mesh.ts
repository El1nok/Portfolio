type Point = [number, number, number];

const steps = 156;
const sides = 17;
const tau = Math.PI * 2;

function knot(t: number): Point {
  const ring = 1.25 + 0.52 * Math.cos(3 * t);
  return [Math.cos(2 * t) * ring, Math.sin(2 * t) * ring, 0.49 * Math.sin(3 * t)];
}

function unit([x, y, z]: Point): Point {
  const length = Math.hypot(x, y, z);
  return [x / length, y / length, z / length];
}

function cross([x, y, z]: Point, [a, b, c]: Point): Point {
  return [y * c - z * b, z * a - x * c, x * b - y * a];
}

function project([x, y, z]: Point): Point {
  const roll = -0.33;
  const pitch = 0.61;
  const rollX = x * Math.cos(roll) - y * Math.sin(roll);
  const rollY = x * Math.sin(roll) + y * Math.cos(roll);
  const depth = rollY * Math.sin(pitch) + z * Math.cos(pitch);
  const height = rollY * Math.cos(pitch) - z * Math.sin(pitch);
  const scale = (102 * 6.5) / (6.5 - depth);
  return [260 + rollX * scale, 219 + height * scale, depth];
}

function vertices() {
  return Array.from({ length: steps }, (_, index) => {
    const t = (index / steps) * tau;
    const center = knot(t);
    const before = knot(t - 0.001);
    const after = knot(t + 0.001);
    const tangent = unit([after[0] - before[0], after[1] - before[1], after[2] - before[2]]);
    const normal = unit(cross(tangent, [0, 0, 1]));
    const binormal = cross(tangent, normal);
    const thickness = 0.24 + 0.046 * Math.sin(3 * t + 0.8);
    return Array.from({ length: sides }, (_, side) => {
      const a = (side / sides) * tau + 0.65 * t;
      return project([
        center[0] + thickness * (Math.cos(a) * normal[0] + Math.sin(a) * binormal[0]),
        center[1] + thickness * (Math.cos(a) * normal[1] + Math.sin(a) * binormal[1]),
        center[2] + thickness * (Math.cos(a) * normal[2] + Math.sin(a) * binormal[2]),
      ]);
    });
  });
}

export function makeSignalMesh() {
  const grid = vertices();
  const bands = Array.from({ length: 5 }, () => ({ rails: '', rings: '' }));
  function add(a: Point, b: Point, kind: 'rails' | 'rings') {
    const index = Math.min(4, Math.max(0, Math.floor(((a[2] + b[2]) / 2 + 1.55) * 1.6)));
    bands[index][kind] += `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
  }
  for (let t = 0; t < steps; t++) {
    for (let s = 0; s < sides; s++) {
      add(grid[t][s], grid[(t + 1) % steps][s], 'rails');
      if (t % 2 === 0) add(grid[t][s], grid[t][(s + 1) % sides], 'rings');
    }
  }
  return bands;
}

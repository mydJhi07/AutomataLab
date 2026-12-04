export type Point = readonly [number, number];
export function tour(points: Point[], greedy: boolean) {
  const n = points.length;
  if (
    n < 2 ||
    n > 8 ||
    points.some((p) => p.some((v) => !Number.isFinite(v) || Math.abs(v) > 10000))
  )
    throw Error('Gunakan 2–8 titik dengan koordinat antara −10000 dan 10000.');
  const dist = (a: number, b: number) =>
    Math.hypot(points[a]![0] - points[b]![0], points[a]![1] - points[b]![1]);
  let operations = 0,
    best = Infinity,
    route: number[] = [];
  function visit(path: number[], remaining: number[], cost: number) {
    const last = path.at(-1)!;
    if (!remaining.length) {
      operations++;
      const total = cost + dist(last, 0);
      if (total < best) {
        best = total;
        route = [...path, 0];
      }
      return;
    }
    if (greedy) {
      let chosen = remaining[0]!,
        min = Infinity;
      for (const v of remaining) {
        operations++;
        const d = dist(last, v);
        if (d < min) {
          chosen = v;
          min = d;
        }
      }
      visit(
        [...path, chosen],
        remaining.filter((v) => v !== chosen),
        cost + min,
      );
    } else
      for (const v of remaining) {
        operations++;
        visit(
          [...path, v],
          remaining.filter((w) => w !== v),
          cost + dist(last, v),
        );
      }
  }
  visit(
    [0],
    Array.from({ length: n - 1 }, (_, i) => i + 1),
    0,
  );
  return { route, distance: best, operations };
}
export function subset(values: number[], target: number, certificate?: number[]) {
  if (
    values.length > 16 ||
    [...values, target].some((v) => !Number.isSafeInteger(v) || Math.abs(v) > 1000000)
  )
    throw Error('Gunakan maksimal 16 bilangan bulat, nilai absolut maksimal satu juta.');
  if (certificate) {
    if (
      new Set(certificate).size !== certificate.length ||
      certificate.some((i) => !Number.isInteger(i) || i < 0 || i >= values.length)
    )
      throw Error('Indeks sertifikat tidak sah.');
    return {
      found: certificate.reduce((sum, i) => sum + values[i]!, 0) === target,
      indices: certificate,
      operations: certificate.length,
    };
  }
  let operations = 0;
  function search(i: number, sum: number, indices: number[]): number[] | null {
    operations++;
    if (sum === target) return indices;
    if (i === values.length) return null;
    return search(i + 1, sum, indices) ?? search(i + 1, sum + values[i]!, [...indices, i]);
  }
  const result = search(0, 0, []);
  return { found: result !== null, indices: result ?? [], operations };
}
export function coloring(
  colors: number[],
  edges: readonly (readonly [number, number])[],
  k: number,
) {
  if (!Number.isInteger(k) || k < 1 || colors.some((c) => !Number.isInteger(c) || c < 0 || c > k))
    throw Error('Warna di luar domain.');
  if (
    edges.some(
      ([u, v]) =>
        !Number.isInteger(u) ||
        !Number.isInteger(v) ||
        u === v ||
        u < 0 ||
        v < 0 ||
        u >= colors.length ||
        v >= colors.length,
    )
  )
    throw Error('Sisi graf tidak sah.');
  const conflicts = edges.filter(([u, v]) => colors[u] !== 0 && colors[u] === colors[v]);
  return { conflicts, valid: !colors.includes(0) && !conflicts.length };
}
export function growth(n: number) {
  if (!Number.isInteger(n) || n < 1 || n > 30) throw Error('Pilih ukuran input 1–30.');
  let factorial = 1n;
  for (let i = 2n; i <= BigInt(n); i++) factorial *= i;
  return [1, Math.log2(n), n, n * Math.log2(n), n * n, n ** 3, 2 ** n, factorial] as const;
}

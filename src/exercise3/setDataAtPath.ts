export function setDataAtPath(obj: Record<string, unknown>, path: string, data: unknown): void {
  const keys = path.split('.').filter(Boolean);
  const lastKey = keys.pop();
  if (lastKey === undefined) return;

  let current = obj;
  for (const key of keys) {
    const next = current[key];
    if (next === null || typeof next !== 'object') {
      current[key] = {};
    }
    current = current[key] as Record<string, unknown>;
  }

  current[lastKey] = data;
}

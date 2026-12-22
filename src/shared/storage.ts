export const readStoredData = function <T>(key: string): T | null {
  const raw = localStorage.getItem(key);
  if (raw === null) return null;

  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
};

export const writeStoredData = function (key: string, value: string) {
  localStorage.setItem(key, JSON.stringify(value));
};

export const removeStoredData = function (key: string) {
  localStorage.removeItem(key);
};

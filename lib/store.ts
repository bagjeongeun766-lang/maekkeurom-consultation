const STORE_PREFIX = 'mk-';

export type ContourState = {
  selectedConcerns: string[];
};

export type BodyState = {
  selectedCategories: string[];
  checklistAnswers: Record<string, boolean[]>;
};

export type WeddingState = {
  weddingDate: string;
  selectedConcerns: string[];
};

export type MaternityState = {
  stage: string;
  safetyAnswers: boolean[];
  answers?: Record<string, string>;
};

export function getState<T>(key: string): T | null {
  if (typeof window === 'undefined') return null;
  const raw = sessionStorage.getItem(STORE_PREFIX + key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function setState<T>(key: string, data: T): void {
  if (typeof window === 'undefined') return;
  sessionStorage.setItem(STORE_PREFIX + key, JSON.stringify(data));
}

export function clearState(key?: string): void {
  if (typeof window === 'undefined') return;
  if (key) {
    sessionStorage.removeItem(STORE_PREFIX + key);
  } else {
    clearAll();
  }
}

export function clearAll(): void {
  if (typeof window === 'undefined') return;
  const keysToRemove: string[] = [];
  for (let i = 0; i < sessionStorage.length; i++) {
    const k = sessionStorage.key(i);
    if (k?.startsWith(STORE_PREFIX)) {
      keysToRemove.push(k);
    }
  }
  keysToRemove.forEach((k) => sessionStorage.removeItem(k));
}

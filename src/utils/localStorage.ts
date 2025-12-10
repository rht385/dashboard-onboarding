import { type RootState } from "../store";

const KEY = "onboarding_app_state_v1";

export function loadState(): Partial<RootState> | undefined {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return undefined;
    return JSON.parse(raw);
  } catch (e) {
    console.warn("Failed to load state", e);
    return undefined;
  }
}

export function saveState(state: Partial<RootState>) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("Failed to save state", e);
  }
}

const STORAGE_KEY = 'tmw_state_v1';
const THEME_KEY = 'tmw_theme';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { answers: {}, checklist: {}, completedAt: null };
    const parsed = JSON.parse(raw);
    return {
      answers: parsed.answers || {},
      checklist: parsed.checklist || {},
      completedAt: parsed.completedAt || null,
    };
  } catch (e) {
    console.warn('Failed to load saved state, starting fresh.', e);
    return { answers: {}, checklist: {}, completedAt: null };
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Failed to save state.', e);
  }
}

function clearState() {
  localStorage.removeItem(STORAGE_KEY);
}

function loadTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch (e) {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (e) {
    // ignore
  }
}

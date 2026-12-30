import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type Theme = 'dark' | 'light';
export const SECTION_IDS = ['about', 'services', 'experience', 'skills', 'projects', 'contact'] as const;
export type SectionId = (typeof SECTION_IDS)[number];

interface UiState {
  activeSection: SectionId;
  theme: Theme;
}

const stored = typeof localStorage !== 'undefined' ? localStorage.getItem('theme') : null;

const initialState: UiState = { activeSection: 'about', theme: stored === 'light' ? 'light' : 'dark' };

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setActiveSection: (state, action: PayloadAction<SectionId>) => {
      state.activeSection = action.payload;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
    },
  },
});

export const { setActiveSection, toggleTheme } = uiSlice.actions;
export default uiSlice.reducer;

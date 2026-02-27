import { ProjectConfig } from '../state/types';

export function genStore(c: ProjectConfig): string {
  const ts = c.typescript;
  if (c.stateMgmt === 'Redux Toolkit') {
    return `import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    ui: uiReducer,
  },
});
${ts ? `
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
` : ''}
`;
  }

  if (c.stateMgmt === 'Zustand') {
    return `import { create } from 'zustand';
${ts ? `
interface AppState {
  theme: 'light' | 'dark';
  sidebarOpen: boolean;
  toggleTheme: () => void;
  toggleSidebar: () => void;
}
` : ''}
export const useAppStore = create${ts ? '<AppState>' : ''}((set) => ({
  theme: '${c.theme}' as ${ts ? "'light' | 'dark'" : 'string'},
  sidebarOpen: true,
  toggleTheme: () => set((s) => ({ theme: s.theme === 'light' ? 'dark' : 'light' })),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
}));
`;
  }

  // Context API
  return `import { createContext, useContext, useReducer${ts ? ', ReactNode' : ''} } from 'react';
${ts ? `
type State = { theme: 'light' | 'dark'; sidebarOpen: boolean; };
type Action = { type: 'TOGGLE_THEME' } | { type: 'TOGGLE_SIDEBAR' };
` : ''}
const initialState${ts ? ': State' : ''} = { theme: '${c.theme}', sidebarOpen: true };

function reducer(state${ts ? ': State' : ''}, action${ts ? ': Action' : ''})${ts ? ': State' : ''} {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarOpen: !state.sidebarOpen };
    default:
      return state;
  }
}

const StoreContext = createContext${ts ? '<{ state: State; dispatch: React.Dispatch<Action> } | null>' : ''}(null);

export function StoreProvider({ children }${ts ? ': { children: ReactNode }' : ''}) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be inside StoreProvider');
  return ctx;
}
`;
}

export function genUiSlice(c: ProjectConfig): string {
  return `import { createSlice${c.typescript ? ', PayloadAction' : ''} } from '@reduxjs/toolkit';
${c.typescript ? `
interface UiState {
  theme: 'light' | 'dark';
  sidebarOpen: boolean;
}
` : ''}
const initialState${c.typescript ? ': UiState' : ''} = {
  theme: '${c.theme}' as ${c.typescript ? "'light' | 'dark'" : 'string'},
  sidebarOpen: true,
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    setSidebarOpen: (state, action${c.typescript ? ': PayloadAction<boolean>' : ''}) => {
      state.sidebarOpen = action.payload;
    },
  },
});

export const { toggleTheme, setSidebarOpen } = uiSlice.actions;
export default uiSlice.reducer;
`;
}

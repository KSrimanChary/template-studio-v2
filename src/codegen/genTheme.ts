import { ProjectConfig } from '../state/types';

export function genTheme(c: ProjectConfig): string {
  const dark = c.theme === 'dark';
  return `export const theme = {
  colors: {
    primary: '${c.primaryColor}',
    secondary: '${c.secondaryColor}',
    background: '${dark ? '#0f172a' : '#f8fafc'}',
    surface: '${dark ? '#1e293b' : '#ffffff'}',
    text: '${dark ? '#f1f5f9' : '#0f172a'}',
    textMuted: '${dark ? '#94a3b8' : '#64748b'}',
    border: '${dark ? '#334155' : '#e2e8f0'}',
  },
  typography: {
    fontFamily: "'${c.fontFamily}', sans-serif",
  },
  shape: {
    borderRadius: '${c.borderRadius}px',
  },
  mode: '${c.theme}',
} as const;

export type Theme = typeof theme;
`;
}

export function genMuiTheme(c: ProjectConfig): string {
  return `import { createTheme } from '@mui/material/styles';

export const muiTheme = createTheme({
  palette: {
    mode: '${c.theme}',
    primary: { main: '${c.primaryColor}' },
    secondary: { main: '${c.secondaryColor}' },
  },
  shape: { borderRadius: ${c.borderRadius} },
  typography: {
    fontFamily: "'${c.fontFamily}', sans-serif",
  },
});
`;
}

export interface NavItem {
  id: string;
  label: string;
  path: string;
}

export type LayoutId =
  | 'top-navbar'
  | 'sidebar'
  | 'collapsible-sidebar'
  | 'minimal-saas'
  | 'admin-dashboard';

export type UiLib = 'Tailwind' | 'MUI' | 'Chakra' | 'Ant Design' | 'None';
export type StateMgmt = 'Redux Toolkit' | 'Zustand' | 'Context API';
export type FolderStrategy = 'Feature-Based' | 'Layer-Based' | 'Clean Architecture';
export type ProfilePlacement = 'top-right' | 'sidebar' | 'none';
export type ThemeMode = 'light' | 'dark';

export interface ProjectConfig {
  appName: string;
  logoUrl: string;
  layout: LayoutId;
  navItems: NavItem[];
  profilePlacement: ProfilePlacement;
  footer: boolean;
  theme: ThemeMode;
  primaryColor: string;
  secondaryColor: string;
  borderRadius: string;
  fontFamily: string;
  typescript: boolean;
  bundler: 'vite' | 'cra';
  uiLib: UiLib;
  stateMgmt: StateMgmt;
  auth: boolean;
  apiLayer: boolean;
  folderStrategy: FolderStrategy;
}

export const DEFAULT_NAV_ITEMS: NavItem[] = [
  { id: '1', label: 'Dashboard', path: '/' },
  { id: '2', label: 'People', path: '/people' },
  { id: '3', label: 'Occupancy', path: '/occupancy' },
  { id: '4', label: 'Finance', path: '/finance' },
  { id: '5', label: 'Expenses', path: '/expenses' },
  { id: '6', label: 'Reports', path: '/reports' },
  { id: '7', label: 'Settings', path: '/settings' },
];

export const INITIAL_CONFIG: ProjectConfig = {
  appName: 'MyApp',
  logoUrl: '',
  layout: 'sidebar',
  navItems: DEFAULT_NAV_ITEMS,
  profilePlacement: 'top-right',
  footer: true,
  theme: 'light',
  primaryColor: '#6366f1',
  secondaryColor: '#8b5cf6',
  borderRadius: '8',
  fontFamily: 'Inter',
  typescript: true,
  bundler: 'vite',
  uiLib: 'Tailwind',
  stateMgmt: 'Zustand',
  auth: true,
  apiLayer: true,
  folderStrategy: 'Layer-Based',
};

export const LAYOUTS = [
  { id: 'top-navbar' as LayoutId,       name: 'Top Navbar',          desc: 'Classic horizontal navigation bar at the top.',           preview: 'top' },
  { id: 'sidebar' as LayoutId,          name: 'Sidebar',             desc: 'Persistent left sidebar with icon + label navigation.',  preview: 'side' },
  { id: 'collapsible-sidebar' as LayoutId, name: 'Collapsible Sidebar', desc: 'Sidebar that collapses to icon-only mode.',          preview: 'collapse' },
  { id: 'minimal-saas' as LayoutId,     name: 'Minimal SaaS',        desc: 'Clean, focused layout for SaaS products.',               preview: 'minimal' },
  { id: 'admin-dashboard' as LayoutId,  name: 'Admin Dashboard',     desc: 'Full admin: sidebar + header + bell + profile.',         preview: 'admin' },
];

export const UI_LIBS: UiLib[] = ['Tailwind', 'MUI', 'Chakra', 'Ant Design', 'None'];
export const STATE_MGMTS: StateMgmt[] = ['Redux Toolkit', 'Zustand', 'Context API'];
export const FOLDER_STRATEGIES: FolderStrategy[] = ['Feature-Based', 'Layer-Based', 'Clean Architecture'];
export const FONT_FAMILIES = ['Inter', 'Roboto', 'Poppins', 'DM Sans', 'Plus Jakarta Sans', 'Geist'];

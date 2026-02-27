import { FolderStrategy, LayoutId } from '../state/types';

export interface FolderPaths {
  routes: string;
  layouts: string;
  components: string;
  pages: string;
  auth: string;
  store: string;
  services: string;
  hooks: string;
}

export function getFolderPaths(strategy: FolderStrategy): FolderPaths {
  switch (strategy) {
    case 'Feature-Based':
      return {
        routes: 'routes',
        layouts: 'layouts',
        components: 'components',
        pages: 'features',
        auth: 'features/auth',
        store: 'store',
        services: 'services',
        hooks: 'hooks',
      };
    case 'Clean Architecture':
      return {
        routes: 'app/routes',
        layouts: 'shared/layouts',
        components: 'shared/components',
        pages: 'modules',
        auth: 'core/auth',
        store: 'app/store',
        services: 'shared/services',
        hooks: 'shared/hooks',
      };
    default: // Layer-Based
      return {
        routes: 'routes',
        layouts: 'layouts',
        components: 'components',
        pages: 'pages',
        auth: 'auth',
        store: 'store',
        services: 'services',
        hooks: 'hooks',
      };
  }
}

export function getLayoutComponent(layoutId: LayoutId): string {
  const map: Record<LayoutId, string> = {
    'top-navbar': 'TopNavbarLayout',
    'sidebar': 'SidebarLayout',
    'collapsible-sidebar': 'CollapsibleSidebarLayout',
    'minimal-saas': 'MinimalLayout',
    'admin-dashboard': 'AdminDashboardLayout',
  };
  return map[layoutId];
}

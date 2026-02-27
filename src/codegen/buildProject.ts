import { ProjectConfig } from '../state/types';
import { getFolderPaths, getLayoutComponent } from './paths';
import { genPackageJson } from './genPackageJson';
import {
  genIndexHtml, genViteConfig, genTsConfig, genTsConfigNode,
  genGitignore, genReadme, genIndexCss, genTailwindConfig, genPostCssConfig,
} from './genConfig';
import { genLayout } from './genLayouts';
import { genLogo, genProfileMenu, genNavLinkItem } from './genComponents';
import { genPage, genLoginPage } from './genPages';
import { genAuthContext, genProtectedRoute } from './genAuth';
import { genStore, genUiSlice } from './genStore';
import { genApiService, genAuthService } from './genServices';
import { genTheme, genMuiTheme } from './genTheme';
import { genMain, genApp, genRoutes } from './genEntryFiles';

export type FileMap = Record<string, string>;

export function buildProject(c: ProjectConfig): FileMap {
  const files: FileMap = {};
  const ts = c.typescript;
  const ext = ts ? 'tsx' : 'jsx';
  const tsExt = ts ? 'ts' : 'js';
  const src = 'src';
  const paths = getFolderPaths(c.folderStrategy);
  const layoutComp = getLayoutComponent(c.layout);

  // ── Root files ────────────────────────────────────────────────────────────
  files['package.json']           = genPackageJson(c);
  files['index.html']             = genIndexHtml(c);
  files[`vite.config.${tsExt}`]   = genViteConfig(c);
  files['.gitignore']             = genGitignore();
  files['README.md']              = genReadme(c);

  if (ts) {
    files['tsconfig.json']      = genTsConfig();
    files['tsconfig.node.json'] = genTsConfigNode();
  }

  if (c.uiLib === 'Tailwind') {
    files['tailwind.config.cjs']  = genTailwindConfig();
    files['postcss.config.cjs']   = genPostCssConfig();
  }

  // ── Styles ────────────────────────────────────────────────────────────────
  files[`${src}/styles/index.css`] = genIndexCss(c);

  // ── Entry points ──────────────────────────────────────────────────────────
  files[`${src}/main.${ext}`]  = genMain(c);
  files[`${src}/App.${ext}`]   = genApp(c);

  // ── Routes ────────────────────────────────────────────────────────────────
  files[`${src}/${paths.routes}/routes.${ext}`] = genRoutes(c);

  // ── Layout ────────────────────────────────────────────────────────────────
  files[`${src}/${paths.layouts}/${layoutComp}.${ext}`] = genLayout(c);

  // ── Shared components ─────────────────────────────────────────────────────
  files[`${src}/${paths.components}/Logo.${ext}`]        = genLogo(c);
  files[`${src}/${paths.components}/ProfileMenu.${ext}`] = genProfileMenu();
  files[`${src}/${paths.components}/NavLinkItem.${ext}`] = genNavLinkItem();

  // ── Pages ─────────────────────────────────────────────────────────────────
  const pages = ['Dashboard', 'People', 'Occupancy', 'Finance', 'Expenses', 'Reports', 'Settings', 'NotFound'];
  pages.forEach(name => {
    files[`${src}/${paths.pages}/${name}.${ext}`] = genPage(name);
  });

  // ── Auth ──────────────────────────────────────────────────────────────────
  if (c.auth) {
    files[`${src}/${paths.auth}/AuthContext.${ext}`]    = genAuthContext(c);
    files[`${src}/${paths.auth}/ProtectedRoute.${ext}`] = genProtectedRoute(c);
    files[`${src}/${paths.pages}/Login.${ext}`]         = genLoginPage(c);
  }

  // ── State management ──────────────────────────────────────────────────────
  files[`${src}/${paths.store}/index.${tsExt}`] = genStore(c);
  if (c.stateMgmt === 'Redux Toolkit') {
    files[`${src}/${paths.store}/slices/uiSlice.${tsExt}`] = genUiSlice(c);
  }

  // ── API layer ─────────────────────────────────────────────────────────────
  if (c.apiLayer) {
    files[`${src}/${paths.services}/api.${tsExt}`]         = genApiService();
    files[`${src}/${paths.services}/authService.${tsExt}`] = genAuthService();
  }

  // ── Theme ─────────────────────────────────────────────────────────────────
  files[`${src}/theme/theme.${tsExt}`] = genTheme(c);
  if (c.uiLib === 'MUI') {
    files[`${src}/theme/mui-theme.${tsExt}`] = genMuiTheme(c);
  }

  return files;
}

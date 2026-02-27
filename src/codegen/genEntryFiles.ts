import { ProjectConfig } from '../state/types';
import { getFolderPaths, getLayoutComponent } from './paths';

export function genMain(c: ProjectConfig): string {
  const ts = c.typescript;
  const ext = ts ? 'tsx' : 'jsx';
  const paths = getFolderPaths(c.folderStrategy);
  const lines: string[] = [
    "import React from 'react';",
    "import ReactDOM from 'react-dom/client';",
    "import { BrowserRouter } from 'react-router-dom';",
    "import App from './App';",
    "import './styles/index.css';",
  ];
  if (c.stateMgmt === 'Redux Toolkit') {
    lines.push("import { Provider } from 'react-redux';");
    lines.push(`import { store } from './${paths.store}/index';`);
  }
  if (c.auth) {
    lines.push(`import { AuthProvider } from './${paths.auth}/AuthContext';`);
  }
  lines.push('');

  let inner = '<App />';
  inner = `<BrowserRouter>\n      ${inner}\n    </BrowserRouter>`;
  if (c.auth) inner = `<AuthProvider>\n    ${inner}\n    </AuthProvider>`;
  if (c.stateMgmt === 'Redux Toolkit') inner = `<Provider store={store}>\n    ${inner}\n    </Provider>`;

  lines.push(`ReactDOM.createRoot(document.getElementById('root')${ts ? ' as HTMLElement' : ''}).render(`);
  lines.push(`  <React.StrictMode>`);
  lines.push(`    ${inner}`);
  lines.push(`  </React.StrictMode>`);
  lines.push(`);`);
  return lines.join('\n') + '\n';
}

export function genApp(c: ProjectConfig): string {
  const paths = getFolderPaths(c.folderStrategy);
  return `import { AppRoutes } from './${paths.routes}/routes';

export default function App() {
  return <AppRoutes />;
}
`;
}

export function genRoutes(c: ProjectConfig): string {
  const ts = c.typescript;
  const paths = getFolderPaths(c.folderStrategy);
  const layoutComp = getLayoutComponent(c.layout);
  const pages = ['Dashboard', 'People', 'Occupancy', 'Finance', 'Expenses', 'Reports', 'Settings', 'NotFound'];

  const imports = [
    `import { Routes, Route } from 'react-router-dom';`,
    `import ${layoutComp} from '../${paths.layouts}/${layoutComp}';`,
    ...pages.map(p => `import ${p} from '../${paths.pages}/${p}';`),
  ];

  if (c.auth) {
    imports.push(`import { ProtectedRoute } from '../${paths.auth}/ProtectedRoute';`);
    imports.push(`import Login from '../${paths.pages}/Login';`);
  }

  let routeBlock: string;
  if (c.auth) {
    routeBlock = `      <Route path="/login" element={<Login />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<${layoutComp} />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/people" element={<People />} />
          <Route path="/occupancy" element={<Occupancy />} />
          <Route path="/finance" element={<Finance />} />
          <Route path="/expenses" element={<Expenses />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Route>
      <Route path="*" element={<NotFound />} />`;
  } else {
    routeBlock = `      <Route element={<${layoutComp} />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/people" element={<People />} />
        <Route path="/occupancy" element={<Occupancy />} />
        <Route path="/finance" element={<Finance />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<NotFound />} />`;
  }

  return `${imports.join('\n')}

export function AppRoutes() {
  return (
    <Routes>
${routeBlock}
    </Routes>
  );
}
`;
}

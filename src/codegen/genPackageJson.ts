import { ProjectConfig } from '../state/types';

export function genPackageJson(c: ProjectConfig): string {
  const deps: Record<string, string> = {
    react: '^18.3.0',
    'react-dom': '^18.3.0',
    'react-router-dom': '^6.23.0',
  };
  const devDeps: Record<string, string> = {
    vite: '^5.2.0',
    '@vitejs/plugin-react': '^4.3.0',
  };

  if (c.typescript) {
    devDeps['typescript'] = '^5.4.0';
    devDeps['@types/react'] = '^18.3.0';
    devDeps['@types/react-dom'] = '^18.3.0';
  }

  if (c.uiLib === 'Tailwind') {
    devDeps['tailwindcss'] = '^3.4.0';
    devDeps['postcss'] = '^8.4.0';
    devDeps['autoprefixer'] = '^10.4.0';
  } else if (c.uiLib === 'MUI') {
    deps['@mui/material'] = '^5.15.0';
    deps['@emotion/react'] = '^11.11.0';
    deps['@emotion/styled'] = '^11.11.0';
  } else if (c.uiLib === 'Chakra') {
    deps['@chakra-ui/react'] = '^2.8.0';
    deps['@emotion/react'] = '^11.11.0';
    deps['@emotion/styled'] = '^11.11.0';
    deps['framer-motion'] = '^11.0.0';
  } else if (c.uiLib === 'Ant Design') {
    deps['antd'] = '^5.17.0';
  }

  if (c.stateMgmt === 'Redux Toolkit') {
    deps['@reduxjs/toolkit'] = '^2.2.0';
    deps['react-redux'] = '^9.1.0';
  } else if (c.stateMgmt === 'Zustand') {
    deps['zustand'] = '^4.5.0';
  }

  if (c.apiLayer) {
    deps['axios'] = '^1.7.0';
  }

  const slug = c.appName.toLowerCase().replace(/\s+/g, '-');
  return JSON.stringify({
    name: slug,
    version: '0.1.0',
    private: true,
    scripts: {
      start: 'vite',
      dev: 'vite',
      build: c.typescript ? 'tsc -b && vite build' : 'vite build',
      preview: 'vite preview',
    },
    dependencies: deps,
    devDependencies: devDeps,
  }, null, 2);
}

import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './Layout';
import Gallery from '../pages/Gallery';
import Configurator from '../pages/Configurator';
import Preview from '../pages/Preview';
import Download from '../pages/Download';
import { ProjectConfig } from '../state/types';

interface Props {
  config: ProjectConfig;
  update: <K extends keyof ProjectConfig>(key: K, value: ProjectConfig[K]) => void;
}

export default function AppRouter({ config, update }: Props) {
  return (
    <Routes>
      <Route element={<Layout config={config} />}>
        <Route index element={<Navigate to="/gallery" replace />} />
        <Route path="/gallery" element={<Gallery config={config} update={update} />} />
        <Route path="/configure" element={<Configurator config={config} update={update} />} />
        <Route path="/preview" element={<Preview config={config} />} />
        <Route path="/download" element={<Download config={config} />} />
        <Route path="*" element={<Navigate to="/gallery" replace />} />
      </Route>
    </Routes>
  );
}

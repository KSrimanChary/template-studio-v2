import AppRouter from './router/AppRouter';
import { useConfigStore } from './state/configStore';

export default function App() {
  const { config, update } = useConfigStore();
  return <AppRouter config={config} update={update} />;
}

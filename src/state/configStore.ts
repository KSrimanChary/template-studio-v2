import { useState, useCallback } from 'react';
import { ProjectConfig, INITIAL_CONFIG } from './types';

// Simple hook-based store (no external dep needed for the studio itself)
export function useConfigStore() {
  const [config, setConfig] = useState<ProjectConfig>(INITIAL_CONFIG);

  const update = useCallback(<K extends keyof ProjectConfig>(key: K, value: ProjectConfig[K]) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  }, []);

  const reset = useCallback(() => setConfig(INITIAL_CONFIG), []);

  return { config, update, reset };
}

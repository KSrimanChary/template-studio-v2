import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ProjectConfig, UI_LIBS, STATE_MGMTS, FOLDER_STRATEGIES, FONT_FAMILIES,
} from '../state/types';
import { Toggle, PillGroup, Card, Label, SectionTitle, Btn } from '../components/ui';

interface Props {
  config: ProjectConfig;
  update: <K extends keyof ProjectConfig>(key: K, value: ProjectConfig[K]) => void;
}

export default function Configurator({ config, update }: Props) {
  const navigate = useNavigate();
  const [newLabel, setNewLabel] = useState('');

  const addNav = () => {
    if (!newLabel.trim()) return;
    const id = Date.now().toString();
    const path = `/${newLabel.toLowerCase().replace(/\s+/g, '-')}`;
    update('navItems', [...config.navItems, { id, label: newLabel.trim(), path }]);
    setNewLabel('');
  };

  const removeNav = (id: string) => {
    update('navItems', config.navItems.filter(n => n.id !== id));
  };

  const row: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: '0.75rem' };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2.5rem 1.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.03em' }}>Configure Project</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.4rem' }}>
          Customize your <strong style={{ color: 'var(--primary-light)' }}>{config.layout}</strong> layout project.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>

        {/* ── Left column ─────────────────────────────────────────────────── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

          {/* App Info */}
          <Card>
            <SectionTitle>App Info</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              <div>
                <Label>App Name</Label>
                <input value={config.appName} onChange={e => update('appName', e.target.value)} placeholder="MyApp" />
              </div>
              <div>
                <Label>Logo URL (optional)</Label>
                <input value={config.logoUrl} onChange={e => update('logoUrl', e.target.value)} placeholder="https://example.com/logo.svg" />
              </div>
            </div>
          </Card>

          {/* Navigation */}
          <Card>
            <SectionTitle>Navigation Items</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginBottom: '0.75rem', maxHeight: '220px', overflowY: 'auto' }}>
              {config.navItems.map(item => (
                <div key={item.id} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '0.45rem 0.75rem', background: 'var(--surface2)',
                  border: '1px solid var(--border)', borderRadius: '8px', fontSize: '0.85rem',
                }}>
                  <span style={{ display: 'flex', gap: '0.75rem' }}>
                    <span style={{ fontWeight: 500 }}>{item.label}</span>
                    <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--mono)', fontSize: '0.75rem' }}>{item.path}</span>
                  </span>
                  <button onClick={() => removeNav(item.id)} style={{
                    background: 'none', border: 'none', color: 'var(--text-muted)',
                    cursor: 'pointer', fontSize: '1rem', lineHeight: 1, padding: '0 0.2rem',
                  }}>×</button>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                value={newLabel} onChange={e => setNewLabel(e.target.value)}
                placeholder="Page name (e.g. Analytics)"
                onKeyDown={e => e.key === 'Enter' && addNav()}
                style={{ flex: 1 }}
              />
              <Btn onClick={addNav} size="sm">Add</Btn>
            </div>
          </Card>

          {/* Layout Options */}
          <Card>
            <SectionTitle>Layout Options</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <Label>Profile Placement</Label>
                <PillGroup
                  options={['top-right', 'sidebar', 'none'] as const}
                  value={config.profilePlacement}
                  onChange={v => update('profilePlacement', v)}
                />
              </div>
              <div style={row}>
                <Toggle value={config.footer} onChange={v => update('footer', v)} />
                <Label>Show Footer</Label>
              </div>
            </div>
          </Card>
        </div>

        {/* ── Right column ────────────────────────────────────────────────── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

          {/* Theme */}
          <Card>
            <SectionTitle>Theme Generator</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <Label>Mode</Label>
                <PillGroup options={['light', 'dark'] as const} value={config.theme} onChange={v => update('theme', v)} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.875rem' }}>
                <div>
                  <Label>Primary Color</Label>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <input type="color" value={config.primaryColor} onChange={e => update('primaryColor', e.target.value)}
                      style={{ width: '36px', height: '32px', padding: '2px', border: '1px solid var(--border)', borderRadius: '6px', cursor: 'pointer', flexShrink: 0 }} />
                    <input value={config.primaryColor} onChange={e => update('primaryColor', e.target.value)} style={{ flex: 1 }} />
                  </div>
                </div>
                <div>
                  <Label>Secondary Color</Label>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <input type="color" value={config.secondaryColor} onChange={e => update('secondaryColor', e.target.value)}
                      style={{ width: '36px', height: '32px', padding: '2px', border: '1px solid var(--border)', borderRadius: '6px', cursor: 'pointer', flexShrink: 0 }} />
                    <input value={config.secondaryColor} onChange={e => update('secondaryColor', e.target.value)} style={{ flex: 1 }} />
                  </div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.875rem' }}>
                <div>
                  <Label>Border Radius (px)</Label>
                  <input type="number" min="0" max="24" value={config.borderRadius} onChange={e => update('borderRadius', e.target.value)} />
                </div>
                <div>
                  <Label>Font Family</Label>
                  <select value={config.fontFamily} onChange={e => update('fontFamily', e.target.value)}>
                    {FONT_FAMILIES.map(f => <option key={f}>{f}</option>)}
                  </select>
                </div>
              </div>
            </div>
          </Card>

          {/* Tech Stack */}
          <Card>
            <SectionTitle>Tech Stack</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <Label>UI Library</Label>
                <PillGroup options={UI_LIBS} value={config.uiLib} onChange={v => update('uiLib', v)} />
              </div>
              <div>
                <Label>State Management</Label>
                <PillGroup options={STATE_MGMTS} value={config.stateMgmt} onChange={v => update('stateMgmt', v)} />
              </div>
              <div>
                <Label>Folder Structure</Label>
                <PillGroup options={FOLDER_STRATEGIES} value={config.folderStrategy} onChange={v => update('folderStrategy', v)} />
              </div>
              <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                {([
                  ['typescript', 'TypeScript'],
                  ['auth', 'Auth'],
                  ['apiLayer', 'API Layer'],
                ] as [keyof ProjectConfig, string][]).map(([key, label]) => (
                  <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Toggle
                      value={config[key] as boolean}
                      onChange={v => update(key, v as any)}
                    />
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-dim)', fontWeight: 500 }}>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* ── Nav ─────────────────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
        <Btn variant="ghost" onClick={() => navigate('/')}>← Back to Gallery</Btn>
        <Btn onClick={() => navigate('/preview')} size="lg">Preview Code →</Btn>
      </div>
    </div>
  );
}

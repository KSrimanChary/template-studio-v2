import { useNavigate } from 'react-router-dom';
import { LAYOUTS } from '../state/types';
import { ProjectConfig } from '../state/types';
import { LayoutPreview, Card, Btn } from '../components/ui';

interface Props {
  config: ProjectConfig;
  update: <K extends keyof ProjectConfig>(key: K, value: ProjectConfig[K]) => void;
}

export default function Gallery({ config, update }: Props) {
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: '960px', margin: '0 auto', padding: '2.5rem 1.5rem' }}>
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1 }}>
          Choose a Layout
        </h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '0.95rem' }}>
          Select the base layout template for your React application.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1rem', marginBottom: '2.5rem' }}>
        {LAYOUTS.map(layout => {
          const isSelected = config.layout === layout.id;
          return (
            <div
              key={layout.id}
              onClick={() => { update('layout', layout.id); navigate('/configure'); }}
              style={{
                background: isSelected ? 'rgba(99,102,241,0.08)' : 'var(--surface)',
                border: `2px solid ${isSelected ? 'var(--primary)' : 'var(--border)'}`,
                borderRadius: '12px',
                padding: '1.25rem',
                cursor: 'pointer',
                transition: 'all 0.18s',
              }}
              onMouseEnter={e => { if (!isSelected) (e.currentTarget as HTMLElement).style.borderColor = 'var(--border2)'; }}
              onMouseLeave={e => { if (!isSelected) (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; }}
            >
              <LayoutPreview type={layout.preview} />
              <div style={{ marginTop: '0.875rem' }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {layout.name}
                  {isSelected && <span style={{ fontSize: '0.7rem', color: 'var(--primary-light)', background: 'var(--primary-dim)', padding: '0.15rem 0.5rem', borderRadius: '20px' }}>Selected</span>}
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.25rem', lineHeight: 1.4 }}>{layout.desc}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Btn onClick={() => navigate('/configure')} size="lg">
          Configure Options →
        </Btn>
      </div>
    </div>
  );
}

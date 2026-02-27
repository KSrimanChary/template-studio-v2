import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { ProjectConfig } from '../state/types';

const STEPS = [
  { path: '/gallery', label: 'Gallery', num: 1 },
  { path: '/configure', label: 'Configure', num: 2 },
  { path: '/preview', label: 'Preview', num: 3 },
  { path: '/download', label: 'Download', num: 4 },
];

function getStepIndex(pathname: string): number {
  return STEPS.findIndex(s => s.path === pathname);
}

interface Props { config: ProjectConfig; }

export default function Layout({ config }: Props) {
  const { pathname } = useLocation();
  const current = getStepIndex(pathname);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
      {/* Header */}
      <header style={{
        height: '56px', background: 'var(--surface)', borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', padding: '0 1.5rem', gap: '2rem',
        position: 'sticky', top: 0, zIndex: 100,
      }}>
        {/* Logo */}
        <NavLink to="/gallery" style={{ textDecoration: 'none' }}>
          <span style={{
            fontWeight: 800, fontSize: '1rem',
            background: 'linear-gradient(135deg, #6366f1, #a855f7)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            ⚡ Template Studio
          </span>
        </NavLink>

        {/* Step indicators */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1, justifyContent: 'center' }}>
          {STEPS.map((step, i) => {
            const isDone = i < current;
            const isActive = i === current;
            const isReachable = i <= current;
            return (
              <div key={step.path} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {i > 0 && (
                  <div style={{
                    width: '32px', height: '1px',
                    background: isDone ? 'var(--primary)' : 'var(--border)',
                  }} />
                )}
                <NavLink to={isReachable ? step.path : '#'} style={{ textDecoration: 'none' }}>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: '0.4rem',
                    padding: '0.3rem 0.75rem', borderRadius: '20px',
                    background: isActive ? 'var(--primary)' : isDone ? 'rgba(99,102,241,0.1)' : 'transparent',
                    border: `1px solid ${isActive ? 'var(--primary)' : isDone ? 'rgba(99,102,241,0.3)' : 'var(--border)'}`,
                    cursor: isReachable ? 'pointer' : 'default',
                    transition: 'all 0.2s',
                  }}>
                    <span style={{
                      width: '16px', height: '16px', borderRadius: '50%', display: 'flex',
                      alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', fontWeight: 700,
                      background: isActive ? 'rgba(255,255,255,0.2)' : isDone ? 'var(--primary)' : 'var(--border2)',
                      color: '#fff',
                    }}>
                      {isDone ? '✓' : step.num}
                    </span>
                    <span style={{
                      fontSize: '0.78rem', fontWeight: 600,
                      color: isActive ? '#fff' : isDone ? 'var(--primary-light)' : 'var(--text-muted)',
                    }}>
                      {step.label}
                    </span>
                  </div>
                </NavLink>
              </div>
            );
          })}
        </div>

        {/* Config info */}
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'right' }}>
          {/* <div style={{ fontWeight: 600, color: 'var(--text-dim)' }}>{config.appName}</div> */}
          <div style={{ fontWeight: 600, color: 'var(--text-dim)' }}>{"Made with Love ❤️- Sriman"}</div>
          {/* <div>{config.layout} · {config.uiLib}</div> */}
        </div>
      </header>

      {/* Page content */}
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
    </div>
  );
}

import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProjectConfig } from '../state/types';
import { buildProject } from '../codegen/buildProject';
import { downloadProjectZip } from '../codegen/zip';
import { Btn } from '../components/ui';

interface Props { config: ProjectConfig; }

export default function Download({ config }: Props) {
  const navigate = useNavigate();
  const [status, setStatus] = useState<'idle' | 'building' | 'done' | 'error'>('idle');

  const files = useMemo(() => buildProject(config), [config]);
  const fileCount = Object.keys(files).length;

  const handleDownload = async () => {
    setStatus('building');
    try {
      await downloadProjectZip(config, files);
      setStatus('done');
    } catch (e) {
      console.error(e);
      setStatus('error');
    }
  };

  const chips = [
    config.typescript ? 'TypeScript' : 'JavaScript',
    'Vite',
    config.uiLib,
    config.stateMgmt,
    config.auth ? 'Auth' : null,
    config.apiLayer ? 'Axios' : null,
    config.folderStrategy,
  ].filter(Boolean) as string[];

  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      minHeight: 'calc(100vh - 56px)', padding: '2rem',
    }}>
      <div style={{
        background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: '16px', padding: '3rem 2.5rem',
        maxWidth: '520px', width: '100%', textAlign: 'center',
      }}>
        <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>
          {status === 'done' ? '✅' : status === 'error' ? '❌' : '🚀'}
        </div>

        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>
          {status === 'done' ? 'Downloaded!' : status === 'error' ? 'Error' : 'Ready to Download'}
        </h1>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '2rem', lineHeight: 1.6 }}>
          {status === 'error'
            ? 'Something went wrong. Please try again.'
            : <>
                Your <strong style={{ color: 'var(--primary-light)' }}>{config.appName}</strong> project is ready —{' '}
                <strong>{fileCount}</strong> files · <strong>{config.layout}</strong> layout
              </>
          }
        </p>

        {/* Tech chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', justifyContent: 'center', marginBottom: '1.5rem' }}>
          {chips.map(chip => (
            <span key={chip} style={{
              padding: '0.25rem 0.7rem',
              background: 'var(--primary-dim)',
              color: 'var(--primary-light)',
              borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600,
              border: '1px solid rgba(99,102,241,0.2)',
            }}>{chip}</span>
          ))}
        </div>

        {/* Instructions */}
        <div style={{
          background: 'var(--surface2)', borderRadius: '10px', padding: '1.25rem',
          marginBottom: '1.75rem', textAlign: 'left', border: '1px solid var(--border)',
        }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>
            Get Started
          </div>
          {[
            ['1', 'unzip', `${config.appName.toLowerCase().replace(/\s+/g, '-')}.zip`],
            ['2', 'npm install', ''],
            ['3', 'npm start', '→ http://localhost:3000'],
          ].map(([step, cmd, note]) => (
            <div key={step} style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--primary-light)', fontWeight: 700, width: '16px', flexShrink: 0 }}>{step}.</span>
              <code style={{ fontSize: '0.82rem', color: '#22c55e', fontFamily: 'var(--mono)' }}>{cmd}</code>
              {note && <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontFamily: 'var(--mono)' }}>{note}</span>}
            </div>
          ))}
        </div>

        <Btn
          variant={status === 'done' ? 'success' : 'primary'}
          size="lg"
          disabled={status === 'building'}
          onClick={handleDownload}
          style={{ width: '100%', opacity: status === 'building' ? 0.7 : 1 }}
        >
          {status === 'building' ? '⏳ Building ZIP...'
           : status === 'done' ? '⬇ Download Again'
           : '⬇ Download ZIP'}
        </Btn>

        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.75rem' }}>
          <Btn variant="ghost" onClick={() => navigate('/configure')} style={{ flex: 1 }}>← Edit Config</Btn>
          <Btn variant="ghost" onClick={() => navigate('/preview')} style={{ flex: 1 }}>Preview Files</Btn>
        </div>
      </div>
    </div>
  );
}

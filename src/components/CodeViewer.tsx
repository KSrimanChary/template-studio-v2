interface Props {
  path: string;
  content: string;
}

// Simple syntax-aware coloriser (basic, no dep needed)
function highlight(code: string, ext: string): string {
  // We'll just render as plain text in a pre — editors can open the file
  return code;
}

export function CodeViewer({ path, content }: Props) {
  const ext = path.split('.').pop() || '';
  const lines = content.split('\n');

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{
        padding: '0.6rem 1rem',
        borderBottom: '1px solid var(--border)',
        fontSize: '0.78rem',
        color: 'var(--primary-light)',
        fontFamily: 'var(--mono)',
        background: 'var(--surface2)',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        flexShrink: 0,
      }}>
        <span>📄</span>
        <span>{path}</span>
        <span style={{ marginLeft: 'auto', color: 'var(--text-muted)' }}>{lines.length} lines</span>
      </div>
      <div style={{ flex: 1, overflow: 'auto', display: 'flex' }}>
        {/* Line numbers */}
        <div style={{
          padding: '1rem 0.5rem',
          background: 'var(--surface2)',
          color: 'var(--text-muted)',
          fontSize: '0.72rem',
          fontFamily: 'var(--mono)',
          lineHeight: '1.65',
          textAlign: 'right',
          userSelect: 'none',
          borderRight: '1px solid var(--border)',
          minWidth: '40px',
          flexShrink: 0,
        }}>
          {lines.map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        {/* Code */}
        <pre style={{
          flex: 1,
          padding: '1rem',
          margin: 0,
          fontSize: '0.78rem',
          fontFamily: 'var(--mono)',
          color: '#e2e8f0',
          whiteSpace: 'pre',
          overflow: 'auto',
          lineHeight: '1.65',
        }}>
          {content}
        </pre>
      </div>
    </div>
  );
}

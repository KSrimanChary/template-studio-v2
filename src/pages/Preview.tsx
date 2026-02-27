import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProjectConfig } from '../state/types';
import { buildProject } from '../codegen/buildProject';
import { buildFileTree, FileTreeNode } from '../components/FileTree';
import { CodeViewer } from '../components/CodeViewer';
import { Btn } from '../components/ui';

interface Props { config: ProjectConfig; }

export default function Preview({ config }: Props) {
  const navigate = useNavigate();
  const [selectedPath, setSelectedPath] = useState<string | null>(null);

  const files = useMemo(() => buildProject(config), [config]);
  const fileList = Object.keys(files);
  const tree = useMemo(() => buildFileTree(fileList), [fileList]);

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2.5rem 1.5rem', display: 'flex', flexDirection: 'column', height: 'calc(100vh - 56px)' }}>
      <div style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.03em' }}>Code Preview</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem', fontSize: '0.875rem' }}>
            {fileList.length} files generated · Click any file to inspect
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Btn variant="ghost" onClick={() => navigate('/configure')}>← Configure</Btn>
          <Btn onClick={() => navigate('/download')}>Download →</Btn>
        </div>
      </div>

      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '260px 1fr', gap: '1rem', overflow: 'hidden', minHeight: 0 }}>
        {/* File tree */}
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: '12px', overflow: 'auto', padding: '0.75rem 0.25rem',
        }}>
          <div style={{ padding: '0.5rem 0.75rem', fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Project Files ({fileList.length})
          </div>
          {tree.map(node => (
            <FileTreeNode
              key={node.path}
              node={node}
              selectedPath={selectedPath}
              onSelect={setSelectedPath}
            />
          ))}
        </div>

        {/* Code viewer */}
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: '12px', overflow: 'hidden', display: 'flex', flexDirection: 'column',
        }}>
          {selectedPath && files[selectedPath] !== undefined ? (
            <CodeViewer path={selectedPath} content={files[selectedPath]} />
          ) : (
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              height: '100%', flexDirection: 'column', gap: '0.5rem', color: 'var(--text-muted)',
            }}>
              <div style={{ fontSize: '2.5rem' }}>📂</div>
              <div style={{ fontWeight: 600 }}>Select a file to preview</div>
              <div style={{ fontSize: '0.8rem' }}>Click any file in the tree</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';

interface TreeNode {
  name: string;
  path: string;
  isFile: boolean;
  children: TreeNode[] | null;
}

export function buildFileTree(paths: string[]): TreeNode[] {
  const root: TreeNode[] = [];

  paths.forEach(filePath => {
    const parts = filePath.split('/');
    let current = root;
    let fullPath = '';

    parts.forEach((part, i) => {
      fullPath = fullPath ? `${fullPath}/${part}` : part;
      const isLast = i === parts.length - 1;
      let node = current.find(n => n.name === part);
      if (!node) {
        node = { name: part, path: fullPath, isFile: isLast, children: isLast ? null : [] };
        current.push(node);
      }
      if (!isLast) current = node.children!;
    });
  });

  return root;
}

interface FileTreeNodeProps {
  node: TreeNode;
  selectedPath: string | null;
  onSelect: (path: string) => void;
  depth?: number;
}

export function FileTreeNode({ node, selectedPath, onSelect, depth = 0 }: FileTreeNodeProps) {
  const [open, setOpen] = useState(depth < 2);
  const isSelected = node.path === selectedPath;
  const pad = depth * 14 + 8;

  if (node.isFile) {
    const ext = node.name.split('.').pop() || '';
    const icon = ext === 'json' ? '🟡' : ext === 'css' ? '🔵' : ext === 'md' ? '📝' : '🔷';
    return (
      <div onClick={() => onSelect(node.path)} style={{
        padding: `0.28rem 0.5rem 0.28rem ${pad}px`,
        borderRadius: '6px',
        cursor: 'pointer',
        background: isSelected ? 'var(--primary-dim)' : 'transparent',
        color: isSelected ? 'var(--primary-light)' : 'var(--text-dim)',
        fontSize: '0.775rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.35rem',
        fontFamily: 'var(--mono)',
        userSelect: 'none',
        transition: 'background 0.1s',
      }}>
        <span style={{ fontSize: '0.7rem' }}>{icon}</span>
        {node.name}
      </div>
    );
  }

  return (
    <div>
      <div onClick={() => setOpen(!open)} style={{
        padding: `0.28rem 0.5rem 0.28rem ${pad}px`,
        cursor: 'pointer',
        color: '#94a3b8',
        fontSize: '0.775rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.35rem',
        fontFamily: 'var(--mono)',
        fontWeight: 600,
        userSelect: 'none',
      }}>
        <span style={{ fontSize: '0.65rem', width: '10px', display: 'inline-block', textAlign: 'center' }}>
          {open ? '▾' : '▸'}
        </span>
        <span style={{ fontSize: '0.7rem' }}>{open ? '📂' : '📁'}</span>
        {node.name}
      </div>
      {open && node.children && node.children.map(child => (
        <FileTreeNode key={child.path} node={child} selectedPath={selectedPath} onSelect={onSelect} depth={depth + 1} />
      ))}
    </div>
  );
}

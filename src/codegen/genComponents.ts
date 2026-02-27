import { ProjectConfig } from '../state/types';

export function genLogo(c: ProjectConfig): string {
  const logoImg = c.logoUrl
    ? `<img src="${c.logoUrl}" alt="logo" style={{width:'28px',height:'28px',objectFit:'contain'}} />`
    : `<div style={{width:'28px',height:'28px',borderRadius:'6px',background:'var(--color-primary)',display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontWeight:700,fontSize:'0.75rem'}}>${c.appName.charAt(0).toUpperCase()}</div>`;
  return `export default function Logo() {
  return (
    <div style={{display:'flex',alignItems:'center',gap:'0.5rem'}}>
      ${logoImg}
      <span style={{fontWeight:700,fontSize:'1rem',color:'var(--text)'}}>${c.appName}</span>
    </div>
  );
}
`;
}

export function genProfileMenu(): string {
  return `import { useState } from 'react';

export default function ProfileMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{position:'relative'}}>
      <button onClick={() => setOpen(!open)} style={{display:'flex',alignItems:'center',gap:'0.5rem',background:'none',border:'none',cursor:'pointer',color:'var(--text)',padding:'0.25rem'}}>
        <div style={{width:'32px',height:'32px',borderRadius:'50%',background:'var(--color-primary)',display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontWeight:600,fontSize:'0.875rem',flexShrink:0}}>U</div>
        <span style={{fontSize:'0.875rem',fontWeight:500}}>User</span>
        <span style={{fontSize:'0.6rem',color:'var(--text-muted)'}}>▼</span>
      </button>
      {open && (
        <div style={{position:'absolute',right:0,top:'calc(100% + 6px)',background:'var(--surface)',border:'1px solid var(--border)',borderRadius:'var(--border-radius)',minWidth:'160px',boxShadow:'0 8px 24px rgba(0,0,0,0.12)',zIndex:200}}>
          {['Profile','Settings','Sign out'].map(item => (
            <button key={item} onClick={() => setOpen(false)} style={{display:'block',width:'100%',padding:'0.65rem 1rem',background:'none',border:'none',cursor:'pointer',color:item==='Sign out'?'#ef4444':'var(--text)',textAlign:'left',fontSize:'0.875rem',transition:'background 0.1s'}}>
              {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
`;
}

export function genNavLinkItem(): string {
  return `import { NavLink } from 'react-router-dom';

interface Props { label: string; path: string; }

export function NavLinkItem({ label, path }: Props) {
  return (
    <NavLink to={path} end={path === '/'} style={({ isActive }) => ({
      padding: '0.5rem 0.75rem',
      borderRadius: 'var(--border-radius)',
      background: isActive ? 'var(--color-primary)' : 'transparent',
      color: isActive ? '#fff' : 'var(--text-muted)',
      fontWeight: 500,
      fontSize: '0.875rem',
    })}>
      {label}
    </NavLink>
  );
}
`;
}

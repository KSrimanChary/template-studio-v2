import { ProjectConfig } from '../state/types';

function footer(c: ProjectConfig) {
  if (!c.footer) return '';
  return `      <footer style={{padding:'1rem',textAlign:'center',color:'var(--text-muted)',borderTop:'1px solid var(--border)',fontSize:'0.75rem'}}>
        © {new Date().getFullYear()} ${c.appName}
      </footer>`;
}

function navItems(c: ProjectConfig) {
  return c.navItems.map(n => `  { label: '${n.label}', path: '${n.path}' }`).join(',\n');
}

export function genLayout(c: ProjectConfig): string {
  const layoutId = c.layout;
  const profile = c.profilePlacement;
  const nav = navItems(c);
  const foot = footer(c);

  if (layoutId === 'top-navbar') {
    return `import { Outlet, NavLink } from 'react-router-dom';
import Logo from '../components/Logo';
import ProfileMenu from '../components/ProfileMenu';

const navItems = [
${nav}
];

export default function TopNavbarLayout() {
  return (
    <div style={{display:'flex',flexDirection:'column',minHeight:'100vh'}}>
      <header style={{display:'flex',alignItems:'center',padding:'0 1.5rem',height:'60px',background:'var(--surface)',borderBottom:'1px solid var(--border)',gap:'2rem',position:'sticky',top:0,zIndex:10}}>
        <Logo />
        <nav style={{display:'flex',gap:'0.25rem',flex:1}}>
          {navItems.map(item => (
            <NavLink key={item.path} to={item.path} end={item.path==='/'} style={({isActive}) => ({
              padding:'0.45rem 0.85rem',borderRadius:'var(--border-radius)',
              background:isActive?'var(--color-primary)':'transparent',
              color:isActive?'#fff':'var(--text-muted)',
              fontWeight:500,fontSize:'0.875rem',transition:'all 0.15s'
            })}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        ${profile === 'top-right' ? '{/* Profile */}\n        <ProfileMenu />' : ''}
      </header>
      <main style={{flex:1,padding:'2rem'}}><Outlet /></main>
${foot}
    </div>
  );
}
`;
  }

  if (layoutId === 'minimal-saas') {
    return `import { Outlet, NavLink } from 'react-router-dom';
import Logo from '../components/Logo';
import ProfileMenu from '../components/ProfileMenu';

const navItems = [
${nav}
];

export default function MinimalLayout() {
  return (
    <div style={{display:'flex',flexDirection:'column',minHeight:'100vh'}}>
      <header style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 2.5rem',height:'56px',background:'var(--surface)',borderBottom:'1px solid var(--border)',position:'sticky',top:0,zIndex:10}}>
        <Logo />
        <nav style={{display:'flex',gap:'1.5rem'}}>
          {navItems.slice(0,5).map(item => (
            <NavLink key={item.path} to={item.path} end={item.path==='/'} style={({isActive}) => ({
              color:isActive?'var(--color-primary)':'var(--text-muted)',
              fontWeight:500,fontSize:'0.875rem',borderBottom:isActive?'2px solid var(--color-primary)':'2px solid transparent',paddingBottom:'2px'
            })}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        ${profile === 'top-right' ? '<ProfileMenu />' : '<div />'}
      </header>
      <main style={{flex:1,maxWidth:'1200px',margin:'0 auto',width:'100%',padding:'2rem 1.5rem'}}><Outlet /></main>
${foot}
    </div>
  );
}
`;
  }

  if (layoutId === 'admin-dashboard') {
    return `import { Outlet, NavLink } from 'react-router-dom';
import { useState } from 'react';
import Logo from '../components/Logo';
import ProfileMenu from '../components/ProfileMenu';

const navItems = [
${nav}
];

export default function AdminDashboardLayout() {
  const [notifCount, setNotifCount] = useState(3);
  return (
    <div style={{display:'flex',height:'100vh',overflow:'hidden'}}>
      <aside style={{width:'240px',background:'var(--surface)',borderRight:'1px solid var(--border)',display:'flex',flexDirection:'column',flexShrink:0}}>
        <div style={{padding:'1.25rem 1.5rem',borderBottom:'1px solid var(--border)'}}><Logo /></div>
        <nav style={{flex:1,padding:'0.75rem',display:'flex',flexDirection:'column',gap:'0.2rem',overflowY:'auto'}}>
          {navItems.map(item => (
            <NavLink key={item.path} to={item.path} end={item.path==='/'} style={({isActive}) => ({
              display:'flex',alignItems:'center',gap:'0.6rem',
              padding:'0.6rem 0.75rem',borderRadius:'var(--border-radius)',
              background:isActive?'var(--color-primary)':'transparent',
              color:isActive?'#fff':'var(--text-muted)',
              fontWeight:500,fontSize:'0.875rem',transition:'all 0.15s'
            })}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        ${profile === 'sidebar' ? '<div style={{padding:"1rem",borderTop:"1px solid var(--border)"}}><ProfileMenu /></div>' : ''}
      </aside>
      <div style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden'}}>
        <header style={{height:'60px',background:'var(--surface)',borderBottom:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'flex-end',padding:'0 1.5rem',gap:'1rem',flexShrink:0}}>
          <button onClick={() => setNotifCount(0)} style={{position:'relative',background:'none',border:'1px solid var(--border)',borderRadius:'8px',width:'36px',height:'36px',cursor:'pointer',fontSize:'1rem',color:'var(--text)',display:'flex',alignItems:'center',justifyContent:'center'}}>
            🔔
            {notifCount > 0 && (
              <span style={{position:'absolute',top:'-4px',right:'-4px',background:'#ef4444',color:'#fff',borderRadius:'50%',width:'16px',height:'16px',fontSize:'10px',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700}}>
                {notifCount}
              </span>
            )}
          </button>
          ${profile === 'top-right' ? '<ProfileMenu />' : ''}
        </header>
        <main style={{flex:1,overflow:'auto',padding:'2rem'}}><Outlet /></main>
${foot}
      </div>
    </div>
  );
}
`;
  }

  if (layoutId === 'collapsible-sidebar') {
    return `import { Outlet, NavLink } from 'react-router-dom';
import { useState } from 'react';
import Logo from '../components/Logo';
import ProfileMenu from '../components/ProfileMenu';

const navItems = [
${nav}
];

export default function CollapsibleSidebarLayout() {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div style={{display:'flex',height:'100vh',overflow:'hidden'}}>
      <aside style={{width:collapsed?'56px':'220px',transition:'width 0.25s cubic-bezier(0.4,0,0.2,1)',background:'var(--surface)',borderRight:'1px solid var(--border)',display:'flex',flexDirection:'column',flexShrink:0,overflow:'hidden'}}>
        <div style={{padding:'1rem 0.75rem',display:'flex',alignItems:'center',justifyContent:collapsed?'center':'space-between',borderBottom:'1px solid var(--border)',minHeight:'56px'}}>
          {!collapsed && <Logo />}
          <button onClick={() => setCollapsed(!collapsed)} style={{background:'none',border:'1px solid var(--border)',borderRadius:'6px',width:'28px',height:'28px',cursor:'pointer',color:'var(--text)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,fontSize:'0.75rem'}}>
            {collapsed ? '→' : '←'}
          </button>
        </div>
        <nav style={{flex:1,padding:'0.75rem 0.5rem',display:'flex',flexDirection:'column',gap:'0.2rem',overflowY:'auto'}}>
          {navItems.map(item => (
            <NavLink key={item.path} to={item.path} end={item.path==='/'} title={item.label} style={({isActive}) => ({
              display:'flex',alignItems:'center',gap:'0.75rem',
              padding:'0.6rem 0.75rem',borderRadius:'var(--border-radius)',
              background:isActive?'var(--color-primary)':'transparent',
              color:isActive?'#fff':'var(--text-muted)',
              fontWeight:500,fontSize:'0.875rem',whiteSpace:'nowrap',overflow:'hidden',
              transition:'all 0.15s',justifyContent:collapsed?'center':'flex-start'
            })}>
              <span style={{flexShrink:0}}>●</span>
              {!collapsed && <span style={{overflow:'hidden',textOverflow:'ellipsis'}}>{item.label}</span>}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden'}}>
        <header style={{height:'56px',background:'var(--surface)',borderBottom:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'flex-end',padding:'0 1.5rem',flexShrink:0}}>
          ${profile === 'top-right' ? '<ProfileMenu />' : ''}
        </header>
        <main style={{flex:1,overflow:'auto',padding:'2rem'}}><Outlet /></main>
${foot}
      </div>
    </div>
  );
}
`;
  }

  // Default: sidebar
  return `import { Outlet, NavLink } from 'react-router-dom';
import Logo from '../components/Logo';
import ProfileMenu from '../components/ProfileMenu';

const navItems = [
${nav}
];

export default function SidebarLayout() {
  return (
    <div style={{display:'flex',height:'100vh',overflow:'hidden'}}>
      <aside style={{width:'220px',background:'var(--surface)',borderRight:'1px solid var(--border)',display:'flex',flexDirection:'column',flexShrink:0}}>
        <div style={{padding:'1.25rem 1.5rem',borderBottom:'1px solid var(--border)'}}><Logo /></div>
        <nav style={{flex:1,padding:'0.75rem',display:'flex',flexDirection:'column',gap:'0.2rem',overflowY:'auto'}}>
          {navItems.map(item => (
            <NavLink key={item.path} to={item.path} end={item.path==='/'} style={({isActive}) => ({
              display:'block',padding:'0.6rem 0.75rem',borderRadius:'var(--border-radius)',
              background:isActive?'var(--color-primary)':'transparent',
              color:isActive?'#fff':'var(--text-muted)',
              fontWeight:500,fontSize:'0.875rem',transition:'all 0.15s'
            })}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        ${profile === 'sidebar' ? '<div style={{padding:"1rem",borderTop:"1px solid var(--border)"}}><ProfileMenu /></div>' : ''}
      </aside>
      <main style={{flex:1,overflow:'auto',padding:'2rem'}}><Outlet /></main>
    </div>
  );
}
`;
}

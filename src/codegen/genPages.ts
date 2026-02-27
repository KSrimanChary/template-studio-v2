import { ProjectConfig } from '../state/types';

const PAGE_ICONS: Record<string, string> = {
  Dashboard: '📊', People: '👥', Occupancy: '🏢', Finance: '💰',
  Expenses: '🧾', Reports: '📈', Settings: '⚙️',
};
const PAGE_COLORS: Record<string, string> = {
  Dashboard: '#6366f1', People: '#8b5cf6', Occupancy: '#06b6d4',
  Finance: '#10b981', Expenses: '#f59e0b', Reports: '#ef4444', Settings: '#64748b',
};

export function genPage(name: string): string {
  if (name === 'NotFound') {
    return `export default function NotFound() {
  return (
    <div style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',height:'60vh',gap:'1rem',textAlign:'center'}}>
      <div style={{fontSize:'5rem',fontWeight:800,color:'var(--color-primary)',lineHeight:1}}>404</div>
      <div style={{fontSize:'1.25rem',fontWeight:600}}>Page Not Found</div>
      <p style={{color:'var(--text-muted)'}}>The page you're looking for doesn't exist.</p>
      <a href="/" style={{color:'var(--color-primary)',fontWeight:500}}>← Go Home</a>
    </div>
  );
}
`;
  }

  const icon = PAGE_ICONS[name] || '📋';
  const color = PAGE_COLORS[name] || '#6366f1';

  return `export default function ${name}() {
  return (
    <div>
      <h1 className="page-header">${name}</h1>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',gap:'1rem'}}>
        {[1, 2, 3, 4].map(i => (
          <div key={i} style={{background:'var(--surface)',border:'1px solid var(--border)',borderRadius:'var(--border-radius)',padding:'1.5rem',transition:'box-shadow 0.2s'}}>
            <div style={{width:'44px',height:'44px',borderRadius:'10px',background:'${color}20',marginBottom:'0.875rem',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.25rem'}}>
              ${icon}
            </div>
            <div style={{fontWeight:600,marginBottom:'0.25rem'}}>${name} Item {i}</div>
            <div style={{color:'var(--text-muted)',fontSize:'0.875rem',lineHeight:1.5}}>
              Sample data entry for the ${name.toLowerCase()} module.
            </div>
            <div style={{marginTop:'0.875rem',fontSize:'0.75rem',color:'var(--text-muted)',display:'flex',gap:'0.75rem'}}>
              <span>Updated just now</span>
              <span style={{color:'${color}',fontWeight:500}}>View →</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
`;
}

export function genLoginPage(c: ProjectConfig): string {
  const ext = c.typescript ? 'tsx' : 'jsx';
  return `import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e${c.typescript ? ': React.FormEvent' : ''}) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const ok = await login(email, password);
    setLoading(false);
    if (ok) navigate('/');
    else setError('Invalid credentials. Use any email + password "password"');
  };

  return (
    <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100vh',background:'var(--bg)'}}>
      <div style={{background:'var(--surface)',border:'1px solid var(--border)',borderRadius:'var(--border-radius)',padding:'2.5rem',width:'360px',boxShadow:'0 8px 32px rgba(0,0,0,0.08)'}}>
        <div style={{marginBottom:'2rem'}}>
          <h2 style={{fontWeight:800,fontSize:'1.5rem'}}>${c.appName}</h2>
          <p style={{color:'var(--text-muted)',marginTop:'0.25rem',fontSize:'0.875rem'}}>Sign in to your account</p>
        </div>
        <form onSubmit={handleSubmit} style={{display:'flex',flexDirection:'column',gap:'1rem'}}>
          {error && (
            <div style={{color:'#ef4444',fontSize:'0.875rem',padding:'0.75rem',background:'#fef2f2',borderRadius:'8px',border:'1px solid #fecaca'}}>
              {error}
            </div>
          )}
          <div>
            <label style={{display:'block',fontSize:'0.8rem',fontWeight:600,color:'var(--text-muted)',marginBottom:'0.4rem'}}>Email</label>
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" type="email" required style={{padding:'0.65rem 0.75rem',border:'1px solid var(--border)',borderRadius:'8px',background:'var(--bg)',color:'var(--text)',fontSize:'0.875rem',outline:'none',width:'100%'}} />
          </div>
          <div>
            <label style={{display:'block',fontSize:'0.8rem',fontWeight:600,color:'var(--text-muted)',marginBottom:'0.4rem'}}>Password</label>
            <input value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" type="password" required style={{padding:'0.65rem 0.75rem',border:'1px solid var(--border)',borderRadius:'8px',background:'var(--bg)',color:'var(--text)',fontSize:'0.875rem',outline:'none',width:'100%'}} />
          </div>
          <button type="submit" disabled={loading} style={{marginTop:'0.5rem',padding:'0.75rem',background:'var(--color-primary)',color:'#fff',border:'none',borderRadius:'8px',fontWeight:600,cursor:'pointer',fontSize:'0.875rem',opacity:loading?0.7:1,transition:'opacity 0.15s'}}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p style={{marginTop:'1.25rem',fontSize:'0.75rem',color:'var(--text-muted)',textAlign:'center'}}>
          Hint: any email + password <strong>password</strong>
        </p>
      </div>
    </div>
  );
}
`;
}

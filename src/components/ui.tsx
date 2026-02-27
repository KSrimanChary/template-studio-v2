import React from 'react';

// ── Toggle switch ──────────────────────────────────────────────────────────
interface ToggleProps { value: boolean; onChange: (v: boolean) => void; }
export function Toggle({ value, onChange }: ToggleProps) {
  return (
    <div onClick={() => onChange(!value)} style={{
      width: '38px', height: '22px', borderRadius: '11px',
      background: value ? 'var(--primary)' : 'var(--border2)',
      position: 'relative', cursor: 'pointer', transition: 'background 0.2s', flexShrink: 0,
    }}>
      <div style={{
        position: 'absolute', top: '3px', left: value ? '19px' : '3px',
        width: '16px', height: '16px', borderRadius: '50%',
        background: '#fff', transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
      }} />
    </div>
  );
}

// ── Pill button group ──────────────────────────────────────────────────────
interface PillGroupProps<T extends string> {
  options: T[];
  value: T;
  onChange: (v: T) => void;
}
export function PillGroup<T extends string>({ options, value, onChange }: PillGroupProps<T>) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
      {options.map(opt => (
        <button key={opt} onClick={() => onChange(opt)} style={{
          padding: '0.35rem 0.85rem', borderRadius: '8px',
          border: `1px solid ${value === opt ? 'var(--primary)' : 'var(--border)'}`,
          background: value === opt ? 'var(--primary-dim)' : 'transparent',
          color: value === opt ? 'var(--primary-light)' : 'var(--text-muted)',
          cursor: 'pointer', fontSize: '0.8rem', fontWeight: 500, transition: 'all 0.15s',
        }}>
          {opt}
        </button>
      ))}
    </div>
  );
}

// ── Card ───────────────────────────────────────────────────────────────────
export function Card({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{
      background: 'var(--surface)', border: '1px solid var(--border)',
      borderRadius: '12px', padding: '1.25rem', ...style,
    }}>
      {children}
    </div>
  );
}

// ── Section label ──────────────────────────────────────────────────────────
export function Label({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>
      {children}
    </div>
  );
}

// ── Section title ──────────────────────────────────────────────────────────
export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '1rem', color: 'var(--text)' }}>
      {children}
    </div>
  );
}

// ── Primary button ─────────────────────────────────────────────────────────
interface BtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'success' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}
export function Btn({ children, variant = 'primary', size = 'md', style, ...rest }: BtnProps) {
  const bg = variant === 'primary' ? 'var(--primary)'
    : variant === 'success' ? '#22c55e'
    : variant === 'danger' ? '#ef4444'
    : 'var(--surface2)';
  const color = variant === 'ghost' ? 'var(--text-dim)' : '#fff';
  const padding = size === 'sm' ? '0.35rem 0.85rem'
    : size === 'lg' ? '0.85rem 2rem'
    : '0.6rem 1.25rem';
  return (
    <button style={{
      padding, background: bg, color, border: `1px solid ${variant === 'ghost' ? 'var(--border)' : 'transparent'}`,
      borderRadius: '8px', fontWeight: 600, fontSize: size === 'sm' ? '0.78rem' : '0.875rem',
      cursor: 'pointer', transition: 'opacity 0.15s, transform 0.1s',
      ...style,
    }} {...rest}>
      {children}
    </button>
  );
}

// ── Layout SVG preview ─────────────────────────────────────────────────────
export function LayoutPreview({ type }: { type: string }) {
  if (type === 'top') return (
    <svg width="100%" viewBox="0 0 220 110" style={{ borderRadius: '8px', display: 'block' }}>
      <rect width="220" height="110" fill="#0a0a0f" />
      <rect width="220" height="24" fill="#6366f118" />
      <rect x="8" y="8" width="32" height="8" rx="3" fill="#6366f1" />
      <rect x="48" y="9" width="22" height="6" rx="2" fill="#2a2a42" />
      <rect x="75" y="9" width="22" height="6" rx="2" fill="#6366f140" />
      <rect x="102" y="9" width="22" height="6" rx="2" fill="#2a2a42" />
      <rect x="176" y="7" width="36" height="10" rx="5" fill="#2a2a42" />
      <rect x="8" y="32" width="96" height="52" rx="5" fill="#1a1a2e" />
      <rect x="112" y="32" width="48" height="24" rx="5" fill="#1a1a2e" />
      <rect x="164" y="32" width="48" height="24" rx="5" fill="#1a1a2e" />
      <rect x="112" y="60" width="100" height="24" rx="5" fill="#1a1a2e" />
    </svg>
  );
  if (type === 'side') return (
    <svg width="100%" viewBox="0 0 220 110" style={{ borderRadius: '8px', display: 'block' }}>
      <rect width="220" height="110" fill="#0a0a0f" />
      <rect width="52" height="110" fill="#6366f110" />
      <rect x="8" y="10" width="36" height="9" rx="3" fill="#6366f1" />
      {[26,39,52,65,78].map(y => <rect key={y} x="8" y={y} width="36" height="8" rx="2" fill="#1a1a2e" />)}
      <rect x="8" y="26" width="36" height="8" rx="2" fill="#6366f140" />
      <rect x="60" y="10" width="148" height="42" rx="5" fill="#1a1a2e" />
      <rect x="60" y="58" width="70" height="42" rx="5" fill="#1a1a2e" />
      <rect x="138" y="58" width="70" height="42" rx="5" fill="#1a1a2e" />
    </svg>
  );
  if (type === 'collapse') return (
    <svg width="100%" viewBox="0 0 220 110" style={{ borderRadius: '8px', display: 'block' }}>
      <rect width="220" height="110" fill="#0a0a0f" />
      <rect width="24" height="110" fill="#6366f110" />
      {[8,24,40,56,72,88].map(y => <rect key={y} x="4" y={y} width="16" height="12" rx="3" fill="#1a1a2e" />)}
      <rect x="4" y="8" width="16" height="12" rx="3" fill="#6366f140" />
      <rect x="32" y="8" width="180" height="22" fill="#1a1a2e" rx="0" />
      <rect x="32" y="34" width="180" height="42" rx="5" fill="#1a1a2e" />
      <rect x="32" y="82" width="86" height="22" rx="5" fill="#1a1a2e" />
      <rect x="124" y="82" width="88" height="22" rx="5" fill="#1a1a2e" />
    </svg>
  );
  if (type === 'minimal') return (
    <svg width="100%" viewBox="0 0 220 110" style={{ borderRadius: '8px', display: 'block' }}>
      <rect width="220" height="110" fill="#0a0a0f" />
      <rect width="220" height="18" fill="#6366f108" />
      <rect x="8" y="5" width="26" height="8" rx="3" fill="#6366f1" />
      <rect x="90" y="6" width="18" height="6" rx="2" fill="#2a2a42" />
      <rect x="114" y="6" width="18" height="6" rx="2" fill="#6366f150" />
      <rect x="138" y="6" width="18" height="6" rx="2" fill="#2a2a42" />
      <rect x="24" y="28" width="172" height="56" rx="6" fill="#1a1a2e" />
    </svg>
  );
  // admin
  return (
    <svg width="100%" viewBox="0 0 220 110" style={{ borderRadius: '8px', display: 'block' }}>
      <rect width="220" height="110" fill="#0a0a0f" />
      <rect width="52" height="110" fill="#6366f110" />
      <rect x="8" y="8" width="36" height="9" rx="3" fill="#6366f1" />
      {[24,36,48,60,72].map(y => <rect key={y} x="8" y={y} width="36" height="8" rx="2" fill="#1a1a2e" />)}
      <rect x="8" y="24" width="36" height="8" rx="2" fill="#6366f140" />
      <rect x="52" y="0" width="168" height="20" fill="#6366f108" />
      <rect x="176" y="5" width="10" height="10" rx="5" fill="#2a2a42" />
      <rect x="190" y="4" width="22" height="12" rx="6" fill="#2a2a42" />
      <rect x="60" y="24" width="152" height="42" rx="5" fill="#1a1a2e" />
      <rect x="60" y="72" width="72" height="30" rx="5" fill="#1a1a2e" />
      <rect x="140" y="72" width="72" height="30" rx="5" fill="#1a1a2e" />
    </svg>
  );
}

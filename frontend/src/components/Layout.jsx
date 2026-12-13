import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ArrowLeftRight, Wallet, ChartNoAxesCombined, LogOut, CircleDollarSign, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

const links = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { to: '/budgets', label: 'Budgets', icon: Wallet },
  { to: '/analytics', label: 'Analytics', icon: ChartNoAxesCombined }
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const signOut = () => { logout(); navigate('/login'); };
  return <div className="app-shell">
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="brand"><span className="brand-mark"><CircleDollarSign size={23}/></span><span>Spend<span className="brand-accent">Wise</span></span><button className="mobile-close" onClick={() => setOpen(false)}><X/></button></div>
      <div className="side-label">WORKSPACE</div>
      <nav>{links.map(({to,label,icon:Icon,end}) => <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)} className={({isActive}) => `nav-link ${isActive?'active':''}`}><Icon size={19}/><span>{label}</span></NavLink>)}</nav>
      <div className="sidebar-bottom">
        <div className="help-card"><strong>Small steps add up.</strong><p>Keep tracking. Your future self will thank you.</p></div>
        <div className="profile-row"><div className="avatar">{user?.name?.charAt(0)?.toUpperCase() || 'U'}</div><div className="profile-info"><strong>{user?.name || 'User'}</strong><span>{user?.email || ''}</span></div><button className="icon-button" title="Log out" onClick={signOut}><LogOut size={17}/></button></div>
      </div>
    </aside>
    {open && <div className="mobile-overlay" onClick={() => setOpen(false)} />}
    <main className="main-area"><header className="topbar"><button className="mobile-menu" onClick={() => setOpen(true)}><Menu/></button><div><span className="top-eyebrow">PERSONAL FINANCE</span><strong>Good things start with a plan.</strong></div><div className="top-date">{new Date().toLocaleDateString('en-IN',{weekday:'short',day:'2-digit',month:'short',year:'numeric'})}</div></header><section className="page-content"><Outlet/></section></main>
  </div>;
}

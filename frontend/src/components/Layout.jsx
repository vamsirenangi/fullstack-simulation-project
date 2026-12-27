import { NavLink, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">P</span><div>PeopleDesk<small>HR workspace</small></div></div>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>Overview</NavLink>
          <NavLink to="/employees">Employees</NavLink>
          <NavLink to="/departments">Departments</NavLink>
        </nav>
        <div className="sidebar-bottom"><span className="avatar">HR</span><div>HR Team<small>Local workspace</small></div></div>
      </aside>
      <main className="main">
        <header className="topbar">People & organization <span>Internal tools</span></header>
        <div className="content"><Outlet /></div>
      </main>
    </div>
  );
}

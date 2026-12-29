
import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  FileText,
  GraduationCap,
  ClipboardList,
  ArrowLeftRight,
  FolderCheck,
  BarChart3,
  Menu,
  X,
  Bell,
  ChevronRight,
  Settings,
  Building2,
} from 'lucide-react';

import './AppLayout.css';

const navigation = [
  {
    title: 'OVERVIEW',
    items: [
      { label: 'Dashboard', path: '/', icon: LayoutDashboard },
    ],
  },
  {
    title: 'ADMISSIONS',
    items: [
      { label: 'Applicants', path: '/applicants', icon: Users },
      { label: 'Applications', path: '/applications', icon: FileText },
      { label: 'Documents', path: '/documents', icon: FolderCheck },
      { label: 'Admissions Setup', path: '/admissions', icon: GraduationCap },
    ],
  },
  {
    title: 'SELECTION',
    items: [
      { label: 'Merit Lists', path: '/merit-lists', icon: ClipboardList },
      { label: 'Allotment Rounds', path: '/allotment', icon: ArrowLeftRight },
    ],
  },
  {
    title: 'REPORTING',
    items: [
      { label: 'Reports', path: '/reports', icon: BarChart3 },
    ],
  },
];

const pageTitles: Record<string, string> = {
  '/': 'Dashboard',
  '/applicants': 'Applicants',
  '/applications': 'Applications',
  '/documents': 'Document Verification',
  '/admissions': 'Admissions Setup',
  '/merit-lists': 'Merit Lists',
  '/allotment': 'Allotment Rounds',
  '/reports': 'Reports',
};

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const currentTitle = pageTitles[location.pathname] ?? 'Dashboard';

  return (
    <div className="app-shell">
      {sidebarOpen && (
        <button
          className="sidebar-overlay"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`app-sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-icon">
            <Building2 size={22} />
          </div>
          <div className="brand-text">
            <span className="brand-name">AdmitFlow</span>
            <span className="brand-caption">ADMISSIONS PORTAL</span>
          </div>
          <button
            className="mobile-close"
            aria-label="Close navigation"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="institution-label">
          VIDYANIDHI INSTITUTE
        </div>

        <nav className="sidebar-navigation">
          {navigation.map((group) => (
            <div className="nav-group" key={group.title}>
              <p className="nav-group-title">{group.title}</p>

              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `nav-link ${isActive ? 'nav-link-active' : ''}`
                    }
                    onClick={() => setSidebarOpen(false)}
                  >
                    <Icon size={18} strokeWidth={1.8} />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-bottom-icon">
            <Settings size={18} />
          </div>
          <div>
            <span className="sidebar-bottom-title">System Workspace</span>
            <span className="sidebar-bottom-caption">Admissions Management</span>
          </div>
        </div>
      </aside>

      <div className="app-main">
        <header className="app-header">
          <div className="header-left">
            <button
              className="mobile-menu"
              aria-label="Open navigation"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={22} />
            </button>

            <div className="breadcrumb">
              <span>Workspace</span>
              <ChevronRight size={15} />
              <strong>{currentTitle}</strong>
            </div>
          </div>

          <div className="header-right">
            <span className="header-context">Academic Admissions</span>

            <button className="notification-button" aria-label="Notifications">
              <Bell size={19} />
              <span className="notification-dot" />
            </button>

            <div className="header-divider" />

            <div className="user-profile">
              <div className="user-avatar">AD</div>
              <div className="user-details">
                <span className="user-name">Admissions Admin</span>
                <span className="user-role">Administrator</span>
              </div>
            </div>
          </div>
        </header>

        <main className="app-content">
          <Outlet />
        </main>

        <footer className="app-footer">
          <span>AdmitFlow</span>
          <span>Admissions Management System</span>
        </footer>
      </div>
    </div>
  );
}

import { NavLink, Outlet } from 'react-router-dom'
import { CSidebar, CSidebarBrand, CSidebarNav } from '@coreui/react'
import './AdminLayout.css'

function AdminLayout() {
  return (
    <div className="admin-shell">
      <CSidebar className="admin-sidebar" visible>
        <CSidebarBrand className="admin-brand">
          QuickDeal Admin
        </CSidebarBrand>
        <CSidebarNav className="admin-nav">
          <NavLink
            className={({ isActive }) =>
              `admin-nav-link ${isActive ? 'active' : ''}`
            }
            to="/admin/dashboard"
          >
            Dashboard
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `admin-nav-link ${isActive ? 'active' : ''}`
            }
            to="/admin/users"
          >
            Users
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `admin-nav-link ${isActive ? 'active' : ''}`
            }
            to="/admin/reports"
          >
            Reports
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `admin-nav-link ${isActive ? 'active' : ''}`
            }
            to="/admin/settings"
          >
            Settings
          </NavLink>
        </CSidebarNav>
        <div className="admin-sidebar-footer">
          <p className="admin-sidebar-label">Support</p>
          <p className="admin-sidebar-meta">support@quickdeal.io</p>
        </div>
      </CSidebar>
      <section className="admin-content">
        <Outlet />
      </section>
    </div>
  )
}

export default AdminLayout

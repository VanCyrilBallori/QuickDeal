import './AdminPages.css'

function AdminSettings() {
  return (
    <div className="admin-page">
      <header className="admin-page-header">
        <div>
          <p className="admin-eyebrow">Admin Console</p>
          <h1 className="admin-title">Platform Settings</h1>
          <p className="admin-subtitle">
            Configure marketplace safety, notifications, and branding.
          </p>
        </div>
        <div className="admin-header-actions">
          <button className="admin-btn admin-btn-primary">Save Changes</button>
          <button className="admin-btn admin-btn-ghost">Reset</button>
        </div>
      </header>

      <section className="admin-grid main-grid">
        <article className="admin-card admin-form-card">
          <h3>Marketplace Controls</h3>
          <label className="admin-field">
            Default listing review time
            <input type="text" defaultValue="12 hours" />
          </label>
          <label className="admin-field">
            Auto-approve threshold
            <input type="text" defaultValue="Risk score < 12" />
          </label>
          <label className="admin-field">
            Support escalation email
            <input type="email" defaultValue="escalations@quickdeal.io" />
          </label>
        </article>

        <article className="admin-card admin-form-card">
          <h3>Notifications</h3>
          <label className="admin-toggle">
            <input type="checkbox" defaultChecked />
            <span>Weekly operations digest</span>
          </label>
          <label className="admin-toggle">
            <input type="checkbox" defaultChecked />
            <span>New seller approvals</span>
          </label>
          <label className="admin-toggle">
            <input type="checkbox" />
            <span>High-risk listing alerts</span>
          </label>
          <label className="admin-toggle">
            <input type="checkbox" defaultChecked />
            <span>Revenue milestone pings</span>
          </label>
        </article>
      </section>

      <section className="admin-grid secondary-grid">
        <article className="admin-card admin-form-card">
          <h3>Brand Kit</h3>
          <label className="admin-field">
            Marketplace name
            <input type="text" defaultValue="QuickDeal" />
          </label>
          <label className="admin-field">
            Primary accent color
            <input type="text" defaultValue="#10B981" />
          </label>
          <button className="admin-btn admin-btn-ghost">Upload Logo</button>
        </article>
        <article className="admin-card admin-form-card">
          <h3>Security</h3>
          <p className="admin-card-meta">
            Require multi-factor authentication for admin roles.
          </p>
          <label className="admin-toggle">
            <input type="checkbox" defaultChecked />
            <span>Enable MFA for all admins</span>
          </label>
          <button className="admin-btn admin-btn-primary">Enforce Now</button>
        </article>
      </section>
    </div>
  )
}

export default AdminSettings

import './AdminPages.css'

function AdminUsers() {
  const users = [
    {
      name: 'Arianna Ramos',
      email: 'arianna@quickdeal.io',
      role: 'Seller',
      status: 'Active',
      joined: 'Jan 14, 2026',
    },
    {
      name: 'Malik Carter',
      email: 'malik@quickdeal.io',
      role: 'Buyer',
      status: 'Active',
      joined: 'Jan 22, 2026',
    },
    {
      name: 'Sasha Kim',
      email: 'sasha@quickdeal.io',
      role: 'Moderator',
      status: 'Review',
      joined: 'Feb 2, 2026',
    },
    {
      name: 'Luis Moreno',
      email: 'luis@quickdeal.io',
      role: 'Seller',
      status: 'Suspended',
      joined: 'Dec 19, 2025',
    },
  ]

  return (
    <div className="admin-page">
      <header className="admin-page-header">
        <div>
          <p className="admin-eyebrow">Admin Console</p>
          <h1 className="admin-title">User Management</h1>
          <p className="admin-subtitle">
            Review account status, onboard new sellers, and keep the community
            safe.
          </p>
        </div>
        <div className="admin-header-actions">
          <button className="admin-btn admin-btn-primary">Invite User</button>
          <button className="admin-btn admin-btn-ghost">Bulk Actions</button>
        </div>
      </header>

      <section className="admin-grid secondary-grid">
        <article className="admin-card">
          <p className="admin-card-label">Active Users</p>
          <h3 className="admin-card-value">4,820</h3>
          <p className="admin-card-meta">+8.4% week over week</p>
        </article>
        <article className="admin-card">
          <p className="admin-card-label">Pending Verification</p>
          <h3 className="admin-card-value">62</h3>
          <p className="admin-card-meta">12 sellers waiting KYC</p>
        </article>
        <article className="admin-card">
          <p className="admin-card-label">Safety Flags</p>
          <h3 className="admin-card-value">9</h3>
          <p className="admin-card-meta">3 urgent reviews</p>
        </article>
      </section>

      <section className="admin-card admin-table-card">
        <div className="admin-table-header">
          <div>
            <h3>Latest signups</h3>
            <p className="admin-card-meta">Updated 10 minutes ago</p>
          </div>
          <div className="admin-table-actions">
            <button className="admin-btn admin-btn-ghost">Filter</button>
            <button className="admin-btn admin-btn-primary">Approve All</button>
          </div>
        </div>
        <div className="admin-table">
          <div className="admin-table-row admin-table-head">
            <span>User</span>
            <span>Role</span>
            <span>Status</span>
            <span>Joined</span>
          </div>
          {users.map((user) => (
            <div className="admin-table-row" key={user.email}>
              <div className="admin-user-cell">
                <div className="admin-avatar">
                  {user.name
                    .split(' ')
                    .map((part) => part[0])
                    .join('')}
                </div>
                <div>
                  <p>{user.name}</p>
                  <span>{user.email}</span>
                </div>
              </div>
              <span>{user.role}</span>
              <span
                className={`admin-pill ${
                  user.status === 'Active'
                    ? 'success'
                    : user.status === 'Review'
                      ? 'warning'
                      : 'danger'
                }`}
              >
                {user.status}
              </span>
              <span>{user.joined}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default AdminUsers

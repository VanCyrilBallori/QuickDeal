import './AdminPages.css'

function AdminDashboard() {
  const stats = [
    { label: 'Active Listings', value: '1,284', trend: '+12% this week' },
    { label: 'New Signups', value: '342', trend: '+4.8% today' },
    { label: 'Reported Items', value: '19', trend: '3 pending review' },
    { label: 'Revenue', value: '$24.6k', trend: '+9.2% MoM' },
  ]

  return (
    <div className="admin-page">
      <header className="admin-page-header">
        <div>
          <p className="admin-eyebrow">Admin Console</p>
          <h1 className="admin-title">Dashboard Overview</h1>
          <p className="admin-subtitle">
            Track marketplace performance, risk signals, and engagement from one
            place.
          </p>
        </div>
        <div className="admin-header-actions">
          <button className="admin-btn admin-btn-primary">Create Report</button>
          <button className="admin-btn admin-btn-ghost">Export Data</button>
        </div>
      </header>

      <section className="admin-grid stats-grid">
        {stats.map((stat) => (
          <article className="admin-card" key={stat.label}>
            <p className="admin-card-label">{stat.label}</p>
            <h3 className="admin-card-value">{stat.value}</h3>
            <p className="admin-card-meta">{stat.trend}</p>
          </article>
        ))}
      </section>

      <section className="admin-grid main-grid">
        <article className="admin-card admin-hero-card">
          <div>
            <p className="admin-card-label">Marketplace Pulse</p>
            <h3 className="admin-card-value">Stable Growth</h3>
            <p className="admin-card-meta">
              Conversion rate is up 6% since last week. Safety signals remain in
              the green zone.
            </p>
          </div>
          <div className="admin-hero-chart">
            <div className="admin-chart-bar bar-1"></div>
            <div className="admin-chart-bar bar-2"></div>
            <div className="admin-chart-bar bar-3"></div>
            <div className="admin-chart-bar bar-4"></div>
            <div className="admin-chart-bar bar-5"></div>
          </div>
        </article>
        <article className="admin-card admin-activity-card">
          <p className="admin-card-label">Latest Activity</p>
          <ul className="admin-activity-list">
            <li>
              <span className="admin-pill success">Verified</span>
              12 listings auto-approved
            </li>
            <li>
              <span className="admin-pill warning">Flagged</span>
              5 sellers need KYC review
            </li>
            <li>
              <span className="admin-pill info">Insights</span>
              Buyer retention improved 3.1%
            </li>
          </ul>
        </article>
      </section>

      <section className="admin-grid secondary-grid">
        <article className="admin-card admin-image-card">
          <img
            src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80"
            alt="Team reviewing marketplace analytics"
          />
          <div>
            <p className="admin-card-label">Operations</p>
            <h3 className="admin-card-value">Team On Track</h3>
            <p className="admin-card-meta">
              Weekly SLA compliance is holding at 98.2%. Great work from the
              moderation team.
            </p>
          </div>
        </article>
        <article className="admin-card">
          <p className="admin-card-label">Next Steps</p>
          <div className="admin-task">
            <span>Finalize fraud model review</span>
            <span className="admin-pill neutral">Due Fri</span>
          </div>
          <div className="admin-task">
            <span>Schedule seller townhall</span>
            <span className="admin-pill neutral">Due Tue</span>
          </div>
          <div className="admin-task">
            <span>Launch March promotions</span>
            <span className="admin-pill neutral">Due Mon</span>
          </div>
        </article>
      </section>
    </div>
  )
}

export default AdminDashboard

import './AdminPages.css'

function AdminReports() {
  const reports = [
    {
      title: 'Fraud & Trust',
      description: 'Weekly summary of flagged listings, chargebacks, and risk.',
      status: 'On Track',
      progress: 72,
    },
    {
      title: 'Seller Success',
      description: 'Seller onboarding, activation, and retention metrics.',
      status: 'Needs Review',
      progress: 54,
    },
    {
      title: 'Customer Experience',
      description: 'Support response times and satisfaction results.',
      status: 'On Track',
      progress: 86,
    },
  ]

  return (
    <div className="admin-page">
      <header className="admin-page-header">
        <div>
          <p className="admin-eyebrow">Admin Console</p>
          <h1 className="admin-title">Reports & Insights</h1>
          <p className="admin-subtitle">
            Keep stakeholders aligned with exportable, sharable reporting
            templates.
          </p>
        </div>
        <div className="admin-header-actions">
          <button className="admin-btn admin-btn-primary">New Report</button>
          <button className="admin-btn admin-btn-ghost">Share</button>
        </div>
      </header>

      <section className="admin-grid main-grid">
        {reports.map((report) => (
          <article className="admin-card" key={report.title}>
            <div className="admin-report-header">
              <h3>{report.title}</h3>
              <span
                className={`admin-pill ${
                  report.status === 'On Track' ? 'success' : 'warning'
                }`}
              >
                {report.status}
              </span>
            </div>
            <p className="admin-card-meta">{report.description}</p>
            <div className="admin-progress">
              <span>{report.progress}% complete</span>
              <div className="admin-progress-bar">
                <span style={{ width: `${report.progress}%` }}></span>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="admin-grid secondary-grid">
        <article className="admin-card">
          <p className="admin-card-label">Scheduled Exports</p>
          <h3 className="admin-card-value">08:00 AM</h3>
          <p className="admin-card-meta">
            Automated exports to stakeholders every Monday.
          </p>
          <button className="admin-btn admin-btn-ghost">Adjust Timing</button>
        </article>
        <article className="admin-card admin-image-card">
          <img
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80"
            alt="Reports analytics desk"
          />
          <div>
            <p className="admin-card-label">Insight Spotlight</p>
            <h3 className="admin-card-value">Buyers Love Bundles</h3>
            <p className="admin-card-meta">
              Bundled listings are converting 2.3x faster. Consider a spotlight
              feature on the marketplace.
            </p>
          </div>
        </article>
      </section>
    </div>
  )
}

export default AdminReports

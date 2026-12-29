
import {
  Users,
  FileText,
  FolderCheck,
  CheckCircle2,
  ArrowUpRight,
  ArrowRight,
  ClipboardList,
  GraduationCap,
  Clock3,
  CircleAlert,
  CalendarDays,
} from 'lucide-react';

import { Link } from 'react-router-dom';
import './Dashboard.css';

const metrics = [
  {
    title: 'Total Applicants',
    value: '—',
    description: 'Registered applicants',
    icon: Users,
    color: 'blue',
  },
  {
    title: 'Applications Submitted',
    value: '—',
    description: 'Applications received',
    icon: FileText,
    color: 'purple',
  },
  {
    title: 'Pending Verification',
    value: '—',
    description: 'Awaiting document review',
    icon: Clock3,
    color: 'orange',
  },
  {
    title: 'Verified Applications',
    value: '—',
    description: 'Successfully verified',
    icon: CheckCircle2,
    color: 'green',
  },
];

const workflow = [
  {
    title: 'Application Submission',
    description: 'Applicant details and branch preferences',
    icon: FileText,
    status: 'Awaiting implementation',
  },
  {
    title: 'Document Verification',
    description: 'Review and verify submitted documents',
    icon: FolderCheck,
    status: 'Awaiting implementation',
  },
  {
    title: 'Merit List Preparation',
    description: 'Prepare eligible applicants for merit ranking',
    icon: ClipboardList,
    status: 'Awaiting implementation',
  },
  {
    title: 'Seat Allotment',
    description: 'Process approved merit-based allotment rounds',
    icon: GraduationCap,
    status: 'Awaiting implementation',
  },
];

const quickActions = [
  {
    title: 'View Applicants',
    description: 'Access applicant records',
    icon: Users,
    path: '/applicants',
  },
  {
    title: 'Review Applications',
    description: 'Manage submitted applications',
    icon: FileText,
    path: '/applications',
  },
  {
    title: 'Verify Documents',
    description: 'Review applicant documents',
    icon: FolderCheck,
    path: '/documents',
  },
  {
    title: 'View Merit Lists',
    description: 'Access merit list management',
    icon: ClipboardList,
    path: '/merit-lists',
  },
];

export default function Dashboard() {
  return (
    <div className="dashboard">
      <section className="dashboard-heading">
        <div>
          <div className="dashboard-eyebrow">
            <span className="eyebrow-dot" />
            ADMISSIONS WORKSPACE
          </div>

          <h1>Admissions Overview</h1>

          <p>
            Monitor applicant activity and manage the admissions
            process from one central workspace.
          </p>
        </div>

        <div className="dashboard-date">
          <CalendarDays size={17} />
          <span>Academic Admissions</span>
        </div>
      </section>

      <section className="metrics-grid">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <article className="metric-card" key={metric.title}>
              <div className="metric-card-top">
                <div className={`metric-icon ${metric.color}`}>
                  <Icon size={20} strokeWidth={1.8} />
                </div>

                <span className="metric-indicator">
                  <ArrowUpRight size={16} />
                </span>
              </div>

              <div className="metric-value">{metric.value}</div>

              <h3>{metric.title}</h3>

              <p>{metric.description}</p>

              <div className="metric-footer">
                <span className="metric-status-dot" />
                Awaiting live data integration
              </div>
            </article>
          );
        })}
      </section>

      <section className="dashboard-main-grid">
        <article className="dashboard-panel activity-panel">
          <div className="panel-heading">
            <div>
              <h2>Application Activity</h2>
              <p>Application submission trends</p>
            </div>

            <span className="panel-label">Live data pending</span>
          </div>

          <div className="activity-empty-state">
            <div className="empty-chart-icon">
              <FileText size={25} />
            </div>

            <h3>Application analytics will appear here</h3>

            <p>
              Once application records are connected, this area
              will display submission trends and admissions activity.
            </p>
          </div>

          <div className="activity-legend">
            <span>
              <i className="legend-dot primary-dot" />
              Applications received
            </span>

            <span>
              <i className="legend-dot secondary-dot" />
              Applications processed
            </span>
          </div>
        </article>

        <article className="dashboard-panel workflow-panel">
          <div className="panel-heading">
            <div>
              <h2>Admissions Workflow</h2>
              <p>Key stages of the admissions process</p>
            </div>
          </div>

          <div className="workflow-list">
            {workflow.map((item, index) => {
              const Icon = item.icon;

              return (
                <div className="workflow-item" key={item.title}>
                  <div className="workflow-icon">
                    <Icon size={18} />
                  </div>

                  <div className="workflow-details">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <span>{item.status}</span>
                  </div>

                  {index !== workflow.length - 1 && (
                    <div className="workflow-connector" />
                  )}
                </div>
              );
            })}
          </div>
        </article>
      </section>

      <section className="dashboard-bottom-grid">
        <article className="dashboard-panel quick-actions-panel">
          <div className="panel-heading">
            <div>
              <h2>Quick Access</h2>
              <p>Navigate to frequently used modules</p>
            </div>
          </div>

          <div className="quick-actions-grid">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  to={action.path}
                  className="quick-action-card"
                  key={action.title}
                >
                  <div className="quick-action-icon">
                    <Icon size={19} />
                  </div>

                  <div className="quick-action-details">
                    <h3>{action.title}</h3>
                    <p>{action.description}</p>
                  </div>

                  <ArrowRight
                    size={17}
                    className="quick-action-arrow"
                  />
                </Link>
              );
            })}
          </div>
        </article>

        <article className="dashboard-panel attention-panel">
          <div className="panel-heading">
            <div>
              <h2>Operational Attention</h2>
              <p>Items requiring administrative follow-up</p>
            </div>

            <CircleAlert size={19} className="attention-icon" />
          </div>

          <div className="attention-empty-state">
            <div className="attention-icon-circle">
              <CheckCircle2 size={22} />
            </div>

            <h3>No live alerts available</h3>

            <p>
              Pending reviews, incomplete applications and
              other administrative alerts will appear here
              when the relevant modules are connected.
            </p>
          </div>
        </article>
      </section>

      <section className="dashboard-info-banner">
        <div className="info-banner-icon">
          <GraduationCap size={22} />
        </div>

        <div className="info-banner-content">
          <h3>Vidyanidhi Institute of Engineering</h3>
          <p>
            AdmitFlow is designed to support a structured,
            transparent and merit-based admissions process.
          </p>
        </div>

        <Link to="/admissions" className="info-banner-link">
          Admissions setup
          <ArrowRight size={16} />
        </Link>
      </section>
    </div>
  );
}

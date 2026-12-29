
import { useMemo, useState } from 'react';
import {
  Search,
  FileText,
  Clock3,
  CheckCircle2,
  AlertCircle,
  Eye,
  ChevronLeft,
  ChevronRight,
  X,
  GraduationCap,
  BookOpen,
  ClipboardCheck,
  CalendarDays,
  Percent,
  ArrowUpDown,
} from 'lucide-react';

import './Applications.css';

type ApplicationStatus =
  | 'Submitted'
  | 'Under Review'
  | 'Verified'
  | 'Incomplete';

type Application = {
  id: string;
  applicantName: string;
  category: string;
  cetPercentile: number;
  mathematicsPercentile: number;
  physicsPercentile: number;
  hscMarks: number;
  hscMaximum: number;
  preferences: string[];
  status: ApplicationStatus;
  documentStatus: string;
  submittedDate: string;
};

const sampleApplications: Application[] = [
  {
    id: 'VIE2027001',
    applicantName: 'Aarav Sharma',
    category: 'OPEN',
    cetPercentile: 98.75,
    mathematicsPercentile: 97.5,
    physicsPercentile: 96.8,
    hscMarks: 552,
    hscMaximum: 600,
    preferences: [
      'Computer Engineering',
      'Information Technology',
      'Electronics Engineering',
      'Mechanical Engineering',
      'Civil Engineering',
    ],
    status: 'Verified',
    documentStatus: 'All documents verified',
    submittedDate: '2026-12-20',
  },
  {
    id: 'VIE2027002',
    applicantName: 'Priya Patil',
    category: 'OBC',
    cetPercentile: 95.42,
    mathematicsPercentile: 94.2,
    physicsPercentile: 92.8,
    hscMarks: 526,
    hscMaximum: 600,
    preferences: [
      'Information Technology',
      'Computer Engineering',
      'Electronics Engineering',
    ],
    status: 'Under Review',
    documentStatus: 'Verification in progress',
    submittedDate: '2026-12-21',
  },
  {
    id: 'VIE2027003',
    applicantName: 'Rohan Deshmukh',
    category: 'SC',
    cetPercentile: 92.18,
    mathematicsPercentile: 91.4,
    physicsPercentile: 90.2,
    hscMarks: 498,
    hscMaximum: 600,
    preferences: [
      'Computer Engineering',
      'Mechanical Engineering',
      'Civil Engineering',
    ],
    status: 'Submitted',
    documentStatus: 'Awaiting document review',
    submittedDate: '2026-12-22',
  },
  {
    id: 'VIE2027004',
    applicantName: 'Sneha Kulkarni',
    category: 'SEBC',
    cetPercentile: 89.65,
    mathematicsPercentile: 88.3,
    physicsPercentile: 87.9,
    hscMarks: 510,
    hscMaximum: 600,
    preferences: [
      'Electronics Engineering',
      'Computer Engineering',
      'Information Technology',
      'Mechanical Engineering',
    ],
    status: 'Incomplete',
    documentStatus: 'Validity certificate outstanding',
    submittedDate: '2026-12-22',
  },
  {
    id: 'VIE2027005',
    applicantName: 'Aditya Joshi',
    category: 'OPEN',
    cetPercentile: 96.32,
    mathematicsPercentile: 95.1,
    physicsPercentile: 94.6,
    hscMarks: 541,
    hscMaximum: 600,
    preferences: [
      'Computer Engineering',
      'Information Technology',
      'Electronics Engineering',
    ],
    status: 'Under Review',
    documentStatus: 'Verification in progress',
    submittedDate: '2026-12-23',
  },
  {
    id: 'VIE2027006',
    applicantName: 'Meera Jadhav',
    category: 'NT-B',
    cetPercentile: 87.91,
    mathematicsPercentile: 86.5,
    physicsPercentile: 85.7,
    hscMarks: 485,
    hscMaximum: 600,
    preferences: [
      'Mechanical Engineering',
      'Civil Engineering',
      'Electronics Engineering',
    ],
    status: 'Verified',
    documentStatus: 'All documents verified',
    submittedDate: '2026-12-24',
  },
  {
    id: 'VIE2027007',
    applicantName: 'Vikram Pawar',
    category: 'VJ',
    cetPercentile: 84.56,
    mathematicsPercentile: 83.2,
    physicsPercentile: 82.7,
    hscMarks: 469,
    hscMaximum: 600,
    preferences: [
      'Civil Engineering',
      'Mechanical Engineering',
    ],
    status: 'Submitted',
    documentStatus: 'Awaiting document review',
    submittedDate: '2026-12-25',
  },
  {
    id: 'VIE2027008',
    applicantName: 'Ananya More',
    category: 'NT-C',
    cetPercentile: 90.84,
    mathematicsPercentile: 89.7,
    physicsPercentile: 88.9,
    hscMarks: 515,
    hscMaximum: 600,
    preferences: [
      'Information Technology',
      'Computer Engineering',
      'Electronics Engineering',
    ],
    status: 'Verified',
    documentStatus: 'All documents verified',
    submittedDate: '2026-12-26',
  },
  {
    id: 'VIE2027009',
    applicantName: 'Ishaan Shinde',
    category: 'NT-D',
    cetPercentile: 81.27,
    mathematicsPercentile: 80.4,
    physicsPercentile: 79.8,
    hscMarks: 452,
    hscMaximum: 600,
    preferences: [
      'Mechanical Engineering',
      'Civil Engineering',
      'Electronics Engineering',
    ],
    status: 'Under Review',
    documentStatus: 'Verification in progress',
    submittedDate: '2026-12-27',
  },
  {
    id: 'VIE2027010',
    applicantName: 'Kavya Desai',
    category: 'OPEN',
    cetPercentile: 93.72,
    mathematicsPercentile: 92.5,
    physicsPercentile: 91.6,
    hscMarks: 530,
    hscMaximum: 600,
    preferences: [
      'Computer Engineering',
      'Electronics Engineering',
      'Information Technology',
    ],
    status: 'Incomplete',
    documentStatus: 'Missing academic document',
    submittedDate: '2026-12-28',
  },
  {
    id: 'VIE2027011',
    applicantName: 'Omkar Gaikwad',
    category: 'SC',
    cetPercentile: 88.43,
    mathematicsPercentile: 87.2,
    physicsPercentile: 86.4,
    hscMarks: 491,
    hscMaximum: 600,
    preferences: [
      'Electronics Engineering',
      'Computer Engineering',
      'Mechanical Engineering',
    ],
    status: 'Submitted',
    documentStatus: 'Awaiting document review',
    submittedDate: '2026-12-28',
  },
  {
    id: 'VIE2027012',
    applicantName: 'Ira Kulkarni',
    category: 'OBC',
    cetPercentile: 94.18,
    mathematicsPercentile: 93.6,
    physicsPercentile: 92.1,
    hscMarks: 536,
    hscMaximum: 600,
    preferences: [
      'Information Technology',
      'Computer Engineering',
      'Civil Engineering',
    ],
    status: 'Verified',
    documentStatus: 'All documents verified',
    submittedDate: '2026-12-29',
  },
];

const pageSize = 6;

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function getStatusClass(status: ApplicationStatus) {
  switch (status) {
    case 'Verified':
      return 'verified';
    case 'Under Review':
      return 'review';
    case 'Submitted':
      return 'submitted';
    case 'Incomplete':
      return 'incomplete';
    default:
      return '';
  }
}

export default function Applications() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Statuses');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedApplication, setSelectedApplication] =
    useState<Application | null>(null);

  const filteredApplications = useMemo(() => {
    return sampleApplications.filter((application) => {
      const searchValue = search.trim().toLowerCase();

      const matchesSearch =
        !searchValue ||
        application.id.toLowerCase().includes(searchValue) ||
        application.applicantName.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === 'All Statuses' ||
        application.status === statusFilter;

      const matchesCategory =
        categoryFilter === 'All Categories' ||
        application.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [search, statusFilter, categoryFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredApplications.length / pageSize),
  );

  const visibleApplications = filteredApplications.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const verifiedCount = sampleApplications.filter(
    (application) => application.status === 'Verified',
  ).length;

  const reviewCount = sampleApplications.filter(
    (application) => application.status === 'Under Review',
  ).length;

  const incompleteCount = sampleApplications.filter(
    (application) => application.status === 'Incomplete',
  ).length;

  const updateSearch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const updateStatus = (value: string) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  const updateCategory = (value: string) => {
    setCategoryFilter(value);
    setCurrentPage(1);
  };

  return (
    <div className="applications-page">
      <section className="applications-heading">
        <div>
          <div className="applications-eyebrow">
            <span />
            ADMISSIONS PROCESSING
          </div>

          <h1>Applications</h1>

          <p>
            Review admission applications, academic qualifications
            and branch preferences.
          </p>
        </div>

        <div className="applications-demo-notice">
          <span />
          Demonstration data
        </div>
      </section>

      <section className="application-stats">
        <article className="application-stat-card">
          <div className="application-stat-icon blue">
            <FileText size={19} />
          </div>
          <div>
            <span>Total Applications</span>
            <strong>{sampleApplications.length}</strong>
            <small>Registered application records</small>
          </div>
        </article>

        <article className="application-stat-card">
          <div className="application-stat-icon purple">
            <ClipboardCheck size={19} />
          </div>
          <div>
            <span>Verified</span>
            <strong>{verifiedCount}</strong>
            <small>Documents reviewed</small>
          </div>
        </article>

        <article className="application-stat-card">
          <div className="application-stat-icon orange">
            <Clock3 size={19} />
          </div>
          <div>
            <span>Under Review</span>
            <strong>{reviewCount}</strong>
            <small>Awaiting verification completion</small>
          </div>
        </article>

        <article className="application-stat-card">
          <div className="application-stat-icon red">
            <AlertCircle size={19} />
          </div>
          <div>
            <span>Incomplete</span>
            <strong>{incompleteCount}</strong>
            <small>Require applicant attention</small>
          </div>
        </article>
      </section>

      <section className="applications-info-banner">
        <div className="applications-info-icon">
          <GraduationCap size={21} />
        </div>
        <div>
          <strong>Merit eligibility and academic records</strong>
          <p>
            CET percentile is the merit-ranking measure. HSC marks
            are recorded separately and are not used as CET scores.
          </p>
        </div>
      </section>

      <section className="applications-table-panel">
        <div className="applications-table-heading">
          <div>
            <h2>Application Directory</h2>
            <p>Review submitted applications and their current progress.</p>
          </div>

          <span className="application-record-count">
            {filteredApplications.length} records
          </span>
        </div>

        <div className="applications-toolbar">
          <div className="application-search">
            <Search size={17} />
            <input
              type="search"
              placeholder="Search applicant or application number..."
              value={search}
              onChange={(event) => updateSearch(event.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => updateStatus(event.target.value)}
            aria-label="Filter by application status"
          >
            <option>All Statuses</option>
            <option>Submitted</option>
            <option>Under Review</option>
            <option>Verified</option>
            <option>Incomplete</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(event) => updateCategory(event.target.value)}
            aria-label="Filter by applicant category"
          >
            <option>All Categories</option>
            <option>OPEN</option>
            <option>OBC</option>
            <option>SC</option>
            <option>SEBC</option>
            <option>NT-B</option>
            <option>NT-C</option>
            <option>NT-D</option>
            <option>VJ</option>
          </select>
        </div>

        <div className="applications-table-scroll">
          <table className="applications-table">
            <thead>
              <tr>
                <th>Application / Applicant</th>
                <th>Category</th>
                <th>CET Percentile</th>
                <th>Preferences</th>
                <th>Submitted</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {visibleApplications.map((application) => (
                <tr key={application.id}>
                  <td>
                    <div className="application-identity">
                      <div className="application-avatar">
                        {application.applicantName
                          .split(' ')
                          .map((part) => part[0])
                          .slice(0, 2)
                          .join('')}
                      </div>

                      <div>
                        <strong>{application.applicantName}</strong>
                        <span>{application.id}</span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <span className="application-category">
                      {application.category}
                    </span>
                  </td>

                  <td className="application-cet">
                    {application.cetPercentile.toFixed(2)}
                  </td>

                  <td>
                    <span className="preference-count">
                      {application.preferences.length} branches
                    </span>
                  </td>

                  <td className="application-date">
                    {formatDate(application.submittedDate)}
                  </td>

                  <td>
                    <span className={`application-status ${getStatusClass(application.status)}`}>
                      <i />
                      {application.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="application-view-button"
                      onClick={() => setSelectedApplication(application)}
                    >
                      <Eye size={15} />
                      View
                    </button>
                  </td>
                </tr>
              ))}

              {visibleApplications.length === 0 && (
                <tr>
                  <td colSpan={7}>
                    <div className="applications-empty-state">
                      <Search size={24} />
                      <strong>No applications found</strong>
                      <span>Try adjusting your search or filters.</span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="applications-pagination">
          <span>
            Showing{' '}
            {filteredApplications.length === 0
              ? 0
              : (currentPage - 1) * pageSize + 1}
            {' '}to{' '}
            {Math.min(currentPage * pageSize, filteredApplications.length)}
            {' '}of {filteredApplications.length} records
          </span>

          <div>
            <button
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              disabled={currentPage === 1}
              aria-label="Previous page"
            >
              <ChevronLeft size={17} />
            </button>

            <span>Page {currentPage} of {totalPages}</span>

            <button
              onClick={() =>
                setCurrentPage((page) => Math.min(totalPages, page + 1))
              }
              disabled={currentPage >= totalPages}
              aria-label="Next page"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </section>

      {selectedApplication && (
        <div
          className="application-modal-backdrop"
          onClick={() => setSelectedApplication(null)}
        >
          <section
            className="application-detail-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="application-detail-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="application-modal-heading">
              <div>
                <span>APPLICATION RECORD</span>
                <h2 id="application-detail-title">Application Details</h2>
              </div>

              <button
                onClick={() => setSelectedApplication(null)}
                aria-label="Close application details"
              >
                <X size={19} />
              </button>
            </div>

            <div className="application-modal-profile">
              <div className="application-modal-avatar">
                {selectedApplication.applicantName
                  .split(' ')
                  .map((part) => part[0])
                  .slice(0, 2)
                  .join('')}
              </div>

              <div>
                <h3>{selectedApplication.applicantName}</h3>
                <span>{selectedApplication.id}</span>
              </div>

              <span className={`application-status ${getStatusClass(selectedApplication.status)}`}>
                <i />
                {selectedApplication.status}
              </span>
            </div>

            <div className="application-section-heading">
              <BookOpen size={17} />
              Academic information
            </div>

            <div className="academic-details-grid">
              <div>
                <span>CET percentile</span>
                <strong>{selectedApplication.cetPercentile.toFixed(2)}</strong>
              </div>

              <div>
                <span>Mathematics percentile</span>
                <strong>{selectedApplication.mathematicsPercentile.toFixed(2)}</strong>
              </div>

              <div>
                <span>Physics percentile</span>
                <strong>{selectedApplication.physicsPercentile.toFixed(2)}</strong>
              </div>

              <div>
                <span>HSC marks</span>
                <strong>
                  {selectedApplication.hscMarks} / {selectedApplication.hscMaximum}
                </strong>
              </div>
            </div>

            <div className="academic-information-note">
              <Percent size={14} />
              HSC marks are displayed separately and are not used
              as a substitute for CET percentile in merit ranking.
            </div>

            <div className="application-section-heading">
              <ArrowUpDown size={17} />
              Branch preferences
            </div>

            <div className="branch-preferences-list">
              {selectedApplication.preferences.map((preference, index) => (
                <div key={`${preference}-${index}`}>
                  <span>{index + 1}</span>
                  <strong>{preference}</strong>
                  {index === 0 && <small>First preference</small>}
                </div>
              ))}
            </div>

            <div className="application-section-heading">
              <ClipboardCheck size={17} />
              Document verification
            </div>

            <div className="application-document-status">
              <div>
                <CheckCircle2 size={17} />
                <strong>{selectedApplication.documentStatus}</strong>
              </div>
              <span>{selectedApplication.category} category</span>
            </div>

            <div className="application-submission-info">
              <CalendarDays size={15} />
              Submitted on {formatDate(selectedApplication.submittedDate)}
            </div>

            <p className="application-demo-note">
              Demonstration record only. No live applicant data,
              document verification or merit eligibility decisions
              are being processed by this page.
            </p>

            <button
              className="application-modal-close"
              onClick={() => setSelectedApplication(null)}
            >
              Close details
            </button>
          </section>
        </div>
      )}
    </div>
  );
}

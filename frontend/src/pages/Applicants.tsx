
import { useMemo, useState } from 'react';
import {
  Search,
  Users,
  FileText,
  Clock3,
  CheckCircle2,
  Eye,
  ChevronLeft,
  ChevronRight,
  UserRound,
  Mail,
  Phone,
  CalendarDays,
  X,
} from 'lucide-react';

import './Applicants.css';

type ApplicantStatus =
  | 'Submitted'
  | 'Pending Verification'
  | 'Verified'
  | 'Incomplete';

type Applicant = {
  id: string;
  name: string;
  email: string;
  phone: string;
  category: string;
  status: ApplicantStatus;
  registrationDate: string;
};

const sampleApplicants: Applicant[] = [
  {
    id: 'VIE2027001',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@example.com',
    phone: '+91 98765 43210',
    category: 'OPEN',
    status: 'Verified',
    registrationDate: '2026-12-20',
  },
  {
    id: 'VIE2027002',
    name: 'Priya Patil',
    email: 'priya.patil@example.com',
    phone: '+91 98765 43211',
    category: 'OBC',
    status: 'Pending Verification',
    registrationDate: '2026-12-21',
  },
  {
    id: 'VIE2027003',
    name: 'Rohan Deshmukh',
    email: 'rohan.d@example.com',
    phone: '+91 98765 43212',
    category: 'SC',
    status: 'Submitted',
    registrationDate: '2026-12-22',
  },
  {
    id: 'VIE2027004',
    name: 'Sneha Kulkarni',
    email: 'sneha.k@example.com',
    phone: '+91 98765 43213',
    category: 'SEBC',
    status: 'Incomplete',
    registrationDate: '2026-12-22',
  },
  {
    id: 'VIE2027005',
    name: 'Aditya Joshi',
    email: 'aditya.j@example.com',
    phone: '+91 98765 43214',
    category: 'OPEN',
    status: 'Pending Verification',
    registrationDate: '2026-12-23',
  },
  {
    id: 'VIE2027006',
    name: 'Meera Jadhav',
    email: 'meera.j@example.com',
    phone: '+91 98765 43215',
    category: 'NT-B',
    status: 'Verified',
    registrationDate: '2026-12-24',
  },
  {
    id: 'VIE2027007',
    name: 'Vikram Pawar',
    email: 'vikram.p@example.com',
    phone: '+91 98765 43216',
    category: 'VJ',
    status: 'Submitted',
    registrationDate: '2026-12-25',
  },
  {
    id: 'VIE2027008',
    name: 'Ananya More',
    email: 'ananya.m@example.com',
    phone: '+91 98765 43217',
    category: 'NT-C',
    status: 'Verified',
    registrationDate: '2026-12-26',
  },
  {
    id: 'VIE2027009',
    name: 'Ishaan Shinde',
    email: 'ishaan.s@example.com',
    phone: '+91 98765 43218',
    category: 'NT-D',
    status: 'Pending Verification',
    registrationDate: '2026-12-27',
  },
  {
    id: 'VIE2027010',
    name: 'Kavya Desai',
    email: 'kavya.d@example.com',
    phone: '+91 98765 43219',
    category: 'OPEN',
    status: 'Incomplete',
    registrationDate: '2026-12-28',
  },
  {
    id: 'VIE2027011',
    name: 'Omkar Gaikwad',
    email: 'omkar.g@example.com',
    phone: '+91 98765 43220',
    category: 'SC',
    status: 'Submitted',
    registrationDate: '2026-12-28',
  },
  {
    id: 'VIE2027012',
    name: 'Ira Kulkarni',
    email: 'ira.k@example.com',
    phone: '+91 98765 43221',
    category: 'OBC',
    status: 'Verified',
    registrationDate: '2026-12-29',
  },
];

const pageSize = 5;

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export default function Applicants() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Statuses');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedApplicant, setSelectedApplicant] =
    useState<Applicant | null>(null);

  const filteredApplicants = useMemo(() => {
    return sampleApplicants.filter((applicant) => {
      const searchValue = search.trim().toLowerCase();

      const matchesSearch =
        !searchValue ||
        applicant.name.toLowerCase().includes(searchValue) ||
        applicant.id.toLowerCase().includes(searchValue) ||
        applicant.email.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === 'All Statuses' ||
        applicant.status === statusFilter;

      const matchesCategory =
        categoryFilter === 'All Categories' ||
        applicant.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [search, statusFilter, categoryFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredApplicants.length / pageSize),
  );

  const visibleApplicants = filteredApplicants.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const verifiedCount = sampleApplicants.filter(
    (applicant) => applicant.status === 'Verified',
  ).length;

  const pendingCount = sampleApplicants.filter(
    (applicant) => applicant.status === 'Pending Verification',
  ).length;

  const submittedCount = sampleApplicants.filter(
    (applicant) => applicant.status === 'Submitted',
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

  const getStatusClass = (status: ApplicantStatus) => {
    switch (status) {
      case 'Verified':
        return 'verified';
      case 'Pending Verification':
        return 'pending';
      case 'Submitted':
        return 'submitted';
      case 'Incomplete':
        return 'incomplete';
      default:
        return '';
    }
  };

  return (
    <div className="applicants-page">
      <section className="applicants-heading">
        <div>
          <div className="applicants-eyebrow">
            <span />
            ADMISSIONS MANAGEMENT
          </div>

          <h1>Applicants</h1>

          <p>
            Manage applicant records, monitor registration activity
            and track application progress.
          </p>
        </div>

        <div className="sample-data-notice">
          <span />
          Demonstration data
        </div>
      </section>

      <section className="applicant-stats">
        <article className="applicant-stat-card">
          <div className="applicant-stat-icon blue">
            <Users size={19} />
          </div>
          <div>
            <span>Total Applicants</span>
            <strong>{sampleApplicants.length}</strong>
            <small>Registered records</small>
          </div>
        </article>

        <article className="applicant-stat-card">
          <div className="applicant-stat-icon purple">
            <FileText size={19} />
          </div>
          <div>
            <span>Submitted</span>
            <strong>{submittedCount}</strong>
            <small>Awaiting further processing</small>
          </div>
        </article>

        <article className="applicant-stat-card">
          <div className="applicant-stat-icon orange">
            <Clock3 size={19} />
          </div>
          <div>
            <span>Pending Verification</span>
            <strong>{pendingCount}</strong>
            <small>Require document review</small>
          </div>
        </article>

        <article className="applicant-stat-card">
          <div className="applicant-stat-icon green">
            <CheckCircle2 size={19} />
          </div>
          <div>
            <span>Verified</span>
            <strong>{verifiedCount}</strong>
            <small>Verification completed</small>
          </div>
        </article>
      </section>

      <section className="applicants-table-panel">
        <div className="applicants-table-heading">
          <div>
            <h2>Applicant Directory</h2>
            <p>Search and review registered applicant records.</p>
          </div>

          <span className="record-count">
            {filteredApplicants.length} records
          </span>
        </div>

        <div className="applicants-toolbar">
          <div className="applicant-search">
            <Search size={17} />
            <input
              type="search"
              placeholder="Search name, application number or email..."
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
            <option>Pending Verification</option>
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

        <div className="applicants-table-scroll">
          <table className="applicants-table">
            <thead>
              <tr>
                <th>Applicant</th>
                <th>Application Number</th>
                <th>Category</th>
                <th>Registration Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {visibleApplicants.map((applicant) => (
                <tr key={applicant.id}>
                  <td>
                    <div className="applicant-identity">
                      <div className="applicant-avatar">
                        {applicant.name
                          .split(' ')
                          .map((part) => part[0])
                          .slice(0, 2)
                          .join('')}
                      </div>

                      <div>
                        <strong>{applicant.name}</strong>
                        <span>{applicant.email}</span>
                      </div>
                    </div>
                  </td>

                  <td className="application-number">{applicant.id}</td>

                  <td>
                    <span className="category-tag">
                      {applicant.category}
                    </span>
                  </td>

                  <td className="registration-date">
                    {formatDate(applicant.registrationDate)}
                  </td>

                  <td>
                    <span className={`applicant-status ${getStatusClass(applicant.status)}`}>
                      <i />
                      {applicant.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="view-applicant-button"
                      onClick={() => setSelectedApplicant(applicant)}
                      aria-label={`View ${applicant.name}`}
                    >
                      <Eye size={15} />
                      View
                    </button>
                  </td>
                </tr>
              ))}

              {visibleApplicants.length === 0 && (
                <tr>
                  <td colSpan={6}>
                    <div className="applicants-no-results">
                      <Search size={23} />
                      <strong>No applicants found</strong>
                      <span>
                        Try changing your search or filter criteria.
                      </span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="applicants-pagination">
          <span>
            Showing{' '}
            {filteredApplicants.length === 0
              ? 0
              : (currentPage - 1) * pageSize + 1}
            {' '}to{' '}
            {Math.min(currentPage * pageSize, filteredApplicants.length)}
            {' '}of {filteredApplicants.length} records
          </span>

          <div>
            <button
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              disabled={currentPage === 1}
              aria-label="Previous page"
            >
              <ChevronLeft size={17} />
            </button>

            <span>
              Page {currentPage} of {totalPages}
            </span>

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

      {selectedApplicant && (
        <div
          className="applicant-modal-backdrop"
          onClick={() => setSelectedApplicant(null)}
        >
          <section
            className="applicant-detail-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="applicant-detail-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="applicant-modal-heading">
              <div>
                <span>APPLICANT RECORD</span>
                <h2 id="applicant-detail-title">Applicant Details</h2>
              </div>

              <button
                onClick={() => setSelectedApplicant(null)}
                aria-label="Close applicant details"
              >
                <X size={19} />
              </button>
            </div>

            <div className="applicant-modal-profile">
              <div className="applicant-modal-avatar">
                {selectedApplicant.name
                  .split(' ')
                  .map((part) => part[0])
                  .slice(0, 2)
                  .join('')}
              </div>

              <div>
                <h3>{selectedApplicant.name}</h3>
                <span>{selectedApplicant.id}</span>
              </div>
            </div>

            <div className="applicant-detail-grid">
              <div>
                <span><Mail size={14} /> Email address</span>
                <strong>{selectedApplicant.email}</strong>
              </div>

              <div>
                <span><Phone size={14} /> Contact number</span>
                <strong>{selectedApplicant.phone}</strong>
              </div>

              <div>
                <span><UserRound size={14} /> Category</span>
                <strong>{selectedApplicant.category}</strong>
              </div>

              <div>
                <span><CalendarDays size={14} /> Registration date</span>
                <strong>{formatDate(selectedApplicant.registrationDate)}</strong>
              </div>
            </div>

            <div className="applicant-modal-status">
              <span>Application status</span>
              <span className={`applicant-status ${getStatusClass(selectedApplicant.status)}`}>
                <i />
                {selectedApplicant.status}
              </span>
            </div>

            <p className="applicant-modal-note">
              This is a demonstration record. Applicant details and
              status changes are not connected to a live database.
            </p>

            <button
              className="applicant-modal-close"
              onClick={() => setSelectedApplicant(null)}
            >
              Close details
            </button>
          </section>
        </div>
      )}
    </div>
  );
}

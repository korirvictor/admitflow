
import { useMemo, useState } from 'react';
import {
  Search,
  Award,
  Users,
  Trophy,
  AlertTriangle,
  Eye,
  X,
  //ArrowUpDown,
  Info,
} from 'lucide-react';
import './MeritLists.css';

type MeritStatus = 'Eligible' | 'Under Review' | 'Tie Review';

type MeritApplicant = {
  id: number;
  rank: number;
  applicationNumber: string;
  name: string;
  category: string;
  cet: number;
  mathematics: number;
  physics: number;
  dateOfBirth: string;
  hscMarks: number;
  hscMaximum: number;
  preferredBranch: string;
  status: MeritStatus;
};

const initialApplicants: MeritApplicant[] = [
  {
    id: 1,
    rank: 1,
    applicationNumber: 'VIE2026001',
    name: 'Aarav Sharma',
    category: 'OPEN',
    cet: 99.85,
    mathematics: 98.9,
    physics: 97.8,
    dateOfBirth: '2007-03-14',
    hscMarks: 565,
    hscMaximum: 600,
    preferredBranch: 'Computer Engineering',
    status: 'Eligible',
  },
  {
    id: 2,
    rank: 2,
    applicationNumber: 'VIE2026002',
    name: 'Priya Patil',
    category: 'OBC',
    cet: 99.62,
    mathematics: 98.5,
    physics: 97.1,
    dateOfBirth: '2007-06-21',
    hscMarks: 551,
    hscMaximum: 600,
    preferredBranch: 'Computer Engineering',
    status: 'Eligible',
  },
  {
    id: 3,
    rank: 3,
    applicationNumber: 'VIE2026003',
    name: 'Rohan Deshmukh',
    category: 'SEBC',
    cet: 99.42,
    mathematics: 97.8,
    physics: 96.5,
    dateOfBirth: '2007-01-09',
    hscMarks: 548,
    hscMaximum: 600,
    preferredBranch: 'Information Technology',
    status: 'Under Review',
  },
  {
    id: 4,
    rank: 4,
    applicationNumber: 'VIE2026004',
    name: 'Sneha Kulkarni',
    category: 'SC',
    cet: 99.21,
    mathematics: 97.2,
    physics: 96.8,
    dateOfBirth: '2007-09-11',
    hscMarks: 540,
    hscMaximum: 600,
    preferredBranch: 'Computer Engineering',
    status: 'Eligible',
  },
  {
    id: 5,
    rank: 5,
    applicationNumber: 'VIE2026005',
    name: 'Aditya Joshi',
    category: 'NT-B',
    cet: 98.95,
    mathematics: 96.8,
    physics: 95.7,
    dateOfBirth: '2007-02-17',
    hscMarks: 532,
    hscMaximum: 600,
    preferredBranch: 'Mechanical Engineering',
    status: 'Eligible',
  },
  {
    id: 6,
    rank: 6,
    applicationNumber: 'VIE2026006',
    name: 'Neha More',
    category: 'VJ',
    cet: 98.72,
    mathematics: 96.2,
    physics: 95.1,
    dateOfBirth: '2007-05-26',
    hscMarks: 525,
    hscMaximum: 600,
    preferredBranch: 'Electronics Engineering',
    status: 'Eligible',
  },
  {
    id: 7,
    rank: 7,
    applicationNumber: 'VIE2026007',
    name: 'Karan Pawar',
    category: 'NT-C',
    cet: 98.45,
    mathematics: 95.9,
    physics: 94.6,
    dateOfBirth: '2007-04-03',
    hscMarks: 518,
    hscMaximum: 600,
    preferredBranch: 'Civil Engineering',
    status: 'Eligible',
  },
  {
    id: 8,
    rank: 8,
    applicationNumber: 'VIE2026008',
    name: 'Isha Shinde',
    category: 'SEBC',
    cet: 98.45,
    mathematics: 95.9,
    physics: 94.6,
    dateOfBirth: '2007-04-03',
    hscMarks: 510,
    hscMaximum: 600,
    preferredBranch: 'Computer Engineering',
    status: 'Tie Review',
  },
  {
    id: 9,
    rank: 9,
    applicationNumber: 'VIE2026009',
    name: 'Omkar Jadhav',
    category: 'NT-D',
    cet: 97.95,
    mathematics: 94.7,
    physics: 93.9,
    dateOfBirth: '2007-08-19',
    hscMarks: 505,
    hscMaximum: 600,
    preferredBranch: 'Mechanical Engineering',
    status: 'Eligible',
  },
  {
    id: 10,
    rank: 10,
    applicationNumber: 'VIE2026010',
    name: 'Ananya Kulkarni',
    category: 'OPEN',
    cet: 97.68,
    mathematics: 94.2,
    physics: 93.1,
    dateOfBirth: '2007-11-07',
    hscMarks: 498,
    hscMaximum: 600,
    preferredBranch: 'Information Technology',
    status: 'Eligible',
  },
];

const statusClass: Record<MeritStatus, string> = {
  Eligible: 'eligible',
  'Under Review': 'under-review',
  'Tie Review': 'tie-review',
};

export default function MeritLists() {
  const [applicants] = useState(initialApplicants);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [branchFilter, setBranchFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedApplicant, setSelectedApplicant] =
    useState<MeritApplicant | null>(null);
  const [showRules, setShowRules] = useState(false);

  const summary = useMemo(
    () => ({
      total: applicants.length,
      eligible: applicants.filter((a) => a.status === 'Eligible').length,
      underReview: applicants.filter((a) => a.status === 'Under Review').length,
      tieReview: applicants.filter((a) => a.status === 'Tie Review').length,
    }),
    [applicants],
  );

  const filteredApplicants = useMemo(() => {
    return applicants.filter((applicant) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        applicant.name.toLowerCase().includes(search) ||
        applicant.applicationNumber.toLowerCase().includes(search);

      const matchesCategory =
        categoryFilter === 'All' || applicant.category === categoryFilter;

      const matchesBranch =
        branchFilter === 'All' ||
        applicant.preferredBranch === branchFilter;

      const matchesStatus =
        statusFilter === 'All' || applicant.status === statusFilter;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesBranch &&
        matchesStatus
      );
    });
  }, [applicants, searchTerm, categoryFilter, branchFilter, statusFilter]);

  const closeDetails = () => setSelectedApplicant(null);

  return (
    <div className="merit-page">
      <div className="merit-heading">
        <div>
          <span className="merit-eyebrow">ADMISSIONS MANAGEMENT</span>
          <h1>Merit Lists</h1>
          <p>
            Review applicant merit standings, academic performance and
            eligibility before seat allocation.
          </p>
        </div>

        <button
          className="merit-rules-button"
          onClick={() => setShowRules(true)}
        >
          <Info size={16} />
          Ranking Rules
        </button>
      </div>

      <div className="merit-summary-grid">
        <SummaryCard
          label="Ranked Applicants"
          value={summary.total}
          icon={<Users size={20} />}
          color="blue"
        />
        <SummaryCard
          label="Eligible"
          value={summary.eligible}
          icon={<Award size={20} />}
          color="green"
        />
        <SummaryCard
          label="Under Review"
          value={summary.underReview}
          icon={<AlertTriangle size={20} />}
          color="amber"
        />
        <SummaryCard
          label="Tie Review"
          value={summary.tieReview}
          icon={<Trophy size={20} />}
          color="purple"
        />
      </div>

      <div className="merit-information-banner">
        <Info size={18} />
        <p>
          Merit ranking is based on CET percentile. Mathematics percentile,
          Physics percentile and date of birth are sequential tie-breakers.
          HSC marks are displayed separately and are not used to calculate
          CET merit.
        </p>
      </div>

      <section className="merit-panel">
        <div className="merit-panel-heading">
          <div>
            <h2>Applicant Merit Register</h2>
            <p>Illustrative applicant rankings for interface demonstration.</p>
          </div>
          <span className="merit-record-count">
            {filteredApplicants.length} records
          </span>
        </div>

        <div className="merit-filters">
          <div className="merit-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search name or application number..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value)}
            aria-label="Filter by category"
          >
            <option value="All">All categories</option>
            <option value="OPEN">OPEN</option>
            <option value="OBC">OBC</option>
            <option value="SC">SC</option>
            <option value="SEBC">SEBC</option>
            <option value="NT-B">NT-B</option>
            <option value="NT-C">NT-C</option>
            <option value="NT-D">NT-D</option>
            <option value="VJ">VJ</option>
          </select>

          <select
            value={branchFilter}
            onChange={(event) => setBranchFilter(event.target.value)}
            aria-label="Filter by branch"
          >
            <option value="All">All branches</option>
            <option value="Computer Engineering">Computer Engineering</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Mechanical Engineering">Mechanical Engineering</option>
            <option value="Electronics Engineering">Electronics Engineering</option>
            <option value="Civil Engineering">Civil Engineering</option>
          </select>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter by merit status"
          >
            <option value="All">All statuses</option>
            <option value="Eligible">Eligible</option>
            <option value="Under Review">Under Review</option>
            <option value="Tie Review">Tie Review</option>
          </select>
        </div>

        <div className="merit-table-wrapper">
          <table className="merit-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Applicant</th>
                <th>Application No.</th>
                <th>Category</th>
                <th>CET Percentile</th>
                <th>Preferred Branch</th>
                <th>Merit Status</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {filteredApplicants.length > 0 ? (
                filteredApplicants.map((applicant) => (
                  <tr key={applicant.id}>
                    <td>
                      <span className="merit-rank">#{applicant.rank}</span>
                    </td>
                    <td>
                      <strong>{applicant.name}</strong>
                    </td>
                    <td className="merit-app-number">
                      {applicant.applicationNumber}
                    </td>
                    <td>
                      <span className="merit-category">
                        {applicant.category}
                      </span>
                    </td>
                    <td>
                      <strong className="merit-percentile">
                        {applicant.cet.toFixed(2)}
                      </strong>
                    </td>
                    <td>{applicant.preferredBranch}</td>
                    <td>
                      <span
                        className={`merit-status ${statusClass[applicant.status]}`}
                      >
                        {applicant.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="merit-view-button"
                        onClick={() => setSelectedApplicant(applicant)}
                        aria-label={`View ${applicant.name}`}
                      >
                        <Eye size={16} />
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="merit-empty">
                    No applicants match the selected search or filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {showRules && (
        <div
          className="merit-modal-backdrop"
          onClick={() => setShowRules(false)}
        >
          <section
            className="merit-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="merit-rules-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="merit-modal-heading">
              <div>
                <span className="merit-eyebrow">ALLOCATION POLICY</span>
                <h2 id="merit-rules-title">Merit Ranking Rules</h2>
              </div>
              <button
                className="merit-close-button"
                onClick={() => setShowRules(false)}
                aria-label="Close ranking rules"
              >
                <X size={20} />
              </button>
            </div>

            <div className="merit-rules-content">
              <h3>Primary ranking criterion</h3>
              <p>
                Applicants are ordered by higher CET percentile first.
              </p>

              <h3>Sequential tie-breakers</h3>
              <ol>
                <li>Higher CET percentile.</li>
                <li>Higher Mathematics percentile.</li>
                <li>Higher Physics percentile.</li>
                <li>Older date of birth.</li>
              </ol>

              <div className="merit-rule-warning">
                <AlertTriangle size={18} />
                <p>
                  If applicants remain tied after applying all four criteria,
                  the affected allocation must be flagged for a documented
                  decision by the designated admissions authority. This final
                  handling remains subject to confirmation.
                </p>
              </div>

              <h3>Category treatment</h3>
              <p>
                NT-B, NT-C, NT-D and VJ are treated as separate categories.
                SEBC applicants without a valid SEBC validity certificate
                compete as OPEN until the required validity is submitted.
              </p>

              <h3>HSC marks</h3>
              <p>
                HSC marks out of 600 are retained as separate academic
                information. They are not used as a CET merit criterion.
              </p>
            </div>
          </section>
        </div>
      )}

      {selectedApplicant && (
        <div className="merit-modal-backdrop" onClick={closeDetails}>
          <section
            className="merit-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="merit-applicant-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="merit-modal-heading">
              <div>
                <span className="merit-eyebrow">APPLICANT MERIT PROFILE</span>
                <h2 id="merit-applicant-title">
                  {selectedApplicant.name}
                </h2>
              </div>
              <button
                className="merit-close-button"
                onClick={closeDetails}
                aria-label="Close applicant details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="merit-profile-banner">
              <div>
                <span>Application Number</span>
                <strong>{selectedApplicant.applicationNumber}</strong>
              </div>
              <div>
                <span>Merit Rank</span>
                <strong>#{selectedApplicant.rank}</strong>
              </div>
              <div>
                <span>Category</span>
                <strong>{selectedApplicant.category}</strong>
              </div>
            </div>

            <h3 className="merit-section-title">Entrance Examination Results</h3>
            <div className="merit-academic-grid">
              <div>
                <span>CET Percentile</span>
                <strong>{selectedApplicant.cet.toFixed(2)}</strong>
              </div>
              <div>
                <span>Mathematics Percentile</span>
                <strong>{selectedApplicant.mathematics.toFixed(2)}</strong>
              </div>
              <div>
                <span>Physics Percentile</span>
                <strong>{selectedApplicant.physics.toFixed(2)}</strong>
              </div>
            </div>

            <h3 className="merit-section-title">Additional Academic Information</h3>
            <div className="merit-academic-grid">
              <div>
                <span>Date of Birth</span>
                <strong>{selectedApplicant.dateOfBirth}</strong>
              </div>
              <div>
                <span>HSC Marks</span>
                <strong>
                  {selectedApplicant.hscMarks} / {selectedApplicant.hscMaximum}
                </strong>
              </div>
              <div>
                <span>Preferred Branch</span>
                <strong>{selectedApplicant.preferredBranch}</strong>
              </div>
            </div>

            <div className="merit-hsc-note">
              <Info size={16} />
              HSC marks are displayed for reference only and do not contribute
              to the CET merit ranking.
            </div>

            <div className="merit-profile-footer">
              <span>Current review status</span>
              <span
                className={`merit-status ${statusClass[selectedApplicant.status]}`}
              >
                {selectedApplicant.status}
              </span>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

type SummaryCardProps = {
  label: string;
  value: number;
  icon: React.ReactNode;
  color: string;
};

function SummaryCard({ label, value, icon, color }: SummaryCardProps) {
  return (
    <div className="merit-summary-card">
      <div className={`merit-summary-icon ${color}`}>{icon}</div>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
}

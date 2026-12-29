
import { useMemo, useState, type ReactNode } from 'react';
import {
  Search,
  ClipboardList,
  Users,
  CheckCircle2,
  Clock3,
  AlertTriangle,
  Eye,
  X,
  Info,
  ArrowRight,
  Building2,
} from 'lucide-react';
import './Allotment.css';

type AllocationStatus = 'Proposed' | 'Awaiting Approval' | 'Approved';

type Allocation = {
  id: number;
  applicationNumber: string;
  applicant: string;
  meritRank: number;
  category: string;
  branch: string;
  preference: number;
  seatType: 'Category Seat' | 'OPEN Seat';
  status: AllocationStatus;
};

const initialAllocations: Allocation[] = [
  {
    id: 1,
    applicationNumber: 'VIE2026001',
    applicant: 'Aarav Sharma',
    meritRank: 1,
    category: 'OPEN',
    branch: 'Computer Engineering',
    preference: 1,
    seatType: 'OPEN Seat',
    status: 'Proposed',
  },
  {
    id: 2,
    applicationNumber: 'VIE2026002',
    applicant: 'Priya Patil',
    meritRank: 2,
    category: 'OBC',
    branch: 'Computer Engineering',
    preference: 1,
    seatType: 'Category Seat',
    status: 'Awaiting Approval',
  },
  {
    id: 3,
    applicationNumber: 'VIE2026003',
    applicant: 'Rohan Deshmukh',
    meritRank: 3,
    category: 'SEBC',
    branch: 'Information Technology',
    preference: 2,
    seatType: 'Category Seat',
    status: 'Proposed',
  },
  {
    id: 4,
    applicationNumber: 'VIE2026004',
    applicant: 'Sneha Kulkarni',
    meritRank: 4,
    category: 'SC',
    branch: 'Computer Engineering',
    preference: 2,
    seatType: 'Category Seat',
    status: 'Approved',
  },
  {
    id: 5,
    applicationNumber: 'VIE2026005',
    applicant: 'Aditya Joshi',
    meritRank: 5,
    category: 'NT-B',
    branch: 'Mechanical Engineering',
    preference: 1,
    seatType: 'Category Seat',
    status: 'Proposed',
  },
  {
    id: 6,
    applicationNumber: 'VIE2026006',
    applicant: 'Neha More',
    meritRank: 6,
    category: 'VJ',
    branch: 'Electronics Engineering',
    preference: 3,
    seatType: 'Category Seat',
    status: 'Awaiting Approval',
  },
  {
    id: 7,
    applicationNumber: 'VIE2026007',
    applicant: 'Karan Pawar',
    meritRank: 7,
    category: 'NT-C',
    branch: 'Civil Engineering',
    preference: 2,
    seatType: 'Category Seat',
    status: 'Proposed',
  },
  {
    id: 8,
    applicationNumber: 'VIE2026008',
    applicant: 'Isha Shinde',
    meritRank: 8,
    category: 'SEBC',
    branch: 'Computer Engineering',
    preference: 1,
    seatType: 'OPEN Seat',
    status: 'Proposed',
  },
];

const statusClass: Record<AllocationStatus, string> = {
  Proposed: 'proposed',
  'Awaiting Approval': 'awaiting',
  Approved: 'approved',
};

export default function Allotment() {
  const [allocations] = useState(initialAllocations);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [branchFilter, setBranchFilter] = useState('All');
  const [selectedAllocation, setSelectedAllocation] =
    useState<Allocation | null>(null);
  const [showRules, setShowRules] = useState(false);

  const summary = useMemo(
    () => ({
      total: allocations.length,
      proposed: allocations.filter((a) => a.status === 'Proposed').length,
      awaiting: allocations.filter(
        (a) => a.status === 'Awaiting Approval',
      ).length,
      approved: allocations.filter((a) => a.status === 'Approved').length,
    }),
    [allocations],
  );

  const filteredAllocations = useMemo(() => {
    return allocations.filter((allocation) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        allocation.applicant.toLowerCase().includes(search) ||
        allocation.applicationNumber.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === 'All' || allocation.status === statusFilter;

      const matchesCategory =
        categoryFilter === 'All' || allocation.category === categoryFilter;

      const matchesBranch =
        branchFilter === 'All' || allocation.branch === branchFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesCategory &&
        matchesBranch
      );
    });
  }, [allocations, searchTerm, statusFilter, categoryFilter, branchFilter]);

  return (
    <div className="allotment-page">
      <div className="allotment-heading">
        <div>
          <span className="allotment-eyebrow">ADMISSIONS MANAGEMENT</span>
          <h1>Seat Allotment</h1>
          <p>
            Manage institute allotment rounds, review proposed allocations
            and track approval progress.
          </p>
        </div>

        <button
          className="allotment-rules-button"
          onClick={() => setShowRules(true)}
        >
          <Info size={16} />
          Allocation Rules
        </button>
      </div>

      <section className="allotment-round-card">
        <div className="allotment-round-icon">
          <ClipboardList size={23} />
        </div>
        <div className="allotment-round-info">
          <span>CURRENT ALLOTMENT ROUND</span>
          <h2>Institute Round 1</h2>
          <p>Demonstration round · Sample allocation register</p>
        </div>
        <div className="allotment-round-status">
          <span className="allotment-status proposed">Demonstration</span>
          <span>Not connected to live admissions data</span>
        </div>
      </section>

      <div className="allotment-summary-grid">
        <SummaryCard
          label="Allocation Records"
          value={summary.total}
          icon={<Users size={20} />}
          color="blue"
        />
        <SummaryCard
          label="Proposed"
          value={summary.proposed}
          icon={<Clock3 size={20} />}
          color="amber"
        />
        <SummaryCard
          label="Awaiting Approval"
          value={summary.awaiting}
          icon={<AlertTriangle size={20} />}
          color="purple"
        />
        <SummaryCard
          label="Approved"
          value={summary.approved}
          icon={<CheckCircle2 size={20} />}
          color="green"
        />
      </div>

      <div className="allotment-policy-banner">
        <Info size={19} />
        <div>
          <strong>Merit-based allocation</strong>
          <p>
            Applicants are considered in merit order. For each applicant,
            preferences are checked from first to last. Within each preferred
            branch, the eligible category seat is checked before the OPEN
            seat.
          </p>
        </div>
      </div>

      <section className="allotment-panel">
        <div className="allotment-panel-heading">
          <div>
            <h2>Allocation Register</h2>
            <p>
              Review proposed branch and seat assignments for the selected
              round.
            </p>
          </div>
          <span className="allotment-record-count">
            {filteredAllocations.length} records
          </span>
        </div>

        <div className="allotment-filters">
          <div className="allotment-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search applicant or application number..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter by allocation status"
          >
            <option value="All">All statuses</option>
            <option value="Proposed">Proposed</option>
            <option value="Awaiting Approval">Awaiting Approval</option>
            <option value="Approved">Approved</option>
          </select>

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
            <option value="Information Technology">
              Information Technology
            </option>
            <option value="Mechanical Engineering">
              Mechanical Engineering
            </option>
            <option value="Electronics Engineering">
              Electronics Engineering
            </option>
            <option value="Civil Engineering">Civil Engineering</option>
          </select>
        </div>

        <div className="allotment-table-wrapper">
          <table className="allotment-table">
            <thead>
              <tr>
                <th>Merit Rank</th>
                <th>Applicant</th>
                <th>Application No.</th>
                <th>Category</th>
                <th>Allocated Branch</th>
                <th>Preference</th>
                <th>Seat Type</th>
                <th>Status</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {filteredAllocations.length > 0 ? (
                filteredAllocations.map((allocation) => (
                  <tr key={allocation.id}>
                    <td>
                      <span className="allotment-rank">
                        #{allocation.meritRank}
                      </span>
                    </td>
                    <td>
                      <strong>{allocation.applicant}</strong>
                    </td>
                    <td className="allotment-app-number">
                      {allocation.applicationNumber}
                    </td>
                    <td>
                      <span className="allotment-category">
                        {allocation.category}
                      </span>
                    </td>
                    <td>{allocation.branch}</td>
                    <td>
                      <span className="allotment-preference">
                        Preference {allocation.preference}
                      </span>
                    </td>
                    <td>{allocation.seatType}</td>
                    <td>
                      <span
                        className={`allotment-status ${statusClass[allocation.status]}`}
                      >
                        {allocation.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="allotment-view-button"
                        onClick={() => setSelectedAllocation(allocation)}
                        aria-label={`View allocation for ${allocation.applicant}`}
                      >
                        <Eye size={16} />
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} className="allotment-empty">
                    No allocation records match your search or selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="allotment-process-panel">
        <div className="allotment-process-heading">
          <div className="allotment-process-icon">
            <Building2 size={19} />
          </div>
          <div>
            <h2>Allocation Workflow</h2>
            <p>High-level view of the institute allotment process.</p>
          </div>
        </div>

        <div className="allotment-process-steps">
          <div className="allotment-process-step">
            <span>01</span>
            <strong>Merit List</strong>
            <p>Use the approved merit order.</p>
          </div>
          <ArrowRight className="allotment-process-arrow" size={17} />
          <div className="allotment-process-step">
            <span>02</span>
            <strong>Preferences</strong>
            <p>Check choices in submitted order.</p>
          </div>
          <ArrowRight className="allotment-process-arrow" size={17} />
          <div className="allotment-process-step">
            <span>03</span>
            <strong>Seat Eligibility</strong>
            <p>Category seat before OPEN.</p>
          </div>
          <ArrowRight className="allotment-process-arrow" size={17} />
          <div className="allotment-process-step">
            <span>04</span>
            <strong>Approval</strong>
            <p>Submit the round for approval.</p>
          </div>
        </div>
      </section>

      {showRules && (
        <div
          className="allotment-modal-backdrop"
          onClick={() => setShowRules(false)}
        >
          <section
            className="allotment-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="allotment-rules-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="allotment-modal-heading">
              <div>
                <span className="allotment-eyebrow">INSTITUTE POLICY</span>
                <h2 id="allotment-rules-title">Allocation Rules</h2>
              </div>
              <button
                className="allotment-close-button"
                onClick={() => setShowRules(false)}
                aria-label="Close allocation rules"
              >
                <X size={20} />
              </button>
            </div>

            <div className="allotment-rules-content">
              <h3>1. Merit order</h3>
              <p>
                Applicants are processed in the approved merit order, using
                the agreed CET ranking and sequential tie-break criteria.
              </p>

              <h3>2. Preference order</h3>
              <p>
                For each applicant, the system checks their submitted branch
                preferences from first preference through the last available
                preference, up to five choices.
              </p>

              <h3>3. Category before OPEN</h3>
              <p>
                Within each preferred branch, the applicant's eligible
                category seat is considered before an OPEN seat.
              </p>

              <h3>4. Separate categories</h3>
              <p>
                NT-B, NT-C, NT-D and VJ seats are treated as separate
                categories.
              </p>

              <h3>5. SEBC validity</h3>
              <p>
                An SEBC applicant without the required validity certificate
                competes as OPEN until the validity is submitted.
              </p>

              <h3>6. Unresolved ties</h3>
              <p>
                A tie remaining after the agreed merit criteria must be
                flagged for a documented decision by the designated
                admissions authority. This final handling remains subject
                to institutional confirmation.
              </p>

              <h3>7. Exclusions</h3>
              <p>
                Management seats and manual seat-allotment overrides outside
                the merit process are not part of this system.
              </p>
            </div>
          </section>
        </div>
      )}

      {selectedAllocation && (
        <div
          className="allotment-modal-backdrop"
          onClick={() => setSelectedAllocation(null)}
        >
          <section
            className="allotment-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="allocation-detail-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="allotment-modal-heading">
              <div>
                <span className="allotment-eyebrow">ALLOCATION DETAILS</span>
                <h2 id="allocation-detail-title">
                  {selectedAllocation.applicant}
                </h2>
              </div>
              <button
                className="allotment-close-button"
                onClick={() => setSelectedAllocation(null)}
                aria-label="Close allocation details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="allotment-detail-grid">
              <div>
                <span>Application Number</span>
                <strong>{selectedAllocation.applicationNumber}</strong>
              </div>
              <div>
                <span>Merit Rank</span>
                <strong>#{selectedAllocation.meritRank}</strong>
              </div>
              <div>
                <span>Applicant Category</span>
                <strong>{selectedAllocation.category}</strong>
              </div>
              <div>
                <span>Allocated Branch</span>
                <strong>{selectedAllocation.branch}</strong>
              </div>
              <div>
                <span>Preference Number</span>
                <strong>{selectedAllocation.preference}</strong>
              </div>
              <div>
                <span>Seat Type</span>
                <strong>{selectedAllocation.seatType}</strong>
              </div>
            </div>

            <div className="allotment-detail-notice">
              <Info size={17} />
              <p>
                This is a fictional demonstration record. The displayed
                allocation has not been generated by the actual merit and
                seat-allocation engine.
              </p>
            </div>

            <div className="allotment-detail-footer">
              <span>Allocation status</span>
              <span
                className={`allotment-status ${statusClass[selectedAllocation.status]}`}
              >
                {selectedAllocation.status}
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
  icon: ReactNode;
  color: string;
};

function SummaryCard({ label, value, icon, color }: SummaryCardProps) {
  return (
    <div className="allotment-summary-card">
      <div className={`allotment-summary-icon ${color}`}>{icon}</div>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
}

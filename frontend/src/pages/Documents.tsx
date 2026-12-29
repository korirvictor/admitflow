
import { useMemo, useState } from 'react';
import {
  Search,
  FileCheck2,
  Clock3,
  AlertCircle,
  Eye,
  CheckCircle2,
  XCircle,
  X,
  FileText,
} from 'lucide-react';
import './Documents.css';

type DocumentStatus = 'Pending Review' | 'Verified' | 'Rejected';

type ApplicantDocument = {
  id: number;
  applicant: string;
  applicationNumber: string;
  category: string;
  documentType: string;
  uploadedOn: string;
  status: DocumentStatus;
  fileName: string;
  remarks: string;
};

const initialDocuments: ApplicantDocument[] = [
  {
    id: 1,
    applicant: 'Aarav Sharma',
    applicationNumber: 'VIE2026001',
    category: 'OPEN',
    documentType: 'CET Scorecard',
    uploadedOn: '2026-12-18',
    status: 'Pending Review',
    fileName: 'aarav_cet_scorecard.pdf',
    remarks: '',
  },
  {
    id: 2,
    applicant: 'Priya Patil',
    applicationNumber: 'VIE2026002',
    category: 'OBC',
    documentType: 'Category Certificate',
    uploadedOn: '2026-12-17',
    status: 'Verified',
    fileName: 'priya_category_certificate.pdf',
    remarks: 'Document reviewed successfully.',
  },
  {
    id: 3,
    applicant: 'Rohan Deshmukh',
    applicationNumber: 'VIE2026003',
    category: 'SEBC',
    documentType: 'SEBC Validity Certificate',
    uploadedOn: '2026-12-16',
    status: 'Pending Review',
    fileName: 'rohan_sebc_validity.pdf',
    remarks: '',
  },
  {
    id: 4,
    applicant: 'Sneha Kulkarni',
    applicationNumber: 'VIE2026004',
    category: 'SC',
    documentType: 'Caste Certificate',
    uploadedOn: '2026-12-15',
    status: 'Rejected',
    fileName: 'sneha_caste_certificate.pdf',
    remarks: 'The uploaded document is incomplete. Please provide a complete copy.',
  },
  {
    id: 5,
    applicant: 'Aditya Joshi',
    applicationNumber: 'VIE2026005',
    category: 'NT-B',
    documentType: 'Category Certificate',
    uploadedOn: '2026-12-14',
    status: 'Verified',
    fileName: 'aditya_ntb_certificate.pdf',
    remarks: 'Document reviewed successfully.',
  },
  {
    id: 6,
    applicant: 'Neha More',
    applicationNumber: 'VIE2026006',
    category: 'VJ',
    documentType: 'Category Certificate',
    uploadedOn: '2026-12-13',
    status: 'Pending Review',
    fileName: 'neha_category_certificate.pdf',
    remarks: '',
  },
  {
    id: 7,
    applicant: 'Karan Pawar',
    applicationNumber: 'VIE2026007',
    category: 'NT-C',
    documentType: 'CET Scorecard',
    uploadedOn: '2026-12-12',
    status: 'Verified',
    fileName: 'karan_cet_scorecard.pdf',
    remarks: 'Document reviewed successfully.',
  },
  {
    id: 8,
    applicant: 'Isha Shinde',
    applicationNumber: 'VIE2026008',
    category: 'SEBC',
    documentType: 'SEBC Validity Certificate',
    uploadedOn: '2026-12-11',
    status: 'Rejected',
    fileName: 'isha_sebc_validity.pdf',
    remarks: 'The uploaded certificate could not be accepted. Further review is required.',
  },
  {
    id: 9,
    applicant: 'Omkar Jadhav',
    applicationNumber: 'VIE2026009',
    category: 'NT-D',
    documentType: 'Category Certificate',
    uploadedOn: '2026-12-10',
    status: 'Pending Review',
    fileName: 'omkar_ntd_certificate.pdf',
    remarks: '',
  },
  {
    id: 10,
    applicant: 'Ananya Kulkarni',
    applicationNumber: 'VIE2026010',
    category: 'OPEN',
    documentType: 'HSC Marksheet',
    uploadedOn: '2026-12-09',
    status: 'Verified',
    fileName: 'ananya_hsc_marksheet.pdf',
    remarks: 'Academic document reviewed. HSC marks are recorded separately from CET merit.',
  },
];

const statusClass: Record<DocumentStatus, string> = {
  'Pending Review': 'pending',
  Verified: 'verified',
  Rejected: 'rejected',
};

export default function Documents() {
  const [documents, setDocuments] = useState(initialDocuments);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [selectedDocument, setSelectedDocument] =
    useState<ApplicantDocument | null>(null);
  const [reviewAction, setReviewAction] = useState<'Verified' | 'Rejected' | null>(
    null,
  );
  const [rejectionReason, setRejectionReason] = useState('');

  const summary = useMemo(
    () => ({
      total: documents.length,
      pending: documents.filter((doc) => doc.status === 'Pending Review').length,
      verified: documents.filter((doc) => doc.status === 'Verified').length,
      rejected: documents.filter((doc) => doc.status === 'Rejected').length,
    }),
    [documents],
  );

  const filteredDocuments = useMemo(() => {
    return documents.filter((doc) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        doc.applicant.toLowerCase().includes(search) ||
        doc.applicationNumber.toLowerCase().includes(search) ||
        doc.fileName.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === 'All' || doc.status === statusFilter;
      const matchesCategory =
        categoryFilter === 'All' || doc.category === categoryFilter;
      const matchesType =
        typeFilter === 'All' || doc.documentType === typeFilter;

      return matchesSearch && matchesStatus && matchesCategory && matchesType;
    });
  }, [documents, searchTerm, statusFilter, categoryFilter, typeFilter]);

  const closeReview = () => {
    setSelectedDocument(null);
    setReviewAction(null);
    setRejectionReason('');
  };

  const updateDocumentStatus = () => {
    if (!selectedDocument || !reviewAction) return;

    if (reviewAction === 'Rejected' && !rejectionReason.trim()) {
      return;
    }

    setDocuments((current) =>
      current.map((doc) =>
        doc.id === selectedDocument.id
          ? {
              ...doc,
              status: reviewAction,
              remarks:
                reviewAction === 'Verified'
                  ? 'Document reviewed and verified.'
                  : rejectionReason.trim(),
            }
          : doc,
      ),
    );

    closeReview();
  };

  return (
    <div className="documents-page">
      <div className="documents-heading">
        <div>
          <span className="documents-eyebrow">ADMISSIONS MANAGEMENT</span>
          <h1>Document Verification</h1>
          <p>
            Review applicant documents, track verification progress and
            identify documents requiring attention.
          </p>
        </div>
        <div className="documents-heading-icon">
          <FileCheck2 size={25} />
        </div>
      </div>

      <div className="document-summary-grid">
        <SummaryCard
          label="Total Documents"
          value={summary.total}
          icon={<FileText size={20} />}
          color="blue"
        />
        <SummaryCard
          label="Pending Review"
          value={summary.pending}
          icon={<Clock3 size={20} />}
          color="amber"
        />
        <SummaryCard
          label="Verified"
          value={summary.verified}
          icon={<CheckCircle2 size={20} />}
          color="green"
        />
        <SummaryCard
          label="Rejected"
          value={summary.rejected}
          icon={<AlertCircle size={20} />}
          color="red"
        />
      </div>

      <section className="documents-panel">
        <div className="documents-panel-heading">
          <div>
            <h2>Document Register</h2>
            <p>Review and manage uploaded applicant documents.</p>
          </div>
          <span className="document-record-count">
            {filteredDocuments.length} records
          </span>
        </div>

        <div className="documents-filters">
          <div className="document-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search applicant, application number or file..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter by verification status"
          >
            <option value="All">All statuses</option>
            <option value="Pending Review">Pending Review</option>
            <option value="Verified">Verified</option>
            <option value="Rejected">Rejected</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value)}
            aria-label="Filter by applicant category"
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
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value)}
            aria-label="Filter by document type"
          >
            <option value="All">All document types</option>
            <option value="CET Scorecard">CET Scorecard</option>
            <option value="HSC Marksheet">HSC Marksheet</option>
            <option value="Category Certificate">Category Certificate</option>
            <option value="Caste Certificate">Caste Certificate</option>
            <option value="SEBC Validity Certificate">
              SEBC Validity Certificate
            </option>
          </select>
        </div>

        <div className="documents-table-wrapper">
          <table className="documents-table">
            <thead>
              <tr>
                <th>Applicant</th>
                <th>Application No.</th>
                <th>Category</th>
                <th>Document Type</th>
                <th>Uploaded On</th>
                <th>Verification Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredDocuments.length > 0 ? (
                filteredDocuments.map((doc) => (
                  <tr key={doc.id}>
                    <td>
                      <strong>{doc.applicant}</strong>
                    </td>
                    <td className="document-app-number">
                      {doc.applicationNumber}
                    </td>
                    <td>
                      <span className="document-category">{doc.category}</span>
                    </td>
                    <td>{doc.documentType}</td>
                    <td>{doc.uploadedOn}</td>
                    <td>
                      <span
                        className={`document-status ${statusClass[doc.status]}`}
                      >
                        {doc.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="document-view-button"
                        onClick={() => setSelectedDocument(doc)}
                        aria-label={`Review ${doc.fileName}`}
                      >
                        <Eye size={16} />
                        Review
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="documents-empty">
                    No documents match your search or selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selectedDocument && (
        <div className="document-modal-backdrop" onClick={closeReview}>
          <section
            className="document-review-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="document-review-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="document-modal-heading">
              <div>
                <span className="documents-eyebrow">DOCUMENT REVIEW</span>
                <h2 id="document-review-title">Review Document</h2>
              </div>
              <button
                className="document-modal-close"
                onClick={closeReview}
                aria-label="Close review"
              >
                <X size={20} />
              </button>
            </div>

            <div className="document-review-applicant">
              <div className="document-applicant-avatar">
                {selectedDocument.applicant
                  .split(' ')
                  .map((part) => part[0])
                  .join('')
                  .slice(0, 2)}
              </div>
              <div>
                <strong>{selectedDocument.applicant}</strong>
                <span>{selectedDocument.applicationNumber}</span>
              </div>
              <span
                className={`document-status ${statusClass[selectedDocument.status]}`}
              >
                {selectedDocument.status}
              </span>
            </div>

            <div className="document-details-grid">
              <div>
                <span>Applicant Category</span>
                <strong>{selectedDocument.category}</strong>
              </div>
              <div>
                <span>Document Type</span>
                <strong>{selectedDocument.documentType}</strong>
              </div>
              <div>
                <span>Upload Date</span>
                <strong>{selectedDocument.uploadedOn}</strong>
              </div>
              <div>
                <span>File Name</span>
                <strong>{selectedDocument.fileName}</strong>
              </div>
            </div>

            <div className="document-file-preview">
              <FileText size={29} />
              <div>
                <strong>{selectedDocument.fileName}</strong>
                <span>
                  Demonstration record — no actual uploaded file is attached.
                </span>
              </div>
            </div>

            {selectedDocument.category === 'SEBC' && (
              <div className="document-review-notice">
                <AlertCircle size={18} />
                <p>
                  <strong>SEBC validity check:</strong> Verify the validity
                  certificate before treating the applicant as eligible for
                  SEBC category consideration. Without a valid certificate,
                  the applicant competes as OPEN under the confirmed rule.
                </p>
              </div>
            )}

            {selectedDocument.remarks && (
              <div className="document-existing-remarks">
                <strong>Previous review remarks</strong>
                <p>{selectedDocument.remarks}</p>
              </div>
            )}

            <div className="document-review-actions">
              <p>Record a verification decision</p>
              <div className="document-decision-buttons">
                <button
                  className={`document-approve-button ${
                    reviewAction === 'Verified' ? 'selected' : ''
                  }`}
                  onClick={() => setReviewAction('Verified')}
                >
                  <CheckCircle2 size={17} />
                  Verify Document
                </button>
                <button
                  className={`document-reject-button ${
                    reviewAction === 'Rejected' ? 'selected' : ''
                  }`}
                  onClick={() => setReviewAction('Rejected')}
                >
                  <XCircle size={17} />
                  Reject Document
                </button>
              </div>

              {reviewAction === 'Rejected' && (
                <div className="document-rejection-field">
                  <label htmlFor="rejection-reason">Reason for rejection</label>
                  <textarea
                    id="rejection-reason"
                    rows={3}
                    placeholder="Explain why this document cannot be accepted..."
                    value={rejectionReason}
                    onChange={(event) => setRejectionReason(event.target.value)}
                  />
                </div>
              )}

              {reviewAction === 'Verified' && (
                <div className="document-confirmation-note">
                  The document will be marked as verified in this demonstration.
                </div>
              )}

              {reviewAction && (
                <div className="document-modal-footer">
                  <button
                    className="document-cancel-button"
                    onClick={() => {
                      setReviewAction(null);
                      setRejectionReason('');
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    className="document-save-button"
                    onClick={updateDocumentStatus}
                    disabled={
                      reviewAction === 'Rejected' && !rejectionReason.trim()
                    }
                  >
                    Save Decision
                  </button>
                </div>
              )}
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
    <div className="document-summary-card">
      <div className={`document-summary-icon ${color}`}>{icon}</div>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
}

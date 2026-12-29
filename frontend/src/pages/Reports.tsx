
import { useMemo, useState } from "react";
import {
  FileText,
  Users,
  ClipboardList,
  ShieldCheck,
  Award,
  Building2,
  Download,
  Eye,
  Search,
  FileSpreadsheet,
  Info,
} from "lucide-react";
import "./Reports.css";

type Report = {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: typeof FileText;
  color: string;
  available: boolean;
};

const reports: Report[] = [
  {
    id: "applicants",
    title: "Applicant Register",
    description:
      "A consolidated register of applicants, including contact details, application numbers and registration status.",
    category: "Admissions",
    icon: Users,
    color: "blue",
    available: true,
  },
  {
    id: "applications",
    title: "Application Summary",
    description:
      "An overview of submitted applications, selected preferences and application processing status.",
    category: "Admissions",
    icon: ClipboardList,
    color: "purple",
    available: true,
  },
  {
    id: "documents",
    title: "Document Verification",
    description:
      "A summary of submitted documents and their verification outcomes, including pending and rejected records.",
    category: "Verification",
    icon: ShieldCheck,
    color: "green",
    available: true,
  },
  {
    id: "merit",
    title: "Merit List Report",
    description:
      "Applicant merit positions based on the approved ranking criteria and applicable category rules.",
    category: "Merit & Selection",
    icon: Award,
    color: "orange",
    available: true,
  },
  {
    id: "allotment",
    title: "Allotment Outcome",
    description:
      "A round-wise summary of proposed and approved allocations across branches and seat categories.",
    category: "Allotment",
    icon: Building2,
    color: "blue",
    available: true,
  },
  {
    id: "publication",
    title: "Round Publication CSV",
    description:
      "Generate the approved publication file containing only the application numbers for an approved allotment round.",
    category: "Publication",
    icon: FileSpreadsheet,
    color: "green",
    available: true,
  },
];

const demoApplicants = [
  {
    applicationNumber: "VIE2026001",
    name: "Aarav Sharma",
    category: "OPEN",
    status: "Verified",
  },
  {
    applicationNumber: "VIE2026002",
    name: "Priya Patil",
    category: "OBC",
    status: "Pending",
  },
  {
    applicationNumber: "VIE2026003",
    name: "Rohan Deshmukh",
    category: "SC",
    status: "Verified",
  },
  {
    applicationNumber: "VIE2026004",
    name: "Sneha Kulkarni",
    category: "SEBC",
    status: "Submitted",
  },
  {
    applicationNumber: "VIE2026005",
    name: "Aditya Joshi",
    category: "NT-B",
    status: "Verified",
  },
];

export default function Reports() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [showPublicationInfo, setShowPublicationInfo] = useState(false);

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const matchesSearch =
        report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" || report.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const categories = [
    "All",
    "Admissions",
    "Verification",
    "Merit & Selection",
    "Allotment",
    "Publication",
  ];

  const downloadDemoReport = (report: Report) => {
    if (report.id === "publication") {
      setShowPublicationInfo(true);
      return;
    }

    const headers = [
      "Application Number",
      "Applicant Name",
      "Category",
      "Application Status",
    ];

    const rows = demoApplicants.map((applicant) => [
      applicant.applicationNumber,
      applicant.name,
      applicant.category,
      applicant.status,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row.map((value) => `"${value.replace(/"/g, '""')}"`).join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${report.id}-demonstration.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  const downloadPublicationDemo = () => {
    const headers = ["Application Number"];
    const rows = demoApplicants.map(
      (applicant) => applicant.applicationNumber
    );

    const csvContent = [headers[0], ...rows].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "round-publication-demonstration.csv";
    link.click();

    URL.revokeObjectURL(url);
    setShowPublicationInfo(false);
  };

  return (
    <div className="reports-page">
      <div className="reports-heading">
        <div>
          <div className="reports-eyebrow">REPORTING & ANALYTICS</div>
          <h1>Reports</h1>
          <p>
            Access admissions reports, review operational information and
            prepare approved round publication files.
          </p>
        </div>

        <div className="reports-demo-label">
          <Info size={14} />
          Demonstration data
        </div>
      </div>

      <div className="reports-overview">
        <div className="report-overview-card">
          <div className="report-overview-icon blue">
            <FileText size={19} />
          </div>
          <div>
            <span>Available Reports</span>
            <strong>06</strong>
            <small>Report categories</small>
          </div>
        </div>

        <div className="report-overview-card">
          <div className="report-overview-icon purple">
            <Download size={19} />
          </div>
          <div>
            <span>Export Formats</span>
            <strong>CSV</strong>
            <small>Demonstration export</small>
          </div>
        </div>

        <div className="report-overview-card">
          <div className="report-overview-icon green">
            <ShieldCheck size={19} />
          </div>
          <div>
            <span>Publication Rule</span>
            <strong>Approved</strong>
            <small>Round approval required</small>
          </div>
        </div>
      </div>

      <div className="reports-toolbar">
        <div>
          <h2>Report Catalogue</h2>
          <p>Select a report to preview its purpose or generate a demonstration export.</p>
        </div>

        <div className="reports-controls">
          <div className="reports-search">
            <Search size={15} />
            <input
              type="text"
              placeholder="Search reports..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
            aria-label="Filter reports by category"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === "All" ? "All categories" : category}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="reports-grid">
        {filteredReports.map((report) => {
          const Icon = report.icon;

          return (
            <div className="report-card" key={report.id}>
              <div className="report-card-top">
                <div className={`report-card-icon ${report.color}`}>
                  <Icon size={20} />
                </div>
                <span className="report-category">{report.category}</span>
              </div>

              <h3>{report.title}</h3>
              <p>{report.description}</p>

              <div className="report-card-footer">
                <button
                  className="report-preview-button"
                  onClick={() => setSelectedReport(report)}
                >
                  <Eye size={14} />
                  View details
                </button>

                <button
                  className="report-download-button"
                  onClick={() => downloadDemoReport(report)}
                  title="Generate demonstration export"
                >
                  <Download size={15} />
                  Export
                </button>
              </div>
            </div>
          );
        })}

        {filteredReports.length === 0 && (
          <div className="reports-empty">
            <Search size={23} />
            <strong>No reports found</strong>
            <span>Try changing your search or category filter.</span>
          </div>
        )}
      </div>

      <div className="reports-notice">
        <Info size={17} />
        <div>
          <strong>Important: Demonstration environment</strong>
          <p>
            The reports currently use sample records stored in the frontend.
            They are not generated from the admissions database. Live reporting,
            permissions and verified source data will be connected during
            backend integration.
          </p>
        </div>
      </div>

      {selectedReport && (
        <div
          className="reports-modal-backdrop"
          onClick={() => setSelectedReport(null)}
        >
          <div
            className="reports-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="reports-modal-header">
              <div>
                <span>REPORT INFORMATION</span>
                <h2>{selectedReport.title}</h2>
              </div>
              <button
                className="reports-modal-close"
                onClick={() => setSelectedReport(null)}
                aria-label="Close report details"
              >
                ×
              </button>
            </div>

            <div className="reports-modal-body">
              <p>{selectedReport.description}</p>

              <div className="reports-detail-row">
                <span>Report category</span>
                <strong>{selectedReport.category}</strong>
              </div>

              <div className="reports-detail-row">
                <span>Data source</span>
                <strong>Demonstration records</strong>
              </div>

              <div className="reports-detail-row">
                <span>Current availability</span>
                <strong>Frontend demonstration</strong>
              </div>

              {selectedReport.id === "publication" && (
                <div className="reports-publication-note">
                  The approved publication format contains exactly one column:
                  <strong> Application Number</strong>. In production, export
                  must only be enabled after the corresponding allotment round
                  has been approved.
                </div>
              )}
            </div>

            <div className="reports-modal-footer">
              <button
                className="reports-secondary-button"
                onClick={() => setSelectedReport(null)}
              >
                Close
              </button>
              <button
                className="reports-primary-button"
                onClick={() => {
                  downloadDemoReport(selectedReport);
                  if (selectedReport.id !== "publication") {
                    setSelectedReport(null);
                  }
                }}
              >
                <Download size={14} />
                Generate demo export
              </button>
            </div>
          </div>
        </div>
      )}

      {showPublicationInfo && (
        <div
          className="reports-modal-backdrop"
          onClick={() => setShowPublicationInfo(false)}
        >
          <div
            className="reports-modal publication-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="reports-modal-header">
              <div>
                <span>ROUND PUBLICATION</span>
                <h2>Application Number CSV</h2>
              </div>
              <button
                className="reports-modal-close"
                onClick={() => setShowPublicationInfo(false)}
                aria-label="Close publication information"
              >
                ×
              </button>
            </div>

            <div className="reports-modal-body">
              <div className="reports-publication-note">
                <strong>Approved format</strong>
                <p>
                  The publication file contains one column only, with the
                  header <strong>Application Number</strong>.
                </p>
              </div>

              <p>
                This action downloads a demonstration file containing fictional
                application numbers. It does not represent an approved live
                allotment round.
              </p>
            </div>

            <div className="reports-modal-footer">
              <button
                className="reports-secondary-button"
                onClick={() => setShowPublicationInfo(false)}
              >
                Cancel
              </button>
              <button
                className="reports-primary-button"
                onClick={downloadPublicationDemo}
              >
                <Download size={14} />
                Download demo CSV
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

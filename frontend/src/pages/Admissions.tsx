
import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  CalendarDays,
  Building2,
  Users,
  Layers3,
  Search,
  Plus,
  Eye,
  Settings2,
  CheckCircle2,
  Clock3,
  Info,
  X,
  Trash2,
} from "lucide-react";
import "./Admissions.css";

type AdmissionCycle = {
  id: string;
  name: string;
  academicYear: string;
  startDate: string;
  endDate: string;
  status: "Draft" | "Active" | "Closed";
  branches: number;
  totalIntake: number;
};

type Branch = {
  id: string;
  code: string;
  name: string;
  degree: string;
  intake: number | null;
  status: "Configured" | "Pending";
};

type SeatAllocation = {
  id: string;
  category: string;
  seats: number;
};

type SeatMatrix = {
  branchId: string;
  allocations: SeatAllocation[];
};

const initialCycles: AdmissionCycle[] = [
  {
    id: "CYCLE-001",
    name: "Institute Admission Round",
    academicYear: "2026–2027",
    startDate: "2026-06-01",
    endDate: "2027-01-12",
    status: "Active",
    branches: 0,
    totalIntake: 0,
  },
  {
    id: "CYCLE-002",
    name: "Next Academic Cycle",
    academicYear: "2027–2028",
    startDate: "2027-06-01",
    endDate: "2028-01-12",
    status: "Draft",
    branches: 0,
    totalIntake: 0,
  },
];

const initialBranches: Branch[] = [
  {
    id: "BR-001",
    code: "BR-001",
    name: "Computer Engineering",
    degree: "Undergraduate",
    intake: null,
    status: "Pending",
  },
  {
    id: "BR-002",
    code: "BR-002",
    name: "Information Technology",
    degree: "Undergraduate",
    intake: null,
    status: "Pending",
  },
  {
    id: "BR-003",
    code: "BR-003",
    name: "Mechanical Engineering",
    degree: "Undergraduate",
    intake: null,
    status: "Pending",
  },
  {
    id: "BR-004",
    code: "BR-004",
    name: "Electronics Engineering",
    degree: "Undergraduate",
    intake: null,
    status: "Pending",
  },
];

export default function Admissions() {
  const [cycles, setCycles] = useState(initialCycles);
  const [branches, setBranches] = useState(initialBranches);
  const [seatMatrices, setSeatMatrices] = useState<SeatMatrix[]>([]);

  const [activeTab, setActiveTab] = useState<
    "cycles" | "branches" | "matrix"
  >("cycles");

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCycle, setSelectedCycle] =
    useState<AdmissionCycle | null>(null);

  const [showCycleForm, setShowCycleForm] = useState(false);
  const [showBranchForm, setShowBranchForm] = useState(false);
  const [editingBranch, setEditingBranch] = useState<Branch | null>(null);

  const [selectedBranchId, setSelectedBranchId] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [newSeatCount, setNewSeatCount] = useState("");
  const [matrixMessage, setMatrixMessage] = useState("");
  const [matrixMessageType, setMatrixMessageType] = useState<
    "success" | "error"
  >("success");

  const [cycleForm, setCycleForm] = useState({
    name: "",
    academicYear: "",
    startDate: "",
    endDate: "",
  });

  const [branchForm, setBranchForm] = useState({
    code: "",
    name: "",
    degree: "Undergraduate",
    intake: "",
  });

  const filteredCycles = useMemo(
    () =>
      cycles.filter((cycle) =>
        `${cycle.name} ${cycle.academicYear} ${cycle.status}`
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      ),
    [cycles, searchTerm]
  );

  const filteredBranches = useMemo(
    () =>
      branches.filter((branch) =>
        `${branch.code} ${branch.name} ${branch.degree}`
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      ),
    [branches, searchTerm]
  );

  const configuredBranches = branches.filter(
    (branch) => branch.status === "Configured"
  ).length;

  const totalIntake = branches.reduce(
    (total, branch) => total + (branch.intake ?? 0),
    0
  );

  const selectedBranch = branches.find(
    (branch) => branch.id === selectedBranchId
  );

  const currentMatrix = seatMatrices.find(
    (matrix) => matrix.branchId === selectedBranchId
  );

  const currentAllocations = currentMatrix?.allocations ?? [];

  const allocatedSeats = currentAllocations.reduce(
    (total, allocation) => total + allocation.seats,
    0
  );

  const remainingSeats =
    selectedBranch?.intake === null ||
    selectedBranch?.intake === undefined
      ? null
      : selectedBranch.intake - allocatedSeats;

  const handleCreateCycle = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (new Date(cycleForm.endDate) < new Date(cycleForm.startDate)) {
      alert("The end date cannot be earlier than the start date.");
      return;
    }

    const newCycle: AdmissionCycle = {
      id: `CYCLE-${String(cycles.length + 1).padStart(3, "0")}`,
      ...cycleForm,
      status: "Draft",
      branches: 0,
      totalIntake: 0,
    };

    setCycles((previous) => [...previous, newCycle]);

    setCycleForm({
      name: "",
      academicYear: "",
      startDate: "",
      endDate: "",
    });

    setShowCycleForm(false);
  };

  const openBranchForm = (branch?: Branch) => {
    if (branch) {
      setEditingBranch(branch);

      setBranchForm({
        code: branch.code,
        name: branch.name,
        degree: branch.degree,
        intake: branch.intake === null ? "" : String(branch.intake),
      });
    } else {
      setEditingBranch(null);

      setBranchForm({
        code: "",
        name: "",
        degree: "Undergraduate",
        intake: "",
      });
    }

    setShowBranchForm(true);
  };

  const handleSaveBranch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const intakeValue =
      branchForm.intake.trim() === ""
        ? null
        : Number(branchForm.intake);

    if (
      intakeValue !== null &&
      (!Number.isInteger(intakeValue) || intakeValue < 0)
    ) {
      alert("Enter a valid non-negative whole number for intake.");
      return;
    }

    if (
      branches.some(
        (branch) =>
          branch.code.toLowerCase() ===
            branchForm.code.trim().toLowerCase() &&
          branch.id !== editingBranch?.id
      )
    ) {
      alert("A branch with this code already exists.");
      return;
    }

    // Prevent reducing an intake below its existing seat allocations.
    if (editingBranch && intakeValue !== null) {
      const existingAllocation = seatMatrices.find(
        (matrix) => matrix.branchId === editingBranch.id
      );

      const allocated = (existingAllocation?.allocations ?? []).reduce(
        (total, allocation) => total + allocation.seats,
        0
      );

      if (intakeValue < allocated) {
        alert(
          `The intake cannot be lower than the ${allocated} seats already allocated to this branch.`
        );
        return;
      }
    }

    if (editingBranch) {
      setBranches((previous) =>
        previous.map((branch) =>
          branch.id === editingBranch.id
            ? {
                ...branch,
                code: branchForm.code.trim(),
                name: branchForm.name.trim(),
                degree: branchForm.degree,
                intake: intakeValue,
                status: intakeValue === null ? "Pending" : "Configured",
              }
            : branch
        )
      );
    } else {
      const newBranch: Branch = {
        id: `BR-${String(branches.length + 1).padStart(3, "0")}`,
        code: branchForm.code.trim(),
        name: branchForm.name.trim(),
        degree: branchForm.degree,
        intake: intakeValue,
        status: intakeValue === null ? "Pending" : "Configured",
      };

      setBranches((previous) => [...previous, newBranch]);
    }

    setShowBranchForm(false);
    setEditingBranch(null);
  };

  const handleAddAllocation = () => {
    setMatrixMessage("");

    if (!selectedBranch || selectedBranch.intake === null) {
      setMatrixMessageType("error");
      setMatrixMessage(
        "Configure an approved branch intake before adding allocations."
      );
      return;
    }

    const category = newCategory.trim();

    if (!category) {
      setMatrixMessageType("error");
      setMatrixMessage("Enter a category name.");
      return;
    }

    if (newSeatCount.trim() === "") {
      setMatrixMessageType("error");
      setMatrixMessage("Enter the number of seats.");
      return;
    }

    const seats = Number(newSeatCount);

    if (!Number.isInteger(seats) || seats < 0) {
      setMatrixMessageType("error");
      setMatrixMessage("Enter a valid non-negative whole number.");
      return;
    }

    if (
      currentAllocations.some(
        (allocation) =>
          allocation.category.toLowerCase() === category.toLowerCase()
      )
    ) {
      setMatrixMessageType("error");
      setMatrixMessage("This category has already been added.");
      return;
    }

    if (allocatedSeats + seats > selectedBranch.intake) {
      setMatrixMessageType("error");
      setMatrixMessage(
        "This allocation exceeds the branch's approved intake."
      );
      return;
    }

    const updatedAllocations = [
      ...currentAllocations,
      {
        id: `SEAT-${crypto.randomUUID()}`,
        category,
        seats,
      },
    ];

    setSeatMatrices((previous) => {
      const existing = previous.some(
        (matrix) => matrix.branchId === selectedBranchId
      );

      return existing
        ? previous.map((matrix) =>
            matrix.branchId === selectedBranchId
              ? { ...matrix, allocations: updatedAllocations }
              : matrix
          )
        : [
            ...previous,
            {
              branchId: selectedBranchId,
              allocations: updatedAllocations,
            },
          ];
    });

    setNewCategory("");
    setNewSeatCount("");
    setMatrixMessageType("success");
    setMatrixMessage("Category allocation added successfully.");
  };

  const handleRemoveAllocation = (allocationId: string) => {
    setSeatMatrices((previous) =>
      previous.map((matrix) =>
        matrix.branchId === selectedBranchId
          ? {
              ...matrix,
              allocations: matrix.allocations.filter(
                (allocation) => allocation.id !== allocationId
              ),
            }
          : matrix
      )
    );

    setMatrixMessageType("success");
    setMatrixMessage("Allocation removed.");
  };

  return (
    <div className="admissions-page">
      <div className="admissions-heading">
        <div>
          <div className="admissions-eyebrow">
            INSTITUTIONAL CONFIGURATION
          </div>
          <h1>Admissions</h1>
          <p>
            Configure academic admission cycles, programme branches and
            approved intake capacity.
          </p>
        </div>

        <span className="admissions-demo-label">
          <Info size={14} />
          Demonstration configuration
        </span>
      </div>

      <div className="admissions-stats">
        <div className="admissions-stat-card">
          <div className="admissions-stat-icon blue">
            <CalendarDays size={19} />
          </div>
          <div>
            <span>Admission Cycles</span>
            <strong>{cycles.length}</strong>
            <small>Configured cycles</small>
          </div>
        </div>

        <div className="admissions-stat-card">
          <div className="admissions-stat-icon purple">
            <Building2 size={19} />
          </div>
          <div>
            <span>Programme Branches</span>
            <strong>{branches.length}</strong>
            <small>Demonstration records</small>
          </div>
        </div>

        <div className="admissions-stat-card">
          <div className="admissions-stat-icon green">
            <CheckCircle2 size={19} />
          </div>
          <div>
            <span>Configured Branches</span>
            <strong>{configuredBranches}</strong>
            <small>With intake entered</small>
          </div>
        </div>

        <div className="admissions-stat-card">
          <div className="admissions-stat-icon orange">
            <Users size={19} />
          </div>
          <div>
            <span>Total Approved Intake</span>
            <strong>{totalIntake.toLocaleString()}</strong>
            <small>Across configured branches</small>
          </div>
        </div>
      </div>

      <div className="admissions-info-banner">
        <Info size={17} />
        <div>
          <strong>Configuration data is illustrative</strong>
          <p>
            Branch names and admission cycles shown here are demonstration
            records. Actual institute programmes, sanctioned intake and
            category-wise seat matrices must be confirmed before production
            use.
          </p>
        </div>
      </div>

      <div className="admissions-workspace">
        <div className="admissions-tabs">
          <button
            className={activeTab === "cycles" ? "active" : ""}
            onClick={() => {
              setActiveTab("cycles");
              setSearchTerm("");
            }}
          >
            <CalendarDays size={15} />
            Admission Cycles
          </button>

          <button
            className={activeTab === "branches" ? "active" : ""}
            onClick={() => {
              setActiveTab("branches");
              setSearchTerm("");
            }}
          >
            <Layers3 size={15} />
            Programme Branches
          </button>

          <button
            className={activeTab === "matrix" ? "active" : ""}
            onClick={() => {
              setActiveTab("matrix");
              setSearchTerm("");
              setMatrixMessage("");
            }}
          >
            <Layers3 size={15} />
            Seat Matrix
          </button>
        </div>

        {activeTab !== "matrix" && (
          <div className="admissions-toolbar">
            <div>
              <h2>
                {activeTab === "cycles"
                  ? "Admission Cycle Register"
                  : "Programme Branch Register"}
              </h2>
              <p>
                {activeTab === "cycles"
                  ? "Manage academic admission periods and their status."
                  : "Maintain programme records and their approved intake."}
              </p>
            </div>

            <div className="admissions-toolbar-actions">
              <div className="admissions-search">
                <Search size={15} />
                <input
                  type="text"
                  placeholder={
                    activeTab === "cycles"
                      ? "Search cycles..."
                      : "Search branches..."
                  }
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
              </div>

              <button
                className="admissions-add-button"
                onClick={() =>
                  activeTab === "cycles"
                    ? setShowCycleForm(true)
                    : openBranchForm()
                }
              >
                <Plus size={15} />
                {activeTab === "cycles" ? "New Cycle" : "Add Branch"}
              </button>
            </div>
          </div>
        )}

        {activeTab === "cycles" ? (
          <div className="admissions-table-wrapper">
            <table className="admissions-table">
              <thead>
                <tr>
                  <th>Cycle</th>
                  <th>Academic Year</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Branches</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredCycles.map((cycle) => (
                  <tr key={cycle.id}>
                    <td>
                      <div className="admissions-primary-cell">
                        <strong>{cycle.name}</strong>
                        <small>{cycle.id}</small>
                      </div>
                    </td>
                    <td>{cycle.academicYear}</td>
                    <td>{cycle.startDate}</td>
                    <td>{cycle.endDate}</td>
                    <td>{cycle.branches}</td>
                    <td>
                      <span
                        className={`admissions-status ${cycle.status.toLowerCase()}`}
                      >
                        {cycle.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="admissions-icon-button"
                        title="View cycle details"
                        onClick={() => setSelectedCycle(cycle)}
                      >
                        <Eye size={15} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredCycles.length === 0 && (
                  <tr>
                    <td colSpan={7} className="admissions-empty">
                      No admission cycles found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        ) : activeTab === "branches" ? (
          <div className="admissions-table-wrapper">
            <table className="admissions-table">
              <thead>
                <tr>
                  <th>Branch Code</th>
                  <th>Programme / Branch</th>
                  <th>Level</th>
                  <th>Approved Intake</th>
                  <th>Configuration</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredBranches.map((branch) => (
                  <tr key={branch.id}>
                    <td>
                      <span className="admissions-code">
                        {branch.code}
                      </span>
                    </td>
                    <td>
                      <div className="admissions-primary-cell">
                        <strong>{branch.name}</strong>
                        <small>{branch.id}</small>
                      </div>
                    </td>
                    <td>{branch.degree}</td>
                    <td>
                      {branch.intake === null
                        ? "Not configured"
                        : branch.intake}
                    </td>
                    <td>
                      <span
                        className={`admissions-status ${branch.status.toLowerCase()}`}
                      >
                        {branch.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="admissions-icon-button"
                        title="Configure branch"
                        onClick={() => openBranchForm(branch)}
                      >
                        <Settings2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredBranches.length === 0 && (
                  <tr>
                    <td colSpan={6} className="admissions-empty">
                      No programme branches found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="seat-matrix-panel">
            <div className="seat-matrix-heading">
              <div>
                <h2>Category-wise Seat Matrix</h2>
                <p>
                  Configure category allocations against the approved
                  programme intake.
                </p>
              </div>

              <span className="admissions-status pending">
                Demonstration
              </span>
            </div>

            <div className="seat-matrix-selector">
              <label htmlFor="matrix-branch">
                Select Programme / Branch
              </label>

              <select
                id="matrix-branch"
                value={selectedBranchId}
                onChange={(event) => {
                  setSelectedBranchId(event.target.value);
                  setMatrixMessage("");
                  setNewCategory("");
                  setNewSeatCount("");
                }}
              >
                <option value="">Select a branch</option>

                {branches.map((branch) => (
                  <option key={branch.id} value={branch.id}>
                    {branch.code} - {branch.name}
                  </option>
                ))}
              </select>
            </div>

            {!selectedBranch ? (
              <div className="seat-matrix-empty">
                <Layers3 size={27} />
                <strong>Select a programme branch</strong>
                <p>
                  Choose a branch above to view and configure its category-wise
                  seat allocation.
                </p>
              </div>
            ) : (
              <>
                <div className="seat-matrix-summary">
                  <div>
                    <span>Approved Intake</span>
                    <strong>
                      {selectedBranch.intake === null
                        ? "Not configured"
                        : selectedBranch.intake.toLocaleString()}
                    </strong>
                  </div>

                  <div>
                    <span>Allocated Seats</span>
                    <strong>{allocatedSeats.toLocaleString()}</strong>
                  </div>

                  <div>
                    <span>Remaining Seats</span>
                    <strong>
                      {remainingSeats === null
                        ? "—"
                        : remainingSeats.toLocaleString()}
                    </strong>
                  </div>
                </div>

                {selectedBranch.intake === null ? (
                  <div className="seat-matrix-notice">
                    <Info size={17} />
                    <p>
                      This branch does not have an approved intake figure yet.
                      Configure its intake under Programme Branches before
                      adding category allocations.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="seat-matrix-form">
                      <div>
                        <label htmlFor="seat-category">Category</label>
                        <input
                          id="seat-category"
                          type="text"
                          value={newCategory}
                          onChange={(event) =>
                            setNewCategory(event.target.value)
                          }
                          placeholder="Enter category name"
                        />
                      </div>

                      <div>
                        <label htmlFor="seat-count">Number of Seats</label>
                        <input
                          id="seat-count"
                          type="number"
                          min="0"
                          step="1"
                          value={newSeatCount}
                          onChange={(event) =>
                            setNewSeatCount(event.target.value)
                          }
                          placeholder="Enter seat count"
                        />
                      </div>

                      <button
                        className="admissions-add-button"
                        onClick={handleAddAllocation}
                      >
                        <Plus size={15} />
                        Add Allocation
                      </button>
                    </div>

                    {matrixMessage && (
                      <div
                        className={`seat-matrix-message ${matrixMessageType}`}
                      >
                        <Info size={15} />
                        {matrixMessage}
                      </div>
                    )}

                    <div className="seat-matrix-table-heading">
                      <div>
                        <h3>Seat Allocations</h3>
                        <p>
                          {selectedBranch.code} · {selectedBranch.name}
                        </p>
                      </div>

                      <span>
                        {currentAllocations.length}{" "}
                        {currentAllocations.length === 1
                          ? "category"
                          : "categories"}
                      </span>
                    </div>

                    <div className="admissions-table-wrapper">
                      <table className="admissions-table">
                        <thead>
                          <tr>
                            <th>Category</th>
                            <th>Allocated Seats</th>
                            <th>Action</th>
                          </tr>
                        </thead>

                        <tbody>
                          {currentAllocations.map((allocation) => (
                            <tr key={allocation.id}>
                              <td>
                                <strong>{allocation.category}</strong>
                              </td>
                              <td>{allocation.seats}</td>
                              <td>
                                <button
                                  className="admissions-icon-button"
                                  title="Remove allocation"
                                  onClick={() =>
                                    handleRemoveAllocation(allocation.id)
                                  }
                                >
                                  <Trash2 size={15} />
                                </button>
                              </td>
                            </tr>
                          ))}

                          {currentAllocations.length === 0 && (
                            <tr>
                              <td
                                colSpan={3}
                                className="admissions-empty"
                              >
                                No category allocations have been added.
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>

                    <div className="seat-matrix-capacity">
                      <div>
                        <span>Intake utilisation</span>
                        <strong>
                          {selectedBranch.intake === 0
                            ? "0%"
                            : `${Math.round(
                                (allocatedSeats / selectedBranch.intake) * 100
                              )}%`}
                        </strong>
                      </div>

                      <div className="seat-matrix-progress">
                        <div
                          style={{
                            width:
                              selectedBranch.intake === 0
                                ? "0%"
                                : `${Math.min(
                                    100,
                                    (allocatedSeats /
                                      selectedBranch.intake) *
                                      100
                                  )}%`,
                          }}
                        />
                      </div>

                      <p>
                        {remainingSeats} seats remaining out of{" "}
                        {selectedBranch.intake} approved seats.
                      </p>
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        )}
      </div>

      <div className="admissions-bottom-note">
        <Clock3 size={16} />
        <span>
          Changes made here are held in temporary frontend state. Persistent
          configuration, permissions and audit history will be implemented
          through the backend.
        </span>
      </div>

      {showCycleForm && (
        <div
          className="admissions-modal-backdrop"
          onClick={() => setShowCycleForm(false)}
        >
          <div
            className="admissions-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="admissions-modal-header">
              <div>
                <span>ADMISSION CONFIGURATION</span>
                <h2>Create Admission Cycle</h2>
              </div>

              <button
                className="admissions-close-button"
                onClick={() => setShowCycleForm(false)}
                aria-label="Close"
              >
                <X size={17} />
              </button>
            </div>

            <form onSubmit={handleCreateCycle}>
              <div className="admissions-form-body">
                <label>
                  Cycle Name
                  <input
                    required
                    value={cycleForm.name}
                    onChange={(event) =>
                      setCycleForm({
                        ...cycleForm,
                        name: event.target.value,
                      })
                    }
                    placeholder="e.g. Institute Admission Round"
                  />
                </label>

                <label>
                  Academic Year
                  <input
                    required
                    value={cycleForm.academicYear}
                    onChange={(event) =>
                      setCycleForm({
                        ...cycleForm,
                        academicYear: event.target.value,
                      })
                    }
                    placeholder="e.g. 2027–2028"
                  />
                </label>

                <div className="admissions-form-grid">
                  <label>
                    Start Date
                    <input
                      required
                      type="date"
                      value={cycleForm.startDate}
                      onChange={(event) =>
                        setCycleForm({
                          ...cycleForm,
                          startDate: event.target.value,
                        })
                      }
                    />
                  </label>

                  <label>
                    End Date
                    <input
                      required
                      type="date"
                      value={cycleForm.endDate}
                      onChange={(event) =>
                        setCycleForm({
                          ...cycleForm,
                          endDate: event.target.value,
                        })
                      }
                    />
                  </label>
                </div>
              </div>

              <div className="admissions-modal-footer">
                <button
                  type="button"
                  className="admissions-cancel-button"
                  onClick={() => setShowCycleForm(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="admissions-submit-button"
                >
                  Create Cycle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showBranchForm && (
        <div
          className="admissions-modal-backdrop"
          onClick={() => setShowBranchForm(false)}
        >
          <div
            className="admissions-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="admissions-modal-header">
              <div>
                <span>PROGRAMME CONFIGURATION</span>
                <h2>
                  {editingBranch ? "Edit Branch" : "Add Programme Branch"}
                </h2>
              </div>

              <button
                className="admissions-close-button"
                onClick={() => setShowBranchForm(false)}
                aria-label="Close"
              >
                <X size={17} />
              </button>
            </div>

            <form onSubmit={handleSaveBranch}>
              <div className="admissions-form-body">
                <label>
                  Branch Code
                  <input
                    required
                    value={branchForm.code}
                    onChange={(event) =>
                      setBranchForm({
                        ...branchForm,
                        code: event.target.value,
                      })
                    }
                    placeholder="e.g. CE"
                  />
                </label>

                <label>
                  Programme / Branch Name
                  <input
                    required
                    value={branchForm.name}
                    onChange={(event) =>
                      setBranchForm({
                        ...branchForm,
                        name: event.target.value,
                      })
                    }
                    placeholder="Enter official branch name"
                  />
                </label>

                <label>
                  Programme Level
                  <select
                    value={branchForm.degree}
                    onChange={(event) =>
                      setBranchForm({
                        ...branchForm,
                        degree: event.target.value,
                      })
                    }
                  >
                    <option>Undergraduate</option>
                    <option>Diploma</option>
                    <option>Postgraduate</option>
                  </select>
                </label>

                <label>
                  Approved Intake
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={branchForm.intake}
                    onChange={(event) =>
                      setBranchForm({
                        ...branchForm,
                        intake: event.target.value,
                      })
                    }
                    placeholder="Leave blank until confirmed"
                  />
                  <small>
                    Enter only an institute-confirmed intake figure.
                  </small>
                </label>
              </div>

              <div className="admissions-modal-footer">
                <button
                  type="button"
                  className="admissions-cancel-button"
                  onClick={() => setShowBranchForm(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="admissions-submit-button"
                >
                  Save Branch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedCycle && (
        <div
          className="admissions-modal-backdrop"
          onClick={() => setSelectedCycle(null)}
        >
          <div
            className="admissions-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="admissions-modal-header">
              <div>
                <span>ADMISSION CYCLE DETAILS</span>
                <h2>{selectedCycle.name}</h2>
              </div>

              <button
                className="admissions-close-button"
                onClick={() => setSelectedCycle(null)}
                aria-label="Close"
              >
                <X size={17} />
              </button>
            </div>

            <div className="admissions-detail-body">
              <div>
                <span>Cycle reference</span>
                <strong>{selectedCycle.id}</strong>
              </div>

              <div>
                <span>Academic year</span>
                <strong>{selectedCycle.academicYear}</strong>
              </div>

              <div>
                <span>Start date</span>
                <strong>{selectedCycle.startDate}</strong>
              </div>

              <div>
                <span>End date</span>
                <strong>{selectedCycle.endDate}</strong>
              </div>

              <div>
                <span>Current status</span>
                <strong>{selectedCycle.status}</strong>
              </div>

              <div>
                <span>Configured branches</span>
                <strong>{selectedCycle.branches}</strong>
              </div>
            </div>

            <div className="admissions-modal-footer">
              <button
                className="admissions-cancel-button"
                onClick={() => setSelectedCycle(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

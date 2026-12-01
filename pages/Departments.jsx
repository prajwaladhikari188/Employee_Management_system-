import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  Plus,
  Users,
  Trash2,
  Pencil,
  Eye,
  Search,
  CheckCircle2,
  XCircle,
  LayoutGrid,
  List,
  ArrowUpRight,
} from "lucide-react";
import ConfirmDialog from "../components/Common/ConfirmDialog";
import Modal from "../components/Common/Modal";
import { useEmployees } from "../context/EmployeeContext";
import { useToast } from "../context/ToastContext";
import {
  DEPARTMENTS_STORAGE_KEY,
  getDepartmentMetrics,
  loadDepartments,
} from "../utils/departmentsData";

const emptyForm = {
  name: "",
  manager: "",
  status: "Active",
  description: "",
};

export default function Departments() {
  const { employees } = useEmployees();
  const { showToast } = useToast();

  const [departments, setDepartments] = useState(loadDepartments);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [viewMode, setViewMode] = useState("grid");

  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingDept, setEditingDept] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [formError, setFormError] = useState("");

  const [selectedDeptId, setSelectedDeptId] = useState(null);
  const [deptToDelete, setDeptToDelete] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        DEPARTMENTS_STORAGE_KEY,
        JSON.stringify(departments)
      );
    } catch {
      // Ignore storage write errors.
    }
  }, [departments]);

  const enrichedDepartments = useMemo(() => {
    return departments.map((dept) => {
      const { matchedEmployees, totalCount } = getDepartmentMetrics(
        dept,
        employees
      );
      return {
        ...dept,
        status: dept.status || "Active",
        matchedEmployees,
        totalEmployeesCount: totalCount,
      };
    });
  }, [departments, employees]);

  const filteredDepartments = useMemo(() => {
    const query = search.toLowerCase().trim();
    return enrichedDepartments.filter((dept) => {
      const matchesSearch =
        !query ||
        dept.name.toLowerCase().includes(query) ||
        (dept.manager || "").toLowerCase().includes(query) ||
        (dept.description || "").toLowerCase().includes(query);
      const matchesStatus =
        statusFilter === "All" || dept.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [enrichedDepartments, search, statusFilter]);

  const totalDepartments = enrichedDepartments.length;
  const activeDepartments = enrichedDepartments.filter(
    (d) => d.status === "Active"
  ).length;
  const inactiveDepartments = totalDepartments - activeDepartments;
  const totalDeptEmployees = enrichedDepartments.reduce(
    (sum, d) => sum + d.totalEmployeesCount,
    0
  );

  const selectedDepartment = useMemo(
    () =>
      enrichedDepartments.find((d) => d.id === selectedDeptId) || null,
    [enrichedDepartments, selectedDeptId]
  );

  const openAddModal = () => {
    setEditingDept(null);
    setFormData(emptyForm);
    setFormError("");
    setFormModalOpen(true);
  };

  const openEditModal = (dept) => {
    setEditingDept(dept);
    setFormData({
      name: dept.name || "",
      manager: dept.manager || "",
      status: dept.status || "Active",
      description: dept.description || "",
    });
    setFormError("");
    setFormModalOpen(true);
  };

  const handleSaveDepartment = (e) => {
    e.preventDefault();
    const cleanName = formData.name.trim();
    if (!cleanName) {
      setFormError("Department name is required.");
      return;
    }

    const duplicate = departments.some(
      (d) =>
        d.name.toLowerCase() === cleanName.toLowerCase() &&
        d.id !== editingDept?.id
    );
    if (duplicate) {
      setFormError("A department with this name already exists.");
      return;
    }

    if (editingDept) {
      setDepartments((prev) =>
        prev.map((d) =>
          d.id === editingDept.id
            ? {
                ...d,
                name: cleanName,
                manager: formData.manager.trim() || "Not Assigned",
                status: formData.status,
                description: formData.description.trim(),
              }
            : d
        )
      );
      showToast(`Department "${cleanName}" updated.`, "success");
    } else {
      const newDepartment = {
        id: Date.now(),
        name: cleanName,
        code: cleanName
          .split(/\s+/)
          .slice(0, 3)
          .map((w) => w[0]?.toUpperCase())
          .join(""),
        aliases: [cleanName.toLowerCase()],
        manager: formData.manager.trim() || "Not Assigned",
        status: formData.status,
        seededBaseline: 0,
        description:
          formData.description.trim() ||
          "Organization department managed in EmployeePro.",
      };
      setDepartments((prev) => [newDepartment, ...prev]);
      showToast(`Department "${cleanName}" created.`, "success");
    }

    setFormModalOpen(false);
  };

  const confirmDelete = () => {
    if (!deptToDelete) return;
    const deletedName = deptToDelete.name;
    setDepartments((prev) => prev.filter((d) => d.id !== deptToDelete.id));
    if (selectedDeptId === deptToDelete.id) {
      setSelectedDeptId(null);
    }
    setDeptToDelete(null);
    showToast(`Department "${deletedName}" removed.`, "success");
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Department Management</h1>
          <p>
            Manage departments, assign team leads, monitor status, and track
            employee distribution.
          </p>
        </div>

        <div className="page-header-actions">
          <div className="view-toggle" role="group" aria-label="Department view mode">
            <button
              type="button"
              className={`view-toggle-btn ${viewMode === "grid" ? "active" : ""}`}
              onClick={() => setViewMode("grid")}
              aria-label="Card view"
              title="Card View"
            >
              <LayoutGrid size={17} />
            </button>
            <button
              type="button"
              className={`view-toggle-btn ${viewMode === "table" ? "active" : ""}`}
              onClick={() => setViewMode("table")}
              aria-label="Table view"
              title="Table View"
            >
              <List size={17} />
            </button>
          </div>

          <button type="button" className="primary-btn" onClick={openAddModal}>
            <Plus size={18} /> Add Department
          </button>
        </div>
      </div>

      {/* Department Overview KPIs */}
      <div className="stats-grid">
        <div className="stat-card stat-tone-blue">
          <div className="stat-top">
            <div className="stat-icon">
              <Building2 size={20} />
            </div>
            <span className="stat-change">Overview</span>
          </div>
          <p>Total Departments</p>
          <h2>{totalDepartments}</h2>
        </div>

        <div className="stat-card stat-tone-green">
          <div className="stat-top">
            <div className="stat-icon">
              <CheckCircle2 size={20} />
            </div>
            <span className="stat-change">Operational</span>
          </div>
          <p>Active Departments</p>
          <h2>{activeDepartments}</h2>
        </div>

        <div className="stat-card stat-tone-red">
          <div className="stat-top">
            <div className="stat-icon">
              <XCircle size={20} />
            </div>
            <span className="stat-change">Paused</span>
          </div>
          <p>Inactive Departments</p>
          <h2>{inactiveDepartments}</h2>
        </div>

        <div className="stat-card stat-tone-navy">
          <div className="stat-top">
            <div className="stat-icon">
              <Users size={20} />
            </div>
            <span className="stat-change">Auto-Synced</span>
          </div>
          <p>Total Employees</p>
          <h2>{totalDeptEmployees}</h2>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <section className="content-card">
        <div className="toolbar">
          <h2>Department List ({filteredDepartments.length})</h2>
          <div className="toolbar-controls">
            <select
              aria-label="Filter departments by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="attendance-filter-select"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <div className="search-box">
              <Search size={17} />
              <input
                type="search"
                placeholder="Search department or lead..."
                aria-label="Search departments"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        {filteredDepartments.length === 0 ? (
          <div className="empty-table-cell">
            No departments match your search criteria.
          </div>
        ) : viewMode === "grid" ? (
          <div className="department-grid">
            {filteredDepartments.map((department) => (
              <article
                className="content-card department-card department-card-elevated"
                key={department.id}
              >
                <div className="stat-top">
                  <div className="stat-icon">
                    <Building2 size={21} />
                  </div>
                  <span
                    className={`status ${
                      department.status === "Active" ? "active" : "danger"
                    }`}
                  >
                    {department.status}
                  </span>
                </div>

                <div>
                  <h2>{department.name}</h2>
                  <p className="dept-lead-line">
                    Lead: <strong>{department.manager}</strong>
                  </p>
                  {department.description && (
                    <p className="dept-desc-line">{department.description}</p>
                  )}
                </div>

                <div className="department-footer">
                  <span className="dept-count-badge">
                    <Users size={15} /> {department.totalEmployeesCount}{" "}
                    Employees
                  </span>

                  <div className="action-buttons">
                    <button
                      type="button"
                      onClick={() => setSelectedDeptId(department.id)}
                      title="View Details"
                      aria-label={`View ${department.name} details`}
                    >
                      <Eye size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditModal(department)}
                      title="Edit Department"
                      aria-label={`Edit ${department.name}`}
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeptToDelete(department)}
                      title="Delete Department"
                      aria-label={`Delete ${department.name}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>S.N.</th>
                  <th>Department Name</th>
                  <th>Department Lead</th>
                  <th>Total Employees</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDepartments.map((department, index) => (
                  <tr key={department.id}>
                    <td>{index + 1}</td>
                    <td>
                      <strong>{department.name}</strong>
                      {department.description && (
                        <small>{department.description}</small>
                      )}
                    </td>
                    <td>{department.manager}</td>
                    <td>
                      <strong>{department.totalEmployeesCount}</strong>
                    </td>
                    <td>
                      <span
                        className={`status ${
                          department.status === "Active" ? "active" : "danger"
                        }`}
                      >
                        {department.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          type="button"
                          onClick={() => setSelectedDeptId(department.id)}
                          title="View Details"
                          aria-label={`View ${department.name}`}
                        >
                          <Eye size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditModal(department)}
                          title="Edit"
                          aria-label={`Edit ${department.name}`}
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeptToDelete(department)}
                          title="Delete"
                          aria-label={`Delete ${department.name}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Add / Edit Department Modal */}
      <Modal
        isOpen={formModalOpen}
        onClose={() => setFormModalOpen(false)}
        title={editingDept ? "Edit Department" : "Add New Department"}
        size="medium"
      >
        <form onSubmit={handleSaveDepartment} className="leave-request-form">
          {formError && (
            <div className="leave-form-error" role="alert">
              {formError}
            </div>
          )}

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="dept-name">Department Name *</label>
              <input
                id="dept-name"
                value={formData.name}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, name: e.target.value }));
                  setFormError("");
                }}
                placeholder="e.g. Product Engineering"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="dept-manager">Department Lead</label>
              <input
                id="dept-manager"
                list="dept-lead-options"
                value={formData.manager}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, manager: e.target.value }))
                }
                placeholder="Select or enter lead name"
              />
              <datalist id="dept-lead-options">
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.name} />
                ))}
              </datalist>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="dept-status">Department Status</label>
            <select
              id="dept-status"
              value={formData.status}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, status: e.target.value }))
              }
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="dept-desc">Description</label>
            <textarea
              id="dept-desc"
              rows="3"
              value={formData.description}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  description: e.target.value,
                }))
              }
              placeholder="Brief overview of department responsibilities..."
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="secondary-btn"
              onClick={() => setFormModalOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="primary-btn">
              {editingDept ? "Save Changes" : "Create Department"}
            </button>
          </div>
        </form>
      </Modal>

      {/* View Department Details Modal */}
      <Modal
        isOpen={Boolean(selectedDepartment)}
        onClose={() => setSelectedDeptId(null)}
        title={selectedDepartment?.name || "Department Details"}
        size="large"
      >
        {selectedDepartment && (
          <div className="dept-details-modal">
            <div className="dept-details-summary">
              <div>
                <span>Department Lead</span>
                <strong>{selectedDepartment.manager}</strong>
              </div>
              <div>
                <span>Total Employees</span>
                <strong>{selectedDepartment.totalEmployeesCount}</strong>
              </div>
              <div>
                <span>Status</span>
                <span
                  className={`status ${
                    selectedDepartment.status === "Active" ? "active" : "danger"
                  }`}
                >
                  {selectedDepartment.status}
                </span>
              </div>
            </div>

            {selectedDepartment.description && (
              <p className="dept-details-desc">
                {selectedDepartment.description}
              </p>
            )}

            <div className="dept-roster-header">
              <h3>
                Directory Members Linked ({selectedDepartment.matchedEmployees.length})
              </h3>
              <Link to="/employees/add" className="section-link">
                Add Employee <ArrowUpRight size={14} />
              </Link>
            </div>

            {selectedDepartment.matchedEmployees.length === 0 ? (
              <p className="text-muted">
                No individual employee profiles are currently linked to this
                department in the directory. Add an employee and assign them to{" "}
                <strong>{selectedDepartment.name}</strong> to manage profiles
                here.
              </p>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Employee</th>
                      <th>ID</th>
                      <th>Position</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedDepartment.matchedEmployees.map((emp) => (
                      <tr key={emp.id}>
                        <td>
                          <Link
                            to={`/employees/${emp.id}`}
                            className="table-emp-link"
                          >
                            <strong>{emp.name}</strong>
                            <small>{emp.email}</small>
                          </Link>
                        </td>
                        <td>{emp.employeeId || emp.id}</td>
                        <td>{emp.position}</td>
                        <td>
                          <span
                            className={`status ${
                              emp.status === "Active"
                                ? "active"
                                : emp.status === "On Leave"
                                ? "pending"
                                : "danger"
                            }`}
                          >
                            {emp.status || "Active"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="form-actions">
              <button
                type="button"
                className="secondary-btn"
                onClick={() => {
                  const dept = selectedDepartment;
                  setSelectedDeptId(null);
                  openEditModal(dept);
                }}
              >
                <Pencil size={15} /> Edit Department
              </button>
              <button
                type="button"
                className="primary-btn"
                onClick={() => setSelectedDeptId(null)}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deptToDelete)}
        onClose={() => setDeptToDelete(null)}
        onConfirm={confirmDelete}
        title="Delete Department"
        message={`Are you sure you want to delete ${
          deptToDelete?.name || "this department"
        }?`}
        confirmText="Delete"
      />
    </div>
  );
}

import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  Eye,
  Pencil,
  Trash2,
  LayoutGrid,
  List,
  ArrowUpDown,
} from "lucide-react";
import { useEmployees } from "../../context/EmployeeContext";
import { useToast } from "../../context/ToastContext";
import ConfirmDialog from "../../components/Common/ConfirmDialog";

export default function Employees() {
  const {
    employees,
    filteredEmployees,
    searchTerm,
    setSearchTerm,
    deleteEmployee,
  } = useEmployees();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [viewMode, setViewMode] = useState("table");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("name-asc");
  const [employeeToDelete, setEmployeeToDelete] = useState(null);

  const departments = useMemo(() => {
    const unique = new Set(
      employees.map((emp) => emp.department).filter(Boolean)
    );
    return ["All", ...Array.from(unique).sort()];
  }, [employees]);

  const visibleEmployees = useMemo(() => {
    const list = filteredEmployees.filter((emp) => {
      const matchesDept =
        departmentFilter === "All" || emp.department === departmentFilter;
      const matchesStatus =
        statusFilter === "All" || (emp.status || "Active") === statusFilter;
      return matchesDept && matchesStatus;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "name-asc") return (a.name || "").localeCompare(b.name || "");
      if (sortBy === "name-desc") return (b.name || "").localeCompare(a.name || "");
      if (sortBy === "newest") {
        return new Date(b.joiningDate || 0) - new Date(a.joiningDate || 0);
      }
      if (sortBy === "salary-desc") {
        return (Number(b.salary) || 0) - (Number(a.salary) || 0);
      }
      return 0;
    });
  }, [filteredEmployees, departmentFilter, statusFilter, sortBy]);

  const handleConfirmDelete = () => {
    if (employeeToDelete) {
      const name = employeeToDelete.name;
      deleteEmployee(employeeToDelete.id);
      setEmployeeToDelete(null);
      showToast(`${name} removed from directory.`, "success");
    }
  };

  const renderAvatar = (emp) => {
    if (emp.avatar) {
      return (
        <img
          src={emp.avatar}
          alt={emp.name}
          className="emp-avatar-img"
        />
      );
    }
    const initials = (emp.name || "E")
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("");
    return <span className="emp-avatar-fallback">{initials}</span>;
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Employee Directory</h1>
          <p>
            Search, filter, sort, and manage employee records across all
            departments.
          </p>
        </div>

        <div className="page-header-actions">
          <div className="view-toggle" role="group" aria-label="View mode">
            <button
              type="button"
              className={`view-toggle-btn ${viewMode === "table" ? "active" : ""}`}
              onClick={() => setViewMode("table")}
              aria-label="Table view"
              title="Table View"
            >
              <List size={17} />
            </button>
            <button
              type="button"
              className={`view-toggle-btn ${viewMode === "grid" ? "active" : ""}`}
              onClick={() => setViewMode("grid")}
              aria-label="Card view"
              title="Card View"
            >
              <LayoutGrid size={17} />
            </button>
          </div>

          <Link to="/employees/add" className="primary-btn">
            <Plus size={18} /> Add Employee
          </Link>
        </div>
      </div>

      <div className="content-card">
        <div className="toolbar directory-toolbar">
          <h2>All Employees ({visibleEmployees.length})</h2>

          <div className="toolbar-controls directory-controls">
            <div className="search-box">
              <Search size={17} />
              <input
                type="search"
                placeholder="Search name, ID, email..."
                aria-label="Search employees"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <select
              aria-label="Filter by department"
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
            >
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept === "All" ? "All Departments" : dept}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by employment status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="On Leave">On Leave</option>
              <option value="Inactive">Inactive</option>
            </select>

            <div className="sort-select-wrap">
              <ArrowUpDown size={15} />
              <select
                aria-label="Sort employees"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name-asc">Name (A–Z)</option>
                <option value="name-desc">Name (Z–A)</option>
                <option value="newest">Newest Joined</option>
                <option value="salary-desc">Highest Salary</option>
              </select>
            </div>
          </div>
        </div>

        {viewMode === "table" ? (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Employee ID</th>
                  <th>Department</th>
                  <th>Position</th>
                  <th>Joining Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {visibleEmployees.map((emp) => (
                  <tr key={emp.id}>
                    <td>
                      <div className="emp-cell">
                        {renderAvatar(emp)}
                        <div>
                          <Link
                            to={`/employees/${emp.id}`}
                            className="table-emp-link"
                          >
                            <strong>{emp.name}</strong>
                          </Link>
                          <small>{emp.email}</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="emp-id-chip">
                        {emp.employeeId || `EMP-${emp.id}`}
                      </span>
                    </td>
                    <td>{emp.department}</td>
                    <td>{emp.position}</td>
                    <td>{emp.joiningDate || "N/A"}</td>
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
                    <td>
                      <div className="action-buttons">
                        <Link
                          to={`/employees/${emp.id}`}
                          title="View Details"
                          aria-label={`View ${emp.name}`}
                        >
                          <Eye size={16} />
                        </Link>
                        <Link
                          to={`/employees/add?id=${emp.id}`}
                          title="Edit"
                          aria-label={`Edit ${emp.name}`}
                        >
                          <Pencil size={16} />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setEmployeeToDelete(emp)}
                          title="Delete"
                          aria-label={`Delete ${emp.name}`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {visibleEmployees.length === 0 && (
                  <tr>
                    <td colSpan="7" className="empty-table-cell">
                      No matching employees found. Try clearing your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="directory-cards-grid">
            {visibleEmployees.map((emp) => (
              <article className="directory-card" key={emp.id}>
                <div className="directory-card-top">
                  <div className="emp-cell">
                    {renderAvatar(emp)}
                    <div>
                      <h3>{emp.name}</h3>
                      <p>{emp.position}</p>
                    </div>
                  </div>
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
                </div>

                <div className="directory-card-meta">
                  <div>
                    <span>Employee ID</span>
                    <strong>{emp.employeeId || `EMP-${emp.id}`}</strong>
                  </div>
                  <div>
                    <span>Department</span>
                    <strong>{emp.department}</strong>
                  </div>
                  <div>
                    <span>Email</span>
                    <strong>{emp.email}</strong>
                  </div>
                  <div>
                    <span>Phone</span>
                    <strong>{emp.phone || "N/A"}</strong>
                  </div>
                </div>

                <div className="directory-card-actions">
                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={() => navigate(`/employees/${emp.id}`)}
                  >
                    <Eye size={15} /> Profile
                  </button>
                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={() => navigate(`/employees/add?id=${emp.id}`)}
                  >
                    <Pencil size={15} /> Edit
                  </button>
                  <button
                    type="button"
                    className="danger-outline-btn"
                    onClick={() => setEmployeeToDelete(emp)}
                    aria-label={`Delete ${emp.name}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </article>
            ))}

            {visibleEmployees.length === 0 && (
              <div className="empty-table-cell">
                No matching employees found.
              </div>
            )}
          </div>
        )}
      </div>

      <ConfirmDialog
        isOpen={Boolean(employeeToDelete)}
        onClose={() => setEmployeeToDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Employee"
        message={`Are you sure you want to delete ${
          employeeToDelete?.name || "this employee"
        }? This action cannot be undone.`}
        confirmText="Delete"
      />
    </div>
  );
}

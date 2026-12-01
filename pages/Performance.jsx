import { useEffect, useState } from "react";
import { Award, TrendingUp, Target, Plus, Search } from "lucide-react";
import Modal from "../components/Common/Modal";
import { useEmployees } from "../context/EmployeeContext";
import { useToast } from "../context/ToastContext";

const initialReviews = [
  { id: 1, name: "Aarav Sharma", department: "IT", cycle: "Q4 2026", score: 4.8, goals: 95, status: "Completed" },
  { id: 2, name: "Sita Thapa", department: "HR", cycle: "Q4 2026", score: 4.7, goals: 92, status: "Completed" },
  { id: 3, name: "Priya Karki", department: "Design", cycle: "Q4 2026", score: 4.5, goals: 88, status: "Completed" },
  { id: 4, name: "Bikash Gurung", department: "IT", cycle: "Q4 2026", score: 4.6, goals: 90, status: "In Review" },
  { id: 5, name: "Rohan Adhikari", department: "Finance", cycle: "Q4 2026", score: 4.1, goals: 82, status: "Pending" },
];

export default function Performance() {
  const { employees } = useEmployees();
  const { showToast } = useToast();

  const [reviews, setReviews] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("ems_performance") || "null");
      return Array.isArray(saved) && saved.length > 0 ? saved : initialReviews;
    } catch {
      return initialReviews;
    }
  });

  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    department: "IT",
    cycle: "Q4 2026",
    score: "4.5",
    goals: "90",
    status: "Completed",
  });

  useEffect(() => {
    try {
      localStorage.setItem("ems_performance", JSON.stringify(reviews));
    } catch {
      // Ignore storage write errors.
    }
  }, [reviews]);

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    const newReview = {
      id: Date.now(),
      name: form.name.trim(),
      department: form.department,
      cycle: form.cycle,
      score: Math.min(5, Math.max(1, Number(form.score) || 4)),
      goals: Math.min(100, Math.max(0, Number(form.goals) || 85)),
      status: form.status,
    };

    setReviews((prev) => [newReview, ...prev]);
    setModalOpen(false);
    setForm({
      name: "",
      department: "IT",
      cycle: "Q4 2026",
      score: "4.5",
      goals: "90",
      status: "Completed",
    });
    showToast(`Performance review saved for ${newReview.name}.`, "success");
  };

  const filtered = reviews.filter((r) => {
    const q = search.toLowerCase().trim();
    return (
      !q ||
      r.name.toLowerCase().includes(q) ||
      r.department.toLowerCase().includes(q)
    );
  });

  const avgScore = reviews.length
    ? (
        reviews.reduce((sum, r) => sum + Number(r.score || 0), 0) / reviews.length
      ).toFixed(1)
    : "0.0";

  const avgGoals = reviews.length
    ? Math.round(
        reviews.reduce((sum, r) => sum + Number(r.goals || 0), 0) / reviews.length
      )
    : 0;

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Performance Management</h1>
          <p>Track quarterly employee appraisals, ratings, and OKR goals.</p>
        </div>
        <button
          type="button"
          className="primary-btn"
          onClick={() => setModalOpen(true)}
        >
          <Plus size={18} /> Add Appraisal
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon"><Award size={20} /></div>
            <span className="stat-change">Out of 5.0</span>
          </div>
          <p>Average Rating</p>
          <h2>{avgScore}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon"><Target size={20} /></div>
            <span className="stat-change">OKR Rate</span>
          </div>
          <p>Avg Goal Attainment</p>
          <h2>{avgGoals}%</h2>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon"><TrendingUp size={20} /></div>
            <span className="stat-change">Q4 2026</span>
          </div>
          <p>Completed Appraisals</p>
          <h2>{reviews.filter((r) => r.status === "Completed").length}</h2>
        </div>
      </div>

      <section className="content-card">
        <div className="toolbar">
          <h2>Employee Appraisals ({filtered.length})</h2>
          <div className="search-box">
            <Search size={17} />
            <input
              type="search"
              placeholder="Search employee or department..."
              aria-label="Search performance reviews"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Review Cycle</th>
                <th>Rating</th>
                <th>OKR Progress</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td><strong>{item.name}</strong></td>
                  <td>{item.department}</td>
                  <td>{item.cycle}</td>
                  <td><strong>{Number(item.score).toFixed(1)} / 5.0</strong></td>
                  <td>
                    <div className="perf-progress-cell">
                      <div className="dept-bar-track">
                        <div
                          className="dept-bar-fill"
                          style={{ width: `${item.goals}%` }}
                        />
                      </div>
                      <span>{item.goals}%</span>
                    </div>
                  </td>
                  <td>
                    <span
                      className={`status ${
                        item.status === "Completed"
                          ? "active"
                          : item.status === "In Review"
                          ? "pending"
                          : "danger"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add Employee Appraisal"
        size="medium"
      >
        <form onSubmit={handleSubmitReview} className="leave-request-form">
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="perf-emp">Employee Name *</label>
              <input
                id="perf-emp"
                list="perf-employee-options"
                value={form.name}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder="Select or enter employee"
                required
              />
              <datalist id="perf-employee-options">
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.name} />
                ))}
              </datalist>
            </div>

            <div className="form-group">
              <label htmlFor="perf-dept">Department</label>
              <select
                id="perf-dept"
                value={form.department}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, department: e.target.value }))
                }
              >
                <option value="IT">IT</option>
                <option value="HR">HR</option>
                <option value="Finance">Finance</option>
                <option value="Design">Design</option>
                <option value="Marketing">Marketing</option>
                <option value="Sales">Sales</option>
                <option value="Operations">Operations</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="perf-score">Score (1.0 – 5.0)</label>
              <input
                id="perf-score"
                type="number"
                min="1"
                max="5"
                step="0.1"
                value={form.score}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, score: e.target.value }))
                }
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="perf-goals">OKR Attainment (%)</label>
              <input
                id="perf-goals"
                type="number"
                min="0"
                max="100"
                value={form.goals}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, goals: e.target.value }))
                }
                required
              />
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="secondary-btn"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="primary-btn">
              Save Appraisal
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

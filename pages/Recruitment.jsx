import { useEffect, useState } from "react";
import { Briefcase, Plus, Search, Users, CalendarCheck, CheckCircle2 } from "lucide-react";
import Modal from "../components/Common/Modal";
import { useToast } from "../context/ToastContext";

const initialJobs = [
  { id: 1, title: "Senior React Engineer", department: "IT", type: "Full-Time", applicants: 18, status: "Open" },
  { id: 2, title: "HR Business Partner", department: "HR", type: "Full-Time", applicants: 11, status: "Open" },
  { id: 3, title: "Product Designer", department: "Design", type: "Hybrid", applicants: 14, status: "Open" },
];

const initialCandidates = [
  { id: 101, name: "Kritika Dahal", role: "Senior React Engineer", department: "IT", experience: "5 yrs", stage: "Interview", appliedDate: "2026-11-24" },
  { id: 102, name: "Niraj Panta", role: "HR Business Partner", department: "HR", experience: "4 yrs", stage: "Offer", appliedDate: "2026-11-21" },
  { id: 103, name: "Aayush Pokhrel", role: "Product Designer", department: "Design", experience: "3 yrs", stage: "Screening", appliedDate: "2026-11-27" },
  { id: 104, name: "Swostika K.C.", role: "Senior React Engineer", department: "IT", experience: "6 yrs", stage: "Hired", appliedDate: "2026-11-15" },
  { id: 105, name: "Pratiksha Lama", role: "Product Designer", department: "Design", experience: "2 yrs", stage: "Applied", appliedDate: "2026-11-29" },
];

const STAGES = ["Applied", "Screening", "Interview", "Offer", "Hired"];

export default function Recruitment() {
  const { showToast } = useToast();

  const [jobs, setJobs] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("ems_jobs") || "null");
      return Array.isArray(saved) && saved.length > 0 ? saved : initialJobs;
    } catch {
      return initialJobs;
    }
  });

  const [candidates, setCandidates] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("ems_candidates") || "null");
      return Array.isArray(saved) && saved.length > 0 ? saved : initialCandidates;
    } catch {
      return initialCandidates;
    }
  });

  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState("All");
  const [jobModalOpen, setJobModalOpen] = useState(false);
  const [jobForm, setJobForm] = useState({
    title: "",
    department: "IT",
    type: "Full-Time",
  });

  useEffect(() => {
    try {
      localStorage.setItem("ems_jobs", JSON.stringify(jobs));
      localStorage.setItem("ems_candidates", JSON.stringify(candidates));
    } catch {
      // Ignore storage write errors.
    }
  }, [jobs, candidates]);

  const updateStage = (id, stage) => {
    setCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, stage } : c))
    );
    showToast(`Candidate moved to ${stage} stage.`, "success");
  };

  const handleCreateJob = (e) => {
    e.preventDefault();
    if (!jobForm.title.trim()) return;

    const newJob = {
      id: Date.now(),
      title: jobForm.title.trim(),
      department: jobForm.department,
      type: jobForm.type,
      applicants: 0,
      status: "Open",
    };

    setJobs((prev) => [newJob, ...prev]);
    setJobForm({ title: "", department: "IT", type: "Full-Time" });
    setJobModalOpen(false);
    showToast(`Job requisition "${newJob.title}" published.`, "success");
  };

  const filteredCandidates = candidates.filter((c) => {
    const q = search.toLowerCase().trim();
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.role.toLowerCase().includes(q) ||
      c.department.toLowerCase().includes(q);
    const matchesStage = stageFilter === "All" || c.stage === stageFilter;
    return matchesSearch && matchesStage;
  });

  const totalApplicants = jobs.reduce((sum, j) => sum + (j.applicants || 0), 0);

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Recruitment &amp; Hiring</h1>
          <p>Manage open job requisitions and track candidate pipelines.</p>
        </div>
        <button
          type="button"
          className="primary-btn"
          onClick={() => setJobModalOpen(true)}
        >
          <Plus size={18} /> Post New Job
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon"><Briefcase size={20} /></div>
            <span className="stat-change">Active</span>
          </div>
          <p>Open Positions</p>
          <h2>{jobs.length}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon"><Users size={20} /></div>
            <span className="stat-change">Pipeline</span>
          </div>
          <p>Total Applicants</p>
          <h2>{totalApplicants}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon"><CalendarCheck size={20} /></div>
            <span className="stat-change">This Week</span>
          </div>
          <p>In Interview</p>
          <h2>{candidates.filter((c) => c.stage === "Interview").length}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon"><CheckCircle2 size={20} /></div>
            <span className="stat-change">Completed</span>
          </div>
          <p>Offers &amp; Hired</p>
          <h2>
            {
              candidates.filter(
                (c) => c.stage === "Offer" || c.stage === "Hired"
              ).length
            }
          </h2>
        </div>
      </div>

      <div className="department-grid">
        {jobs.map((job) => (
          <div className="content-card department-card" key={job.id}>
            <div className="stat-top">
              <div className="stat-icon"><Briefcase size={20} /></div>
              <span className="status active">{job.status}</span>
            </div>
            <h2>{job.title}</h2>
            <p>
              {job.department} • {job.type}
            </p>
            <div className="department-footer">
              <span><Users size={16} /> {job.applicants} Applicants</span>
              <span className="emp-id-chip">Requisition</span>
            </div>
          </div>
        ))}
      </div>

      <section className="content-card">
        <div className="toolbar">
          <h2>Candidate Pipeline ({filteredCandidates.length})</h2>
          <div className="toolbar-controls">
            <select
              aria-label="Filter candidates by stage"
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
            >
              <option value="All">All Stages</option>
              {STAGES.map((stage) => (
                <option key={stage} value={stage}>
                  {stage}
                </option>
              ))}
            </select>

            <div className="search-box">
              <Search size={17} />
              <input
                type="search"
                placeholder="Search candidate or role..."
                aria-label="Search candidates"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Applied Role</th>
                <th>Department</th>
                <th>Experience</th>
                <th>Stage</th>
                <th>Move Stage</th>
              </tr>
            </thead>
            <tbody>
              {filteredCandidates.map((c) => (
                <tr key={c.id}>
                  <td>
                    <strong>{c.name}</strong>
                    <small>Applied {c.appliedDate}</small>
                  </td>
                  <td>{c.role}</td>
                  <td>{c.department}</td>
                  <td>{c.experience}</td>
                  <td>
                    <span
                      className={`status ${
                        c.stage === "Hired" || c.stage === "Offer"
                          ? "active"
                          : "pending"
                      }`}
                    >
                      {c.stage}
                    </span>
                  </td>
                  <td>
                    <select
                      aria-label={`Stage for ${c.name}`}
                      value={c.stage}
                      onChange={(e) => updateStage(c.id, e.target.value)}
                    >
                      {STAGES.map((stage) => (
                        <option key={stage} value={stage}>
                          {stage}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Modal
        isOpen={jobModalOpen}
        onClose={() => setJobModalOpen(false)}
        title="Post New Job Requisition"
        size="small"
      >
        <form onSubmit={handleCreateJob} className="leave-request-form">
          <div className="form-group">
            <label htmlFor="job-title">Role Title *</label>
            <input
              id="job-title"
              value={jobForm.title}
              onChange={(e) =>
                setJobForm((prev) => ({ ...prev, title: e.target.value }))
              }
              placeholder="e.g. Backend Node.js Developer"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="job-dept">Department</label>
            <select
              id="job-dept"
              value={jobForm.department}
              onChange={(e) =>
                setJobForm((prev) => ({ ...prev, department: e.target.value }))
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
            <label htmlFor="job-type">Work Type</label>
            <select
              id="job-type"
              value={jobForm.type}
              onChange={(e) =>
                setJobForm((prev) => ({ ...prev, type: e.target.value }))
              }
            >
              <option value="Full-Time">Full-Time</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Remote">Remote</option>
              <option value="Contract">Contract</option>
            </select>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="secondary-btn"
              onClick={() => setJobModalOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="primary-btn">
              Publish Job
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

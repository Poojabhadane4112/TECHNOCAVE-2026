import {
  BookOpen,
  TrendingUp,
  Award,
  Plus,
  ArrowLeft,
} from "lucide-react";

import "./Academics.css";

function Academics() {
  const semesters = [
    {
      semester: "Semester 1",
      sgpa: "8.1",
      subjects: 6,
      status: "Completed",
    },
    {
      semester: "Semester 2",
      sgpa: "8.4",
      subjects: 6,
      status: "Completed",
    },
    {
      semester: "Semester 3",
      sgpa: "8.7",
      subjects: 7,
      status: "Completed",
    },
    {
      semester: "Semester 4",
      sgpa: "8.9",
      subjects: 7,
      status: "Current",
    },
  ];

  return (
    <div className="academics-page">
      {/* Header */}
      <div className="academics-header">
        <div className="academics-header-left">
          <button className="back-button">
            <ArrowLeft size={18} />
          </button>

          <div className="academics-icon">
            <BookOpen size={28} />
          </div>

          <div>
            <p className="page-label">STUDENT ACADEMICS</p>
            <h1>Academic Performance</h1>
            <p>
              Track your semester performance and academic progress.
            </p>
          </div>
        </div>

        <button className="add-semester-button">
          <Plus size={18} />
          Add Semester
        </button>
      </div>

      {/* Summary Cards */}
      <div className="academic-summary">
        <div className="academic-summary-card">
          <div className="summary-icon">
            <TrendingUp size={21} />
          </div>
          <div>
            <span>Current CGPA</span>
            <strong>8.9</strong>
          </div>
        </div>

        <div className="academic-summary-card">
          <div className="summary-icon">
            <BookOpen size={21} />
          </div>
          <div>
            <span>Semesters Completed</span>
            <strong>4</strong>
          </div>
        </div>

        <div className="academic-summary-card">
          <div className="summary-icon">
            <Award size={21} />
          </div>
          <div>
            <span>Academic Score</span>
            <strong>82%</strong>
          </div>
        </div>
      </div>

      {/* Semester Performance */}
      <section className="academic-card">
        <div className="section-heading">
          <div>
            <h2>Semester Performance</h2>
            <p>
              Your semester-wise academic performance.
            </p>
          </div>
        </div>

        <div className="semester-list">
          {semesters.map((semester) => (
            <div
              className="semester-row"
              key={semester.semester}
            >
              <div className="semester-name">
                <div className="semester-number">
                  {semester.semester.split(" ")[1]}
                </div>

                <div>
                  <strong>{semester.semester}</strong>
                  <span>
                    {semester.subjects} subjects
                  </span>
                </div>
              </div>

              <div className="semester-score">
                <span>SGPA</span>
                <strong>{semester.sgpa}</strong>
              </div>

              <div
                className={`semester-status ${
                  semester.status === "Current"
                    ? "current"
                    : ""
                }`}
              >
                {semester.status}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Academic Strengths */}
      <section className="academic-card">
        <div className="section-heading">
          <div>
            <h2>Academic Strengths</h2>
            <p>
              Subjects and areas where you perform well.
            </p>
          </div>
        </div>

        <div className="strength-tags">
          <span>Data Structures</span>
          <span>Java</span>
          <span>Database Management</span>
          <span>Web Development</span>
        </div>
      </section>

      {/* Bottom Note */}
      <div className="academic-note">
        <BookOpen size={18} />
        <div>
          <strong>Why does this matter?</strong>
          <p>
            Your academic performance contributes to your
            overall competency analysis and placement
            readiness score.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Academics;
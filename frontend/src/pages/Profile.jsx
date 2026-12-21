import { useState } from "react";
import {
  GraduationCap,
  BookOpen,
  Building2,
  CalendarDays,
  Award,
  Save,
  ArrowLeft,
} from "lucide-react";

import "./Profile.css";

function Profile() {
  const [academicData, setAcademicData] = useState({
    college: "",
    degree: "",
    branch: "",
    year: "",
    semester: "",
    cgpa: "",
    tenthPercentage: "",
    twelfthPercentage: "",
    backlogs: "",
    attendance: "",
    strengths: "",
    achievements: "",
  });

  const [saved, setSaved] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setAcademicData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSaved(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log("Academic Information:", academicData);

    setSaved(true);
  };

  return (
    <div className="profile-page">

      {/* Page Header */}

      <div className="profile-header">

        <div className="profile-header-content">

          <div className="profile-icon">
            <GraduationCap size={28} />
          </div>

          <div>
            <p className="profile-label">
              STUDENT PROFILE
            </p>

            <h1>Academic Information</h1>

            <p>
              Tell us about your academic journey so we
              can understand your educational background.
            </p>
          </div>

        </div>


        <div className="profile-progress">

          <span>Profile Completion</span>

          <strong>20%</strong>

          <div className="profile-progress-bg">
            <div
              className="profile-progress-fill"
              style={{ width: "20%" }}
            />
          </div>

        </div>

      </div>


      {/* Academic Form */}

      <form
        className="academic-form"
        onSubmit={handleSubmit}
      >

        {/* Education Details */}

        <section className="form-card">

          <div className="form-section-heading">

            <div className="form-section-icon">
              <Building2 size={21} />
            </div>

            <div>
              <h2>Education Details</h2>

              <p>
                Enter your current college and course information.
              </p>
            </div>

          </div>


          <div className="form-grid">

            <div className="form-group full-width">

              <label htmlFor="college">
                College / Institute
                <span>*</span>
              </label>

              <input
                id="college"
                name="college"
                type="text"
                placeholder="Enter your college or institute"
                value={academicData.college}
                onChange={handleChange}
                required
              />

            </div>


            <div className="form-group">

              <label htmlFor="degree">
                Degree / Course
                <span>*</span>
              </label>

              <select
                id="degree"
                name="degree"
                value={academicData.degree}
                onChange={handleChange}
                required
              >

                <option value="">
                  Select your degree
                </option>

                <option value="B.Tech">
                  B.Tech
                </option>

                <option value="B.E">
                  B.E
                </option>

                <option value="BCA">
                  BCA
                </option>

                <option value="B.Sc">
                  B.Sc
                </option>

                <option value="BBA">
                  BBA
                </option>

                <option value="MCA">
                  MCA
                </option>

                <option value="M.Tech">
                  M.Tech
                </option>

                <option value="Other">
                  Other
                </option>

              </select>

            </div>


            <div className="form-group">

              <label htmlFor="branch">
                Branch / Specialization
                <span>*</span>
              </label>

              <input
                id="branch"
                name="branch"
                type="text"
                placeholder="e.g. Computer Science"
                value={academicData.branch}
                onChange={handleChange}
                required
              />

            </div>


            <div className="form-group">

              <label htmlFor="year">
                Current Year
                <span>*</span>
              </label>

              <select
                id="year"
                name="year"
                value={academicData.year}
                onChange={handleChange}
                required
              >

                <option value="">
                  Select year
                </option>

                <option value="1">
                  1st Year
                </option>

                <option value="2">
                  2nd Year
                </option>

                <option value="3">
                  3rd Year
                </option>

                <option value="4">
                  4th Year
                </option>

                <option value="Postgraduate">
                  Postgraduate
                </option>

              </select>

            </div>


            <div className="form-group">

              <label htmlFor="semester">
                Current Semester
                <span>*</span>
              </label>

              <select
                id="semester"
                name="semester"
                value={academicData.semester}
                onChange={handleChange}
                required
              >

                <option value="">
                  Select semester
                </option>

                {[1, 2, 3, 4, 5, 6, 7, 8].map(
                  (semester) => (
                    <option
                      key={semester}
                      value={semester}
                    >
                      Semester {semester}
                    </option>
                  )
                )}

              </select>

            </div>

          </div>

        </section>


        {/* Academic Performance */}

        <section className="form-card">

          <div className="form-section-heading">

            <div className="form-section-icon">
              <BookOpen size={21} />
            </div>

            <div>

              <h2>Academic Performance</h2>

              <p>
                Add your academic scores and performance details.
              </p>

            </div>

          </div>


          <div className="form-grid">

            <div className="form-group">

              <label htmlFor="cgpa">
                Current CGPA
                <span>*</span>
              </label>

              <input
                id="cgpa"
                name="cgpa"
                type="number"
                min="0"
                max="10"
                step="0.01"
                placeholder="e.g. 8.25"
                value={academicData.cgpa}
                onChange={handleChange}
                required
              />

              <small>
                Enter your CGPA out of 10.
              </small>

            </div>


            <div className="form-group">

              <label htmlFor="tenthPercentage">
                10th Percentage
              </label>

              <input
                id="tenthPercentage"
                name="tenthPercentage"
                type="number"
                min="0"
                max="100"
                step="0.01"
                placeholder="e.g. 87.50"
                value={academicData.tenthPercentage}
                onChange={handleChange}
              />

              <small>
                Enter percentage obtained in 10th.
              </small>

            </div>


            <div className="form-group">

              <label htmlFor="twelfthPercentage">
                12th / Diploma Percentage
              </label>

              <input
                id="twelfthPercentage"
                name="twelfthPercentage"
                type="number"
                min="0"
                max="100"
                step="0.01"
                placeholder="e.g. 82.40"
                value={academicData.twelfthPercentage}
                onChange={handleChange}
              />

            </div>


            <div className="form-group">

              <label htmlFor="backlogs">
                Current Backlogs
                <span>*</span>
              </label>

              <input
                id="backlogs"
                name="backlogs"
                type="number"
                min="0"
                placeholder="e.g. 0"
                value={academicData.backlogs}
                onChange={handleChange}
                required
              />

            </div>


            <div className="form-group">

              <label htmlFor="attendance">
                Average Attendance %
              </label>

              <input
                id="attendance"
                name="attendance"
                type="number"
                min="0"
                max="100"
                step="0.01"
                placeholder="e.g. 85"
                value={academicData.attendance}
                onChange={handleChange}
              />

            </div>

          </div>

        </section>


        {/* Academic Strengths */}

        <section className="form-card">

          <div className="form-section-heading">

            <div className="form-section-icon">
              <Award size={21} />
            </div>

            <div>

              <h2>Academic Strengths</h2>

              <p>
                Tell us about the areas where you perform well.
              </p>

            </div>

          </div>


          <div className="form-grid">

            <div className="form-group full-width">

              <label htmlFor="strengths">
                Subjects / Areas of Strength
              </label>

              <textarea
                id="strengths"
                name="strengths"
                rows="4"
                placeholder="e.g. Data Structures, Java, Database Management, Mathematics..."
                value={academicData.strengths}
                onChange={handleChange}
              />

            </div>


            <div className="form-group full-width">

              <label htmlFor="achievements">
                Academic Achievements
              </label>

              <textarea
                id="achievements"
                name="achievements"
                rows="4"
                placeholder="Mention academic awards, scholarships, rank, academic competitions, etc."
                value={academicData.achievements}
                onChange={handleChange}
              />

            </div>

          </div>

        </section>


        {/* Form Actions */}

        <div className="form-actions">

          {saved && (
            <div className="save-message">
              ✓ Academic information saved
            </div>
          )}

          <button
            type="button"
            className="cancel-button"
          >
            <ArrowLeft size={17} />
            Back
          </button>

          <button
            type="submit"
            className="save-button"
          >
            <Save size={17} />
            Save Academic Information
          </button>

        </div>

      </form>

    </div>
  );
}

export default Profile;
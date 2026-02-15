import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import "../styles/student.css";

function StudentDashboard() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <DashboardLayout role="Student">
      <h2>Upload Placement Documents</h2>

      {submitted && (
        <div className="success-message">
          Documents submitted successfully!
        </div>
      )}

      <div className="upload-card">
        <label>Internship Offer Letter</label>
        <input type="file" />

        <label>Medical Clearance Certificate</label>
        <input type="file" />

        <label>Identity Proof</label>
        <input type="file" />

        <button className="submit-btn" onClick={handleSubmit}>
          Submit Documents
        </button>
      </div>
    </DashboardLayout>
  );
}

export default StudentDashboard;




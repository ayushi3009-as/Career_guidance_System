import { useState } from "react";
import resumeTips from "../data/resumeTips";
import "./ResumeTips.css";

function ResumeTips() {
  const [career, setCareer] = useState("");
  const [tips, setTips] = useState([]);

  const handleChange = (e) => {
    const selected = e.target.value;
    setCareer(selected);
    setTips(resumeTips[selected] || []);
  };

  return (
    <div className="resume-tips-container">
      <h2>Resume Tips</h2>
      <p>Select a career to get customized resume bullet points.</p>

      <select value={career} onChange={handleChange}>
        <option value="">-- Select Career --</option>
        {Object.keys(resumeTips).map((careerName, index) => (
          <option key={index} value={careerName}>
            {careerName}
          </option>
        ))}
      </select>

      {tips.length > 0 && (
        <div className="tips-output">
          <h3>Resume Tips for {career}:</h3>
          <ul>
            {tips.map((tip, index) => (
              <li key={index}>✅ {tip}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default ResumeTips;

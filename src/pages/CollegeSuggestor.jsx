import { useState } from "react";
import careers from "../data/careers";
import "./CollegeSuggestor.css";

function CollegeSuggestor() {
  const [selectedCareer, setSelectedCareer] = useState("");
  const [collegeList, setCollegeList] = useState([]);

  const handleChange = (e) => {
    const careerTitle = e.target.value;
    setSelectedCareer(careerTitle);

    const matchedCareer = careers.find((c) => c.title === careerTitle);
    setCollegeList(matchedCareer?.colleges || []);
  };

  return (
    <div className="college-suggestor-container">
      <h2>🎓 College Suggestion Engine</h2>
      <p>Select a career to see top colleges in India for that field.</p>

      <select value={selectedCareer} onChange={handleChange}>
        <option value="">-- Select Career --</option>
        {careers.map((career) => (
          <option key={career.id} value={career.title}>
            {career.title}
          </option>
        ))}
      </select>

      {collegeList.length > 0 && (
        <div className="college-results">
          <h3>Top Colleges for {selectedCareer}:</h3>
          <ul>
            {collegeList.map((college, index) => (
              <li key={index}>🎓 {college}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default CollegeSuggestor;

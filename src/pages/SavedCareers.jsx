import { useEffect, useState } from 'react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import './SavedCareers.css';

function SavedCareers() {
  const [saved, setSaved] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('savedCareers')) || [];
    setSaved(data);
  }, []);

  const clearSaved = () => {
    localStorage.removeItem('savedCareers');
    setSaved([]);
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text('Saved Career Report', 14, 20);

    const tableData = saved.map((c) => [
      c.title,
      c.category,
      c.skills.join(', '),
      c.salary || 'N/A',
      c.education || 'N/A'
    ]);

    doc.autoTable({
      head: [['Title', 'Category', 'Skills', 'Salary', 'Education']],
      body: tableData,
      startY: 30
    });

    doc.save('career_report.pdf');
  };

  return (
    <div className="saved-container">
      <h2>Your Saved Career Paths</h2>

      <div className="btn-group">
        {saved.length > 0 && (
          <>
            <button className="pdf-btn" onClick={exportPDF}>Export as PDF</button>
            <button className="clear-btn" onClick={clearSaved}>Clear All</button>
          </>
        )}
      </div>

      {saved.length === 0 ? (
        <p>No saved careers yet. Start exploring!</p>
      ) : (
        <div className="saved-list">
          {saved.map((c) => (
            <div key={c.id} className="saved-card">
              <h3>{c.title}</h3>
              <p>{c.description}</p>
              <strong>Skills:</strong> {c.skills.join(', ')}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SavedCareers;

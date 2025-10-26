import calendarData from "../data/careerCalendar";
import "./CareerCalendar.css";

function CareerCalendar() {
  return (
    <div className="calendar-container">
      <h2>📆 Career Calendar 2025</h2>
      <p>Stay up to date with important exams, admissions, and internship openings.</p>
      
      <div className="calendar-list">
        {calendarData.map((event) => (
          <div className="calendar-card" key={event.id}>
            <h3>{event.title}</h3>
            <p className="date">📅 {event.date}</p>
            <p className="type">{event.type}</p>
            <p className="description">{event.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CareerCalendar;

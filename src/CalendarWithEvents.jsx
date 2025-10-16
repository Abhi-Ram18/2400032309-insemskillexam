import React, { useState } from "react";
import "./CalendarWithEvents.css";

const CalendarWithEvents = () => {
  const [selectedDate, setSelectedDate] = useState(null);

  // Predefined events for specific dates
  const events = {
    "2025-10-10": ["Team meeting", "Project discussion"],
    "2025-10-16": ["Exam preparation", "Library visit"],
    "2025-10-20": ["Hackathon", "Presentation submission"],
  };

  // Get current month details
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Helper function to format date (YYYY-MM-DD)
  const formatDate = (day) => {
    const d = String(day).padStart(2, "0");
    const m = String(month + 1).padStart(2, "0");
    return `${year}-${m}-${d}`;
  };

  const handleDateClick = (day) => {
    setSelectedDate(formatDate(day));
  };

  return (
    <div className="calendar-container">
      <h2>📅 Interactive Calendar with Events</h2>
      <div className="calendar-grid">
        {[...Array(daysInMonth)].map((_, i) => {
          const day = i + 1;
          const dateKey = formatDate(day);
          const isSelected = selectedDate === dateKey;

          return (
            <div
              key={day}
              className={`calendar-day ${isSelected ? "selected" : ""}`}
              onClick={() => handleDateClick(day)}
            >
              {day}
            </div>
          );
        })}
      </div>

      {selectedDate && (
        <div className="event-section">
          <h3>Events on {selectedDate}</h3>
          {events[selectedDate] ? (
            <ul>
              {events[selectedDate].map((event, index) => (
                <li key={index}>{event}</li>
              ))}
            </ul>
          ) : (
            <p>No events for this date.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default CalendarWithEvents;

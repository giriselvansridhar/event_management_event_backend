import { useNavigate } from "react-router-dom";
import "./EventCard.css";

function EventCard({ event, isAdmin, onDelete }) {
  const navigate = useNavigate();

  return (
    <div
      className="event-card"
      onClick={() => navigate(`/event/${event.id}`)}
    >
      <div className="event-image-wrapper">
        <img
          src={event.imageUrl}
          alt={event.name}
          className="event-image"
        />

        <div className="event-date-badge">
          {event.date}
        </div>
      </div>

      <div className="event-content">
        <h3 className="event-title">{event.name}</h3>

        <p className="event-desc">
          {event.description}
        </p>

        <div className="event-footer">
          <span className="event-venue">📍 {event.venue}</span>

          {isAdmin && (
            <div
              className="event-actions"
              onClick={(e) => e.stopPropagation()}
            >

              <button
                className="delete"
                onClick={() => onDelete(event.id)}
              >
                🗑 Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default EventCard;

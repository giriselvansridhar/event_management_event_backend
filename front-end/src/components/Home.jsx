import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getEvents, deleteEvent } from "../services/api";
import EventCard from "./EventCard";
import "./Home.css";

function Home() {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();

  const isAdmin = localStorage.getItem("isAdmin") === "true";

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    const data = await getEvents();
    setEvents(data);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this event?")) return;
    await deleteEvent(id);
    setEvents(events.filter((e) => e.id !== id));
  };

  return (
    <div className="home-page">
      <div className="home-header">
        <div>
          <h1 className="home-title"> Live Events</h1>
          <p className="home-subtitle">
            Discover what’s happening around you
          </p>
        </div>

        {isAdmin && (
          <button
            className="add-btn"
            onClick={() => navigate("/add-event")}
          >
            ➕ Add Event
          </button>
        )}
      </div>

      {events.length === 0 ? (
        <div className="empty-state">No events available</div>
      ) : (
        <div className="events-grid">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              isAdmin={isAdmin}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;

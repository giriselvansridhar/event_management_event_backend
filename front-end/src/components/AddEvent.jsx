import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddEvent.css";

function AddEvent() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const uploadImage = async (file) => {
    if (!file) return;

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "srm_events");

    try {
      const res = await fetch(
        "https://api.cloudinary.com/v1_1/dtvpi232g/image/upload",
        {
          method: "POST",
          body: formData
        }
      );

      const data = await res.json();
      setImageUrl(data.secure_url);
    } catch {
      alert("Image upload failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8080/events", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-ADMIN": "true"
        },
        body: JSON.stringify({
          name: title,
          description,
          date,
          venue: location,
          imageUrl
        })
      });

      if (!res.ok) throw new Error();

      alert("Event saved successfully 🎉");
      navigate("/");
    } catch {
      alert("Error saving event");
    }
  };

  return (
    <div className="add-event-page">
      <div className="add-event-card">

        {/* BACK BUTTON */}
        <button
          className="back-btn"
          onClick={() => navigate("/")}
        >
          ← Back
        </button>

        <h2>🎟 Add New Event</h2>

        <input
          type="text"
          placeholder="Event Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Event Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          type="text"
          placeholder="Venue"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <label className="upload-box">
          📸 Upload Poster
          <input
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => uploadImage(e.target.files[0])}
          />
        </label>

        {loading && <p className="loading">Uploading image...</p>}

        {imageUrl && (
          <img src={imageUrl} alt="preview" className="preview-image" />
        )}

        <button onClick={handleSubmit} className="save-btn">
          Save Event
        </button>
      </div>
    </div>
  );
}

export default AddEvent;

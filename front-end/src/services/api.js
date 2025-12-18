const BASE_URL = "http://localhost:8080/events";

const adminHeader = () => ({
  "Content-Type": "application/json",
  "X-ADMIN": localStorage.getItem("isAdmin"),
});

export const getEvents = async () => {
  const res = await fetch(BASE_URL);
  return res.json();
};

export const addEvent = async (event) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: adminHeader(),
    body: JSON.stringify(event),
  });
  return res.json();
};

export const deleteEvent = async (id) => {
  await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
    headers: adminHeader(),
  });
};

export const updateEvent = async (id, event) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: adminHeader(),
    body: JSON.stringify(event),
  });
  return res.json();
};

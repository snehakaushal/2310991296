import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [studentId, setStudentId] = useState(1);
  const [message, setMessage] = useState("");
  const [notifications, setNotifications] = useState([]);

  const createNotification = async () => {
    await axios.post("http://localhost:5000/api/notifications", {
      studentId,
      message
    });
    alert("Notification created");
    setMessage("");
  };

  const fetchNotifications = async () => {
    const res = await axios.get(
      `http://localhost:5000/api/students/${studentId}/notifications`
    );
    setNotifications(res.data.notifications);
  };

  const markRead = async (id) => {
    await axios.patch(`http://localhost:5000/api/notifications/${id}/read`);
    fetchNotifications();
  };

  return (
    <div className="container">
      <h1>Campus Notification System</h1>

      <input
        type="number"
        value={studentId}
        onChange={(e) => setStudentId(e.target.value)}
        placeholder="Student ID"
      />

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Enter notification message"
      />

      <button onClick={createNotification}>Create Notification</button>
      <button onClick={fetchNotifications}>Fetch Notifications</button>

      <div className="list">
        {notifications.map((n) => (
          <div className="card" key={n.id}>
            <p>{n.message}</p>
            <p>Status: {n.is_read ? "Read" : "Unread"}</p>
            {!n.is_read && (
              <button onClick={() => markRead(n.id)}>Mark Read</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
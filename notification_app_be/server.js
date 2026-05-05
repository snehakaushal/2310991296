const express = require("express");
const cors = require("cors");
require("dotenv").config();

const Log = require("../logging_middleware/logger");

const app = express();
app.use(cors());
app.use(express.json());

 
let notifications = [];

 
app.get("/", (req, res) => {
  res.send("Backend is running");
});
app.post("/api/notifications", async (req, res) => {
  try {
    const data = req.body;

    if (!data.studentId || !data.message) {
      await Log("backend", "error", "handler", "Invalid input");
      return res.status(400).json({ error: "Invalid data" });
    }

    const newNotification = {
      id: Date.now(),
      ...data,
      is_read: false,
      created_at: new Date()
    };

    notifications.push(newNotification);

    await Log("backend", "info", "controller", "Notification created");

    res.json({
      success: true,
      notificationId: newNotification.id
    });

  } catch (err) {
    await Log("backend", "fatal", "handler", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

 
app.get("/api/students/:id/notifications", async (req, res) => {
  try {
    const id = req.params.id;

    const result = notifications.filter(n => n.studentId == id);

    await Log("backend", "info", "service", "Fetched notifications");

    res.json({
      success: true,
      notifications: result
    });

  } catch (err) {
    await Log("backend", "error", "handler", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

 
app.patch("/api/notifications/:id/read", async (req, res) => {
  try {
    const id = req.params.id;

    notifications = notifications.map(n => {
      if (n.id == id) {
        n.is_read = true;
      }
      return n;
    });

    await Log("backend", "info", "controller", "Marked as read");

    res.json({ success: true });

  } catch (err) {
    await Log("backend", "error", "handler", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

 
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
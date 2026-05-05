# Campus Notification System Design

## Stage 1: API Design

Create Notification  
POST /api/notifications  
Body:
{
  "studentId": 1042,
  "type": "Placement",
  "title": "Placement Update",
  "message": "New company hiring",
  "priority": "high"
}
Response:
{
  "success": true,
  "notificationId": "n101"
}

Fetch Notifications  
GET /api/students/{studentId}/notifications  
Response:
{
  "success": true,
  "notifications": []
}

Mark as Read  
PATCH /api/notifications/{id}/read  
Response:
{
  "success": true
}

Real-time  
Use Server-Sent Events (SSE) to push notifications from server to frontend.

---

## Stage 2: Database Design

Tables:

students:
id, name, email, created_at

notifications:
id, student_id, notification_type, message, is_read, created_at

Problem:
Large data makes queries slow

Solution (Index):
CREATE INDEX idx_notifications
ON notifications(student_id, is_read, created_at);

Basic Query:
SELECT *
FROM notifications
WHERE student_id = 1042
ORDER BY created_at DESC
LIMIT 20;

---

## Stage 3: Optimization

Optimized Query:
SELECT *
FROM notifications
WHERE student_id = 1042
AND is_read = false
ORDER BY created_at DESC
LIMIT 20 OFFSET 0;

Index:
CREATE INDEX idx_fast_fetch
ON notifications(student_id, is_read, created_at DESC);

Scaling:
Use pagination, indexing, caching, and message queues like Kafka or RabbitMQ.
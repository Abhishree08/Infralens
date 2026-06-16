const express = require("express");
const router = express.Router();

const {
  getNotifications,
  unreadCount,
  markAsRead
} = require("../controllers/notification.controller");

router.get("/", getNotifications);

router.get(
  "/unread-count",
  unreadCount
);

router.put(
  "/:id/read",
  markAsRead
);

module.exports = router;
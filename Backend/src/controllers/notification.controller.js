const Notification = require("../models/notification.model");

async function getNotifications(req, res) {
  try {
    const notifications = await Notification.find()
      .sort({ createdAt: -1 });

    res.status(200).json({
      notifications
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
}



async function unreadCount(req, res) {
  try {
    const count = await Notification.countDocuments({
      isRead: false
    });

    res.status(200).json({
      count
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
}



async function markAsRead(req, res) {
  try {
    const { id } = req.params;

    const notification =
      await Notification.findByIdAndUpdate(
        id,
        { isRead: true },
        { new: true }
      );

    if (!notification) {
      return res.status(404).json({
        message: "Notification not found"
      });
    }

    res.status(200).json({
      message: "Notification marked as read",
      notification
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
}


module.exports = {
  getNotifications,
  unreadCount,
  markAsRead
};
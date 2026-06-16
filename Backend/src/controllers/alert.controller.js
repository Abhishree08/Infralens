const AlertModel = require("../models/alert.model");
const Notification = require("../models/notification.model");

// 1. CREATE ALERT (Automatically admin ki city me register hoga)
async function createAlert(req, res) {
  try {
    const { title, description } = req.body;

    const alert = await AlertModel.create({
      title,
      description,
      city: req.user.city, // 👈 YAHAN BADLA: Alert me city save karwa rahe hain
      createdBy: req.user.id,
    });

    await Notification.create({
      type: "alert",
      title: "New Alert",
      message: alert.title,
      alertId: alert._id
    });

    res.status(201).json({
      message: "Alert created",
      alert,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
}

// 2. GET ALERTS (Sirf login user ki city ke filters aayenge)
async function getAlerts(req, res) {
  try {
    if (!req.user || !req.user.city) {
        return res.status(401).json({
            message: "Unauthorized: User city nahi mili."
        });
    }

    // 👈 YAHAN BADLA: find() ke andar { city: req.user.city } pass kiya hai!
    const alerts = await AlertModel.find({ city: req.user.city })
      .sort({ createdAt: -1 });

    res.status(200).json({
      alerts
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
}

async function getAlertById(req, res) {
  try {
    const { id } = req.params;
    const alert = await AlertModel.findById(id);

    if (!alert) {
      return res.status(404).json({
        message: "Alert not found"
      });
    }

    res.status(200).json({
      alert
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
}

const deleteAlert = async (req, res) => {
  try {
    await AlertModel.findByIdAndDelete(req.params.id);
    res.json({
      message: "Alert deleted",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createAlert, getAlerts, getAlertById, deleteAlert };
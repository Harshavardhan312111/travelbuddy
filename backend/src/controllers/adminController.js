const User = require('../models/User');
const Trip = require('../models/Trip');
const Message = require('../models/Message');
const Notification = require('../models/Notification');
const Analytics = require('../models/Analytics');
const { saveDailyAnalytics } = require('./analyticsController');

exports.getAdminDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalTrips = await Trip.countDocuments();
    const totalMessages = await Message.countDocuments();
    const totalNotifications = await Notification.countDocuments();
    
    const recentUsers = await User.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name email createdAt verified');
    
    const recentTrips = await Trip.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('creatorId', 'name');
    
    const recentMessages = await Message.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('senderId', 'name')
      .populate('receiverId', 'name');
    
    res.json({
      stats: {
        totalUsers,
        totalTrips,
        totalMessages,
        totalNotifications
      },
      recentUsers,
      recentTrips,
      recentMessages
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, role, verified } = req.query;
    
    let query = {};
    
    if (search) {
      query = {
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } }
        ]
      };
    }
    
    if (role) {
      query.role = role;
    }
    
    if (verified !== undefined) {
      query.verified = verified === 'true';
    }
    
    const users = await User.find(query)
      .select('-password')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });
    
    const total = await User.countDocuments(query);
    
    res.json({
      users,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllTrips = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, status } = req.query;
    
    let query = {};
    
    if (search) {
      query = {
        $or: [
          { destination: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } }
        ]
      };
    }
    
    if (status) {
      query.status = status;
    }
    
    const trips = await Trip.find(query)
      .populate('creatorId', 'name')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });
    
    const total = await Trip.countDocuments(query);
    
    res.json({
      trips,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllMessages = async (req, res) => {
  try {
    const { page = 1, limit = 10, search } = req.query;
    
    let query = {};
    
    if (search) {
      query = {
        text: { $regex: search, $options: 'i' }
      };
    }
    
    const messages = await Message.find(query)
      .populate('senderId', 'name')
      .populate('receiverId', 'name')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });
    
    const total = await Message.countDocuments(query);
    
    res.json({
      messages,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAnalyticsData = async (req, res) => {
  try {
    const { type = 'system', days = 30 } = req.query;
    
    switch (type) {
      case 'system':
        return await exports.getSystemAnalytics(req, res);
      case 'user':
        return await exports.getUserAnalytics(req, res);
      case 'trip':
        return await exports.getTripAnalytics(req, res);
      case 'message':
        return await exports.getMessageAnalytics(req, res);
      default:
        return res.status(400).json({ message: 'Invalid analytics type' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSystemAnalytics = async (req, res) => {
  try {
    const analytics = await Analytics.findOne().sort({ createdAt: -1 });
    
    if (!analytics) {
      return res.json({ message: 'No analytics data available' });
    }
    
    res.json(analytics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUserAnalytics = async (req, res) => {
  try {
    const { days = 30 } = req.query;
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));
    
    const userActivity = await User.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt" }
          },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);
    
    res.json(userActivity);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getTripAnalytics = async (req, res) => {
  try {
    const { days = 30 } = req.query;
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));
    
    const tripActivity = await Trip.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt" }
          },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);
    
    res.json(tripActivity);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMessageAnalytics = async (req, res) => {
  try {
    const { days = 30 } = req.query;
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));
    
    const messageActivity = await Message.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt" }
          },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);
    
    res.json(messageActivity);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.generateDailyReport = async (req, res) => {
  try {
    const analytics = await saveDailyAnalytics();
    res.json({ message: 'Daily analytics generated', analytics });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    
    const user = await User.findByIdAndDelete(id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    await Trip.deleteMany({ creatorId: id });
    await Message.deleteMany({ $or: [{ senderId: id }, { receiverId: id }] });
    await Notification.deleteMany({ userId: id });
    
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteTrip = async (req, res) => {
  try {
    const { id } = req.params;
    
    const trip = await Trip.findByIdAndDelete(id);
    
    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }
    
    res.json({ message: 'Trip deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteMessage = async (req, res) => {
  try {
    const { id } = req.params;
    
    const message = await Message.findByIdAndDelete(id);
    
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }
    
    res.json({ message: 'Message deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

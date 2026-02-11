const User = require('../models/User');
const Trip = require('../models/Trip');
const Message = require('../models/Message');
const Notification = require('../models/Notification');
const Analytics = require('../models/Analytics');

// Get system analytics
exports.getSystemAnalytics = async (req, res) => {
  try {
    // Get user statistics
    const totalUsers = await User.countDocuments();
    const totalActiveUsers = await User.countDocuments({ verified: true });
    
    // Get trip statistics
    const totalTrips = await Trip.countDocuments();
    const activeTrips = await Trip.countDocuments({ status: 'active' });
    
    // Get message statistics
    const totalMessages = await Message.countDocuments();
    const totalMatches = await Notification.countDocuments({ type: 'match' });
    
    // Get recent analytics data
    const recentAnalytics = await Analytics.findOne().sort({ createdAt: -1 });
    
    // Prepare response
    const analytics = {
      totalUsers,
      totalActiveUsers,
      totalTrips,
      activeTrips,
      totalMessages,
      totalMatches,
      ...recentAnalytics?.metrics
    };
    
    res.json(analytics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user activity analytics
exports.getUserActivityAnalytics = async (req, res) => {
  try {
    const { days = 30 } = req.query;
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));
    
    // Get user activity by date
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

// Get trip analytics
exports.getTripAnalytics = async (req, res) => {
  try {
    // Get trips by destination
    const tripsByDestination = await Trip.aggregate([
      {
        $group: {
          _id: "$destination",
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);
    
    // Get trips by status
    const tripsByStatus = await Trip.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 }
        }
      }
    ]);
    
    // Get trips by travel style
    const tripsByStyle = await Trip.aggregate([
      {
        $unwind: "$style"
      },
      {
        $group: {
          _id: "$style",
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);
    
    res.json({
      tripsByDestination,
      tripsByStatus,
      tripsByStyle
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get message analytics
exports.getMessageAnalytics = async (req, res) => {
  try {
    const { days = 30 } = req.query;
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));
    
    // Get messages by date
    const messagesByDate = await Message.aggregate([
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
    
    res.json(messagesByDate);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Save daily analytics
exports.saveDailyAnalytics = async () => {
  try {
    // Get current counts
    const totalUsers = await User.countDocuments();
    const totalTrips = await Trip.countDocuments();
    const activeTrips = await Trip.countDocuments({ status: 'active' });
    const totalMessages = await Message.countDocuments();
    const totalMatches = await Notification.countDocuments({ type: 'match' });
    
    // Get trip destinations for analytics
    const tripsByDestination = await Trip.aggregate([
      {
        $group: {
          _id: "$destination",
          count: { $sum: 1 }
        }
      }
    ]);
    
    // Convert to map for storage
    const destinationMap = {};
    tripsByDestination.forEach(item => {
      destinationMap[item._id] = item.count;
    });
    
    // Create new analytics record
    const analytics = new Analytics({
      metrics: {
        totalUsers,
        totalTrips,
        activeTrips,
        totalMessages,
        totalMatches,
        tripDestinations: destinationMap
      }
    });
    
    await analytics.save();
    
    return analytics;
  } catch (error) {
    console.error('Error saving analytics:', error);
    throw error;
  }
};

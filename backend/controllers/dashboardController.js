const Incident = require('../models/Incident');
const Responder = require('../models/Responder');
const Vehicle = require('../models/Vehicle');
const User = require('../models/User');

exports.getDashboardStats = async (req, res) => {
  try {
    
    const activeIncidents = await Incident.countDocuments({
      status: { $ne: 'Resolved' },
    });

    
    const availableUnits = await Responder.countDocuments({
      status: { $in: ['Available', 'On Duty'] },
    });

    
    const pendingReports = await Incident.countDocuments({
      status: 'Received',
    });

    
    const recentIncidents = await Incident.find({
      status: { $ne: 'Received' },
      createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }, 
    }).select('createdAt updatedAt');

    let avgResponseTime = 0;
    if (recentIncidents.length > 0) {
      const totalTime = recentIncidents.reduce((sum, incident) => {
        const responseTime =
          (new Date(incident.updatedAt) - new Date(incident.createdAt)) /
          (1000 * 60); 
        return sum + responseTime;
      }, 0);
      avgResponseTime = Math.round(totalTime / recentIncidents.length);
    }

    
    const recentIncidentsList = await Incident.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .select('type location status createdAt priority description');

    
    const urgentIncidents = await Incident.find({
      priority: 'High',
      status: 'Received',
    })
      .sort({ createdAt: -1 })
      .limit(5)
      .select('type location createdAt description');

    
    const totalUsers = await User.countDocuments();
    const totalResponders = await Responder.countDocuments();
    const totalVehicles = await Vehicle.countDocuments();

    
    const departments = ['Police', 'Fire', 'Medical', 'Coast Guard'];
    const departmentStats = {};

    await Promise.all(
      departments.map(async (dept) => {
        departmentStats[dept] = await Responder.countDocuments({
          department: dept,
        });
      })
    );

    
    const availableVehicles = await Vehicle.countDocuments({
      status: 'Available',
    });

    res.json({
      stats: {
        totalIncidents: await Incident.countDocuments(),
        activeIncidents,
        totalUsers,
        totalResponders,
        totalVehicles,
        availableVehicles,
        availableUnits,
        pendingReports,
        avgResponseTime: avgResponseTime > 0 ? `${avgResponseTime}m` : '0m',
      },
      departmentStats,
      recentIncidents: recentIncidentsList,
      urgentIncidents,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSystemAlerts = async (req, res) => {
  try {
    const alerts = [];

    
    const recentCount = await Incident.countDocuments({
      createdAt: { $gte: new Date(Date.now() - 60 * 60 * 1000) }, 
    });

    if (recentCount > 10) {
      alerts.push({
        type: 'warning',
        title: 'High Call Volume',
        message: `${recentCount} incidents reported in the last hour.`,
      });
    }

    
    const totalUnits = await Responder.countDocuments();
    const availableUnits = await Responder.countDocuments({
      status: { $in: ['Available', 'On Duty'] },
    });

    if (totalUnits > 0 && availableUnits / totalUnits < 0.3) {
      alerts.push({
        type: 'critical',
        title: 'Low Unit Availability',
        message: `Only ${availableUnits} of ${totalUnits} units available.`,
      });
    }

    
    const unassignedUrgent = await Incident.countDocuments({
      priority: 'High',
      status: 'Received',
    });

    if (unassignedUrgent > 0) {
      alerts.push({
        type: 'urgent',
        title: 'Unassigned Urgent Incidents',
        message: `${unassignedUrgent} high-priority incidents awaiting dispatch.`,
      });
    }

    res.json({ alerts });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

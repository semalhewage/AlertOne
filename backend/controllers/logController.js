const Log = require('../models/Log');


exports.create = async (req, res) => {
  try {
    const log = await Log.create(req.body);
    res.status(201).json(log);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


exports.getAll = async (req, res) => {
  try {
    const { 
      severity, 
      action, 
      search, 
      limit = 100, 
      page = 1,
      startDate,
      endDate 
    } = req.query;

    
    const filter = {};
    
    if (severity && severity !== 'All') {
      filter.severity = severity;
    }
    
    if (action) {
      filter.action = action;
    }

    if (search) {
      filter.$or = [
        { details: { $regex: search, $options: 'i' } },
        { user: { $regex: search, $options: 'i' } },
        { action: { $regex: search, $options: 'i' } }
      ];
    }

    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) {
        filter.createdAt.$gte = new Date(startDate);
      }
      if (endDate) {
        filter.createdAt.$lte = new Date(endDate);
      }
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [logs, total] = await Promise.all([
      Log.find(filter)
        .sort({ createdAt: -1 })
        .limit(parseInt(limit))
        .skip(skip),
      Log.countDocuments(filter)
    ]);

    res.json({
      logs,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getById = async (req, res) => {
  try {
    if (!req.params.id) {
      return res.status(400).json({ message: 'Log ID required' });
    }
    const log = await Log.findById(req.params.id);
    if (!log) {
      return res.status(404).json({ message: 'Log not found' });
    }
    res.json(log);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getStats = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [
      totalLogs,
      todayLogs,
      criticalCount,
      warningCount,
      bySeverity,
      byAction
    ] = await Promise.all([
      Log.countDocuments(),
      Log.countDocuments({ createdAt: { $gte: today } }),
      Log.countDocuments({ severity: 'Critical' }),
      Log.countDocuments({ severity: 'Warning' }),
      Log.aggregate([
        { $group: { _id: '$severity', count: { $sum: 1 } } }
      ]),
      Log.aggregate([
        { $group: { _id: '$action', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 10 }
      ])
    ]);

    res.json({
      totalLogs,
      todayLogs,
      criticalCount,
      warningCount,
      bySeverity: bySeverity.reduce((acc, item) => {
        acc[item._id] = item.count;
        return acc;
      }, {}),
      topActions: byAction
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.createLog = async (logData) => {
  try {
    const log = await Log.create(logData);
    return log;
  } catch (error) {
    return null;
  }
};


exports.exportCSV = async (req, res) => {
  try {
    const { startDate, endDate, severity } = req.query;
    
    const filter = {};
    if (severity && severity !== 'All') {
      filter.severity = severity;
    }
    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate);
    }

    const logs = await Log.find(filter).sort({ createdAt: -1 }).limit(1000);

    
    const headers = ['ID', 'Timestamp', 'Severity', 'User', 'Action', 'Details', 'Target'];
    const rows = logs.map(log => [
      log._id.toString(),
      log.createdAt.toISOString(),
      log.severity,
      log.user || '',
      log.action,
      `"${(log.details || '').replace(/"/g, '""')}"`,
      log.targetEntity || ''
    ]);

    const csv = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=system_logs.csv');
    res.send(csv);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

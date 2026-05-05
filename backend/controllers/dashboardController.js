const db = require("../config/db");

exports.getDashboardData = (req, res) => {
  const queries = {
    total: "SELECT COUNT(*) as count FROM leads",
    new: "SELECT COUNT(*) as count FROM leads WHERE status = 'New'",
    qualified: "SELECT COUNT(*) as count FROM leads WHERE status = 'Qualified'",
    won: "SELECT COUNT(*) as count FROM leads WHERE status = 'Won'",
    lost: "SELECT COUNT(*) as count FROM leads WHERE status = 'Lost'",
    totalValue: "SELECT SUM(estimated_deal_value) as total FROM leads",
    wonValue: "SELECT SUM(estimated_deal_value) as total FROM leads WHERE status = 'Won'"
  };

  const dashboardData = {};

  const executeQuery = (key, query) => {
    return new Promise((resolve, reject) => {
      db.query(query, (err, result) => {
        if (err) reject(err);
        else resolve(result[0].count || result[0].total || 0);
      });
    });
  };

  Promise.all([
    executeQuery('total', queries.total),
    executeQuery('new', queries.new),
    executeQuery('qualified', queries.qualified),
    executeQuery('won', queries.won),
    executeQuery('lost', queries.lost),
    executeQuery('totalValue', queries.totalValue),
    executeQuery('wonValue', queries.wonValue)
  ]).then(([total, newLeads, qualified, won, lost, totalValue, wonValue]) => {
    res.json({
      total_leads: total,
      new_leads: newLeads,
      qualified_leads: qualified,
      won_leads: won,
      lost_leads: lost,
      total_estimated_value: totalValue || 0,
      total_won_value: wonValue || 0
    });
  }).catch(err => {
    console.error('Error fetching dashboard data:', err);
    res.status(500).json({ msg: "Error fetching dashboard data" });
  });
};
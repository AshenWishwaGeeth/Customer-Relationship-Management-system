const db = require("../config/db");

exports.getLeads = (req, res) => {
  db.query("SELECT * FROM leads ORDER BY created_date DESC", (err, data) => {
    if (err) {
      console.error('Error fetching leads:', err);
      return res.status(500).json({ msg: "Error fetching leads" });
    }
    res.json(data);
  });
};

exports.getLeadById = (req, res) => {
  const id = req.params.id;
  db.query("SELECT * FROM leads WHERE id = ?", [id], (err, data) => {
    if (err) {
      console.error('Error fetching lead:', err);
      return res.status(500).json({ msg: "Error fetching lead" });
    }
    if (data.length === 0) {
      return res.status(404).json({ msg: "Lead not found" });
    }
    res.json(data[0]);
  });
};

exports.createLead = (req, res) => {
  const { 
    lead_name, 
    company_name, 
    email, 
    phone, 
    lead_source, 
    assigned_salesperson, 
    status, 
    estimated_deal_value 
  } = req.body;

  const query = `INSERT INTO leads 
    (lead_name, company_name, email, phone, lead_source, assigned_salesperson, status, estimated_deal_value) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

  db.query(
    query,
    [lead_name, company_name, email, phone, lead_source, assigned_salesperson, status, estimated_deal_value],
    (err, result) => {
      if (err) {
        console.error('Error creating lead:', err);
        return res.status(500).json({ msg: "Error creating lead" });
      }
      res.json({ 
        msg: "Lead created successfully",
        id: result.insertId 
      });
    }
  );
};

exports.updateLead = (req, res) => {
  const id = req.params.id;
  const { 
    lead_name, 
    company_name, 
    email, 
    phone, 
    lead_source, 
    assigned_salesperson, 
    status, 
    estimated_deal_value 
  } = req.body;

  const query = `UPDATE leads SET 
    lead_name = ?, 
    company_name = ?, 
    email = ?, 
    phone = ?, 
    lead_source = ?, 
    assigned_salesperson = ?, 
    status = ?, 
    estimated_deal_value = ?,
    last_updated_date = CURRENT_TIMESTAMP
    WHERE id = ?`;

  db.query(
    query,
    [lead_name, company_name, email, phone, lead_source, assigned_salesperson, status, estimated_deal_value, id],
    (err, result) => {
      if (err) {
        console.error('Error updating lead:', err);
        return res.status(500).json({ msg: "Error updating lead" });
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ msg: "Lead not found" });
      }
      res.json({ msg: "Lead updated successfully" });
    }
  );
};

exports.deleteLead = (req, res) => {
  const id = req.params.id;
  
  // First delete related notes
  db.query("DELETE FROM notes WHERE lead_id = ?", [id], (err) => {
    if (err) {
      console.error('Error deleting notes:', err);
      return res.status(500).json({ msg: "Error deleting lead notes" });
    }
    
    // Then delete the lead
    db.query("DELETE FROM leads WHERE id = ?", [id], (err, result) => {
      if (err) {
        console.error('Error deleting lead:', err);
        return res.status(500).json({ msg: "Error deleting lead" });
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ msg: "Lead not found" });
      }
      res.json({ msg: "Lead deleted successfully" });
    });
  });
};
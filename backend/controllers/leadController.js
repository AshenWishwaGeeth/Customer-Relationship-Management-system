const db = require("../config/db");

// Validation helper functions
const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePhone = (phone) => {
  // Accept most common phone formats
  return phone && phone.length >= 7;
};

const validateLead = (leadData) => {
  const errors = [];
  
  if (!leadData.lead_name || leadData.lead_name.trim() === '') {
    errors.push('Lead name is required');
  }
  
  if (!leadData.company_name || leadData.company_name.trim() === '') {
    errors.push('Company name is required');
  }
  
  if (!leadData.email || !validateEmail(leadData.email)) {
    errors.push('Valid email is required');
  }
  
  if (!leadData.phone || !validatePhone(leadData.phone)) {
    errors.push('Valid phone number is required');
  }
  
  if (!leadData.lead_source || !['Website', 'LinkedIn', 'Referral', 'Cold Email', 'Event'].includes(leadData.lead_source)) {
    errors.push('Valid lead source is required');
  }
  
  if (!leadData.assigned_salesperson || leadData.assigned_salesperson.trim() === '') {
    errors.push('Assigned salesperson is required');
  }
  
  if (!leadData.status || !['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won', 'Lost'].includes(leadData.status)) {
    errors.push('Valid status is required');
  }
  
  if (leadData.estimated_deal_value === undefined || isNaN(parseFloat(leadData.estimated_deal_value)) || parseFloat(leadData.estimated_deal_value) < 0) {
    errors.push('Valid estimated deal value is required');
  }
  
  return errors;
};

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
  
  if (!id || isNaN(parseInt(id))) {
    return res.status(400).json({ msg: "Invalid lead ID" });
  }
  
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

  // Validate input
  const errors = validateLead(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ msg: errors.join(', ') });
  }

  const query = `INSERT INTO leads 
    (lead_name, company_name, email, phone, lead_source, assigned_salesperson, status, estimated_deal_value) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

  db.query(
    query,
    [lead_name, company_name, email, phone, lead_source, assigned_salesperson, status, estimated_deal_value],
    (err, result) => {
      if (err) {
        console.error('Error creating lead:', err);
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(400).json({ msg: "A lead with this email already exists" });
        }
        return res.status(500).json({ msg: "Error creating lead" });
      }
      res.status(201).json({ 
        msg: "Lead created successfully",
        id: result.insertId 
      });
    }
  );
};

exports.updateLead = (req, res) => {
  const id = req.params.id;
  
  if (!id || isNaN(parseInt(id))) {
    return res.status(400).json({ msg: "Invalid lead ID" });
  }

  // Validate input
  const errors = validateLead(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ msg: errors.join(', ') });
  }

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
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(400).json({ msg: "A lead with this email already exists" });
        }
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
  
  if (!id || isNaN(parseInt(id))) {
    return res.status(400).json({ msg: "Invalid lead ID" });
  }
  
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
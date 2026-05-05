const db = require("../config/db");

exports.addNote = (req, res) => {
  const { lead_id, note_content, created_by } = req.body;

  // Validate inputs
  if (!lead_id || isNaN(parseInt(lead_id))) {
    return res.status(400).json({ msg: "Valid lead ID is required" });
  }

  if (!note_content || note_content.trim() === '') {
    return res.status(400).json({ msg: "Note content is required" });
  }

  if (note_content.trim().length < 3) {
    return res.status(400).json({ msg: "Note must be at least 3 characters long" });
  }

  if (note_content.trim().length > 5000) {
    return res.status(400).json({ msg: "Note cannot exceed 5000 characters" });
  }

  // Verify lead exists
  db.query("SELECT id FROM leads WHERE id = ?", [lead_id], (err, result) => {
    if (err) {
      console.error('Error verifying lead:', err);
      return res.status(500).json({ msg: "Error verifying lead" });
    }

    if (result.length === 0) {
      return res.status(404).json({ msg: "Lead not found" });
    }

    const query = "INSERT INTO notes (lead_id, note_content, created_by) VALUES (?, ?, ?)";
    
    db.query(query, [lead_id, note_content.trim(), created_by || 'Anonymous'], (err, result) => {
      if (err) {
        console.error('Error adding note:', err);
        return res.status(500).json({ msg: "Error adding note" });
      }
      res.status(201).json({ 
        msg: "Note added successfully",
        id: result.insertId 
      });
    });
  });
};

exports.getNotes = (req, res) => {
  const leadId = req.params.id;
  
  if (!leadId || isNaN(parseInt(leadId))) {
    return res.status(400).json({ msg: "Invalid lead ID" });
  }
  
  db.query(
    "SELECT * FROM notes WHERE lead_id = ? ORDER BY created_date DESC",
    [leadId],
    (err, data) => {
      if (err) {
        console.error('Error fetching notes:', err);
        return res.status(500).json({ msg: "Error fetching notes" });
      }
      res.json(data);
    }
  );
};
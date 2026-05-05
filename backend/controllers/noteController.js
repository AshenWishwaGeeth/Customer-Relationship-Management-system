const db = require("../config/db");

exports.addNote = (req, res) => {
  const { lead_id, note_content, created_by } = req.body;

  if (!lead_id || !note_content) {
    return res.status(400).json({ msg: "Lead ID and note content are required" });
  }

  const query = "INSERT INTO notes (lead_id, note_content, created_by) VALUES (?, ?, ?)";
  
  db.query(query, [lead_id, note_content, created_by || 'Anonymous'], (err, result) => {
    if (err) {
      console.error('Error adding note:', err);
      return res.status(500).json({ msg: "Error adding note" });
    }
    res.json({ 
      msg: "Note added successfully",
      id: result.insertId 
    });
  });
};

exports.getNotes = (req, res) => {
  const leadId = req.params.id;
  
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